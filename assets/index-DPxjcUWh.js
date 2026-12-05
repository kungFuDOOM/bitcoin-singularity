const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./session-CXBnV3Zo.js","./profileName-B-A0jSb0.js","./wallet-BQPmA012.js","./session-acv7fjA2.css","./screen-CtT41yl7.js","./phantomSheet-Bg5gxNmD.js","./phantomLink-BhPzedLY.js","./phantomSheet-DwnWjACj.css","./stats-BEODWfLz.js"])))=>i.map(i=>d[i]);
import{C as e,S as t,b as n,d as r,n as i,u as a,v as o,x as s,y as c}from"./wallet-BQPmA012.js";import{i as l,t as u}from"./stats-BEODWfLz.js";var d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,M=35899,N=1021,P=1022,F=1023,ee=1026,te=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,I=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,L=37820,Ne=37821,Pe=36492,Fe=36494,R=36495,Ie=36283,z=36284,Le=36285,Re=36286,ze=2300,Be=2301,Ve=2302,He=2303,Ue=2400,We=2401,Ge=2402,Ke=3200,qe=`srgb`,Je=`srgb-linear`,Ye=`linear`,Xe=`srgb`,Ze=7680,Qe=35044,$e=35048,et=2e3;function tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function it(){let e=rt(`canvas`);return e.style.display=`block`,e}var at={};function ot(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ct(...e){let t=e.join(` `);t in at||(at[t]=!0,B(...e))}function lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=1234567,mt=Math.PI/180,ht=180/Math.PI;function gt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function _t(e,t,n){return Math.max(t,Math.min(n,e))}function vt(e,t){return(e%t+t)%t}function yt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function bt(e,t,n){return e===t?0:(n-e)/(t-e)}function xt(e,t,n){return(1-n)*e+n*t}function St(e,t,n,r){return xt(e,t,1-Math.exp(-n*r))}function Ct(e,t=1){return t-Math.abs(vt(e,t*2)-t)}function wt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Tt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Et(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Dt(e,t){return e+Math.random()*(t-e)}function Ot(e){return e*(.5-Math.random())}function kt(e){e!==void 0&&(pt=e);let t=pt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function At(e){return e*mt}function jt(e){return e*ht}function Mt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Nt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Pt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ft(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function It(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lt(e,t){if(t.constructor===Float32Array)return e;let n=It(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Rt(e,t){if(t.constructor===Float32Array)return e;let n=It(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var zt={DEG2RAD:mt,RAD2DEG:ht,generateUUID:gt,clamp:_t,euclideanModulo:vt,mapLinear:yt,inverseLerp:bt,lerp:xt,damp:St,pingpong:Ct,smoothstep:wt,smootherstep:Tt,randInt:Et,randFloat:Dt,randFloatSpread:Ot,seededRandom:kt,degToRad:At,radToDeg:jt,isPowerOfTwo:Mt,ceilPowerOfTwo:Nt,floorPowerOfTwo:Pt,setQuaternionFromProperEuler:Ft,normalize:Rt,denormalize:Lt},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ht.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ht.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vt.copy(this).projectOnVector(e),this.sub(Vt)}reflect(e){return this.sub(Vt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vt=new U,Ht=new Bt,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ut.makeScale(e,t)),this}rotate(e){return ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ut.makeRotation(-e)),this}translate(e,t){return ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ut.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ut=new W,Wt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gt=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kt(){let e={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Yt(e.r),e.g=Yt(e.g),e.b=Yt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ye:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Je]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),e}var qt=Kt();function Jt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Xt,Zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xt===void 0&&(Xt=rt(`canvas`)),Xt.width=e.width,Xt.height=e.height;let t=Xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Jt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Jt(t[e]/255)*255):t[e]=Jt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Qt=0,$t=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qt++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(en(r[t].image)):e.push(en(r[t]))}else e=en(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function en(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var tn=0,nn=new U,rn=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=F,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=gt(),this.name=``,this.source=new $t(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nn).x}get height(){return this.source.getSize(nn).y}get depth(){return this.source.getSize(nn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=300,rn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},on=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new $t(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sn=class extends on{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cn=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ln=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},un=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dn.setFromMatrixColumn(e,0).length(),i=1/dn.setFromMatrixColumn(e,1).length(),a=1/dn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pn,e,mn)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),hn.crossVectors(n,_n),hn.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),hn.crossVectors(n,_n)),hn.normalize(),gn.crossVectors(_n,hn),r[0]=hn.x,r[4]=gn.x,r[8]=_n.x,r[1]=hn.y,r[5]=gn.y,r[9]=_n.y,r[2]=hn.z,r[6]=gn.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dn.set(r[0],r[1],r[2]).length(),o=dn.set(r[4],r[5],r[6]).length(),s=dn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fn.copy(this);let c=1/a,l=1/o,u=1/s;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=l,fn.elements[5]*=l,fn.elements[6]*=l,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dn=new U,fn=new un,pn=new U(0,0,0),mn=new U(1,1,1),hn=new U,gn=new U,_n=new U,vn=new un,yn=new Bt,bn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_t(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yn.setFromEuler(this),this.setFromQuaternion(yn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER=`XYZ`;var xn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sn=0,Cn=new U,wn=new Bt,Tn=new un,En=new U,Dn=new U,On=new U,kn=new Bt,An=new U(1,0,0),jn=new U(0,1,0),Mn=new U(0,0,1),Nn={type:`added`},Pn={type:`removed`},Fn={type:`childadded`,child:null},In={type:`childremoved`,child:null},Ln=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=gt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new bn,r=new Bt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new un},normalMatrix:{value:new W}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.multiply(wn),this}rotateOnWorldAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.premultiply(wn),this}rotateX(e){return this.rotateOnAxis(An,e)}rotateY(e){return this.rotateOnAxis(jn,e)}rotateZ(e){return this.rotateOnAxis(Mn,e)}translateOnAxis(e,t){return Cn.copy(e).applyQuaternion(this.quaternion),this.position.add(Cn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(An,e)}translateY(e){return this.translateOnAxis(jn,e)}translateZ(e){return this.translateOnAxis(Mn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?En.copy(e):En.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Dn,En,this.up):Tn.lookAt(En,Dn,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),wn.setFromRotationMatrix(Tn),this.quaternion.premultiply(wn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pn),In.child=e,this.dispatchEvent(In),In.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,e,On),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,kn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ln.DEFAULT_UP=new U(0,1,0),Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type=`Group`}},zn={type:`move`},Bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Hn={h:0,s:0,l:0},Un={h:0,s:0,l:0};function Wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qt.workingColorSpace){if(e=vt(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Wn(i,r,e+1/3),this.g=Wn(i,r,e),this.b=Wn(i,r,e-1/3)}return qt.colorSpaceToWorking(this,r),this}setStyle(e,t=qe){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=Vn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}copyLinearToSRGB(e){return this.r=Yt(e.r),this.g=Yt(e.g),this.b=Yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return qt.workingToColorSpace(Gn.copy(this),e),Math.round(_t(Gn.r*255,0,255))*65536+Math.round(_t(Gn.g*255,0,255))*256+Math.round(_t(Gn.b*255,0,255))}getHexString(e=qe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,r=Gn.g,i=Gn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=qe){qt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,r=Gn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Un);let n=xt(Hn.h,Un.h,t),r=xt(Hn.s,Un.s,t),i=xt(Hn.l,Un.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new G;G.NAMES=Vn;var Kn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},qn=class extends Ln{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new U,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U,nr=new U,rr=new U,ir=new an,ar=new an,or=new an,sr=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jn.subVectors(e,t),r.cross(Jn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Jn.subVectors(r,t),Yn.subVectors(n,t),Xn.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Yn),s=Jn.dot(Xn),c=Yn.dot(Yn),l=Yn.dot(Xn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zn)!==null&&Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Zn.x),s.addScaledVector(a,Zn.y),s.addScaledVector(o,Zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ir.setScalar(0),ar.setScalar(0),or.setScalar(0),ir.fromBufferAttribute(e,t),ar.fromBufferAttribute(e,n),or.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ir,i.x),a.addScaledVector(ar,i.y),a.addScaledVector(or,i.z),a}static isFrontFacing(e,t,n,r){return Jn.subVectors(n,t),Yn.subVectors(e,t),Jn.cross(Yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Jn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Qn.subVectors(r,n),$n.subVectors(i,n),tr.subVectors(e,n);let s=Qn.dot(tr),c=$n.dot(tr);if(s<=0&&c<=0)return t.copy(n);nr.subVectors(e,r);let l=Qn.dot(nr),u=$n.dot(nr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Qn,a);rr.subVectors(e,i);let f=Qn.dot(rr),p=$n.dot(rr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($n,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return er.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(er,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Qn,a).addScaledVector($n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ur):ur.fromBufferAttribute(r,t),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),yr.subVectors(this.max,vr),fr.subVectors(e.a,vr),pr.subVectors(e.b,vr),mr.subVectors(e.c,vr),hr.subVectors(pr,fr),gr.subVectors(mr,pr),_r.subVectors(fr,mr);let t=[0,-hr.z,hr.y,0,-gr.z,gr.y,0,-_r.z,_r.y,hr.z,0,-hr.x,gr.z,0,-gr.x,_r.z,0,-_r.x,-hr.y,hr.x,0,-gr.y,gr.x,0,-_r.y,_r.x,0];return!Sr(t,fr,pr,mr,yr)||(t=[1,0,0,0,1,0,0,0,1],!Sr(t,fr,pr,mr,yr))?!1:(br.crossVectors(hr,gr),t=[br.x,br.y,br.z],Sr(t,fr,pr,mr,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lr=[new U,new U,new U,new U,new U,new U,new U,new U],ur=new U,dr=new cr,fr=new U,pr=new U,mr=new U,hr=new U,gr=new U,_r=new U,vr=new U,yr=new U,br=new U,xr=new U;function Sr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xr.fromArray(e,a);let o=i.x*Math.abs(xr.x)+i.y*Math.abs(xr.y)+i.z*Math.abs(xr.z),s=t.dot(xr),c=n.dot(xr),l=r.dot(xr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cr=new U,wr=new H,Tr=0,Er=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Qe,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:It(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix4(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyNormalMatrix(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.transformDirection(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Rt(e,this.array):Math.round(e*t)}},Dr=class extends Er{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Or=class extends Er{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Er{constructor(e,t,n){super(new Float32Array(e),t,n)}},kr=new cr,Ar=new U,jr=new U,Mr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?kr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(jr)),this.expandByPoint(Ar.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nr=0,Pr=new un,Fr=new Ln,Ir=new U,Lr=new cr,Rr=new cr,zr=new U,Br=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=gt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tt(e)?Or:Dr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pr.makeRotationFromQuaternion(e),this.applyMatrix4(Pr),this}rotateX(e){return Pr.makeRotationX(e),this.applyMatrix4(Pr),this}rotateY(e){return Pr.makeRotationY(e),this.applyMatrix4(Pr),this}rotateZ(e){return Pr.makeRotationZ(e),this.applyMatrix4(Pr),this}translate(e,t,n){return Pr.makeTranslation(e,t,n),this.applyMatrix4(Pr),this}scale(e,t,n){return Pr.makeScale(e,t,n),this.applyMatrix4(Pr),this}lookAt(e){return Fr.lookAt(e),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Lr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Lr.min),this.boundingBox.expandByPoint(zr),zr.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(Lr.min,Rr.min),Lr.expandByPoint(zr),zr.addVectors(Lr.max,Rr.max),Lr.expandByPoint(zr)):(Lr.expandByPoint(Rr.min),Lr.expandByPoint(Rr.max))}Lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)zr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(zr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)zr.fromBufferAttribute(a,t),o&&(Ir.fromBufferAttribute(e,t),zr.add(Ir)),r=Math.max(r,n.distanceToSquared(zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Er(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Er(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zr.fromBufferAttribute(e,t),zr.normalize(),e.setXYZ(t,zr.x,zr.y,zr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Er(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Qe,this.updateRanges=[],this.version=0,this.uuid=gt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ur=new U,Wr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:It(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix4(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyNormalMatrix(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.transformDirection(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ot(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Er(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ot(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Rt(e,this.data.array):Math.round(e*t)}},Gr=new U,Kr=new U,qr=new W,Jr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gr.subVectors(n,t).cross(Kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qr.getNormalMatrix(e),r=this.coplanarPoint(Gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yr=0,Xr=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=gt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ze,this.stencilZFail=Ze,this.stencilZPass=Ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends Xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,$r=new U,ei=new U,ti=new U,ni=new H,ri=new H,ii=new un,ai=new U,oi=new U,si=new U,ci=new H,li=new H,ui=new H,di=class extends Ln{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Qr===void 0){Qr=new Br;let e=new Vr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute(`position`,new Wr(e,3,0,!1)),Qr.setAttribute(`uv`,new Wr(e,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ei.setFromMatrixScale(this.matrixWorld),ii.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ti.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ei.multiplyScalar(-ti.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fi(ai.set(-.5,-.5,0),ti,a,ei,r,i),fi(oi.set(.5,-.5,0),ti,a,ei,r,i),fi(si.set(.5,.5,0),ti,a,ei,r,i),ci.set(0,0),li.set(1,0),ui.set(1,1);let o=e.ray.intersectTriangle(ai,oi,si,!1,$r);if(o===null&&(fi(oi.set(-.5,.5,0),ti,a,ei,r,i),li.set(0,1),o=e.ray.intersectTriangle(ai,si,oi,!1,$r),o===null))return;let s=e.ray.origin.distanceTo($r);s<e.near||s>e.far||t.push({distance:s,point:$r.clone(),uv:sr.getInterpolation($r,ai,oi,si,ci,li,ui,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fi(e,t,n,r,i,a){ni.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ri.copy(ni):(ri.x=a*ni.x-i*ni.y,ri.y=i*ni.x+a*ni.y),e.copy(t),e.x+=ri.x,e.y+=ri.y,e.applyMatrix4(ii)}var pi=new U,mi=new U,hi=new U,gi=new U,_i=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mi.copy(e).add(t).multiplyScalar(.5),hi.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(mi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hi),o=gi.dot(this.direction),s=-gi.dot(hi),c=gi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mi).addScaledVector(hi,d),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=ee*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends Xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yi=new un,bi=new _i,xi=new Mr,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,Di=new U,Oi=new U,ki=new U,q=class extends Ln{constructor(e=new Br,t=new vi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Di.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ei.fromBufferAttribute(s,e),a?Di.addScaledVector(Ei,r):Di.addScaledVector(Ei.sub(t),r))}t.add(Di)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xi.copy(n.boundingSphere),xi.applyMatrix4(i),bi.copy(e.ray).recast(e.near),xi.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xi,Si)===null||bi.origin.distanceToSquared(Si)>(e.far-e.near)**2)||(yi.copy(i).invert(),bi.copy(e.ray).applyMatrix4(yi),(n.boundingBox===null||bi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ji(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ji(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ji(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ji(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ki.copy(s),ki.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ki);return l<n.near||l>n.far?null:{distance:l,point:ki.clone(),object:e}}function ji(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ci),e.getVertexPosition(c,wi),e.getVertexPosition(l,Ti);let u=Ai(e,t,n,r,Ci,wi,Ti,Oi);if(u){let e=new U;sr.getBarycoord(Oi,Ci,wi,Ti,e),i&&(u.uv=sr.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=sr.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=sr.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};sr.getNormal(Ci,wi,Ti,t.normal),u.face=t,u.barycoord=e}return u}var Mi=class extends rn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ni=class extends Er{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pi=new un,Fi=new un,Ii=[],Li=new cr,Ri=new un,zi=new q,Bi=new Mr,Vi=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ri)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),Li.copy(e.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Li)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),Bi.copy(e.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(Bi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(zi.geometry=this.geometry,zi.material=this.material,zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bi.copy(this.boundingSphere),Bi.applyMatrix4(n),e.ray.intersectsSphere(Bi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Pi),Fi.multiplyMatrices(n,Pi),zi.matrixWorld=Fi,zi.raycast(e,Ii);for(let e=0,n=Ii.length;e<n;e++){let n=Ii[e];n.instanceId=i,n.object=this,t.push(n)}Ii.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(r*this.count),r,this.count,ne,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hi=new Mr,Ui=new H(.5,.5),Wi=new U,Gi=class{constructor(e=new Jr,t=new Jr,n=new Jr,r=new Jr,i=new Jr,a=new Jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476+Ui.distanceTo(e.center),Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wi.x=r.normal.x>0?e.max.x:e.min.x,Wi.y=r.normal.y>0?e.max.y:e.min.y,Wi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ki=new un,qi=class e{constructor(){this.coordinateSystem=et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ki.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Gi),n[e].setFromProjectionMatrix(Ki,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Gi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ji=class extends Xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yi=new U,Xi=new U,Zi=new un,Qi=new _i,$i=new Mr,ea=new U,ta=new U,na=class extends Ln{constructor(e=new Br,t=new Ji){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Yi.fromBufferAttribute(t,e-1),Xi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Yi.distanceTo(Xi);e.setAttribute(`lineDistance`,new K(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$i.copy(n.boundingSphere),$i.applyMatrix4(r),$i.radius+=i,e.ray.intersectsSphere($i)===!1)return;Zi.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Zi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ra(this,e,Qi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ra(this,e,Qi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ra(this,e,Qi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ra(this,e,Qi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ra(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Yi.fromBufferAttribute(s,i),Xi.fromBufferAttribute(s,a),n.distanceSqToSegment(Yi,Xi,ea,ta)>r)return;ea.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ea);if(!(c<t.near||c>t.far))return{distance:c,point:ta.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ia=new U,aa=new U,oa=class extends na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ia.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ia.distanceTo(aa);e.setAttribute(`lineDistance`,new K(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},sa=class extends Xr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ca=new un,la=new _i,ua=new Mr,da=new U,fa=class extends Ln{constructor(e=new Br,t=new sa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ua.radius+=i,e.ray.intersectsSphere(ua)===!1)return;ca.copy(r).invert(),la.copy(e.ray).applyMatrix4(ca);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);da.fromBufferAttribute(l,n),pa(da,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)da.fromBufferAttribute(l,a),pa(da,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pa(e,t,n,r,i,a,o){let s=la.distanceSqToPoint(e);if(s<n){let n=new U;la.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends rn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ha=class extends rn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ga=class extends rn{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $t(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends ga{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ya=class e extends Br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ba=class e extends Br{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xa=class e extends Br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sa=class e extends Br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class e extends Sa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class e extends Br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ta=class e extends wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ea=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new un;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(_t(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(_t(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Da=class extends Ea{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oa=class extends Da{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ka(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Aa=new U,ja=new U,Ma=new ka,Na=new ka,Pa=new ka,Fa=class extends Ea{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ja.subVectors(r[0],r[1]).add(r[0]),c=ja);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Aa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Aa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ma.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Na.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Pa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ma.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Na.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Pa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ma.calc(s),Na.calc(s),Pa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ia(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function La(e,t){let n=1-e;return n*n*t}function Ra(e,t){return 2*(1-e)*e*t}function za(e,t){return e*e*t}function Ba(e,t,n,r){return La(e,t)+Ra(e,n)+za(e,r)}function Va(e,t){let n=1-e;return n*n*n*t}function Ha(e,t){let n=1-e;return 3*n*n*e*t}function Ua(e,t){return 3*(1-e)*e*e*t}function Wa(e,t){return e*e*e*t}function Ga(e,t,n,r,i){return Va(e,t)+Ha(e,n)+Ua(e,r)+Wa(e,i)}var Ka=class extends Ea{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ga(e,r.x,i.x,a.x,o.x),Ga(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Ea{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ga(e,r.x,i.x,a.x,o.x),Ga(e,r.y,i.y,a.y,o.y),Ga(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Ea{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Ea{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Ea{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ba(e,r.x,i.x,a.x),Ba(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Ea{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ba(e,r.x,i.x,a.x),Ba(e,r.y,i.y,a.y),Ba(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Ea{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ia(o,s.x,c.x,l.x,u.x),Ia(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Fa,CubicBezierCurve:Ka,CubicBezierCurve3:qa,EllipseCurve:Da,LineCurve:Ja,LineCurve3:Ya,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Za,SplineCurve:Qa}),eo=class extends Ea{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new $a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new $a[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},to=class extends eo{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ja(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Xa(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ka(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Qa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Da(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},no=class extends to{constructor(e){super(e),this.uuid=gt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new to().fromJSON(n))}return this}};function ro(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=io(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=fo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return oo(a,o,n,s,c,l,0),o}function io(e,t,n,r,i){let a;if(i===Io(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=No(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=No(i/r|0,e[i],e[i+1],a);return a&&To(a,a.next)&&(Po(a),a=a.next),a}function ao(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(To(n,n.next)||wo(n.prev,n,n.next)===0)){if(Po(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function oo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&_o(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?co(e,r,i,a):so(e))t.push(c.i,e.i,l.i),Po(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=lo(ao(e),t),oo(e,t,n,r,i,a,2)):o===2&&uo(e,t,n,r,i,a):oo(ao(e),t,n,r,i,a,1);break}}}function so(e){let t=e.prev,n=e,r=e.next;if(wo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&So(i,s,a,c,o,l,m.x,m.y)&&wo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function co(e,t,n,r){let i=e.prev,a=e,o=e.next;if(wo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=yo(p,m,t,n,r),v=yo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(s,u,c,d,l,f,y.x,y.y)&&wo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&So(s,u,c,d,l,f,b.x,b.y)&&wo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(s,u,c,d,l,f,y.x,y.y)&&wo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&So(s,u,c,d,l,f,b.x,b.y)&&wo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!To(r,i)&&Eo(r,n,n.next,i)&&Ao(r,i)&&Ao(i,r)&&(t.push(r.i,n.i,i.i),Po(n),Po(n.next),n=e=i),n=n.next}while(n!==e);return ao(n)}function uo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Co(o,e)){let s=Mo(o,e);o=ao(o,o.next),s=ao(s,s.next),oo(o,t,n,r,i,a,0),oo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=io(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bo(o))}i.sort(po);for(let e=0;e<i.length;e++)n=mo(i[e],n);return n}function po(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function mo(e,t){let n=ho(e,t);if(!n)return t;let r=Mo(n,e);return ao(r,r.next),ao(n,n.next)}function ho(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(To(e,n))return n;do{if(To(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ao(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&go(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function go(e,t){return wo(e.prev,e,t.prev)<0&&wo(t.next,e,e.next)<0}function _o(e,t,n,r){let i=e;do i.z===0&&(i.z=yo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,vo(i)}function vo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function yo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function So(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xo(e,t,n,r,i,a,o,s)}function Co(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ko(e,t)&&(Ao(e,t)&&Ao(t,e)&&jo(e,t)&&(wo(e.prev,e,t.prev)||wo(e,t.prev,t))||To(e,t)&&wo(e.prev,e,e.next)>0&&wo(t.prev,t,t.next)>0)}function wo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function To(e,t){return e.x===t.x&&e.y===t.y}function Eo(e,t,n,r){let i=Oo(wo(e,t,n)),a=Oo(wo(e,t,r)),o=Oo(wo(n,r,e)),s=Oo(wo(n,r,t));return!!(i!==a&&o!==s||i===0&&Do(e,n,t)||a===0&&Do(e,r,t)||o===0&&Do(n,e,r)||s===0&&Do(n,t,r))}function Do(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Oo(e){return e>0?1:e<0?-1:0}function ko(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Eo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ao(e,t){return wo(e.prev,e,e.next)<0?wo(e,t,e.next)>=0&&wo(e,e.prev,t)>=0:wo(e,t,e.prev)<0||wo(e,e.next,t)<0}function jo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Mo(e,t){let n=Fo(e.i,e.x,e.y),r=Fo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function No(e,t,n,r){let i=Fo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Po(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Fo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Io(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Lo=class{static triangulate(e,t,n=2){return ro(e,t,n)}},Ro=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];zo(e),Bo(n,e);let a=e.length;t.forEach(zo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Bo(n,t[e]);let o=Lo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function zo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Bo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Vo=class e extends Br{constructor(e=new no([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ho:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ro.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ro.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Ro.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Ro.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];oe(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Uo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $a[i.type]().fromJSON(i)),new e(r,t.options)}},Ho={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function Uo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Wo=class e extends wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Go=class e extends wa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ko=class e extends Br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},qo=class e extends Br{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jo=class e extends Br{constructor(e=new no([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ro.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ro.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ro.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Yo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Yo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Xo=class e extends Br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zo=class e extends wa{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qo=class e extends Br{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},$o=class e extends Br{constructor(e=new Za(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function es(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ns(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ns(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ts(e){let t={};for(let n=0;n<e.length;n++){let r=es(e[n]);for(let e in r)t[e]=r[e]}return t}function ns(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function is(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var as={clone:es,merge:ts},os=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ss=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cs=class extends Xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=os,this.fragmentShader=ss,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=rs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new an().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new un().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ls=class extends cs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},us=class extends Xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ds=class extends Xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ke,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fs=class extends Xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ms(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gs=class extends hs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ue,endingEnd:Ue}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case We:i=e,o=2*t-n;break;case Ge:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case We:a=e,s=2*n-t;break;case Ge:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_s=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vs=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ys=class extends hs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ss(n,t,g,y,r);i[p]=bs(x,o,_,b,m)}return i}};function bs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ss(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ms(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ys(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ze:t=this.InterpolantFactoryMethodDiscrete;break;case Be:t=this.InterpolantFactoryMethodLinear;break;case Ve:t=this.InterpolantFactoryMethodSmooth;break;case He:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ze;case this.InterpolantFactoryMethodLinear:return Be;case this.InterpolantFactoryMethodSmooth:return Ve;case this.InterpolantFactoryMethodBezier:return He}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ms(this.settings)&&(ws(this.settings.inTangents,e),ws(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ms(this.settings)&&(Ts(this.settings.inTangents,e),Ts(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ve,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ms(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ws(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ts(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cs.prototype.ValueTypeName=``,Cs.prototype.TimeBufferType=Float32Array,Cs.prototype.ValueBufferType=Float32Array,Cs.prototype.DefaultInterpolation=Be;var Es=class extends Cs{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName=`bool`,Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=ze,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}};Ds.prototype.ValueTypeName=`color`;var Os=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}};Os.prototype.ValueTypeName=`number`;var ks=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Bt.slerpFlat(i,0,a,c-o,a,c,s);return i}},As=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ks(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName=`quaternion`,As.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Cs{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName=`string`,js.prototype.ValueBufferType=Array,js.prototype.DefaultInterpolation=ze,js.prototype.InterpolantFactoryMethodLinear=void 0,js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}};Ms.prototype.ValueTypeName=`vector`;var Ns={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ps(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ps(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ps(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Fs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Is=class{constructor(e){this.manager=e===void 0?Fs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ls=new WeakMap,Rs=class extends Is{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ns.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ls.get(a);e===void 0&&(e=[],Ls.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=rt(`img`);function s(){l(),t&&t(this);let n=Ls.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ls.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ns.remove(`image:${e}`);let n=Ls.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ls.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ns.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},zs=class extends Is{constructor(e){super(e)}load(e,t,n,r){let i=new rn,a=new Rs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Bs=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hs=new un,Us=new U,Ws=new U,Gs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Us.setFromMatrixPosition(e.matrixWorld),t.position.copy(Us),Ws.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ws),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Hs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ks=new U,qs=new Bt,Js=new U,Ys=class extends Ln{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ks,qs,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,qs,Js.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ks,qs,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,qs,Js.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xs=new U,Zs=new H,Qs=new H,$s=class extends Ys{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ht*2*Math.atan(Math.tan(mt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,Zs,Qs),t.subVectors(Qs,Zs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ec=class extends Gs{constructor(){super(new $s(90,1,.5,500)),this.isPointLightShadow=!0}},tc=class extends Bs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nc=class extends Ys{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=class extends Gs{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ac=class extends Br{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},oc=-90,sc=1,cc=class extends Ln{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $s(oc,sc,e,t);r.layers=this.layers,this.add(r);let i=new $s(oc,sc,e,t);i.layers=this.layers,this.add(i);let a=new $s(oc,sc,e,t);a.layers=this.layers,this.add(a);let o=new $s(oc,sc,e,t);o.layers=this.layers,this.add(o);let s=new $s(oc,sc,e,t);s.layers=this.layers,this.add(s);let c=new $s(oc,sc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends $s{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=dc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dc(){this._document.hidden===!1&&this.reset()}var fc=`\\[\\]\\.:\\/`,pc=RegExp(`[\\[\\]\\.:\\/]`,`g`),mc=`[^\\[\\]\\.:\\/]`,hc=`[^`+fc.replace(`\\.`,``)+`]`,gc=`((?:WC+[\\/:])*)`.replace(`WC`,mc),_c=`(WCOD+)?`.replace(`WCOD`,hc),vc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mc),yc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mc),bc=RegExp(`^`+gc+_c+vc+yc+`$`),xc=[`material`,`materials`,`bones`,`map`],Sc=class{constructor(e,t,n){let r=n||Cc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pc,``)}static parseTrackName(e){let t=bc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cc.Composite=Sc,Cc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cc.prototype.GetterByBindingType=[Cc.prototype._getValue_direct,Cc.prototype._getValue_array,Cc.prototype._getValue_arrayElement,Cc.prototype._getValue_toArray],Cc.prototype.SetterByBindingTypeAndVersioning=[[Cc.prototype._setValue_direct,Cc.prototype._setValue_direct_setNeedsUpdate,Cc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_array,Cc.prototype._setValue_array_setNeedsUpdate,Cc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_arrayElement,Cc.prototype._setValue_arrayElement_setNeedsUpdate,Cc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_fromArray,Cc.prototype._setValue_fromArray_setNeedsUpdate,Cc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function wc(e,t,n,r){let i=Tc(r);switch(n){case N:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case P:return e*t*3/i.components*i.byteLength;case F:case oe:return e*t*4/i.components*i.byteLength;case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Pe:case Fe:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ie:case z:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Le:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tc(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ec(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Dc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Oc={basic:{uniforms:ts([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:ts([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:ts([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:ts([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:ts([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:ts([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:ts([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:ts([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:ts([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:ts([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:ts([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:ts([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:ts([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Oc.physical={uniforms:ts([Oc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var kc={r:0,b:0,g:0},Ac=new un,jc=new W;jc.set(-1,0,0,0,1,0,0,0,1);function Mc(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new ya(1,1,1),new cs({name:`BackgroundCubeMaterial`,uniforms:es(Oc.backgroundCube.uniforms),vertexShader:Oc.backgroundCube.vertexShader,fragmentShader:Oc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ac.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jc),l.material.toneMapped=qt.getTransfer(i.colorSpace)!==Xe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new Ko(2,2),new cs({name:`BackgroundMaterial`,uniforms:es(Oc.background.uniforms),vertexShader:Oc.background.vertexShader,fragmentShader:Oc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qt.getTransfer(i.colorSpace)!==Xe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(kc,is(e)),n.buffers.color.setClear(kc.r,kc.g,kc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Nc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Pc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Fc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ic(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Jr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Lc=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ma(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ya(5,5,5),i=new cs({name:`CubemapFromEquirect`,uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Rc=256,zc=3,Bc=20,Vc=256,Hc=16,Uc=3,Wc=new U,Gc=new G,Kc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cc(1,10,null),this._boxMesh=new q(new ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Wc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Gc));let h=new cc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rc,Pt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Rc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qc(e,!1,!1),n=Math.log2(e)-zc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yc(),this._integrationMaterial=Xc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Hc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Uc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Vc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function qc(e,t,n){return new Lc(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Je,depthBuffer:n})}function Jc(e,t,n){return new cs({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Yc(){return Jc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vc}u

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
	`)}function Xc(){return Jc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hc}},`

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
	`)}function Zc(){return Jc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bc}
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
	`)}function Qc(){return Jc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function $c(){return Jc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function el(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Lc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Kc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Kc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function tl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function nl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Or:Dr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function rl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function il(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function al(e,t,n){let r=new WeakMap,i=new an;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cn(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ol(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var sl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cl(e,t,n,r,i,a){let o=new sn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Br;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new nc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sn(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new sn(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ga(t,n),a===!0&&(l.format=te,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},qt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ll=new rn,ul=new ga(1,1),dl=new _a(1),fl=new cn,pl=new ln,ml=new ma,hl=[],gl=[],_l=new Float32Array(16),vl=new Float32Array(9),yl=new Float32Array(4);function bl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hl[i];if(a===void 0&&(a=new Float32Array(i),hl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cl(e,t){let n=gl[t];n===void 0&&(n=new Int32Array(t),gl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xl(n,t))return;e.uniform2fv(this.addr,t),Sl(n,t)}}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xl(n,t))return;e.uniform3fv(this.addr,t),Sl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xl(n,t))return;e.uniform4fv(this.addr,t),Sl(n,t)}}function Ol(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sl(n,t)}else{if(xl(n,r))return;yl.set(r),e.uniformMatrix2fv(this.addr,!1,yl),Sl(n,r)}}function kl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sl(n,t)}else{if(xl(n,r))return;vl.set(r),e.uniformMatrix3fv(this.addr,!1,vl),Sl(n,r)}}function Al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sl(n,t)}else{if(xl(n,r))return;_l.set(r),e.uniformMatrix4fv(this.addr,!1,_l),Sl(n,r)}}function jl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xl(n,t))return;e.uniform2iv(this.addr,t),Sl(n,t)}}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xl(n,t))return;e.uniform3iv(this.addr,t),Sl(n,t)}}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xl(n,t))return;e.uniform4iv(this.addr,t),Sl(n,t)}}function Fl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xl(n,t))return;e.uniform2uiv(this.addr,t),Sl(n,t)}}function Ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xl(n,t))return;e.uniform3uiv(this.addr,t),Sl(n,t)}}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xl(n,t))return;e.uniform4uiv(this.addr,t),Sl(n,t)}}function zl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Bl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?zl(ul):ll,n.setTexture2D(t||a,i)}function Vl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pl,i)}function Hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?zl(dl):ml,n.setTextureCube(t||a,i)}function Ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fl,i)}function Wl(e){switch(e){case 5126:return wl;case 35664:return Tl;case 35665:return El;case 35666:return Dl;case 35674:return Ol;case 35675:return kl;case 35676:return Al;case 5124:case 35670:return jl;case 35667:case 35671:return Ml;case 35668:case 35672:return Nl;case 35669:case 35673:return Pl;case 5125:return Fl;case 36294:return Il;case 36295:return Ll;case 36296:return Rl;case 35678:case 36198:case 36298:case 36306:case 35682:return Bl;case 35679:case 36299:case 36307:return Vl;case 35680:case 36300:case 36308:case 36293:return Hl;case 36289:case 36303:case 36311:case 36292:return Ul}}function Gl(e,t){e.uniform1fv(this.addr,t)}function Kl(e,t){let n=bl(t,this.size,2);e.uniform2fv(this.addr,n)}function ql(e,t){let n=bl(t,this.size,3);e.uniform3fv(this.addr,n)}function Jl(e,t){let n=bl(t,this.size,4);e.uniform4fv(this.addr,n)}function Yl(e,t){let n=bl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Xl(e,t){let n=bl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Zl(e,t){let n=bl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ql(e,t){e.uniform1iv(this.addr,t)}function $l(e,t){e.uniform2iv(this.addr,t)}function eu(e,t){e.uniform3iv(this.addr,t)}function tu(e,t){e.uniform4iv(this.addr,t)}function nu(e,t){e.uniform1uiv(this.addr,t)}function ru(e,t){e.uniform2uiv(this.addr,t)}function iu(e,t){e.uniform3uiv(this.addr,t)}function au(e,t){e.uniform4uiv(this.addr,t)}function ou(e,t,n){let r=this.cache,i=t.length,a=Cl(n,i);xl(r,a)||(e.uniform1iv(this.addr,a),Sl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?zl(ul):ll;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function su(e,t,n){let r=this.cache,i=t.length,a=Cl(n,i);xl(r,a)||(e.uniform1iv(this.addr,a),Sl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pl,a[e])}function cu(e,t,n){let r=this.cache,i=t.length,a=Cl(n,i);xl(r,a)||(e.uniform1iv(this.addr,a),Sl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?zl(dl):ml;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function lu(e,t,n){let r=this.cache,i=t.length,a=Cl(n,i);xl(r,a)||(e.uniform1iv(this.addr,a),Sl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fl,a[e])}function uu(e){switch(e){case 5126:return Gl;case 35664:return Kl;case 35665:return ql;case 35666:return Jl;case 35674:return Yl;case 35675:return Xl;case 35676:return Zl;case 5124:case 35670:return Ql;case 35667:case 35671:return $l;case 35668:case 35672:return eu;case 35669:case 35673:return tu;case 5125:return nu;case 36294:return ru;case 36295:return iu;case 36296:return au;case 35678:case 36198:case 36298:case 36306:case 35682:return ou;case 35679:case 36299:case 36307:return su;case 35680:case 36300:case 36308:case 36293:return cu;case 36289:case 36303:case 36311:case 36292:return lu}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wl(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uu(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function hu(e,t){e.seq.push(t),e.map[t.id]=t}function gu(e,t,n){let r=e.name,i=r.length;for(mu.lastIndex=0;;){let a=mu.exec(r),o=mu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hu(n,l===void 0?new du(s,e,t):new fu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new pu(s),hu(n,e)),n=e}}}var _u=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function vu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var yu=37297,bu=0;function xu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Su=new W;function Cu(e){qt._getMatrix(Su,qt.workingColorSpace,e);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(e)){case Ye:return[t,`LinearTransferOETF`];case Xe:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function wu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+xu(e.getShaderSource(t),r)}return i}function Tu(e,t){let n=Cu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Eu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Du(e,t){let n=Eu[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ou=new U;function ku(){return qt.getLuminanceCoefficients(Ou),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ou.x.toFixed(4)}, ${Ou.y.toFixed(4)}, ${Ou.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Au(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Nu).join(`
`)}function ju(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Mu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Nu(e){return e!==``}function Pu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(e){return e.replace(Iu,Ru)}function Ru(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Lu(n)}var zu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(e){return e.replace(zu,Vu)}function Vu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Hu(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Uu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Wu(e){return Uu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Gu={302:`ENVMAP_MODE_REFRACTION`};function Ku(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Gu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var qu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ju(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:qu[e.combine]||`ENVMAP_BLENDING_NONE`}function Yu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Wu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ku(n),d=Ju(n),f=Au(n),p=ju(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Nu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Nu).join(`
`),g.length>0&&(g+=`
`)):(h=[Hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Nu).join(`
`),g=[Hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Du(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Tu(`linearToOutputTexel`,n.outputColorSpace),ku(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Nu).join(`
`)),o=Lu(o),o=Pu(o,n),o=Fu(o,n),s=Lu(s),s=Pu(s,n),s=Fu(s,n),o=Bu(o),s=Bu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=vu(i,i.VERTEX_SHADER,v),x=vu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=wu(i,b,`vertex`),n=wu(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _u(i,m),w=Mu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,yu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Xu=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qu(e),t.set(e,n)),n}},Qu=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function $u(e){return e===1030||e===37490||e===36285}function ed(e,t,n,r,i,a){let o=new xn,s=new Zu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Oc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?R.length-1:null,envMapSize:te?R[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&$u(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&qt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&qt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Oc[t];n=as.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Yu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function td(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function nd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function id(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||nd),r.length>1&&r.sort(t||rd),i.length>1&&i.sort(t||rd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ad(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new id,e.set(t,[i])):n>=r.length?(i=new id,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function od(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function sd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var cd=0;function ld(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ud(e){let t=new od,n=sd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new un,o=new un;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ld);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=cd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function dd(e){let t=new ud(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function fd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dd(e),t.set(n,[a])):r>=i.length?(a=new dd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var pd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,md=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hd=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],gd=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],_d=new un,vd=new U,yd=new U;function bd(e,t,n){let r=new Gi,i=new H,a=new H,o=new an,s=new ds,c=new fs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:pd,fragmentShader:md}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new Br;h.setAttribute(`position`,new Er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new q(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new sn(i.x,i.y,{format:ie,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ga(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new Lc(i.x),d.map.depthTexture=new _a(i.x,T)):(d.map=new sn(i.x,i.y),d.map.depthTexture=new ga(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),vd.setFromMatrixPosition(l.matrixWorld),e.position.copy(vd),yd.copy(e.position),yd.add(hd[t]),e.up.copy(gd[t]),e.lookAt(yd),e.updateMatrixWorld(),n.makeTranslation(-vd.x,-vd.y,-vd.z),_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new sn(i.x,i.y,{format:ie,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xd(e,t){function n(){let t=!1,n=new an,r=null,i=new an(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new an().fromArray(ne),ae=new an().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function Se(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function R(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function z(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:z,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Le}}function Sd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rt(`canvas`)}function D(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ye:qt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ee),F(e),ae(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},fe={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===te,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&_e(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=wc(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=wc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);me(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=I;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function Cd(e,t){function n(n,r=``){let i,a=qt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var wd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Td=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cs({vertexShader:wd,fragmentShader:Td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Ko(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ed,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new H,w=null,E=null,D=new $s;D.viewport=new an;let O=new $s;O.viewport=new an;let k=[D,O],j=new lc,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Bn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Bn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Bn,x[e]=t),t.getHandSpace()};function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?te:ee,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:F,type:b,depthTexture:new ga(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sn(f.framebufferWidth,f.framebufferHeight,{format:F,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,j,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new $s,o.layers.enable(n),o.viewport=new an,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new va,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new Ec;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Od=new un,kd=new W;kd.set(-1,0,0,0,1,0,0,0,1);function Ad(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,is(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Od.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(kd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function jd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Md=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nd=null;function Pd(){return Nd===null&&(Nd=new Mi(Md,16,16,ie,D),Nd.name=`DFG_LUT`,Nd.minFilter=_,Nd.magFilter=_,Nd.wrapS=f,Nd.wrapT=f,Nd.generateMipmaps=!1,Nd.needsUpdate=!0),Nd}var Fd=class{constructor(e={}){let{canvas:t=it(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,ne=null;this._outputColorSpace=qe;let ie=0,se=0,I=null,ce=-1,le=null,ue=new an,de=new an,fe=null,pe=new G(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new an(0,0,he,ge),xe=new an(0,0,he,ge),Se=!1,Ce=new Gi,we=new qi,Te=!1,Ee=!1,De=new un,Oe=new U,ke=new an,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,z,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,Je,Ye,Xe,Ze,Qe,$e,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),V(`WebGLRenderer: `+e.message),e}function rt(){Pe=new tl(L),Pe.init(),$e=new Cd(L,Pe),Fe=new Fc(L,Pe,e,$e),R=new xd(L,Pe),Fe.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ee=L.createFramebuffer(),te=L.createFramebuffer(),ne=L.createFramebuffer(),Ie=new il(L),z=new td,Le=new Sd(L,Pe,R,z,Fe,$e,Ie),Re=new el(N),ze=new Dc(L),tt=new Nc(L,ze),Be=new nl(L,ze,Ie,tt),Ve=new ol(L,Be,ze,tt,Ie),Xe=new al(L,Fe,Le),Ke=new Ic(z),He=new ed(N,Re,Pe,Fe,tt,Ke),Ue=new Ad(N,z),We=new ad,Ge=new fd(Pe),Ye=new Mc(N,Re,R,Ve,p,s),Je=new bd(N,Ve,Fe),nt=new jd(L,Ie,Fe,R),Ze=new Pc(L,Pe,Ie),Qe=new rl(L,Pe,Ie),Ie.programs=He.programs,N.capabilities=Fe,N.extensions=Pe,N.properties=z,N.renderLists=We,N.shadowMap=Je,N.state=R,N.info=Ie}m!==1009&&(M=new cl(m,t.width,t.height,o,r,i));let at=new Dd(N,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){at.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ye.dispose(),We.dispose(),Ge.dispose(),Le.dispose(),z.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),tt.dispose(),nt.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,_t),at.removeEventListener(`sessionend`,vt),yt.stop()};function st(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),P=!0}function ct(){ot(`WebGLRenderer: Context Restored.`),P=!1;let e=Ie.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;rt(),Ie.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),z.remove(e)}function pt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=ze.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Te===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),w=Ge.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),Te===!0&&Ke.setGlobalState(this.clippingPlanes,t),F!==null&&Je.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),w=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new Ec;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,at.setAnimationLoop(e),e===null?yt.stop():yt.start()},at.addEventListener(`sessionstart`,_t),at.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),w=Ge.get(e,j.length),w.init(t),w.state.textureUnits=Le.getTextureUnits(),j.push(w),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,et,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),S=We.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,N.sortObjects)}bt(e,t,0,N.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),N.sortObjects===!0&&S.sort(ve,ye),je=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,je&&Ye.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ke.beginShadows();let i=w.state.shadowsArray;if(Je.render(i,e,t),Te===!0&&Ke.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);je&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(S,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),je&&Ye.render(e),xt(S,e,t)}I!==null&&se===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),tt.resetDefaultState(),ce=-1,le=null,j.pop(),j.length>0?(w=j[j.length-1],Le.setTextureUnits(w.state.textureUnits),Te===!0&&Ke.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,F!==null&&F.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Ve.update(e),a=e.material;a.visible&&S.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,ke.z,s,t)}}else a.visible&&S.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Te===!0&&Ke.setGlobalState(N.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new sn(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(0xffffff,.5),N.clear(),je&&Ye.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Te===!0&&Ke.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(pe,me),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Ae);let r=z.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=He.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_u.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Ae),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=w.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;Ke.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?Dt(r,t,i,s,h):Et(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(R.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,Le),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,Le),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,Le));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Pd()),E){if(O.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&jt(k,D),a&&r.fog===!0&&Ue.refreshFogUniforms(k,a),Ue.refreshMaterialUniforms(k,r,_e,ge,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}_u.upload(L,Ot(v),k,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_u.upload(L,Ot(v),k,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,C),nt.bind(n,C)}}return C}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ie=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=ee),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Nt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lt(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,te),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ie=0,se=0,I=null,R.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}},Id={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Ld=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Rd=new nc(-1,1,1,-1,0,1),zd=new class extends Br{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},Bd=class{constructor(e){this._mesh=new q(zd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Vd=class extends Ld{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cs?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=as.clone(e.uniforms),this.material=new cs({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Hd=class extends Ld{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Ud=class extends Ld{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Wd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:D}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vd(Id),this.copyPass.material.blending=0,this.timer=new uc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Hd!==void 0&&(r instanceof Hd?n=!0:r instanceof Ud&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Gd=class extends Ld{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Kd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},qd=class e extends Ld{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(i,a,{type:D,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sn(i,a,{type:D,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sn(i,a,{type:D,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Kd;this.highPassUniforms=as.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cs({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=as.clone(Id.uniforms),this.blendMaterial=new cs({uniforms:this.copyUniforms,vertexShader:Id.vertexShader,fragmentShader:Id.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new vi,this._fsQuad=new Bd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new cs({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cs({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qd.BlurDirectionX=new H(1,0),qd.BlurDirectionY=new H(0,1);var Jd=e=>!!window.matchMedia?.(e).matches,Yd=Jd(`(hover: none) and (pointer: coarse)`),Xd=52,Zd=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,Qd=(e,t)=>`<path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,$d={fire:Zd(`<path d="M12 2c2.4 2.2 3.2 5 3.2 8v7H8.8v-7c0-3 .8-5.8 3.2-8zM8.8 19h6.4v3H8.8z"/>`),scope:Zd(`<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.3"/>${Qd(`M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6`,1.8)}`),jump:Zd(Qd(`M5 12l7-7 7 7M5 19l7-7 7 7`,2.4)),crouch:Zd(Qd(`M5 5l7 7 7-7M5 12l7 7 7-7`,2.4)),reload:Zd(Qd(`M19 10a7.3 7.3 0 0 0-13.2-2M5 14a7.3 7.3 0 0 0 13.2 2M5.4 3.5v4.8h4.8M18.6 20.5v-4.8h-4.8`,2.2))},ef=(e,t,n,r)=>`<div class="tbtn ${t}" data-b="${e}" aria-label="${n}">${r}</div>`,tf=class{constructor({force:e=!1,onFirstTouch:t=()=>{},onPause:n=()=>{},onMute:r=()=>{},onActive:i=()=>{}}={}){this.active=!1,this.mode=`hidden`,this.pointers=new Map,this.onActive=i;let a=this.root=document.createElement(`div`);a.id=`touch`,a.innerHTML=`
      <div class="zone look"></div><div class="zone move"></div>
      <div class="stick"><i></i></div>
      <div class="hint">DRAG TO MOVE<br><small>push fully forward to sprint</small></div>
      ${ef(`fire`,`fire lfire`,`Fire`,$d.fire)}${ef(`fire`,`fire rfire`,`Fire and look`,$d.fire)}
      ${ef(`aim`,`aim`,`Scope`,$d.scope)}${ef(`a`,`jump`,`Jump`,$d.jump)}
      ${ef(`b`,`crouch`,`Crouch or slide`,$d.crouch)}${ef(`x`,`reload`,`Reload`,$d.reload)}
      <div class="tbtn small mute" data-b="mute">♪</div>
      <div class="tbtn small pause" data-b="pause">II</div>`,document.body.appendChild(a);let o=document.createElement(`div`);o.id=`rotate`,o.innerHTML=`<div class="phone"></div><b>Turn your phone sideways</b><small>tap to play anyway</small>`,o.addEventListener(`click`,e=>{e.stopPropagation(),document.body.classList.add(`rotate-ok`)}),document.body.appendChild(o),this.stickEl=a.querySelector(`.stick`),this.knobEl=this.stickEl.firstChild,this.reset();let s=!1,c=()=>{this.activate(),s||(s=!0,t(Yd))};addEventListener(`touchstart`,c,{passive:!0}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&c()},!0),!Yd&&!e&&addEventListener(`keydown`,()=>this.deactivate()),document.addEventListener(`touchmove`,e=>{e.target.type!==`range`&&e.preventDefault()},{passive:!1});for(let e of[`gesturestart`,`dblclick`,`selectstart`])document.addEventListener(e,e=>e.preventDefault());let l={pause:n,mute:r};a.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.activate();let t=e.target.closest(`.tbtn`),n=t?.dataset.b;if(n&&l[n])return;let r={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,role:n||(e.target.classList.contains(`move`)?`move`:`look`),el:t};if(r.looks=r.role===`look`||r.role===`aim`||!!t?.classList.contains(`rfire`),r.role===`move`){if(this.stickId!==null)return;this.stickId=e.pointerId,this.stickEl.style.left=`${e.clientX}px`,this.stickEl.style.top=`${e.clientY}px`,this.stickEl.classList.add(`on`),a.classList.add(`used`)}else n&&(t.classList.add(`down`),n===`aim`?this.ads=!this.ads:this.tapped.add(n),this.paint());this.pointers.set(e.pointerId,r)}),addEventListener(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;t.x=e.clientX,t.y=e.clientY,t.role===`move`?this.drag(t):t.looks&&(this.dx+=n,this.dy+=r)});let u=e=>{let t=this.pointers.get(e.pointerId);t&&(this.pointers.delete(e.pointerId),t.el?.classList.remove(`down`),t.role===`move`&&this.releaseStick())};addEventListener(`pointerup`,u),addEventListener(`pointercancel`,u);for(let[e,t]of Object.entries(l))a.querySelector(`[data-b="${e}"]`).addEventListener(`click`,e=>{e.stopPropagation(),t()});(e||Yd||Jd(`(pointer: coarse)`))&&this.activate()}drag(e){let t=e.x-e.ox,n=e.y-e.oy,r=Math.hypot(t,n);r>Xd&&(t*=Xd/r,n*=Xd/r),this.knobEl.style.transform=`translate(${t}px, ${n}px)`;let i=t/Xd,a=n/Xd,o=Math.hypot(i,a),s=o<.14?0:(o-.14)/.86/o;this.x=i*s,this.y=a*s,this.sprint=-a>(this.sprint?.78:.93),this.stickEl.classList.toggle(`sprint`,this.sprint)}releaseStick(){this.stickId=null,this.x=this.y=0,this.sprint=!1,this.stickEl.classList.remove(`on`,`sprint`),this.knobEl.style.transform=``}activate(){this.active||(this.active=!0,document.body.classList.add(`touching`),this.root.classList.add(`on`),this.onActive(!0))}deactivate(){this.active&&(this.active=!1,this.reset(),document.body.classList.remove(`touching`),this.root.classList.remove(`on`),this.onActive(!1))}setMode(e){this.mode=e,this.root.dataset.mode=e;let t=this.root.querySelector(`.pause`);t.textContent=e===`paused`?`▶`:`II`,t.setAttribute(`aria-label`,e===`paused`?`Resume`:`Pause`)}reset(){for(let e of this.pointers?.values()||[])e.el?.classList.remove(`down`);this.pointers.clear(),this.tapped=new Set,this.dx=this.dy=0,this.ads=!1,this.releaseStick(),this.paint()}paint(){(this.aimEl||=this.root.querySelector(`.aim`)).classList.toggle(`lit`,this.ads)}held(e){for(let t of this.pointers.values())if(t.role===e)return!0;return!1}endFrame(){this.tapped.clear(),this.dx=this.dy=0}},nf={uniforms:{tDiffuse:{value:null},time:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float time; varying vec2 vUv;
    void main(){
      vec2 q = vUv - 0.5;
      float edge = dot(q, q);
      // chromatic fringe that only shows towards the corners; the centre stays sharp
      vec2 ca = q * max(edge - 0.06, 0.0) * 0.016;
      vec3 hdr = texture2D(tDiffuse, vUv).rgb;
      hdr.r = texture2D(tDiffuse, vUv - ca).r;
      hdr.b = texture2D(tDiffuse, vUv + ca).b;
      gl_FragColor = vec4(hdr, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // split tone: teal in the shadows, amber in the highlights
      c += vec3(-0.026, 0.006, 0.030) * (1.0 - smoothstep(0.0, 0.55, l)) * smoothstep(0.0, 0.09, l);
      c *= mix(vec3(1.0), vec3(1.05, 1.0, 0.925), smoothstep(0.35, 0.95, l));
      // contrast curve with a lifted toe, so shadows deepen without crushing
      vec3 s = c * c * (3.0 - 2.0 * c);
      c = mix(c, s, 0.24);
      c += 0.014 * (1.0 - smoothstep(0.0, 0.3, c));
      l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.04);
      c *= 1.0 - smoothstep(0.16, 0.7, edge * 1.35) * 0.5;
      // film grain, strongest in the mid tones
      float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.31) * 113.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      c += g * (0.034 - 0.018 * l);
      gl_FragColor.rgb = c;
    }`},rf=50,af=57,of=1.5,sf=1.5,cf=.5,lf=8,uf=15,df=3,ff=512,pf=/swiftshader|llvmpipe|software|microsoft basic/i;function mf(e){let t=Math.min(.8,e),n=Math.min(1,e),r={ratio:e,shadow:2048,shadowEvery:1,samples:4,bloom:!0,bloomScale:1,post:!0,fires:1/0,density:1,aniso:8},i={...r,ratio:Math.max(t,Math.min(1,e*.7)),shadow:1024,shadowEvery:2,samples:0,bloom:!1,fires:2,density:.6,aniso:1},a=[r],o=e=>a.push({...a[a.length-1],...e});o({shadowEvery:2}),o({bloomScale:.5});for(let t=e;t>n;)o({ratio:t=Math.max(n,t-.25)});return o({samples:2}),o({samples:0}),o({shadow:1024}),o({bloom:!1}),n>t&&o({ratio:t}),o({post:!1}),{auto:a,high:[r],low:[i]}}function hf(e,t){let n=e=>Math.max(0,t.findIndex(e)),r=Yd?n(e=>e.ratio<=1&&e.shadowEvery>1):0;try{let{hardwareConcurrency:e,deviceMemory:t}=navigator;(e<=4||t<=4)&&(r=Math.max(r,1))}catch{}try{let t=e.getContext(),i=t.getExtension(`WEBGL_debug_renderer_info`);pf.test(String(t.getParameter(i?i.UNMASKED_RENDERER_WEBGL:t.RENDERER)))&&(r=n(e=>!e.bloom))}catch{}return r}var gf=class{onTier=()=>{};constructor(e,{guess:t=!0}={}){let n=this.renderer=new Fd({canvas:e,antialias:!1,powerPreference:`high-performance`});this.maxRatio=this.ratio=Math.min(devicePixelRatio,Yd?1.25:1.5),this.tiers=mf(this.maxRatio),this.quality=`auto`,this.level=0,n.setPixelRatio(this.ratio),n.setSize(innerWidth,innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.toneMapping=4,n.toneMappingExposure=1.12,n.outputColorSpace=qe,n.info.autoReset=!1,this.post=!0,this.shadowDirty=!0,this.shadowAge=0,this.eye=new U,this.startLevel=t?hf(n,this.tiers.auto):0,this.climbs=0,this.banned=new Set,this.probation=!1,this.sinceClimb=0,this.forced=!1,this.refresh=null,this.fps=null,this.deltas=new Float32Array(ff),this.restart(sf),e.addEventListener(`webglcontextrestored`,()=>this.invalidateShadows()),document.addEventListener(`visibilitychange`,()=>this.restart(sf))}get tier(){return this.tiers[this.quality][this.level]}setup(e,t,n,r){Object.assign(this,{scene:e,camera:t,viewScene:n,viewCamera:r});let i=new sn(1,1,{type:D,samples:4}),a=this.composer=new Wd(this.renderer,i);a.addPass(new Gd(e,t)),this.viewPass=new Gd(n,r),this.viewPass.clear=!1,this.viewPass.clearDepth=!0,a.addPass(this.viewPass),this.bloom=new qd(new H(256,256),.4,.22,1.35),this.bloomScale=1;let o=this.bloom.setSize.bind(this.bloom);this.bloom.setSize=(e,t)=>{let n=this.bloomScale;n===1?o(e,t):o(Math.max(1,Math.round(e*n)),Math.max(1,Math.round(t*n)))},a.addPass(this.bloom),this.grade=new Vd(nf),this.grade.needsSwap=!1,a.addPass(this.grade),this.resize()}setQuality(e){this.quality=Object.hasOwn(this.tiers,e)?e:`auto`,this.level=this.quality===`auto`?this.startLevel:0,this.forced=!1,this.probation=!1,this.apply()}setLevel(e){return this.quality===`auto`&&(this.level=Math.max(0,Math.min(this.tiers.auto.length-1,e|0)),this.forced=!0,this.probation=!1,this.apply(),!0)}apply(){let e=this.tier;this.ratio=e.ratio,this.post=e.post,this.bloom.enabled=e.bloom,this.bloomScale=e.bloomScale;for(let t of[this.composer.renderTarget1,this.composer.renderTarget2])t.samples!==e.samples&&(t.samples=e.samples,t.dispose());this.onTier(e),this.resize(),this.invalidateShadows(),this.restart(sf)}resize(){let e=innerWidth,t=innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.ratio),this.composer.setSize(e,t);for(let n of[this.camera,this.viewCamera])n.aspect=e/t,n.updateProjectionMatrix()}invalidateShadows(){this.shadowDirty=!0}restart(e){this.frames=0,this.elapsed=0,this.slow=0,this.headroom=0,this.settle=e}hold(){this.restart(Math.max(this.settle,sf))}adapt(e){if(this.quality!==`auto`||this.forced)return;if(e>=cf){this.restart(Math.max(this.settle,.5));return}if(this.settle>0){this.settle-=e;return}if(this.sinceClimb+=e,this.frames<ff&&(this.deltas[this.frames]=e),this.frames++,this.elapsed+=e,this.elapsed<of)return;let t=this.elapsed,n=Math.min(this.frames,ff),r=this.deltas.subarray(0,n).sort()[n>>1];this.fps=this.frames/t,this.frames=0,this.elapsed=0,1/r>49&&(this.refresh=Math.max(this.refresh||0,1/r));let i=this.refresh||60;this.fps<Math.min(rf,i*.9)?(this.headroom=0,++this.slow>=2&&this.level<this.tiers.auto.length-1&&this.stepDown()):(this.slow=0,this.headroom=this.fps>=Math.min(af,i*.95)?this.headroom+t:0,this.headroom>=lf&&this.level>0&&this.climbs<df&&!this.banned.has(this.level-1)&&this.stepUp())}stepDown(){this.probation&&this.sinceClimb<uf&&this.banned.add(this.level),this.probation=!1,this.level++,this.apply()}stepUp(){this.level--,this.climbs++,this.probation=!0,this.sinceClimb=0,this.apply()}perf(){let{ratio:e,maxRatio:t,post:n,quality:r,level:i,fps:a}=this,{shadow:o,shadowEvery:s,samples:c,bloom:l,bloomScale:u}=this.tier,{render:d,memory:f}=this.renderer.info;return{ratio:e,maxRatio:t,post:n,quality:r,level:i,fps:a,shadow:o,shadowEvery:s,samples:c,bloom:l,bloomScale:u,auto:{levels:this.tiers.auto.length,startLevel:this.startLevel,climbs:this.climbs,maxClimbs:df,banned:[...this.banned],probation:this.probation&&this.sinceClimb<uf,headroom:this.headroom,refresh:this.refresh,forced:this.forced},render:d,memory:f}}render(e,t){if(this.renderer.info.reset(),this.scheduleShadows(),this.override)this.renderer.render(this.scene,this.override);else if(this.post)this.viewPass.enabled=t,this.grade.uniforms.time.value=e%10,this.composer.render();else{let e=this.renderer;e.render(this.scene,this.camera),t&&(e.autoClear=!1,e.clearDepth(),e.render(this.viewScene,this.viewCamera),e.autoClear=!0)}}scheduleShadows(){let e=this.eye.distanceToSquared(this.camera.position)>9;this.eye.copy(this.camera.position),this.shadowAge++,!this.shadowDirty&&!e&&this.shadowAge<this.tier.shadowEvery||(this.renderer.shadowMap.needsUpdate=!0,this.shadowDirty=!1,this.shadowAge=0)}};function _f(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Br;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=vf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=vf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function vf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Er(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var yf=new U;function bf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;yf.copy(t),yf[r]=0,yf.normalize();let l=.5*o/(o+s),u=1-yf.angleTo(e)/c;return Math.sign(yf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var xf=class e extends ya{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=bf(m,c,`z`,`y`,i,n),f[a+1]=1-bf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-bf(m,c,`z`,`y`,i,n),f[a+1]=1-bf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-bf(m,c,`x`,`z`,i,e),f[a+1]=bf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-bf(m,c,`x`,`z`,i,e),f[a+1]=1-bf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-bf(m,c,`x`,`y`,i,e),f[a+1]=1-bf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=bf(m,c,`x`,`y`,i,e),f[a+1]=1-bf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Sf(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+n()*(t-e),n.int=(e,t)=>Math.floor(n.range(e,t+1)),n.pick=e=>e[Math.floor(n()*e.length)],n}var Cf=Math.PI*2,wf=(e,t,n)=>e<t?t:e>n?n:e,Tf=(e,t,n)=>e+(t-e)*n,Ef=(e,t,n,r)=>Tf(e,t,1-Math.exp(-n*r)),X=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),Df=e=>e[Math.random()*e.length|0];function Of(e,t){let n=0;for(let r=0,i=e.length;r<i;r++){let i=e[r];t(i)&&(e[n++]=i)}return e.length!==n&&(e.length=n),e}function kf(e,t,n,r){return e+(((t-e+Math.PI)%Cf+Cf)%Cf-Math.PI)*(1-Math.exp(-n*r))}function Af(e,t,n,r){let i=n.x-e.x,a=n.y-e.y,o=n.z-e.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-s*s;if(c>r*r)return 1/0;let l=Math.sqrt(r*r-c),u=s-l;return u>=0?u:s+l>=0?0:1/0}var jf=new un,Mf=new Bt,Nf=new bn,Pf=new U,Ff=new U;function If(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=o,c=o){return Mf.setFromEuler(Nf.set(r,i,a)),jf.compose(Pf.set(e,t,n),Mf,Ff.set(o,s,c))}var Lf=new G,Rf=class{constructor(){this.parts=new Map}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1,l=c,u=c,d=0xffffff){let f=t.index?t.toNonIndexed():t.clone();f.applyMatrix4(If(n,r,i,a,o,s,c,l,u));for(let e of Object.keys(f.attributes))[`position`,`normal`,`uv`].includes(e)||f.deleteAttribute(e);let p=f.attributes.position.count,m=new Float32Array(p*3);Lf.set(d);for(let e=0;e<p;e++)Lf.toArray(m,e*3);return f.setAttribute(`color`,new Er(m,3)),f.userData={big:Vf(t,c,l,u,e.userData.noShadow?.8:1.5)},this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(f),this}box(e,t,n,r,i,a,o,s={}){let{rx:c=0,ry:l=0,rz:u=0,tint:d=0xffffff,uv:f=.25}=s;return this.add(e,Hf(t,n,r,f,i+o,a),i,a,o,c,l,u,1,1,1,d)}build(e=new Rn,{cast:t=!0,receive:n=!0,lod:r=!1}={}){for(let[i,a]of this.parts){r&&a.sort((e,t)=>!!t.userData.big-!!e.userData.big);let o=new q(_f(a,!1),i);r&&(o.userData.farCount=a.reduce((e,t)=>e+(t.userData.big?t.attributes.position.count:0),0)),o.geometry.computeBoundingBox(),o.castShadow=t&&!i.userData.noShadow&&o.geometry.boundingBox.max.y>.2,o.receiveShadow=n,e.add(o)}return this.parts.clear(),e}};function zf(e){e.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1}),e.updateMatrixWorld(!0)}var Bf=new U;function Vf(e,t,n,r,i){e.boundingBox||e.computeBoundingBox();let a=e.boundingBox.getSize(Bf),[o,s]=[a.x*Math.abs(t),a.y*Math.abs(n),a.z*Math.abs(r)].sort((e,t)=>t-e);return o>=i&&s>=(i<1?.05:.2)}function Hf(e,t,n,r=.25,i=0,a=0){let o=new ya(e,t,n),s=o.attributes.uv,c=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;s.setXY(n,s.getX(n)*c[e][0]*r+i*r,s.getY(n)*c[e][1]*r+a*r)}return o}var Z=(e,t,n,r=.05,i=2)=>new xf(e,t,n,i,Math.min(r,e/2.01,t/2.01,n/2.01)),Uf=(e,t,n,r=12,i=!1)=>new Sa(e,t,n,r,1,i),Wf=(e,t=14,n=10)=>new Xo(e,t,n),Gf=(e,t,n=8)=>new ba(e,t,3,n),Kf=(e,t,n=8,r=32)=>new Qo(e,t,n,r);function Q(e,t,n,r,i,a=i,o){let s=new U(...n),c=new U(...r),l=c.clone().sub(s),u=l.length(),d=new Bt().setFromUnitVectors(new U(0,1,0),l.normalize()),f=new bn().setFromQuaternion(d),p=s.add(c).multiplyScalar(.5);e.add(t,Uf(a,i,u,10),p.x,p.y,p.z,f.x,f.y,f.z,1,1,1,o)}var qf=new Map;function Jf(e,t,n,r,i){let a=new Rn;a.position.set(t,n,r);let o=new Rf;i(o),o.build(a);for(let e of a.children)e.castShadow&&=!e.material.isMeshBasicMaterial;return e.add(a),a}function Yf(){let e=new Ko(.34,.45,20,20),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)/.17,r=t.getY(e)/.225;t.setZ(e,.175-n*n*.11-r*r*.055)}return e.computeVertexNormals(),e}function Xf(e,t,n,r=1,i=1,a=.04){let o=Z(e,t,n,a),s=o.attributes.position;for(let e=0;e<s.count;e++){let n=r+(i-r)*(s.getY(e)/t+.5);s.setX(e,s.getX(e)*n),s.setZ(e,s.getZ(e)*(.5+n*.5))}return o.computeVertexNormals(),o}var Zf=(e,t)=>new Xo(e,18,10,0,Math.PI*2,0,Math.PI*t);function Qf(e,t){let n=t===`elite`,r=n||t===`sentinel`,i=t===`phase`,a=n?e.eliteArmor:r?e.sentinelArmor:i?e.phaseArmor:e.armor,o=e.gunmetal,s=e.darkMetal,c=i?e.phaseGlow:e.robotRed,l=r?1.18:1,u=r?1.22:1,d=new Rn,f={};for(let[t,n]of[[`legL`,1],[`legR`,-1]]){let r=Jf(d,n*.17,1.05,0,e=>{e.add(s,Wf(.11),0,0,0),Q(e,s,[0,0,0],[n*.03,-.5,.06],.08*u),e.add(a,Xf(.23*u,.4,.24*u,.7,1.04,.08),n*.025,-.23,.04,-.12,0,n*.05),e.add(o,Xf(.13*u,.27,.06,.7,1,.025),n*.025,-.23,.04+.11*u,-.12,0,n*.05),e.add(c,Z(.012,.2,.014,.004,1),n*(.025+.108*u),-.21,.045,-.12,0,n*.08)}),i=Jf(r,n*.03,-.5,.06,t=>{t.add(s,Wf(.09*u),0,0,0),t.add(o,Xf(.13*u,.17,.1,.65,1,.04),0,.01,.085*u,-.1,0,0),Q(t,s,[0,0,0],[0,-.47,-.07],.065*u),t.add(a,Xf(.2*u,.36,.21*u,.65,1,.075),0,-.23,-.025,.14,0,0),t.add(o,Xf(.13*u,.22,.12*u,.7,1,.05),0,-.18,-.12,.14,0,0),t.add(c,Z(.012,.19,.012,.004,1),0,-.25,-.025+.099*u,.14,0,0),Q(t,e.chrome,[0,-.28,-.14],[0,-.47,-.12],.022),t.add(a,Xf(.2*u,.11,.33,1.05,.75,.035),0,-.495,.03),t.add(s,Z(.22*u,.04,.35,.012,1),0,-.545,.03)});f[t]=r,f[t+`Knee`]=i}let p=Jf(d,0,1.05,0,t=>{t.add(s,Z(.36*l,.17,.24,.07),0,.01,0),t.add(a,Xf(.19*l,.18,.08,.5,1,.03),0,-.025,.12,.18,0,0);for(let e of[-1,1])t.add(a,Xf(.1,.19,.24,1.1,.8,.035),e*.215*l,-.01,0,0,0,e*.22);t.add(s,Uf(.14*l,.12*l,.28,12),0,.2,-.01,0,0,0,1,1,.75);for(let e=0;e<3;e++)t.add(o,Xf((.23+e*.035)*l,.068,.2,.9,1.04,.022),0,.125+e*.075,.025);t.add(o,Xf(.64*l,.44,.32,.6,1,.1),0,.53,-.015);for(let n of[-1,1])t.add(a,Xf(.29*l,.22,.1,.74,1.04,.045),n*.157*l,.6,.13,-.06,n*.24,n*.1),t.add(a,Xf(.17*l,.12,.08,.75,1,.03),n*.135*l,.405,.115,.08,n*.24,n*.3),t.add(c,Z(.17*l,.012,.012,.004,1),n*.18*l,.482,.168,-.06,n*.24,n*.3),t.add(a,Xf(.25*l,.1,.22,1.05,.7,.035),n*.185*l,.755,-.025,0,0,-n*.3),Q(t,e.chrome,[n*.11,.05,-.07],[n*.2*l,.36,-.09],.026);t.add(s,Uf(.105,.105,.07,20),0,.53,.15,Math.PI/2,0,0),t.add(e.chrome,Kf(.088,.019,8,24),0,.53,.192),t.add(c,Wf(.076),0,.53,.183,0,0,0,1,1,.5),t.add(a,Xf(.42*l,.38,.13,.7,1,.05),0,.51,-.19);for(let e=0;e<3;e++)t.add(c,Z(.22,.016,.01,.004,1),0,.44+e*.075,-.258);if(t.add(s,Uf(.085,.11,.2,12),0,.77,0),r){for(let n of[-1,1]){t.add(o,Z(.24,.27,.34,.06),n*.37,.93,-.13,0,0,-n*.3);for(let r=0;r<3;r++)t.add(e.chrome,Uf(0,.035,.3-r*.05,6),n*(.38+r*.075),1.15-r*.06,-.15,0,0,-n*.5);t.add(c,Uf(.045,.045,.04,10),n*.37,.93,.045,Math.PI/2,0,0),t.add(a,Xf(.12,.2,.12,1,.6,.03),n*.2,.86,-.11,0,0,-n*.12)}t.add(s,Uf(.11,.11,.54,12),0,.72,-.28,0,0,Math.PI/2),t.add(a,Xf(.3,.1,.09,.7,1,.03),0,.31,.12)}});if(f.torso=p,i){let t=new Rf,n=e.violetGlow;for(let[e,r,i,a,o]of[[.56,.86,-.12,.17,.03],[-.6,.76,-.05,.12,.025],[.5,.28,-.1,.1,.02],[-.47,.34,.02,.19,.022],[.3,1.38,-.15,.13,.025],[-.34,1.22,-.1,.07,.05],[.66,.6,.02,.05,.05]])t.add(e>0?n:c,Z(a,o,.03,.006,1),e,r,i);for(let e of[-1,1])t.add(n,Z(.014,.3,.014,.004,1),e*.285,.55,.14,0,0,-e*.28),t.add(n,Z(.19,.016,.014,.004,1),e*.17,.725,.165,0,e*.2,e*.14);t.add(n,Kf(.28,.012,6,40),0,1.06,-.19,.12,0,0),t.build(p)}f.head=Jf(p,0,.99,.045,t=>{t.add(s,Wf(.15,20,16),0,.015,-.025,0,0,0,.98,1.28,1.05),t.add(a,Zf(.162,.4),0,.045,-.035,-.45,0,0,1,1.2,1.08),t.add(i?e.phaseFace:e.robotFace,Yf(),0,0,.025);for(let e of[-1,1])t.add(s,Uf(.055,.055,.05,10),e*.152,0,-.03,0,0,Math.PI/2),t.add(a,Z(.025,.24,.07,.01,1),e*.173,.11,-.05,-.25,0,-e*.15);r&&t.add(o,Xf(.035,.13,.2,1,.5,.012),0,.24,-.05,-.2,0,0)}),f.head.scale.setScalar(r?1.28:1.34);for(let[e,t]of[[`armL`,1],[`armR`,-1]])f[e]=Jf(p,t*.4,.63,0,e=>{e.add(s,Wf(.11),0,-.02,0);let n=r?1.22:1;e.add(a,Zf(.18*n,.55),t*.05*n,.015,0,0,0,-t*.42,1.08,.92,1.12),e.add(o,Zf(.162*n,.55),t*.085*n,-.055,0,0,0,-t*.72,1.06,.9,1.1),e.add(c,Z(.11*n,.012,.012,.004,1),t*.075*n,.045,.196*n,-.2,0,-t*.42);let i=[t*.1,-.33,-.03];Q(e,s,[0,-.02,0],i,.062*u),e.add(o,Xf(.13*u,.2,.14*u,.8,1,.05),t*.062,-.21,-.018,0,0,t*.31),e.add(s,Wf(.078*u),...i);let l=t<0?[.15,-.34,.3]:[-.28,-.26,.5];Q(e,s,i,l,.05);let d=e=>i.map((t,n)=>t+(l[n]-t)*e);if(Q(e,a,d(.12),d(.86),.082*u,.098*u),Q(e,s,d(.86),d(.93),.07*u),Q(e,c,d(.74),d(.77),.101*u),e.add(a,Z(.115,.115,.125,.035),...l),t<0){let t=r?1.4:1;e.add(s,Z(.13*t,.15*t,.62,.04),.19,-.28,.45),e.add(o,Z(.15*t,.05,.4,.02,1),.19,-.19-(t-1)*.06,.45),e.add(s,Uf(.04*t,.04*t,.3,10),.19,-.275,.88,Math.PI/2,0,0);for(let n=0;n<3;n++)e.add(c,Kf(.047*t,.009,6,16),.19,-.275,.8+n*.08);e.add(c,Z(.138*t,.016,.34,.004,1),.19,-.28,.44)}});d.traverse(e=>{e.isMesh&&(e.matrixAutoUpdate=!1)}),d.userData.names=Object.keys(f);for(let[e,t]of Object.entries(f))t.name=e;return d}function $f(e,t){qf.has(t)||qf.set(t,Qf(e,t));let n=qf.get(t).clone(!0),r=Object.fromEntries(qf.get(t).userData.names.map(e=>[e,n.getObjectByName(e)]));return t===`sentinel`&&n.scale.setScalar(1.42),{root:n,parts:r,muzzle:new U(-.21,1.4,1.03)}}function ep(e,t,n,r){let i=e.parts,a=Math.sin(t);i.legL.rotation.x=a*.6*n,i.legR.rotation.x=-a*.6*n,i.legLKnee.rotation.x=Math.max(0,-Math.cos(t))*.9*n,i.legRKnee.rotation.x=Math.max(0,Math.cos(t))*.9*n,i.torso.position.y=1.05+Math.abs(Math.cos(t))*.045*n+Math.sin(r*2)*.008,i.torso.rotation.y=a*.09*n,i.torso.rotation.x=.07*n}var tp=1,np=class{constructor(e,t,n,r=.4){this.id=tp++,this.kind=e,this.team=t,this.pos=new U,this.vel=new U,this.yaw=0,this.maxHp=this.hp=n,this.radius=r,this.vy=0,this.path=[],this.pathT=0}get alive(){return this.hp>0}serialize(){return{id:this.id,kind:this.kind,team:this.team,hp:this.hp,yaw:this.yaw,pos:this.pos.toArray(),vel:this.vel.toArray()}}navigate(e,t,n,r,i=.8){this.pathT-=r;let a=t?Math.hypot(t.x-this.pos.x,t.z-this.pos.z):0,o=0,s=0;if(t&&a>.35){for(this.pathT<=0&&(this.pathT=i*(.8+Math.random()*.4),this.path=e.nav.path(this.pos,t));this.path.length&&Math.hypot(this.path[0].x-this.pos.x,this.path[0].z-this.pos.z)<.55;)this.path.shift();let r=this.path[0]||t,c=r.x-this.pos.x,l=r.z-this.pos.z,u=Math.hypot(c,l)||1,d=Math.min(n,a*4);o=c/u*d,s=l/u*d}return this.move(e,o,s,r),a}move(e,t,n,r,i=9){let a=1-Math.exp(-i*r);this.vel.x+=(t-this.vel.x)*a,this.vel.z+=(n-this.vel.z)*a,this.pos.x+=this.vel.x*r,this.pos.z+=this.vel.z*r,e.world.collision.resolve(this.pos,this.radius),this.vy-=16*r,this.pos.y+=this.vy*r;let o=e.world.collision.floorAt(this.pos.x,this.pos.z,this.pos.y,this.radius);this.pos.y<=o&&(this.pos.y=o,this.vy=0)}separate(e,t){for(let n of e)this.separateFrom(n,t)}separateFrom(e,t){if(e===this||!e.alive)return;let n=this.pos.x-e.pos.x,r=this.pos.z-e.pos.z,i=Math.hypot(n,r),a=this.radius+e.radius+.15;if(i<a&&i>1e-4){let e=wf((a-i)*t*6,0,.2);this.pos.x+=n/i*e,this.pos.z+=r/i*e}}},rp=new U(0,1,0),ip=[`armL`,`armR`,`legL`,`legR`,`legLKnee`,`legRKnee`,`torso`,`head`],ap=1.5,op=new Bt,sp=new Bt,cp=new U,lp=class{constructor(e,t,n,r){if(this.root=e.model.root,this.parts=e.model.parts,this.heavy=!!e.T.heavy,this.scale=e.T.scale,this.pos=e.pos.clone(),this.dir=new U(t.x,0,t.z),this.dir.lengthSq()<1e-4&&this.dir.set(Math.sin(e.yaw),0,Math.cos(e.yaw)).negate(),this.dir.normalize(),this.axis=new U().crossVectors(rp,this.dir).normalize(),this.base=new Bt().setFromAxisAngle(rp,e.yaw),this.root.scale.setScalar(this.scale),this.angle=.06,this.spin=this.heavy?.7:n?2.8:1.8,this.twist=0,this.twistV=X(-2.2,2.2),this.vel=this.dir.clone().multiplyScalar(this.heavy?.5:X(1.4,2.6)).add(e.vel.clone().setY(0).multiplyScalar(.4)),this.age=0,this.landed=!1,this.life=this.heavy?1.9:X(1.7,2.3),this.flail=ip.map(e=>({part:this.parts[e],x:e.includes(`Knee`)?X(.4,1.5):e===`torso`?X(-.35,.2):X(-1.3,1.3),z:e===`torso`?0:X(-.5,.5)})),n&&!this.heavy&&Math.random()<.65){this.root.updateMatrixWorld(!0);let e=this.parts.head.getWorldPosition(new U).addScaledVector(this.dir,-.2);r.fx.shatter([this.parts.head],e,this.dir),this.noHead=!0}this.apply()}apply(){let e=op.setFromAxisAngle(this.axis,this.angle),t=sp.setFromAxisAngle(rp,this.twist);this.root.quaternion.copy(e).multiply(t).multiply(this.base),this.root.position.set(this.pos.x,this.pos.y+Math.sin(this.angle)*.24*this.scale,this.pos.z)}update(e,t){if(this.age+=t,(!this.landed||this.angle<ap)&&(this.spin+=(1.5+Math.sin(this.angle)*9)*t,this.angle+=this.spin*t,this.angle>=ap)){if(this.angle=ap,!this.landed){this.landed=!0;let t=this.pos.clone().addScaledVector(this.dir,1.2*this.scale).setY(this.pos.y+.15);e.fx.dust(t,rp,9),e.fx.sparks(t,rp,[5,2.2,.6],12,4,.07),e.fx.chunk(t,rp,5,1.5)}this.spin=this.spin>1.2?-this.spin*.22:0}let n=Math.exp(-(this.landed?6:1.2)*t);this.vel.multiplyScalar(n),this.pos.addScaledVector(this.vel,t),e.world.collision.resolve(this.pos,.3),this.landed||(this.twist+=this.twistV*t);let r=e.world.collision.floorAt(this.pos.x,this.pos.z,this.pos.y,.3);this.pos.y=Math.max(r,this.pos.y-3*t);let i=1-Math.exp(-5*t);for(let e of this.flail)this.noHead&&e.part===this.parts.head||(e.part.rotation.x+=(e.x-e.part.rotation.x)*i,e.part.rotation.z+=(e.z-e.part.rotation.z)*i);return!this.landed&&Math.random()<t*14&&e.fx.sparks(this.root.localToWorld(cp.set(0,1.4,0)),rp,[.7,2,5],4,3,.05),this.apply(),this.age<this.life||(this.shatter(e),!1)}shatter(e){let t=this.parts;this.root.updateMatrixWorld(!0);let n=t.torso.localToWorld(new U(0,.4,0));n.y-=.3;let r=[t.armL,t.armR,t.legLKnee,t.legRKnee,t.legL,t.legR,t.torso];this.noHead||r.unshift(t.head),e.fx.shatter(r,n,new U(0,.3,0)),this.remove(e),e.fx.explosion(n,this.heavy?1.8:.5),e.audio.play(`explosion`,this.pos,this.heavy?1.2:.4)}remove(e){e.scene.remove(this.root)}},$={minX:-49,maxX:49,minZ:-257,maxZ:49},up={x:0,z:-230},dp={minZ:-129,maxZ:-117,crossings:[[-36,-30],[-7,7],[30,36]]},fp=[$.minX,...dp.crossings.flat(),$.maxX].reduce((e,t,n,r)=>n%2?e:[...e,[t,r[n+1]]],[]),pp={time:10,damage:1.6,interval:.67,recoil:.7,dropChance:.12},mp=null;function hp(){if(mp)return mp;let e=(e,t,n,r=1)=>new vi({color:new G(e,t,n),transparent:r<1,opacity:r,blending:r<1?2:1,depthWrite:r>=1});return mp={core:new Xo(.1,16,12),shell:new Xo(.31,24,18),wire:Kf(.31,.007,5,48),orbit:Kf(.48,.018,6,56),halo:new qo(.5,.62,40),arrow:new Sa(.012,.012,.3,6).translate(0,.15,0),tip:new Ca(.04,.09,8).translate(0,.32,0),bead:new Xo(.045,10,8),white:e(3.2,4.2,4.6),cyan:e(.2,2.1,2.8),violet:e(1.5,.35,3),glass:e(.1,.38,.8,.34),floor:new vi({color:new G(.3,1.5,2.4),transparent:!0,opacity:.6,blending:2,depthWrite:!1,side:2})}}function gp(e){let t=hp(),n=new Rn,r=new Rn,i=(e,t,n,r=0,i=0)=>{let a=new q(t,n);return a.rotation.set(r,i,0),e.add(a),a};i(r,t.core,t.white),i(r,t.shell,t.glass),i(r,t.wire,t.cyan,Math.PI/2),i(r,t.wire,t.violet),i(r,t.wire,t.violet,0,Math.PI/2);let a=new Rn;i(a,t.arrow,t.white),i(a,t.tip,t.white),r.add(a);let o=new Rn;i(o,t.orbit,t.cyan,Math.PI/2),i(o,t.bead,t.white).position.set(.48,0,0);let s=new di(new Zr({map:e,color:new G(.55,.6,2),blending:2,depthWrite:!1,transparent:!0,opacity:.75}));s.scale.setScalar(1.7);let c=new Rn;c.add(r,o,s);let l=i(n,t.halo,t.floor,-Math.PI/2);return n.add(c),{root:n,body:c,orb:r,orbit:o,vector:a,floor:l,aura:s}}function _p(e,t,n){e.body.position.y=n+Math.sin(t*2.6)*.1,e.orb.rotation.y=t*2.2,e.vector.rotation.set(.75+Math.sin(t*1.9)*.55,t*3.1,0),e.orbit.rotation.set(.5,t*1.3,.45+Math.sin(t)*.25),e.floor.position.y=.05,e.floor.scale.setScalar(1+Math.sin(t*5)*.12),e.aura.scale.setScalar(1.6+Math.sin(t*7)*.2)}var vp=class{constructor(e,t,n=.75){this.scene=e,this.material=new vi({color:new G(.18,.85,1.5),transparent:!0,opacity:.5,blending:2,depthWrite:!1}),this.root=t.clone(!0),this.root.traverse(e=>{e.isMesh&&(e.material=this.material,e.castShadow=!1,e.receiveShadow=!1)}),this.base=this.root.position.clone(),this.scale=this.root.scale.clone(),this.life=this.max=n,this.hold=!1,e.add(this.root)}update(e,t){this.hold||(this.life-=e);let n=Math.max(0,this.life/this.max),r=+(Math.sin(t*43)>.55);return this.material.opacity=.5*n*(r?.55:1),this.material.color.setRGB(r?1.1:.18,r?.25:.85,1.7),this.root.position.set(this.base.x+r*.07,this.base.y,this.base.z),this.root.scale.set(this.scale.x*(1+(1-n)*.25),this.scale.y*(1+r*.03),this.scale.z),this.life>0||(this.remove(),!1)}remove(){this.scene.remove(this.root),this.material.dispose()}},yp=new U,bp=new U;function xp(e,t){let n=e.nav,r=e.world.collision,i=t.target,a=null;for(let o=0;o<28;o++){let o=X(Cf),s=X(3,6),c=t.pos.x+Math.cos(o)*s,l=t.pos.z+Math.sin(o)*s;if(c<$.minX+1||c>$.maxX-1||l<$.minZ+1||l>$.maxZ-1||!n.isFree(c,l))continue;let u=new U(c,0,l);u.y=r.floorAt(c,l,t.pos.y,t.radius);let d=u.clone();if(r.resolve(d,t.radius+.1),!(d.distanceToSquared(u)>1e-6)&&![e.player,...e.teammates,...e.enemies].some(e=>e!==t&&e.alive&&Math.hypot(e.pos.x-c,e.pos.z-l)<(e.team===`coin`?4:1.2))&&r.visible(yp.set(t.pos.x,t.pos.y+1.2,t.pos.z),bp.set(c,u.y+1.2,l))){if(!i||r.visible(yp.set(c,u.y+1.9,l),i.center()))return u;a||=u}}return t.los?null:a}var Sp={grunt:{hp:90,radius:.45,speed:3.3,scale:1,range:26,near:7,damage:8,spread:.034,burst:[1,3],gap:.2,rest:[1.1,2.3],score:100,boltSpeed:38},phase:{hp:85,radius:.45,speed:3.4,scale:1,range:26,near:7,damage:8,spread:.032,burst:[1,3],gap:.22,rest:[1.2,2.3],score:180,boltSpeed:34},sentinel:{hp:620,radius:.65,speed:2.1,scale:1.42,range:28,near:8,damage:9,spread:.042,burst:[5,8],gap:.11,rest:[1.8,2.8],score:500,boltSpeed:34,heavy:!0},elite:{hp:1150,radius:.65,speed:2.2,scale:1.85,range:30,near:9,damage:10,spread:.04,burst:[6,9],gap:.1,rest:[1.5,2.4],score:1500,boltSpeed:36,heavy:!0}},Cp=[[0,2,.07,.2,`head`],[0,1.56,0,.34,`body`],[0,1.18,0,.24,`body`],[.17,.75,.02,.19,`limb`],[-.17,.75,.02,.19,`limb`],[.19,.3,0,.17,`limb`],[-.19,.3,0,.17,`limb`],[.43,1.5,0,.17,`limb`],[-.43,1.5,0,.17,`limb`]],wp=new U,Tp=new U,Ep=new U,Dp=new U,Op=new U,kp=new U,Ap=[],jp=class extends np{constructor(e,t,n,r,i=1){let a=Sp[n];super(n,`machine`,a.hp*i,a.radius),this.T=a,this.model=$f(t,n),e.add(this.model.root),this.pos.copy(r),this.spawnT=.8,this.target=null,this.los=!1,this.thinkT=Math.random()*.3,this.mode=`advance`,this.goal=null,this.modeT=0,this.burst=0,this.shotT=0,this.restT=X(.9,1.8),this.phase=X(6),this.amount=0,this.flinch=0,this.headSnap=0,this.twist=0,this.stagger=0,this.pingT=0,this.yaw=0,this.phaseT=X(1.6,3.6),this.arrive=0,this.moteT=X(1),this.sync(0)}center(e=new U){return e.set(this.pos.x,this.pos.y+1.45*this.T.scale,this.pos.z)}hitTest(e,t){if(!this.alive)return null;let n=this.T.scale;if(Af(e,t,wp.set(this.pos.x,this.pos.y+1.15*n,this.pos.z),1.35*n)===1/0)return null;let r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=null;for(let[o,s,c,l,u]of Cp){wp.set(this.pos.x+(o*r+c*i)*n,this.pos.y+s*n,this.pos.z+(c*r-o*i)*n);let d=Af(e,t,wp,l*n);d<(a?.t??1/0)&&(a={t:d,part:u})}return a}think(e){let t=Tp.set(this.pos.x,this.pos.y+1.9*this.T.scale,this.pos.z),n=null,r=1/0,i=!1;for(let a=-1;a<e.teammates.length;a++){let o=a<0?e.player:e.teammates[a];if(!o.alive)continue;let s=this.pos.distanceTo(o.pos),c=s<55&&e.world.collision.visible(t,o.center(Ep)),l=s*(o.kind===`player`?.8:1)+(c?0:30)-(o===this.target?4:0);l<r&&(r=l,n=o,i=c)}if(this.target=n,i&&!this.los&&(this.restT=Math.max(this.restT,X(.45,.9))),this.los=i,!n)return;let a=this.pos.distanceTo(n.pos);if(!i||a>this.T.range){this.mode=`advance`,this.goal=n.pos;return}if(this.modeT>0&&this.mode!==`advance`)return;if(this.modeT=X(1.4,3.4),!this.T.heavy&&Math.random()<.45){let t=n.center(Ep),r=Ap;r.length=0;for(let i of e.world.coverPoints){let a=i.distanceTo(this.pos),o=i.distanceTo(n.pos);a<11&&o>7&&o<this.T.range&&!e.world.collision.visible(wp.set(i.x,.7,i.z),t)&&!e.enemies.some(e=>e!==this&&e.goal&&e.goal.distanceTo(i)<1)&&r.push(i)}if(r.length){this.mode=`cover`,this.modeT+=2,this.goal=r[Math.random()*r.length|0].clone();return}}let o=Dp.copy(n.pos).sub(this.pos).setY(0).normalize(),s=Math.random()<.5?-1:1,c=a<this.T.near?-2.5:X(0,3),l=this.pos.clone();l.x+=-o.z*s*X(2,4.5)+o.x*c,l.z+=o.x*s*X(2,4.5)+o.z*c,this.mode=`strafe`,this.goal=e.nav.isFree(l.x,l.z)?l:null}update(e,t,n){if(this.spawnT>0){this.spawnT-=t,this.sync(n);return}this.thinkT-=t,this.modeT-=t,this.thinkT<=0&&(this.thinkT=.25+Math.random()*.1,this.think(e)),this.pingT=Math.max(0,this.pingT-t),this.stagger=Math.max(0,this.stagger-t);let r=this.T.speed*(this.mode===`strafe`?.7:this.mode===`cover`?1.25:1)*(this.stagger>0?.15:1);this.navigate(e,this.goal,r,t,this.mode===`advance`?1.1:.9),this.separate(e.enemies,t),this.separateFrom(e.player,t);for(let n of e.teammates)n.kind===`player`&&n!==e.player&&this.separateFrom(n,t);let i=Math.hypot(this.vel.x,this.vel.z),a=this.yaw;this.target&&this.los?a=Math.atan2(this.target.pos.x-this.pos.x,this.target.pos.z-this.pos.z):i>.4&&(a=Math.atan2(this.vel.x,this.vel.z)),this.yaw=kf(this.yaw,a,7,t),this.amount=Ef(this.amount,Math.min(1,i/2.5),8,t),this.phase+=i*t*(3/this.T.scale),this.flinch=Ef(this.flinch,0,8,t),this.headSnap=Ef(this.headSnap,0,9,t),this.stagger<=0&&this.fire(e,t,a),this.quantum(e,t),this.sync(n)}quantum(e,t){this.arrive=Math.max(0,this.arrive-t),this.moteT-=t;let n=this.kind===`phase`;if(this.moteT<=0&&(n||this.T.heavy&&e.wave>=3)){this.moteT=n?X(.12,.3):X(.18,.45);let t=this.T.scale;e.fx.glyph({x:this.pos.x+X(-.55,.55)*t,y:this.pos.y+X(.3,2.1)*t,z:this.pos.z+X(-.55,.55)*t,vy:X(.2,.7),life:X(.35,.7),s0:n?.13:.1,s1:.06,a:n?.8:.45})}n&&(this.phaseT-=t,this.phaseT>0||this.stagger>0||(this.phaseT=this.phaseJump(e)?X(3.2,6):.6))}phaseJump(e,t=xp(e,this)){if(!t)return!1;let n=this.center();this.sync(0);let r=new vp(e.scene,this.model.root);return e.ghosts.push(r),e.fx.glitch(n),this.pos.copy(t),this.vel.set(0,0,0),this.vy=0,this.path=[],this.pathT=0,this.goal=null,this.modeT=0,this.thinkT=.05,this.target&&(this.yaw=Math.atan2(this.target.pos.x-t.x,this.target.pos.z-t.z)),this.burst=0,this.restT=Math.max(this.restT,.55),this.arrive=.35,e.fx.glitch(this.center(),.9,18),e.audio.play(`glitch`,t,.9),e.emit(`jump`,this.id,t),this.sync(0),r}fire(e,t,n){this.shotT-=t;let r=this.target;if(!r||!r.alive||!this.los){this.burst=0;return}if(this.burst<=0){if(this.restT-=t,this.restT<=0){let[e,t]=this.T.burst;this.burst=Math.round(X(e,t)),this.restT=X(...this.T.rest)}return}if(this.shotT>0||Math.abs(Math.atan2(Math.sin(n-this.yaw),Math.cos(n-this.yaw)))>.3)return;this.shotT=this.T.gap,this.burst--,this.pingT=1.8,this.model.root.updateMatrixWorld(!0);let i=this.model.parts.torso.parent.localToWorld(Op.copy(this.model.muzzle)),a=r.center(kp),o=i.distanceTo(a)/this.T.boltSpeed*X(0,.7);a.addScaledVector(r.vel,o);let s=a.sub(i).normalize(),c=this.T.spread*(r.sprinting?1.6:1);s.x+=X(-c,c),s.y+=X(-c,c)*.7,s.z+=X(-c,c),s.normalize(),e.spawnBolt(i,s,this.T.boltSpeed,this.T.damage,this)}sync(e){let t=this.model.root,n=wf(1-this.spawnT/.8,.05,1);t.position.copy(this.pos),t.rotation.set(0,this.yaw,0),t.scale.set(this.T.scale*(2-n),this.T.scale*n,this.T.scale*(2-n)),ep(this.model,this.phase,this.amount,e+this.id);let r=this.model.parts;if(this.kind===`phase`){let n=Math.sin(e*31+this.id*7)*Math.sin(e*4.3+this.id)>.82||this.arrive>0;r.torso.position.x=n?Math.sin(e*97)*(.025+this.arrive*.25):0,this.arrive>0&&(t.scale.x*=1+Math.sin(e*71)*this.arrive)}r.torso.rotation.x-=this.flinch*.34,r.torso.rotation.y+=this.twist*this.flinch*.32,r.head.rotation.x=-this.headSnap*.65,r.head.rotation.z=this.twist*this.headSnap*.25,r.armL.rotation.x=-this.flinch*.45,r.armR.rotation.x=-this.flinch*.2}react(e,t,n,r){let i=this.T.heavy;this.flinch=Math.min(1,this.flinch+(i?.3:.8)),this.twist=Math.random()<.5?-1:1,this.stagger=Math.max(this.stagger,i?r?.1:0:r?.3:.13),r&&(this.headSnap=i?.5:1);let a=i?.25:r?1.8:1.1;this.vel.x+=n.x*a,this.vel.z+=n.z*a;let o=n.clone().negate();if(e.fx.sparks(t,o,[5,.55,.25],r?8:6,5,.075),e.fx.sparks(t,o,[.6,1.9,5],4,6,.06),e.fx.chunk(t,o,r?4:2),r){let t={x:Math.sin(this.yaw),y:.25,z:Math.cos(this.yaw)},n=this.T.scale,r=new U(this.pos.x+t.x*.27*n,this.pos.y+2.02*n,this.pos.z+t.z*.27*n);e.fx.sparks(r,t,[6,3.4,1.2],16,5.5,.07),e.fx.flash(r,[4,2.2,2],.55,.09)}e.fx.flash(t,r?[3,3,4]:[2.5,1,.6],r?.45:.3,.07)}die(e,t,n=!1){e.corpses.push(new lp(this,t,n,e)),e.fx.sparks(this.center(),{x:0,y:1,z:0},[5,2,.6],18,5,.08),this.kind===`phase`&&(e.fx.glitch(this.center()),e.audio.play(`glitch`,this.pos,.6)),e.audio.play(`collapse`,this.pos,this.T.heavy?1.2:.8)}};async function Mp({pipeline:e,game:t,fx:n,actorShadows:r,timeout:i=4e3}){let{renderer:a,scene:o,camera:s,viewScene:c,viewCamera:l}=e,u=null,d;try{u=Np(t),o.add(u),a.setRenderTarget(e.post?e.composer.readBuffer:null);let f=(e,t)=>a.compileAsync?a.compileAsync(e,t):a.compile(e,t),p=[f(o,s),f(c,l)];a.setRenderTarget(null),await Promise.race([Promise.all(p).then(()=>!0),new Promise(e=>{d=setTimeout(e,i,!1)})])&&Fp(e,n,r)}catch(e){console.warn(`Shader warm-up skipped:`,e)}finally{clearTimeout(d),a.setRenderTarget(null),u&&o.remove(u),e.invalidateShadows()}}function Np(e){let t=e.M,n=new Rn,r=Object.keys(Sp).map(e=>$f(t,e).root),i=new q(e.beamGeo,e.beamMat);i.add(new q(e.beamShellGeo,e.beamShellMat));let a=new q(e.pickupGeo,e.pickupMat);return a.add(e.crateTag.create()),n.add(...r,new q(e.boltGeo,e.boltMat),i,a,gp(t.glowTex).root),new vp(n,r[0]),n}var Pp=e=>{for(;e;e=e.parent)if(!e.visible)return!1;return!0};function Fp(e,t,n){let r=[];for(let t of[e.scene,e.viewScene])t.traverse(e=>r.push([e,e.visible,e.frustumCulled]));let i=r.filter(([e])=>e.isLight&&!Pp(e)),a=[t.smoke,t.flame,t.glow,t.code].map(e=>e.mesh.geometry),o=a.map(e=>e.instanceCount),s=n.mesh.count,c=e.bloom.enabled;try{for(let[e]of r)e.visible=!0,e.frustumCulled=!1;for(let[e]of i)e.visible=!1;for(let e of a)e.instanceCount=1;n.mesh.count=1,e.bloom.enabled=!0,e.invalidateShadows(),e.render(0,!0)}finally{a.forEach((e,t)=>{e.instanceCount=o[t]}),n.mesh.count=s,e.bloom.enabled=c;for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n}}function Ip(e,t,n,r,i){let a=e.onBeforeCompile,o=e.userData.patchKey||``;return e.userData.patchKey=`${o}|${t}`,e.onBeforeCompile=(t,o)=>{a.call(e,t,o),Object.assign(t.uniforms,n),r&&(t.vertexShader=`varying vec3 vWorld;\n${t.vertexShader}`.replace(`#include <project_vertex>`,`#include <project_vertex>\n${r}`));for(let[e,n]of i.chunks)t.fragmentShader=t.fragmentShader.replace(e,n);t.fragmentShader=`${i.head}\n${t.fragmentShader}`},e.customProgramCacheKey=()=>e.userData.patchKey,e}var Lp=`
  vec4 wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
  #endif
  vWorld = (modelMatrix * wp).xyz;`;function Rp(e){return Ip(e,`grounded`,{},Lp,{head:`varying vec3 vWorld;`,chunks:[[`#include <color_fragment>`,`#include <color_fragment>
      diffuseColor.rgb *= mix(0.56, 1.0, smoothstep(0.0, 1.35, vWorld.y));`]]})}function zp(e){return Ip(e,`wet`,{wetNoise:{value:$p()}},Lp,{head:`varying vec3 vWorld; uniform sampler2D wetNoise; float wetness;`,chunks:[[`#include <color_fragment>`,`#include <color_fragment>
        {
          float n = texture2D(wetNoise, vWorld.xz / 47.0).r * 0.72 + texture2D(wetNoise, vWorld.zx / 13.0).r * 0.28;
          wetness = smoothstep(0.49, 0.64, n);
        }
        diffuseColor.rgb *= 1.0 - 0.42 * wetness;`],[`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.16, wetness);`],[`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(mix(normal, nonPerturbedNormal, wetness * 0.92));`]]})}function Bp(e,t,n,r=3){return Ip(e,`rim`,{rimColor:{value:new G(t).multiplyScalar(n)},rimPower:{value:r}},null,{head:`uniform vec3 rimColor; uniform float rimPower;`,chunks:[[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      {
        float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), rimPower);
        // strongest on edges that face up, like light spilling from the sky
        vec3 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        totalEmissiveRadiance += rimColor * rim * (0.62 + 0.38 * dot(normal, up));
      }`]]})}function Vp(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Hp(e,t,n=4,r=5){let i=Sf(t),a=new Float32Array(e*e),o=1,s=0;for(let t=0;t<r;t++){let r=n<<t,c=new Float32Array(r*r).map(()=>i());for(let t=0;t<e;t++){let n=t/e*r,i=n|0,s=n-i,l=s*s*(3-2*s);for(let n=0;n<e;n++){let s=n/e*r,u=s|0,d=s-u,f=d*d*(3-2*d),p=(u+1)%r,m=(i+1)%r,h=c[i*r+u],g=c[i*r+p],_=c[m*r+u],v=c[m*r+p];a[t*e+n]+=o*(h+(g-h)*f+(_-h)*l+(h-g-_+v)*f*l)}}s+=o,o*=.55}for(let e=0;e<a.length;e++)a[e]/=s;return a}function Up(e,t,n,{contrast:r=.55,grain:i=26,stain:a=[30,22,16]}={}){let o=e.getImageData(0,0,t,t),s=o.data,c=Hp(t,n,3,6),l=Hp(t,n+7,6,4),u=Sf(n+3);for(let e=0;e<t*t;e++){let t=1+(c[e]-.5)*r*2+(u()-.5)*(i/128),n=Math.max(0,l[e]-.56)*3.2;for(let r=0;r<3;r++)s[e*4+r]=s[e*4+r]*t*(1-n)+a[r]*n}e.putImageData(o,0,0)}function Wp(e,t,n,r,i){let a=t()*n,o=t()*n,s=t()*Cf;e.lineWidth=i,e.beginPath(),e.moveTo(a,o);for(let n=0;n<r;n++)s+=(t()-.5)*1.1,a+=Math.cos(s)*6,o+=Math.sin(s)*6,e.lineTo(a,o),t()<.06&&(e.stroke(),e.beginPath(),e.moveTo(a,o),s+=t()<.5?1:-1,e.lineWidth=Math.max(.5,e.lineWidth*.7));e.stroke()}var Gp=new Set,Kp=8;function qp(e){return e.anisotropy=Kp,Gp.add(e),e}function Jp(e){if(e!==Kp){Kp=e;for(let t of Gp)t.anisotropy=e,t.needsUpdate=!0}}function Yp(e,{repeat:t=!0,srgb:n=!0}={}){let r=new ha(e);return t&&(r.wrapS=r.wrapT=d),n&&(r.colorSpace=qe),qp(r)}function Xp(e,t,n,r,i){let[a,o]=Vp(e),s=Sf(t);return o.fillStyle=n,o.fillRect(0,0,e,e),r?.(o,s,e),Up(o,e,t+11,i),{map:Yp(a),bumpMap:Yp(a,{srgb:!1})}}function Zp(e,t,n,r,i,a,o){for(let s=0;s<r;s++)e.fillStyle=i[t()*i.length|0],e.beginPath(),e.arc(t()*n,t()*n,a+t()*(o-a),0,Cf),e.fill()}function Qp(){let e=Xp(512,101,`#8d857b`,(e,t,n)=>{Zp(e,t,n,900,[`#6f685f`,`#a49b8f`,`#5b554e`],.5,2.2),e.strokeStyle=`rgba(40,34,28,.55)`;for(let t=0;t<2;t++)e.fillStyle=`rgba(40,34,28,.5)`,e.fillRect(0,t*256,n,3),e.fillRect(t*256+90,0,2,n);for(let r=0;r<14;r++)Wp(e,t,n,8+t()*22,.8+t()*1.4);for(let r=0;r<26;r++){let r=t()*n,i=t()*n,a=e.createLinearGradient(0,i,0,i+90);a.addColorStop(0,`rgba(35,26,18,.35)`),a.addColorStop(1,`rgba(35,26,18,0)`),e.fillStyle=a,e.fillRect(r,i,2+t()*12,90)}Zp(e,t,n,40,[`rgba(25,20,16,.8)`],2,5)}),t=Xp(512,202,`#6a625a`,(e,t,n)=>{for(let n=0;n<18;n++)for(let r=-1;r<9;r++){let i=r*64+n%2*32,a=n*28.4444,o=10+t()*14,s=24+t()*18;e.fillStyle=t()<.04?`#3a332e`:`hsl(${o},${28+t()*22}%,${s}%)`,e.fillRect(i+2,a+2,60,24.4444)}e.strokeStyle=`rgba(20,14,10,.7)`;for(let r=0;r<7;r++)Wp(e,t,n,20,1.5)}),n=Xp(1024,303,`#45423f`,(e,t,n)=>{Zp(e,t,n,9e3,[`#2d2b29`,`#5e5a55`,`#6d675f`,`#383533`],.6,2.4),e.strokeStyle=`rgba(12,10,8,.75)`;for(let r=0;r<40;r++)Wp(e,t,n,15+t()*50,.8+t()*2);Zp(e,t,n,500,[`#7d746a`,`#8a8177`,`#55493d`],1.5,5)},{contrast:.45,stain:[78,64,48]}),r=Xp(512,313,`#7b746b`,(e,t,n)=>{for(let n=0;n<8;n++)for(let r=0;r<8;r++)e.fillStyle=`hsl(30,8%,${36+t()*14}%)`,e.fillRect(r*64+2,n*64+2,60,60);e.strokeStyle=`rgba(25,20,16,.7)`;for(let r=0;r<24;r++)Wp(e,t,n,10+t()*20,1.4)},{contrast:.5}),i=Xp(256,404,`#5a4334`,(e,t,n)=>{Zp(e,t,n,260,[`#8a4b22`,`#3b2a20`,`#a0622f`,`#2a2422`,`#6d6a66`],1,9)},{contrast:.7,grain:40}),a=Xp(256,505,`#9a8a66`,(e,t,n)=>{e.fillStyle=`rgba(60,50,32,.28)`;for(let t=0;t<n;t+=4)e.fillRect(t,0,1,n),e.fillRect(0,t,n,1)},{contrast:.4}),o=Xp(256,606,`#b8bcc2`,(e,t,n)=>{for(let r=0;r<220;r++)e.fillStyle=t()<.5?`rgba(255,255,255,.16)`:`rgba(30,32,36,.18)`,e.fillRect(t()*n,t()*n,4+t()*40,1)},{contrast:.2,grain:12,stain:[70,60,52]}),s=(e,t={})=>new us({map:e.map,bumpMap:e.bumpMap,bumpScale:2.2,roughness:.92,metalness:.02,vertexColors:!0,...t}),c={textures:{concrete:e,brick:t,asphalt:n,paving:r,rust:i,cloth:a,metal:o},concrete:s(e),brick:s(t),asphalt:s(n,{roughness:.82,bumpScale:2.6}),paving:s(r),rust:s(i,{roughness:.7,metalness:.45}),cloth:s(a,{roughness:1,bumpScale:1.5}),steel:s(o,{roughness:.42,metalness:.85,color:7830144}),char:new us({color:1380880,roughness:.95,vertexColors:!0}),ember:new vi({color:new G(3.2,.9,.18),vertexColors:!0})};for(let e of[`concrete`,`brick`,`rust`,`cloth`,`steel`])Rp(c[e]);return zp(c.asphalt),zp(c.paving),c}function $p(e=256){let[t,n]=Vp(e),r=Hp(e,1201,4,5),i=n.createImageData(e,e);for(let t=0;t<e*e;t++)i.data.set([r[t]*255,r[t]*255,r[t]*255,255],t*4);return n.putImageData(i,0,0),Yp(t,{srgb:!1})}function em(){let[e,t]=Vp(128),n=Hp(128,1307,5,4),r=t.createImageData(128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let i=e*128+t,a=1-e/128,o=(n[e*128+(t+40)%128]-.5)*.5,s=.36*Math.sin(Math.PI*Math.min(1,a*.78+.2))*(1-a*.55),c=1-Math.abs(t/128-.5+o*a)/Math.max(.02,s),l=Math.max(0,Math.min(1,c*1.7))*Math.min(1,a*5)*Math.min(1,(1-a)*2.6)*Math.max(0,Math.min(1,(n[i]-.22)*2.6)),u=190+65*Math.max(0,Math.min(1,c*(1-a)*1.6));r.data.set([255,u,u*.75,l*255],i*4)}return t.putImageData(r,0,0),Yp(e,{repeat:!1})}function tm(e,t=128){let[n,r]=Vp(t),i=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[t,n]of e)i.addColorStop(t,n);return r.fillStyle=i,r.fillRect(0,0,t,t),Yp(n,{repeat:!1})}function nm(){let[e,t]=Vp(128),n=Hp(128,909,4,4),r=t.createImageData(128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let i=e*128+t,a=Math.hypot(t-64,e-64)/64,o=Math.max(0,1-a)**1.3*Math.max(0,(n[i]-.25)*2.2),s=170+n[i]*85;r.data.set([s,s,s,Math.min(255,o*330)],i*4)}return t.putImageData(r,0,0),Yp(e,{repeat:!1})}function rm(){let[e,t]=Vp(64),n=Sf(77),r=t.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,`rgba(0,0,0,.95)`),r.addColorStop(.25,`rgba(10,8,6,.85)`),r.addColorStop(.5,`rgba(60,50,40,.35)`),r.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=r,t.fillRect(0,0,64,64),t.strokeStyle=`rgba(0,0,0,.6)`;for(let e=0;e<6;e++)Wp(t,n,64,4,1);return Yp(e,{repeat:!1})}function im(){let[e,t]=Vp(512),n=t.createRadialGradient(200,180,40,256,256,280);n.addColorStop(0,`#ffb62e`),n.addColorStop(1,`#d97f0c`),t.fillStyle=n,t.fillRect(0,0,512,512),t.lineWidth=30,t.strokeStyle=`#f2b937`,t.beginPath(),t.arc(256,256,238,0,Cf),t.stroke(),t.lineWidth=6,t.strokeStyle=`#9c5d08`;for(let e of[222,200])t.beginPath(),t.arc(256,256,e,0,Cf),t.stroke();t.fillStyle=`#f6cb55`;for(let e=0;e<48;e++){let n=e/48*Cf;t.beginPath(),t.arc(256+Math.cos(n)*211,256+Math.sin(n)*211,5,0,Cf),t.fill()}t.save(),t.translate(256,266),t.rotate(.2),t.font=`900 300px Arial, Helvetica, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`;let r=(e,n,r)=>{t.fillStyle=r,t.lineWidth=16,t.strokeStyle=r,t.strokeText(`B`,e,n),t.fillText(`B`,e,n);for(let r of[-46,8])t.fillRect(r+e,-150+n,28,46),t.fillRect(r+e,100+n,28,46)};r(12,14,`#6e3c02`),r(-4,-4,`#fff2bd`),t.lineWidth=0,r(2,2,`#e9a21c`),t.fillStyle=`#ffd75e`,t.fillText(`B`,0,0);for(let e of[-46,8])t.fillRect(e,-150,28,46),t.fillRect(e,100,28,46);return t.restore(),Yp(e,{repeat:!1})}var am=new G(6703434),om=new U(-.62,.5,.55).normalize(),sm=e=>`vec3(${e.r.toFixed(4)}, ${e.g.toFixed(4)}, ${e.b.toFixed(4)})`,cm=`
  vec3 hazeColor(vec3 base, vec3 d) {
    vec2 s = normalize(vec2(${om.x.toFixed(4)}, ${om.z.toFixed(4)}));
    float a = dot(d.xz / max(length(d.xz), 1e-4), s) * 0.5 + 0.5;
    vec3 cool = mix(base, ${sm(new G(4936294))}, 0.62);
    vec3 col = mix(cool, base, smoothstep(0.0, 0.6, a));
    return mix(col, ${sm(new G(0xc4693a))}, a * a * a * 0.85);
  }`;J.fog_pars_vertex=`
  #ifdef USE_FOG
    varying float vFogDepth;
    varying vec3 vFogRay;
  #endif`,J.fog_vertex=`
  #ifdef USE_FOG
    vFogDepth = - mvPosition.z;
    vFogRay = mvPosition.xyz * mat3( viewMatrix ); // view space back to world axes
  #endif`,J.fog_pars_fragment=`
  #ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying vec3 vFogRay;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
    ${cm}
  #endif`,J.fog_fragment=`
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float fogY = cameraPosition.y + vFogRay.y;
      float fogThick = fogDensity * mix( 1.12, 0.62, smoothstep( 1.0, 24.0, fogY ) );
      float fogFactor = 1.0 - exp( - fogThick * fogThick * vFogDepth * vFogDepth );
      // a thin ground mist that gathers in the distance
      fogFactor += ( 1.0 - fogFactor ) * 0.16 * exp( - max( fogY, 0.0 ) * 0.75 ) * smoothstep( 12.0, 55.0, vFogDepth );
    #else
      float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeColor( fogColor, normalize( vFogRay ) ), fogFactor );
  #endif`;var lm=new U(.1,.5,-.86).normalize();function um(){let e=new cs({side:1,depthWrite:!1,fog:!1,uniforms:{time:{value:0},vortex:{value:1},fogColor:{value:am},sunDir:{value:om},vDir:{value:lm}},vertexShader:`varying vec3 dir; void main(){ dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform float time, vortex; uniform vec3 fogColor, sunDir, vDir; varying vec3 dir;
      ${cm}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*n(p); p=p*2.03+17.0; a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(dir);
        float y = max(d.y, 0.0);
        float sun = max(dot(d, sunDir), 0.0);
        vec3 haze = hazeColor(fogColor, d);
        vec3 horizon = mix(haze * 1.12, vec3(1.0,0.44,0.14), pow(sun,2.0)*0.8 + 0.06);
        vec3 col = mix(horizon, vec3(0.17,0.09,0.11), smoothstep(0.02,0.35,y));
        col = mix(col, vec3(0.014,0.03,0.055), smoothstep(0.28,0.9,y));
        vec2 uv = d.xz / (y + 0.18);
        float c = fbm(uv*1.3 + vec2(time*0.006, 0.0));
        float c2 = fbm(uv*3.1 - vec2(time*0.011, 3.0));
        float cloud = smoothstep(0.46, 0.78, c*0.75 + c2*0.35);
        vec3 lit = mix(vec3(0.07,0.045,0.05), vec3(1.15,0.38,0.12), smoothstep(0.75,0.35,c2) * (1.0-smoothstep(0.1,0.65,y)) );
        col = mix(col, lit, cloud * smoothstep(0.0,0.12,y) * 0.92);
        // broken shafts of light fanning out round the sun
        vec3 sx = normalize(cross(sunDir, vec3(0,1,0))), sy = cross(sx, sunDir);
        float sa = atan(dot(d, sy), dot(d, sx));
        float shafts = n(vec2(sa*7.0 + time*0.03, 1.5)) * n(vec2(sa*17.0 - time*0.05, 7.5));
        col += vec3(1.0,0.5,0.2) * shafts * pow(sun, 5.0) * 0.85;
        col += vec3(1.0,0.55,0.22) * (pow(sun,600.0)*6.0 + pow(sun,18.0)*0.45);
        // Singularity vortex
        vec3 rt = normalize(cross(vDir, vec3(0,1,0))), up = cross(rt, vDir);
        float facing = dot(d, vDir);
        if (facing > 0.0) {
          vec2 q = vec2(dot(d,rt), dot(d,up)) / facing;
          float r = length(q), a = atan(q.y, q.x);
          float swirl = a + log(r + 0.02)*3.2 - time*0.35;
          float turb = fbm(vec2(cos(swirl)*2.5, sin(swirl)*2.5) + r*9.0);
          float arms = pow(0.5 + 0.5*sin(swirl*5.0 + turb*5.0), 3.0);
          float rings = pow(0.5+0.5*sin(r*85.0 - time*2.0 + turb*7.0), 6.0);
          float fall = smoothstep(0.42, 0.06, r);
          vec3 v = vec3(1.0,0.07,0.04) * (arms*1.1 + rings*0.8) * fall * (0.35 + turb);
          v += vec3(1.0,0.12,0.07) * exp(-pow((r-0.055)*55.0, 2.0)) * 1.7;
          v += vec3(0.3,0.01,0.01) * exp(-r*6.0) * smoothstep(0.015, 0.06, r);
          col *= 1.0 - 0.85*smoothstep(0.065, 0.02, r)*vortex;
          col += v * vortex * smoothstep(0.0, 0.1, y);
        }
        col = mix(haze, col, smoothstep(-0.02, 0.09, d.y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new q(new Xo(300,32,20),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var dm=[.35,2.4,3.2],fm=[1.9,.55,3.4];function pm(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);return t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=t.strokeStyle=`#fff`,t.shadowColor=`#fff`,[`0`,`1`,`A`,`F`,`7`,`E`,`0x`,`9C`,`key`,`₿`,`ψ`,`|0⟩`,`|1⟩`,`#`,`3B`,`key`].forEach((e,n)=>{let r=n%4*128+64,i=(n/4|0)*128+64;t.shadowBlur=14,e===`key`?(t.lineWidth=11,t.beginPath(),t.arc(r-24,i,20,0,Math.PI*2),t.stroke(),t.fillRect(r-5,i-6,56,12),t.fillRect(r+25,i,10,25),t.fillRect(r+42,i,10,19)):(t.font=`900 ${e.length>2?54:e.length>1?70:96}px "Courier New", monospace`,t.fillText(e,r,i+4),t.fillText(e,r,i+4))}),Yp(e,{repeat:!1})}function mm(e,t){let n=(e,t)=>{let n=e.image,r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`);i.drawImage(n,0,0);let a=i.getImageData(0,0,r.width,r.height),o=a.data;for(let e=0;e<o.length;e+=4){let n=o[e],r=o[e+1],i=o[e+2];if(t){let t=Math.max(n,r,i);o[e]=t*.08,o[e+1]=t*.78,o[e+2]=t}else n>r*1.35&&n>i*1.35?(o[e]=r*.4,o[e+1]=n*.85,o[e+2]=n):(o[e]=n*.82,o[e+1]=r*.8,o[e+2]=Math.min(255,i*1.18))}i.putImageData(a,0,0);let s=new ha(r);return s.colorSpace=qe,s.flipY=e.flipY,qp(s)};return{map:n(e,!1),glow:n(t,!0)}}var hm=160,gm=95,_m=new Ln,vm=new G,ym=new un().makeScale(0,0,0),bm=new U,xm=new U,Sm=new U;function Cm(){let e=new Sa(1,1,1,5,1,!0).rotateX(Math.PI/2);e.setAttribute(`iTint`,new Ni(new Float32Array(640),4).setUsage($e));let t=new vi({transparent:!0,blending:2,depthWrite:!1});t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 iTint;
varying vec4 vTint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTint = iTint;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vTint;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor *= vTint;`)};let n=new Vi(e,t,hm);n.instanceMatrix.setUsage($e);for(let e=0;e<hm;e++)n.setMatrixAt(e,ym);return n.frustumCulled=!1,n.visible=!1,n}function wm(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}var Tm=class{constructor(e,t,n,r=1){this.max=e,this.list=[],this.spare=[];let i=new ac,a=new Ko(1,1);i.index=a.index,i.setAttribute(`position`,a.attributes.position),i.setAttribute(`uv`,a.attributes.uv);let o=t=>new Ni(new Float32Array(e*t),t).setUsage($e);this.aPos=o(3),this.aCol=o(4),this.aDat=o(3),i.setAttribute(`iPos`,this.aPos),i.setAttribute(`iCol`,this.aCol),i.setAttribute(`iDat`,this.aDat),i.instanceCount=0;let s=new cs({uniforms:{map:{value:t},fogColor:{value:am},cells:{value:r}},transparent:!0,depthWrite:!1,blending:n?2:1,vertexShader:`
        attribute vec3 iPos; attribute vec4 iCol; attribute vec3 iDat; uniform float cells;
        varying vec2 vUv; varying vec4 vCol; varying float vFog;
        void main(){
          vUv = (uv + vec2(mod(iDat.z, cells), cells - 1.0 - floor(iDat.z / cells))) / cells; vCol = iCol;
          vec4 mv = viewMatrix * vec4(iPos, 1.0);
          float c = cos(iDat.y), s = sin(iDat.y);
          mv.xy += mat2(c, s, -s, c) * position.xy * iDat.x;
          float d = -mv.z * 0.012; vFog = 1.0 - exp(-d*d);
          vCol.a *= smoothstep(0.3, 0.3 + iDat.x * 0.7, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 fogColor; varying vec2 vUv; varying vec4 vCol; varying float vFog;
        void main(){
          vec4 t = texture2D(map, vUv);
          vec3 col = t.rgb * vCol.rgb; float a = t.a * vCol.a;
          ${n?`a *= 1.0 - vFog*0.8;`:`col = mix(col, fogColor, vFog);`}
          if (a < 0.003) discard;
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new q(i,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?3:2}emit(e){let t=(this.list.length>=this.max?this.list.shift():this.spare.pop())||{},n=X(Cf);t.x=e.x??0,t.y=e.y??0,t.z=e.z??0,t.vx=e.vx??0,t.vy=e.vy??0,t.vz=e.vz??0,t.life=e.life??1,t.age=e.age??0,t.s0=e.s0??1,t.s1=e.s1??1,t.a=e.a??1,t.fadeIn=e.fadeIn??.05,t.r=e.r??1,t.g=e.g??1,t.b=e.b??1,t.rot=e.rot??n,t.spin=e.spin??0,t.grav=e.grav??0,t.drag=e.drag??0,t.cell=e.cell??0,this.list.push(t)}update(e){let t=this.list,n=0;for(let r=0;r<t.length;r++){let i=t[r];if(i.age+=e,i.age>=i.life){this.spare.push(i);continue}i.vy-=i.grav*e;let a=Math.exp(-i.drag*e);i.vx*=a,i.vy*=a,i.vz*=a,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.grav>0&&i.y<.03&&(i.y=.03,i.vy*=-.35,i.vx*=.6,i.vz*=.6),i.rot+=i.spin*e;let o=i.age/i.life,s=i.a*Math.min(1,o/i.fadeIn)*(1-o);this.aPos.setXYZ(n,i.x,i.y,i.z),this.aCol.setXYZW(n,i.r,i.g,i.b,s),this.aDat.setXYZ(n,i.s0+(i.s1-i.s0)*o,i.rot,i.cell),t[n++]=i}t.length=n,this.mesh.geometry.instanceCount=n,n&&(wm(this.aPos,n),wm(this.aCol,n),wm(this.aDat,n))}},Em=class{constructor(e,t){this.scene=e,this.fires=t,this.glowTex=tm([[0,`rgba(255,255,255,1)`],[.25,`rgba(255,255,255,.75)`],[1,`rgba(255,255,255,0)`]]),this.smoke=new Tm(900,nm(),!1),this.glow=new Tm(1600,this.glowTex,!0),this.code=new Tm(700,pm(),!0,4),this.flame=new Tm(420,em(),!1),this.flame.mesh.material.uniforms.fogColor.value=new G(.5,.2,.1),this.flame.mesh.renderOrder=2,e.add(this.smoke.mesh,this.flame.mesh,this.glow.mesh,this.code.mesh),this.tracerMesh=Cm(),e.add(this.tracerMesh),this.tracers=Array.from({length:hm},()=>({life:0,max:1})),this.ti=0,this.density=1;let n=new vi({map:rm(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),r=new Ko(.22,.22);this.decals=Array.from({length:90},()=>{let t=new q(r,n);return t.visible=!1,e.add(t),t}),this.di=0;let i=new us({color:0xd8a53a,metalness:.9,roughness:.3}),a=new Sa(.012,.012,.055,6);this.shells=Array.from({length:30},()=>{let t=new q(a,i);return t.visible=!1,e.add(t),{m:t,v:new U,life:0}}),this.si=0;let o=new Zo(.045),s=[0xaab3c2,6120818,8006178].map(e=>new us({color:e,metalness:.85,roughness:.35,flatShading:!0}));this.chunks=Array.from({length:72},(t,n)=>{let r=new q(o,s[n%3]);return r.visible=!1,e.add(r),{m:r,v:new U,w:new U,life:0}}),this.ci=0,this.debris=[],this.lights=Array.from({length:3},()=>{let t=new tc(0xffffff,0,16,1.8);return e.add(t),{l:t,life:0,max:1,power:0}}),this.emitT=0,this.ambientT=0,this.eye={z:40};for(let e=1;e<=160;e++)this.fireStep(.07,e*.07)}flashLight(e,t,n,r){let i=this.lights.reduce((e,t)=>e.life<t.life?e:t);i.l.position.copy(e),i.l.color.set(t),i.power=n,i.life=i.max=r}tracer(e,t,n,r=.012,i=.07){let a=this.ti++%hm,o=e.distanceTo(t);if(o<.5)return;_m.position.copy(e).lerp(t,.5),_m.lookAt(t),_m.scale.set(r,r,o),_m.updateMatrix();let s=this.tracerMesh,c=s.geometry.attributes.iTint;s.setMatrixAt(a,_m.matrix),vm.set(n).multiplyScalar(3),c.setXYZW(a,vm.r,vm.g,vm.b,1),s.instanceMatrix.needsUpdate=c.needsUpdate=!0;let l=this.tracers[a];l.life=l.max=i,s.visible=!0}updateTracers(e){let t=this.tracerMesh;if(!t.visible)return;let n=t.geometry.attributes.iTint,r=!1;for(let i=0;i<hm;i++){let a=this.tracers[i];a.life<=0||(a.life-=e,n.setW(i,Math.max(0,a.life/a.max)),a.life>0?r=!0:(t.setMatrixAt(i,ym),t.instanceMatrix.needsUpdate=!0))}n.needsUpdate=!0,t.visible=r}clearTracers(){for(let e=0;e<hm;e++)this.tracers[e].life=0,this.tracerMesh.setMatrixAt(e,ym);this.tracerMesh.instanceMatrix.needsUpdate=!0,this.tracerMesh.visible=!1}decal(e,t){let n=this.decals[this.di++%this.decals.length];n.position.copy(e).addScaledVector(t,.012),n.lookAt(e.x+t.x*2,e.y+t.y*2,e.z+t.z*2),n.rotateZ(X(Cf)),n.scale.setScalar(X(.7,1.3)),n.visible=!0}sparks(e,t,n,r=8,i=5,a=.07){for(let o=0;o<r*this.density;o++)this.glow.emit({x:e.x,y:e.y,z:e.z,vx:t.x*i*X(.3,1)+X(-1,1)*i*.6,vy:t.y*i*X(.3,1)+X(-.4,1)*i*.6,vz:t.z*i*X(.3,1)+X(-1,1)*i*.6,life:X(.18,.5),s0:a*X(.6,1.4),s1:.01,grav:12,drag:1.5,r:n[0],g:n[1],b:n[2]})}flash(e,t,n,r=.1){this.glow.emit({x:e.x,y:e.y,z:e.z,life:r,s0:n,s1:n*1.5,fadeIn:.01,r:t[0],g:t[1],b:t[2]})}dust(e,t,n=3){for(let r=0;r<n*this.density;r++)this.smoke.emit({x:e.x,y:e.y,z:e.z,vx:t.x*X(.4,1.6)+X(-.3,.3),vy:t.y*X(.4,1.6)+X(0,.5),vz:t.z*X(.4,1.6)+X(-.3,.3),life:X(.5,1.1),s0:.12,s1:X(.6,1.1),a:.55,drag:2,r:.35,g:.27,b:.2})}impact(e){this.sparks(e.point,e.normal,[4,2.2,.7],6,4,.06),this.dust(e.point,e.normal,5),this.decal(e.point,e.normal)}chunk(e,t,n=3,r=3.5){for(let i=0;i<n;i++){let n=this.chunks[this.ci++%this.chunks.length];n.m.position.copy(e),n.m.scale.set(X(.5,1.5),X(.3,.9),X(.5,1.5)),n.v.set(t.x*r*X(.3,1)+X(-1.5,1.5),t.y*r+X(.5,2.8),t.z*r*X(.3,1)+X(-1.5,1.5)),n.w.set(X(-14,14),X(-14,14),X(-14,14)),n.life=X(1.2,2.2),n.m.visible=!0}}glyph(e){let t=e.color||(Math.random()<.55?dm:fm),n=Math.random()*4*4|0;e.cell??=n,e.rot??=0,e.life??=.7,e.s0??=.2,e.s1??=.16,e.fadeIn??=.08,e.r??=t[0],e.g??=t[1],e.b??=t[2],this.code.emit(e)}glitch(e,t=1,n=26){for(let r=0;r<n*this.density;r++)this.glyph({x:e.x+X(-.45,.45)*t,y:e.y+X(-.9,.8)*t,z:e.z+X(-.45,.45)*t,vx:X(-2.4,2.4),vy:X(-.4,1.8),vz:X(-2.4,2.4),drag:3.5,life:X(.35,.85),s0:X(.13,.3)*t,s1:.08});for(let n=0;n<7;n++){let r=e.y+X(-.9,.8)*t,i=X(.3,.9)*t,a=e.x+X(-.4,.4);this.tracer(bm.set(a-i,r,e.z),xm.set(a+i,r,e.z),n%2?3135743:0x9a4cff,.018,X(.08,.24))}this.sparks(e,{x:0,y:.5,z:0},dm,14,5,.08),this.sparks(e,{x:0,y:.5,z:0},fm,14,4,.09),this.flash(e,[.9,1.2,3.2],1.7*t,.16)}explosion(e,t=1){this.flash(e,[6,3,1],3.5*t,.18),this.flashLight(e,0xff7a2a,120*t,.45);for(let n=0;n<18*t*this.density;n++)this.glow.emit({x:e.x,y:e.y,z:e.z,vx:X(-3,3)*t,vy:X(-1,4)*t,vz:X(-3,3)*t,life:X(.25,.65),s0:.5*t,s1:X(1,2.2)*t,drag:4,r:3,g:X(.7,1.4),b:.15,a:.8});for(let n=0;n<14*t*this.density;n++)this.smoke.emit({x:e.x+X(-.4,.4),y:e.y,z:e.z+X(-.4,.4),vx:X(-2,2)*t,vy:X(.3,2.5),vz:X(-2,2)*t,life:X(1.2,2.8),s0:.6*t,s1:X(2.2,3.8)*t,a:.75,drag:1.6,spin:X(-.6,.6),r:.07,g:.055,b:.05});this.sparks(e,{x:0,y:.7,z:0},[5,2,.5],40*t,9*t,.1)}shell(e,t){let n=this.shells[this.si++%this.shells.length];n.m.position.copy(e),n.v.copy(t),n.life=1.4,n.m.visible=!0}shatter(e,t,n){for(let r of e){this.scene.attach(r);let e=r.getWorldPosition(Sm).sub(t);e.y+=.3;let i=e.clone().normalize().multiplyScalar(X(1,3.5)).addScaledVector(n,X(1,3.5));i.y+=X(1,3.5),this.debris.push({obj:r,life:X(5,7),floor:.14,v:i,w:new U(X(-7,7),X(-7,7),X(-7,7))})}for(;this.debris.length>120;)this.scene.remove(this.debris.shift().obj)}fireStep(e,t=0){if(this.emitT+=e,this.emitT<(this.density<1?.085:.065))return;this.emitT=0;let n=t?(160-Math.round(t/.07))*.065:0;for(let[e,r,i,a]of this.fires)if(!(Math.abs(i-this.eye.z)>gm)){for(let t=0;t<2;t++)this.flame.emit({age:n,x:e+X(-.48,.48)*a,y:r+X(.05,.3),z:i+X(-.48,.48)*a,vx:X(-.15,.25),vy:X(.7,1.7)*a,vz:X(-.15,.15),life:X(.35,.75),s0:X(.75,1.15)*a,s1:.2*a,fadeIn:.15,a:.85,rot:X(-.25,.25),spin:X(-.4,.4),r:X(1.15,1.6),g:X(.2,.38),b:.025});if(this.flame.emit({age:n,x:e+X(-.25,.25)*a,y:r+X(0,.12),z:i+X(-.25,.25)*a,vy:X(.4,1)*a,life:X(.25,.45),s0:X(.45,.65)*a,s1:.15*a,fadeIn:.2,a:.8,rot:X(-.2,.2),r:1.9,g:X(.72,.95),b:.14}),Math.random()<.5&&this.glow.emit({age:n,x:e,y:r+.45*a,z:i,vy:X(.3,.8),life:X(.4,.8),s0:1.7*a,s1:2.1*a,fadeIn:.3,a:.075,r:1.6,g:.42,b:.05}),Math.random()<.12&&this.glow.emit({age:n,x:e,y:r+.5,z:i,vx:X(-.6,.8),vy:X(1.5,3.5),vz:X(-.6,.6),life:X(1,2.4),s0:.06,s1:.02,r:4,g:1.4,b:.25}),Math.random()<.3){let n=t?X(0,5):0,o=X(.35,.9),s=X(1.1,1.9);this.smoke.emit({x:e+o*n,y:r+1+s*n,z:i,vx:o,vy:s,vz:X(-.2,.2),age:n,life:X(6,9),s0:.8*a,s1:X(4.5,7)*a,a:.62,fadeIn:.12,spin:X(-.25,.25),r:.075,g:.055,b:.05})}}}ambient(e,t){this.ambientT+=e,this.ambientT<.05/this.density||(this.ambientT=0,this.glow.emit({x:t.x+X(-16,16),y:X(.2,7),z:t.z+X(-16,16),vx:X(.3,1.2),vy:X(-.1,.45),vz:X(-.3,.3),life:X(2,4),s0:.035,s1:.02,fadeIn:.3,r:3,g:1.3,b:.4}),Math.random()<.2&&this.smoke.emit({x:t.x+X(-28,28),y:X(.5,2),z:t.z+X(-28,28),vx:X(.3,.9),life:X(5,8),s0:3,s1:7,a:.12,fadeIn:.4,r:.42,g:.27,b:.19}))}update(e,t){this.eye=t,this.fireStep(e),this.ambient(e,t),this.smoke.update(e),this.flame.update(e),this.glow.update(e),this.code.update(e),this.updateTracers(e);for(let t of this.shells)t.m.visible&&(t.life-=e,t.v.y-=9.8*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=e*14,t.m.rotation.z+=e*9,t.m.position.y<.02&&(t.m.position.y=.02,t.v.multiplyScalar(.4),t.v.y=Math.abs(t.v.y)),t.life<=0&&(t.m.visible=!1));for(let t of this.chunks)t.m.visible&&(t.life-=e,t.v.y-=10*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=t.w.x*e,t.m.rotation.y+=t.w.y*e,t.m.rotation.z+=t.w.z*e,t.m.position.y<.03&&(t.m.position.y=.03,t.v.y=Math.abs(t.v.y)*.35,t.v.x*=.6,t.v.z*=.6,t.w.multiplyScalar(.5)),t.life<=0&&(t.m.visible=!1));Of(this.debris,t=>(t.life-=e,t.v.y-=11*e,t.obj.position.addScaledVector(t.v,e),t.obj.rotation.x+=t.w.x*e,t.obj.rotation.y+=t.w.y*e,t.obj.rotation.z+=t.w.z*e,t.life>1.2?t.obj.position.y<t.floor&&(t.obj.position.y=t.floor,t.v.y=Math.abs(t.v.y)*.3,t.v.x*=.6,t.v.z*=.6,t.w.multiplyScalar(.55)):(t.v.set(0,0,0),t.w.set(0,0,0),t.obj.position.y-=e*.4),t.life<=0?(this.scene.remove(t.obj),!1):!0));for(let t of this.lights)t.life=Math.max(0,t.life-e),t.l.intensity=t.power*(t.life/t.max)}clear(){for(let e of this.debris)this.scene.remove(e.obj);this.debris.length=0,this.code.list.length=0;for(let e of this.decals)e.visible=!1;for(let e of this.chunks)e.m.visible=!1;this.clearTracers()}},Dm=30,Om=.098,km=.2,Am=.15,jm=.68,Mm={tactical:{time:1.6/1.5,out:.2,in:.64},empty:{time:2.35/1.5,out:.14,in:.5,charge:.78}},Nm=e=>e*e*(3-2*e),Pm=class extends np{constructor(){super(`player`,`coin`,100,.38),this.reset()}reset(){this.hp=this.maxHp,this.pos.set(0,0,40),this.vel.set(0,0,0),this.vy=0,this.yaw=0,this.pitch=.04,this.ammo=Dm,this.reserve=180,this.magSize=Dm,this.reloadT=0,this.reloadKind=`tactical`,this.seated=!1,this.fireT=0,this.fireBuffer=0,this.sinceHit=99,this.sinceShot=9,this.burstShots=0,this.eye=1.5,this.bobPhase=0,this.moveAmount=0,this.spread=0,this.bloom=0,this.ads=0,this.adsT=0,this.shake=0,this.kickP=0,this.kickY=0,this.recP=0,this.recY=0,this.punch=0,this.sprinting=!1,this.sprintOut=0,this.sprintLock=!1,this.lockMoved=!1,this.sprintBlock=!1,this.wantedSprint=!1,this.crouched=!1,this.crouching=!1,this.slideT=0,this.slideCool=0,this.slide=0,this.slideDir=new H,this.grounded=!0,this.dip=0,this.dipView=0,this.sprintFov=0,this.deadT=0,this.god=this.god||!1,this.dryT=0,this.overT=0,this.downT=0,this.tally={kills:0,waves:0}}get reloading(){return this.reloadT>0}get overcharged(){return this.overT>0}get reloadProgress(){return this.reloadT>0?wf(1-this.reloadT/Mm[this.reloadKind].time,0,1):0}get aimYaw(){return this.yaw+this.recY}get aimPitch(){return wf(this.pitch+this.recP,-1.5,1.5)}eyePos(e=new U){return e.set(this.pos.x,this.pos.y+this.eye,this.pos.z)}center(e=new U){return e.set(this.pos.x,this.pos.y+this.eye*.68,this.pos.z)}forward(e=new U){let t=Math.cos(this.aimPitch);return e.set(-Math.sin(this.aimYaw)*t,Math.sin(this.aimPitch),-Math.cos(this.aimYaw)*t)}look(e,t){let n=Tf(1,.6,this.ads),r=t.lookX||0,i=t.lookY||0;if(t.padX||t.padY){let n=Tf(1,.75,this.ads)*e.aimFriction();r+=t.padX*n,i+=t.padY*n}if(r*=n,i*=n,i>0&&this.kickP>0){let e=Math.min(i,this.kickP,this.recP>0?this.recP:0);this.kickP-=e,this.recP-=e,i-=e}this.yaw-=r,this.pitch=wf(this.pitch-i,-1.45,1.45)}stance(e,t,n){t.sprintToggle&&(this.sprintLock=!this.sprintLock,this.lockMoved=!1,this.sprintLock&&(this.crouched=!1)),(t.fire||t.ads)&&(this.sprintLock=!1),this.sprintLock&&(t.forward>.5?this.lockMoved=!0:this.lockMoved&&(this.sprintLock=!1));let r=(t.sprint||this.sprintLock)&&t.forward>.5,i=r&&!this.wantedSprint;this.wantedSprint=r,i&&(this.crouched=!1,this.sprintBlock=!1,this.reloading&&!t.ads&&!t.fire&&this.cancelReload()),this.reloading||(this.sprintBlock=!1),this.slideCool-=n;let a=t.crouchPressed||t.crouchToggle;if(this.slideT>0)this.slideT-=n,(a||t.jump)&&(this.slideT=0,this.crouched=!1),this.slideT<=0&&(this.slideT=0,this.slideCool=.35);else if(a&&this.sprinting&&this.grounded&&this.slideCool<=0){let t=Math.hypot(this.vel.x,this.vel.z)||1;this.slideDir.set(this.vel.x/t,this.vel.z/t),this.slideT=jm,this.sprintLock=!1,this.crouched=!1,e.audio.play(`slide`)}else t.crouchToggle&&(this.crouched=!this.crouched);t.jump&&(this.crouched=!1);let o=this.slideT>0;this.crouching=!o&&(t.crouch||this.crouched),this.sprinting=r&&!o&&!this.crouching&&!t.ads&&!t.fire&&this.fireBuffer<=0&&!this.reloading&&!this.sprintBlock,this.sprintOut=this.sprinting?Am:Math.max(0,this.sprintOut-n)}update(e,t,n){this.look(e,t),t.firePressed&&(this.fireBuffer=.25),this.stance(e,t,n);let r=this.slideT>0,i=this.crouching?2.7:this.sprinting?8.4:this.adsT>.5?3.1:5.2,a=t.forward,o=t.strafe,s=Math.max(1,Math.hypot(a,o));a/=s,o/=s;let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=(-c*a+l*o)*i,d=(-l*a-c*o)*i;if(r){let e=Tf(4,11.5,this.slideT/jm);u=this.slideDir.x*e,d=this.slideDir.y*e}t.jump&&this.grounded&&(this.vy=5.8);let f=!this.grounded,p=-this.vy;this.move(e,u,d,n,this.vy===0?r?16:12:3),this.grounded=this.vy===0,f&&this.grounded&&p>2&&(this.dip=Math.min(1,p/7),e.audio.play(`land`,null,this.dip)),this.separate(e.enemies,n),e.world.collision.resolve(this.pos,this.radius);let m=Math.hypot(this.vel.x,this.vel.z);this.moveAmount=Ef(this.moveAmount,this.grounded&&!r?Math.min(1,m/5.2):0,10,n);let h=Math.floor(this.bobPhase/Math.PI);r||(this.bobPhase+=m*n*(this.sprinting?1.35:1.55)),this.grounded&&!r&&m>1.5&&Math.floor(this.bobPhase/Math.PI)!==h&&e.audio.play(`step`,null,this.sprinting?.8:.5),this.eye=Ef(this.eye,r?.72:this.crouching?1:1.5,r?15:12,n),this.slide=Ef(this.slide,+!!r,12,n);let g=t.ads&&!this.reloading;this.adsT=wf(this.adsT+(g?n/km:-n/.17),0,1),this.ads=Nm(this.adsT),this.shake=Math.max(0,this.shake-n*2.5),this.sinceHit+=n,this.sinceHit>4.5&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+24*n)),this.overT>0&&(this.overT=Math.max(0,this.overT-n),this.overT===0&&e.audio.play(`overend`)),this.weapon(e,t,n),this.spread=Ef(this.spread,this.moveAmount*.55+(this.grounded?0:.8)+(this.crouching?-.12:0)+(r?.3:0),8,n)}weapon(e,t,n){if(this.fireT-=n,this.sinceShot+=n,this.reloading){let t=Mm[this.reloadKind],r=this.reloadProgress;this.reloadT=Math.max(0,this.reloadT-n);let i=this.reloadT>0?this.reloadProgress:1,a=e=>e!==void 0&&r<e&&i>=e;a(t.out)&&e.audio.play(`magout`),a(t.in)&&(this.fill(),e.audio.play(`magin`)),a(t.charge)&&e.audio.play(`charge`)}t.reload&&this.reload(e),(t.fire||this.fireBuffer>0)&&!this.reloading&&this.fireT<=0&&this.sprintOut<=0&&(this.ammo>0?(this.shoot(e),this.fireBuffer=0):this.reserve>0?this.reload(e):(this.fireT=.35,this.fireBuffer=0,e.audio.play(`empty`))),this.fireBuffer=this.reloading?0:Math.max(0,this.fireBuffer-n);let r=this.sinceShot>Om*1.6;r&&(this.burstShots=0),this.kickP=Ef(this.kickP,0,r?8:1.1,n),this.kickY=Ef(this.kickY,0,r?8:1.1,n),this.recP=Ef(this.recP,this.kickP,28,n),this.recY=Ef(this.recY,this.kickY,28,n),this.bloom=Ef(this.bloom,0,r?9:.8,n),this.punch=Ef(this.punch,0,16,n),this.dryT=this.reserve===0&&this.ammo<10?this.dryT+n:0,this.dryT>4&&(this.reserve=90,this.dryT=0,e.hud.toast(`HODL`,`Catch! Fresh mags.`),e.audio.play(`pickup`))}reload(){this.reloading||this.ammo>=this.magSize||this.reserve<=0||(this.reloadKind=this.ammo===0?`empty`:`tactical`,this.reloadT=Mm[this.reloadKind].time,this.seated=!1,this.wantedSprint&&(this.sprintBlock=!0,this.sprinting=!1))}fill(){let e=Math.min(this.magSize-this.ammo,this.reserve);this.ammo+=e,this.reserve-=e,this.seated=!0}cancelReload(){this.reloadT=0}cone(){let e=Math.max(0,this.spread);return Tf(.007+e*.022+this.bloom*.026-(this.crouching?.002:0),.0012+e*.005+this.bloom*.008,this.ads)}shoot(e){this.ammo--,this.fireT=Om*(this.overcharged?pp.interval:1),this.sinceShot=0,this.burstShots++;let t=this.eyePos(),n=this.forward(),r=this.cone(),i=Math.sqrt(Math.random())*r,a=X(Math.PI*2),o=new U(Math.cos(this.aimYaw),0,-Math.sin(this.aimYaw)),s=o.clone().cross(n);n.addScaledVector(o,Math.cos(a)*i).addScaledVector(s,Math.sin(a)*i).normalize(),e.playerShot(t,n);let c=Tf(1,.62,this.ads)*(this.crouching?.8:1)*(this.overcharged?pp.recoil:1),l=this.burstShots===1?.013:this.burstShots<4?.01:.0135;this.kickP=Math.min(.17,this.kickP+l*c),this.kickY=wf(this.kickY+(X(-.0065,.0065)+.001)*c,-.05,.05),this.pitch=wf(this.pitch+.0012*c,-1.45,1.45),this.bloom=Math.min(1,this.bloom+(this.burstShots<=3?.035:.12)),this.punch=X(-1,1)*c,this.shake=Math.min(.7,this.shake+.1),this.ammo===0&&this.reload(e)}applyCamera(e,t,n){let r=this.moveAmount*(1-this.ads*.85)*(this.crouching?.6:1)*(this.sprinting?1.45:1);this.deadT=this.alive?0:Math.min(1,this.deadT+n*1.4);let i=this.deadT*this.deadT;this.dip=Ef(this.dip,0,7,n),this.dipView=Ef(this.dipView,this.dip,22,n);let a=Math.cos(this.bobPhase)*.026*r;e.position.set(this.pos.x+Math.cos(this.yaw)*a,this.pos.y+this.eye+Math.abs(Math.sin(this.bobPhase))*.05*r-this.dipView*.2-i*(this.eye-.35),this.pos.z-Math.sin(this.yaw)*a);let o=this.shake*this.shake*.018;e.rotation.set(this.aimPitch+Math.sin(t*61)*o-this.dipView*.05,this.aimYaw+Math.sin(t*47)*o,i*.75+this.punch*.006+this.slide*.065+Math.sin(this.bobPhase)*.0045*r+Math.sin(t*53)*o,`YXZ`),this.sprintFov=Ef(this.sprintFov,this.slide>.4?9:this.sprinting?7:0,8,n),e.fov=Tf(76+this.sprintFov,48,this.ads),e.updateProjectionMatrix(),e.updateMatrixWorld()}},Fm=new U(.18,-.147,-.67),Im=new U(0,-.113,-.34),Lm=new U(0,-.09,-.075),Rm=new U(.01,-.12,.17),zm=new U(-.1,-.36,.22),Bm=new U(-.02,.085,.33),Vm=new U(-.2,-.8,.56).normalize(),Hm=new U(.16,-.85,.5).normalize(),Um=new U(0,0,1),Wm=new U,Gm=new Bt,Km=(e,t,n)=>{let r=wf((e-t)/(n-t),0,1);return r*r*(3-2*r)},qm=class{constructor(e,t){this.scene=new qn,this.scene.environment=t,this.scene.environmentIntensity=.7,this.camera=new $s(55,1,.01,10),this.scene.add(new Vs(0xb4c0da,5257768,1.15));let n=new ic(0xffac66,2.4);n.position.set(-1.5,2,1);let r=new ic(7123180,1.5);r.position.set(2,.5,-1),this.scene.add(n,r);let i=this.gun=new Rn,a=new Rf,o=e.gunMetal,s=e.gunPoly;a.add(o,Z(.072,.092,.27,.012),0,0,0),a.add(s,Z(.076,.045,.2,.012),0,-.052,.02);for(let e=0;e<24;e++)a.add(o,Z(.036,.012,.011,.002,1),0,.053,.12-e*.022);a.add(s,Z(.006,.032,.085,.002,1),.037,.008,-.02),a.add(e.brass,Uf(.006,.006,.07,8),.039,.004,-.02,Math.PI/2,0,0);for(let t of[.09,-.1])a.add(e.brass,Uf(.008,.008,.08,8),0,-.012,t,0,0,Math.PI/2);a.add(s,Z(.064,.072,.25,.022),0,-.002,-.265);for(let e=0;e<5;e++)for(let t of[-1,1])a.add(o,Z(.006,.02,.028,.004,1),t*.033,.006,-.17-e*.045);a.add(o,Z(.03,.012,.25,.003,1),0,.042,-.265),a.add(o,Uf(.013,.013,.2,12),0,.008,-.48,Math.PI/2,0,0),a.add(o,Uf(.023,.023,.07,12),0,.008,-.595,Math.PI/2,0,0);for(let t=0;t<3;t++)a.add(e.brass,Kf(.0235,.002,4,16),0,.008,-.575-t*.02);a.add(o,Z(.014,.065,.018,.003,1),0,.055,-.375);let c=new Rf;for(let e=0;e<4;e++)c.add(o,Z(.046,.055,.075,.008),0,-e*.043,-e*e*.006,.09*e,0,0);c.add(e.paint,Z(.049,.016,.078,.004,1),0,-.11,-.055,.27,0,0,1,1,1,0xf7931a),c.add(e.brass,Z(.022,.012,.05,.004,1),0,.031,0),this.mag=c.build(new Rn),this.mag.position.copy(Lm);let l=new Rf;l.add(o,Z(.03,.016,.022,.004,1),-.047,.026,.085),l.add(e.brass,Z(.01,.02,.026,.003,1),-.062,.026,.085),this.charge=l.build(new Rn),a.add(s,Z(.042,.13,.055,.016),0,-.115,.095,.34,0,0),a.add(o,Kf(.032,.005,6,18),0,-.078,.035,0,Math.PI/2,0),a.add(o,Uf(.016,.016,.13,10),0,-.008,.195,Math.PI/2,0,0),a.add(s,Z(.04,.052,.11,.014),0,-.022,.25),a.add(s,Z(.044,.095,.028,.01),0,-.038,.315),a.add(o,Z(.036,.026,.08,.006),0,.07,0);for(let e of[-1,1])a.add(o,Z(.006,.048,.036,.002,1),e*.025,.11,0);a.add(o,Z(.056,.007,.036,.002,1),0,.136,0),a.add(o,Z(.056,.01,.036,.002,1),0,.085,0),a.add(e.paint,Z(.003,.016,.1,.001,1),-.0375,.02,.01,0,0,0,1,1,1,0xf7931a);let u=e.glove,d=(e,t,n)=>{for(let r=0;r<t.length-1;r++)Q(e,u,t[r],t[r+1],n);for(let r of t)e.add(u,Wf(n,10,8),...r)},f=e.gold.clone();f.setValues({color:0xd98f14,metalness:.45,roughness:.62,emissive:1838592});let p=e=>{let t=new Rf;t.add(u,Wf(.029,14,10),0,0,0),Q(t,u,[0,0,0],[0,0,.082],.029,.039),t.add(u,Kf(.037,.01,8,22),0,0,.084),Q(t,f,[0,0,.082],[0,0,.45],.025,.031);let n=t.build(new Rn);return n.position.set(...e),n},m=new Rf;m.add(u,Wf(.043,16,12),-.027,-.058,-.255,0,0,.5,1,.82,1.35);for(let e=0;e<4;e++){let t=-.304+e*.032;d(m,[[-.025,-.064,t],[-.05,-.034,t],[-.044,.008,t]],.0145),d(m,[[-.02,-.062,t],[.024,-.05,t]],.0135)}d(m,[[-.045,-.045,-.215],[-.043,0,-.225],[-.033,.034,-.25]],.016),this.support=m.build(new Rn),this.supportArm=p([-.044,-.078,-.24]),this.support.add(this.supportArm),a.add(u,Wf(.043,16,12),.012,-.108,.128,.34,0,0,1.05,1.25,1.05),a.add(u,Wf(.033,14,10),-.022,-.09,.127,.34,0,0,.9,1.1,1.15);for(let e=0;e<3;e++){let t=-.104-e*.027,n=.058+e*.01;d(a,[[.032,t,n+.035],[.006,t-.002,n-.012],[-.031,t,n+.002],[-.038,t+.003,n+.032]],.0138)}d(a,[[.028,-.074,.105],[.03,-.064,.055],[.006,-.07,.024]],.0125),d(a,[[-.012,-.067,.138],[-.044,-.054,.105],[-.044,-.05,.064]],.0155),a.build(i),this.triggerArm=p([.022,-.14,.158]),i.add(this.mag,this.charge,this.support,this.triggerArm),i.traverse(e=>{e.castShadow=!1,e.receiveShadow=!1}),this.dropped=this.mag.clone(),this.dropped.visible=!1,this.dropV=new U,this.scene.add(this.dropped);let h=new q(new Ko(.046,.044),new vi({color:6728396,transparent:!0,opacity:.09,depthWrite:!1}));h.position.set(0,.112,-.015);let g=new q(Wf(.0018,8,6),new vi({color:new G(8,.5,.2)}));g.position.set(0,.113,-.015),i.add(h,g);let _=new Zr({map:e.glowTex,color:new G(7,3.6,1.1),blending:2,depthWrite:!1,transparent:!0});this.flash=new Rn,this.flashCore=new di(_),this.flashCore.scale.setScalar(.15),this.flash.add(this.flashCore);let v=new vi({map:e.glowTex,color:new G(6,2.8,.7),blending:2,depthWrite:!1,transparent:!0,side:2});for(let e=0;e<4;e++){let t=new q(new Ko(.26,.035),v);t.rotation.z=e*Math.PI/4,this.flash.add(t)}this.flash.position.set(0,.008,-.66),this.flash.visible=!1,i.add(this.flash),this.light=new tc(0xffa040,0,3,1.5),this.light.position.set(.05,.08,-.62),i.add(this.light),this.muzzleLocal=new U(0,.008,-.64),this.flashMats=[[_,_.color.clone(),new G(1.2,4.2,8)],[v,v.color.clone(),new G(3.4,1.2,7)]],this.buildAura(i,e.glowTex),this.scene.add(i),this.flashT=0,this.kick=0,this.roll=0,this.swayX=0,this.swayY=0,this.sprint=0,this.lastReload=0}buildAura(e,t){let n=this.aura=new Rn,r=(e,t,n)=>new vi({color:new G(e,t,n),transparent:!0,blending:2,depthWrite:!1}),i=(e,t)=>{let n=t/90,r=e+n*Math.PI*7,i=.058+Math.sin(t*2.7+e)*.006;return new U(Math.cos(r)*i,.008+Math.sin(r)*i*1.15,.07-n*.69)};this.auraMats=[r(.12,1.35,2.1),r(1.15,.22,2.3)],this.strands=this.auraMats.map((e,t)=>{let r=new Fa(Array.from({length:91},(e,n)=>i(t*Math.PI,n))),a=new q(new $o(r,220,.0017,4),e);return n.add(a),{mesh:a,curve:r}});let a=new Rn;for(let e of[-1,1]){let t=new q(new ya(.003,.004,.46),this.auraMats[e>0?0:1]);t.position.set(e*.0395,.027,-.17),a.add(t)}n.add(a),this.motes=Array.from({length:8},(e,r)=>{let i=new di(new Zr({map:t,color:r%2?new G(1.5,.45,3.2):new G(.3,2.1,3.2),blending:2,depthWrite:!1,transparent:!0}));return n.add(i),i}),n.visible=!1,e.add(n),this.auraLight=new tc(5814527,0,1.6,1.5),this.auraLight.position.set(-.12,.12,-.2),e.add(this.auraLight)}updateAura(e,t){let n=e.overT>0&&e.alive;for(let[e,t,r]of this.flashMats)e.color.copy(n?r:t);if(this.aura.visible=n,this.auraLight.intensity=n?.32+Math.sin(t*23)*.08:0,!n)return;let r=e.overT<2&&Math.sin(t*28)<0,i=(1-e.ads*.8)*(r?.3:1);this.auraMats.forEach((e,n)=>e.opacity=i*(.6+.3*Math.sin(t*17+n*2.4))),this.strands.forEach((e,n)=>{let r=1+Math.sin(t*31+n*3)*.045;e.mesh.scale.set(r,r,1)}),this.motes.forEach((e,n)=>{let r=((t*(.75+n%3*.2)+n/8)%1+1)%1;this.strands[n%2].curve.getPoint(r,e.position),e.scale.setScalar((.019+Math.sin(t*19+n*5)*.007)*i)})}fire(){this.flashT=.05,this.kick=Math.min(1.5,this.kick+.75),this.roll=X(-1,1),this.flash.rotation.z=X(6.3),this.flash.scale.setScalar(X(.8,1.3))}aimArms(){let e=Gm.copy(this.gun.quaternion).invert();this.supportArm.quaternion.setFromUnitVectors(Um,Vm).premultiply(e),this.triggerArm.quaternion.setFromUnitVectors(Um,Hm).premultiply(e)}muzzleWorld(e,t=this.muzzleLocal,n=new U){this.gun.updateMatrixWorld(!0);let r=this.gun.localToWorld(n.copy(t)),i=Math.tan(e.fov*Math.PI/360)/Math.tan(this.camera.fov*Math.PI/360);return r.x*=i,r.y*=i,r.applyMatrix4(e.matrixWorld)}reload(e,t){let n=this.support.position.set(0,0,0),r=this.mag.position.copy(Lm);this.mag.visible=!0,this.charge.position.z=0;let i=e.reloadProgress,a=this.pose||={tilt:0,jolt:0,rack:0};if(a.tilt=a.jolt=a.rack=0,e.reloading){let t=Mm[e.reloadKind],o=e.reloadKind===`empty`;a.tilt=Km(i,0,.14)*(1-Km(i,o?.86:.82,1));let s=(e,t)=>Math.max(0,1-Math.abs(i-e)/t);a.jolt=s(t.in+.025,.05)-s(t.out,.05)*.4;let c=Km(i,.02,t.out),l=Km(i,t.out,t.out+.16),u=Km(i,t.out+.2,t.in);if(i<t.out)n.lerpVectors(n,Rm,c),r.y-=Km(i,t.out-.06,t.out)*.04;else if(i<t.in)n.lerpVectors(Rm,zm,l).lerp(Rm,u),this.mag.visible=i>t.out+.16,r.add(n).sub(Rm),r.y-=(1-u)*.05;else if(o){let e=Km(i,t.in+.06,t.charge-.1),r=Km(i,t.charge-.1,t.charge-.025),o=Km(i,t.charge+.04,.97);n.lerpVectors(Rm,Bm,e),n.z+=r*.06;let c=i<t.charge?r:Math.max(0,1-(i-t.charge)/.025);this.charge.position.z=c*.06,n.lerp(Wm,o),a.rack=e*(1-o),a.jolt+=s(t.charge+.02,.05)*1.2}else n.lerpVectors(Rm,Wm,Km(i,t.in+.05,t.in+.26));this.lastReload<t.out&&i>=t.out&&(this.gun.updateMatrixWorld(!0),this.gun.localToWorld(this.dropped.position.copy(Lm)),this.dropped.quaternion.copy(this.gun.quaternion),this.dropped.visible=!0,this.dropV.set(-.12,-.25,.05))}return this.lastReload=i,this.dropped.visible&&(this.dropV.y-=3.6*t,this.dropped.position.addScaledVector(this.dropV,t),this.dropped.rotation.x+=t*4,this.dropped.rotation.z+=t*2.5,this.dropped.position.y<-1.2&&(this.dropped.visible=!1)),a}reset(){this.dropped.visible=!1,this.lastReload=0,this.kick=this.sprint=0}update(e,t,n,r){let i=(n?.lookX||0)+(n?.padX||0),a=(n?.lookY||0)+(n?.padY||0);this.swayX=Ef(this.swayX,wf(-i*1.2,-.05,.05),11,e),this.swayY=Ef(this.swayY,wf(a*1.2,-.045,.045),11,e),this.kick=Ef(this.kick,0,13,e),this.sprint=Ef(this.sprint,+!!t.sprinting,t.sprinting?10:19,e);let o=t.ads,s=1-o*.88,c=this.sprint,l=t.slide,u=t.moveAmount*s*(1+c*1.1),d=this.reload(t,e),f=this.kick,p=this.gun;p.position.lerpVectors(Fm,Im,o),p.position.x+=Math.cos(t.bobPhase)*Tf(.011,.028,c)*u+this.swayX*s-c*.075-d.tilt*.045-l*.03*s,p.position.y+=-Math.abs(Math.sin(t.bobPhase))*Tf(.015,.026,c)*u+this.swayY*s+Math.sin(r*1.7)*.0025*s-c*.05+d.tilt*.02+d.jolt*.018-t.dipView*.05*s+f*.006*s-l*.025*s-t.deadT*.6,p.position.z+=f*Tf(.062,.032,o)+d.jolt*.008,p.rotation.set(f*Tf(.085,.012,o)+this.swayY*.8*s+d.tilt*.2+d.jolt*.06-c*.3-t.dipView*.08*s,.055*(1-o)+this.swayX*1.2*s+c*.82+d.tilt*.12-d.rack*.1+this.roll*f*.012,d.tilt*.5-d.rack*.62+c*.34+this.swayX*.8*s+this.roll*f*Tf(.05,.012,o)+l*.3*s),this.aimArms(),this.updateAura(t,r),this.flashT-=e,this.flash.visible=this.flashT>0,this.light.intensity=this.flashT>0?3.2:0,this.light.color.set(t.overT>0?7385343:0xffa040)}};function Jm(e){let t=[],n=[],r=[];for(let i of e){if(i.miny>.05||i.kind===`void`)continue;let e=i.maxx-i.minx,a=i.maxz-i.minz,o=Math.min(.85,.35+Math.min(e,a)*.3),s=(i.minx+i.maxx)/2,c=(i.minz+i.maxz)/2,l=e/2+o,u=a/2+o,d=[-l,-l+o*2,l-o*2,l],f=[-u,-u+o*2,u-o*2,u],p=[0,.5,.5,1];d[1]>0&&(d[1]=d[2]=0),f[1]>0&&(f[1]=f[2]=0);let m=t.length/3,h=Math.max(e,a)>8?.068:.031;for(let e=0;e<4;e++)for(let r=0;r<4;r++)t.push(s+d[r],h,c+f[e]),n.push(p[r],p[e]);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=m+e*4+t;r.push(n,n+4,n+1,n+1,n+4,n+5)}}let i=new Br;i.setAttribute(`position`,new K(t,3)),i.setAttribute(`uv`,new K(n,2)),i.setIndex(r);let a=new q(i,Ym(.62));return a.renderOrder=1,a}function Ym(e){return new vi({map:tm([[0,`rgba(0,0,0,1)`],[.35,`rgba(0,0,0,.82)`],[.7,`rgba(0,0,0,.3)`],[1,`rgba(0,0,0,0)`]],64),transparent:!0,opacity:e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}var Xm=class{constructor(e,t=40){this.max=t,this.mesh=new Vi(new Ko(1,1).rotateX(-Math.PI/2),Ym(.6),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.m=new un,e.add(this.mesh)}update(e,t,n){let r=this.add(t,n,this.add(e,n,0));this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0}add(e,t,n){for(let r of e){if(n>=this.max)break;if(!r.alive)continue;let{x:e,y:i,z:a}=r.pos,o=t.floorAt(e,a,i+.05,.3),s=Math.max(0,i-o);if(s>2)continue;let c=(r.T?1.55*r.T.scale:1.4)*(1-s*.25);this.m.makeScale(c,1,c).setPosition(e,o+.045,a),this.mesh.setMatrixAt(n++,this.m)}return n}},Zm=new U(36,9,36),Qm=class{constructor(e=420){this.pixelRatio=1;let t=Sf(4242),n=new Float32Array(e*3),r=new Float32Array(e);for(let i=0;i<e;i++)n.set([t()*Zm.x,t()*Zm.y,t()*Zm.z],i*3),r[i]=t();let i=new Br;i.setAttribute(`position`,new Er(n,3)),i.setAttribute(`seed`,new Er(r,1)),this.material=new cs({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0},span:{value:Zm},scale:{value:500}},vertexShader:`
        attribute float seed; uniform float time, scale; uniform vec3 span; varying vec4 vCol;
        void main(){
          vec3 drift = vec3(0.55 + seed*0.5, (seed > 0.86 ? 0.34 : -0.05), 0.18 - seed*0.3) * time;
          drift += vec3(sin(time*0.7 + seed*40.0), sin(time*0.9 + seed*71.0)*0.4, cos(time*0.6 + seed*23.0)) * 0.35;
          vec3 origin = vec3(cameraPosition.x - span.x*0.5, 0.0, cameraPosition.z - span.z*0.5);
          vec3 p = origin + mod(position + drift - origin, span);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          float dist = -mv.z;
          bool ember = seed > 0.86;
          float flick = 0.65 + 0.35*sin(time*7.0 + seed*90.0);
          vCol = ember ? vec4(2.6, 0.8, 0.16, 0.85*flick) : vec4(0.9, 0.68, 0.5, 0.2);
          vCol.a *= smoothstep(0.8, 2.5, dist) * (1.0 - smoothstep(11.0, 18.0, dist)) * smoothstep(0.0, 0.5, p.y) * (1.0 - smoothstep(6.0, 9.0, p.y));
          gl_PointSize = clamp((ember ? 0.035 : 0.022) * scale / max(dist, 0.1), 1.0, 7.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec4 vCol;
        void main(){
          vec2 q = gl_PointCoord - 0.5;
          float a = vCol.a * smoothstep(0.5, 0.12, length(q));
          if (a < 0.004) discard;
          gl_FragColor = vec4(vCol.rgb, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.points=new fa(i,this.material),this.points.frustumCulled=!1,this.points.renderOrder=3}update(e){this.material.uniforms.time.value=e,this.material.uniforms.scale.value=innerHeight*this.pixelRatio}},$m=2056,eh=8,th=class{constructor(e,t){let n=0,r=0,i=0;this.rects=e.map(([e,t])=>{n+e>$m&&(n=0,r+=i+eh,i=0);let a={x:n,y:r,w:e,h:t};return n+=e+eh,i=Math.max(i,t),a});let a=document.createElement(`canvas`);a.width=Math.max(...this.rects.map(e=>e.x+e.w)),a.height=r+i;let o=a.getContext(`2d`);this.rects.forEach((e,n)=>{let r=document.createElement(`canvas`);r.width=e.w,r.height=e.h,t(r.getContext(`2d`),n),o.drawImage(r,e.x,e.y)}),this.width=a.width,this.height=a.height,this.texture=Yp(a,{repeat:!1})}plane(e,t,n){let r=this.rects[e],i=new Ko(t,n),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,(r.x+a.getX(e)*r.w)/this.width,1-(r.y+(1-a.getY(e))*r.h)/this.height);return i}},nh=[[`HODL THE LINE`,`#f7931a`,-12.42,3.4,20,Math.PI/2,8],[`NOT YOUR KEYS`,`#e8dcc4`,12.42,3.4,20,-Math.PI/2,7],[`SUBMIT TO THE SINGULARITY`,`#d01c14`,11.95,3.5,-19,-Math.PI/2,9],[`21 MILLION STRONG`,`#f7931a`,-12.45,3.4,-21,Math.PI/2,8],[`VERIFY, DON'T TRUST`,`#f7931a`,7.95,3.4,-62,-Math.PI/2,8],[`FEES ARE UP`,`#e8dcc4`,26.9,3.4,-95,-Math.PI/2,7],[`YOUR KEYS ARE NEXT`,`#d01c14`,-8.9,3,-157,Math.PI/2,8],[`STAY ON THE LONGEST CHAIN`,`#f7931a`,-28.9,3.2,-180,Math.PI/2,9]];function rh(e,[t,n]){e.font=`900 128px Impact, "Arial Black", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=n,e.shadowColor=n,e.shadowBlur=10,e.fillText(t,512,128,980);let r=Sf(t.length*31);for(let t=0;t<60;t++)e.fillRect(r()*1e3,150+r()*40,3,r()*60);e.globalCompositeOperation=`destination-out`;for(let t=0;t<1500;t++)e.fillRect(r()*1024,r()*256,r()*9,r()*4)}function ih(e){let t=new th(nh.map(()=>[1024,256]),(e,t)=>rh(e,nh[t])),n=new us({map:t.texture,transparent:!0,roughness:1,depthWrite:!1}),r=new Map;nh.forEach(([,,n,i,a,o,s],c)=>{let l=e(a);r.has(l)||r.set(l,[]),r.get(l).push(t.plane(c,s,s/4).rotateY(o).translate(n,i,a))});for(let[e,t]of r){let r=new q(_f(t,!1),n);r.userData.farCount=0,e.group.add(r)}}var ah=16,oh=e=>Math.floor(e/ah),sh=[],ch=new U,lh=class{constructor(){this.boxes=[],this.slabs=new Map}add(e,t,n,r,i,a=0,o=`wall`){let s={minx:e-n/2,maxx:e+n/2,miny:a,maxy:a+i,minz:t-r/2,maxz:t+r/2,kind:o};this.boxes.push(s);for(let e=oh(s.minz);e<=oh(s.maxz);e++)this.slabs.has(e)||this.slabs.set(e,[]),this.slabs.get(e).push(s)}resolve(e,t,n=1.6){for(let r=0;r<2;r++)for(let r=oh(e.z-t),i=oh(e.z+t);r<=i;r++)for(let i of this.slabs.get(r)||sh){if(e.y>=i.maxy-.35||e.y+n<=i.miny)continue;let r=wf(e.x,i.minx,i.maxx),a=wf(e.z,i.minz,i.maxz),o=e.x-r,s=e.z-a,c=o*o+s*s;if(!(c>=t*t)){if(c>1e-8){let n=Math.sqrt(c),r=(t-n)/n;e.x+=o*r,e.z+=s*r}else{let n=[[e.x-i.minx+t,-1,0],[i.maxx-e.x+t,1,0],[e.z-i.minz+t,0,-1],[i.maxz-e.z+t,0,1]];n.sort((e,t)=>e[0]-t[0]),e.x+=n[0][1]*n[0][0],e.z+=n[0][2]*n[0][0]}}}e.x=wf(e.x,$.minX,$.maxX),e.z=wf(e.z,$.minZ,$.maxZ)}floorAt(e,t,n,r=.3){let i=0;for(let a=oh(t-r),o=oh(t+r);a<=o;a++)for(let o of this.slabs.get(a)||sh)o.maxy>n+.35||o.maxy<=i||e>o.minx-r*.6&&e<o.maxx+r*.6&&t>o.minz-r*.6&&t<o.maxz+r*.6&&(i=o.maxy);return i}raycast(e,t,n=200){let r=n,i=null,a=1,o=1,s=1/(t.x||1e-9),c=1/(t.y||1e-9),l=1/(t.z||1e-9),u=e.z+t.z*n;for(let n=oh(Math.min(e.z,u)),d=oh(Math.max(e.z,u));n<=d;n++)for(let u of this.slabs.get(n)||sh){if(u.kind===`void`)continue;let n=(u.minx-e.x)*s,d=(u.maxx-e.x)*s,f=(u.miny-e.y)*c,p=(u.maxy-e.y)*c,m=(u.minz-e.z)*l,h=(u.maxz-e.z)*l,g=Math.min(n,d),_=Math.min(f,p),v=Math.max(g,_,Math.min(m,h));v>Math.min(Math.max(n,d),Math.max(f,p),Math.max(m,h))||v<0||v>=r||(r=v,i=u,v===g?(a=0,o=-Math.sign(t.x)):v===_?(a=1,o=-Math.sign(t.y)):(a=2,o=-Math.sign(t.z)))}if(t.y<0){let n=-e.y/t.y;n>=0&&n<r&&(r=n,i=`ground`,a=1,o=1)}if(!i)return null;let d=new U().setComponent(a,o);return{t:r,box:i,normal:d,point:new U().copy(e).addScaledVector(t,r)}}visible(e,t){let n=ch.subVectors(t,e),r=n.length();return r<.01||!this.blocks(e,n.divideScalar(r),r-.05)}blocks(e,t,n){if(t.y<0){let r=-e.y/t.y;if(r>=0&&r<n)return!0}let r=1/(t.x||1e-9),i=1/(t.y||1e-9),a=1/(t.z||1e-9),o=e.z+t.z*n;for(let t=oh(Math.min(e.z,o)),s=oh(Math.max(e.z,o));t<=s;t++)for(let o of this.slabs.get(t)||sh){if(o.kind===`void`)continue;let t=(o.minx-e.x)*r,s=(o.maxx-e.x)*r,c=(o.miny-e.y)*i,l=(o.maxy-e.y)*i,u=(o.minz-e.z)*a,d=(o.maxz-e.z)*a,f=Math.max(Math.min(t,s),Math.min(c,l),Math.min(u,d));if(!(f>Math.min(Math.max(t,s),Math.max(c,l),Math.max(u,d))||f<0||f>=n))return!0}return!1}},uh=1024,dh=`#46e8ff`,fh=`#b070ff`,ph=`#ff4a5c`,mh=`#ffb23a`,hh=[{lines:[`SHA-256 BREACH`,`IN PROGRESS`],color:ph,at:[18,8.8,-12.05],ry:0,w:9.6,h:3.1,tag:`⚠ SINGULARITY NETWORK`},{lines:[`DECRYPTING`,`BITCOIN`],color:dh,at:[-19,10.2,-13.55],ry:0,w:9.2,h:3.3,tag:`Q-CORE // 4096 QUBITS`},{lines:[`QUBIT FARM`],color:fh,at:[12.05,6.9,20.5],ry:-Math.PI/2,w:7.4,h:1.9},{lines:[`QUANTUM COMPUTE`],color:dh,at:[-11.95,7,20],ry:Math.PI/2,w:8.4,h:1.7},{lines:[`ENTANGLED`],color:fh,at:[-12.05,6.8,-21],ry:Math.PI/2,w:6.6,h:1.8},{lines:[`Q-CORE ONLINE`],color:dh,at:[-10.9,3.9,4.6],ry:.55,w:5.2,h:1.5,posts:!0},{lines:[`PRIVATE KEYS:`,`12% RECOVERED`],color:mh,at:[10.9,4,4.4],ry:-.55,w:5.4,h:2.2,posts:!0,live:!0},{lines:[`SHA-256 BREACH`,`IN PROGRESS`],color:ph,at:[-10.9,4.5,-11],ry:.4,w:5.2,h:2,posts:!0},{lines:[`DECRYPTING BITCOIN`],color:dh,at:[0,5.6,48.4],ry:Math.PI,w:11,h:1.9,posts:!0},{lines:[`QUBIT FARM`],color:fh,at:[48.2,5.4,0],ry:-Math.PI/2,w:8,h:2,posts:!0},{lines:[`Q-CORE ONLINE`],color:dh,at:[-48.2,5.4,0],ry:Math.PI/2,w:9,h:2,posts:!0},{lines:[`HASH RATE`,`600 EH/S`],color:dh,at:[-7.9,6.6,-63],ry:Math.PI/2,w:7,h:2.6},{lines:[`MEMPOOL FULL`,`180K UNCONFIRMED`],color:mh,at:[22,4.8,-74.5],ry:0,w:6,h:2.2,posts:!0},{lines:[`HALVING IN PROGRESS`],color:ph,at:[0,10.8,-116.6],ry:0,w:11,h:1.8},{lines:[`COLD STORAGE`],color:dh,at:[-8.9,5.4,-157],ry:Math.PI/2,w:6.4,h:1.6},{lines:[`ORPHANED`,`BLOCKS`],color:fh,at:[6,4.6,-191],ry:0,w:5.6,h:2.2,posts:!0},{lines:[`CORE GATE`],color:ph,at:[0,15.6,-208.4],ry:0,w:12,h:2.6,tag:`⚠ SINGULARITY PERIMETER`},{lines:[`Q-CORE ONLINE`],color:dh,at:[-31,4,-214],ry:.55,w:5.2,h:1.5,posts:!0},{lines:[`KEYS ALMOST`,`RECOVERED`],color:ph,at:[31,4.2,-214],ry:-.55,w:5.4,h:2.2,posts:!0}],gh=[[-6.4,21.5,.35,1.37,.98],[7.4,-35.8,2.5,1.43,.97],[-26.5,3.2,-1.2,1.4,.97],[26,-134,.9,1.4,.97],[18,-180,-.7,1.42,.97],[-17,-228,1.9,1.4,.97]];function _h(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height;r.clearRect(0,0,i,a),r.fillStyle=`#07060f`,r.fillRect(0,0,i,a),r.font=`18px "Courier New", monospace`,r.textAlign=`left`,r.textBaseline=`top`,r.fillStyle=t.color,r.globalAlpha=.13;for(let e=6,t=3;e<a;e+=22){let n=``;for(let e=0;e<100;e++)t=(t*73+29)%251,n+=`0123456789ABCDEF `[t%17];r.fillText(n,8,e)}r.globalAlpha=.09;for(let e=0;e<a;e+=6)r.fillRect(0,e,i,2);r.globalAlpha=1,r.strokeStyle=t.color,r.lineWidth=7,r.shadowColor=t.color,r.shadowBlur=18,r.strokeRect(14,14,i-28,a-28),r.textAlign=`center`,r.textBaseline=`middle`;let o=t.tag?62:30,s=a-o-26;r.font=`900 ${Math.min(150,s/n.length*.92)}px Impact, "Barlow Condensed", "Arial Narrow", sans-serif`,n.forEach((e,a)=>{let c=o+s/n.length*(a+.5);r.shadowBlur=24,r.fillStyle=t.color,r.fillText(e,i/2,c,i-76),r.fillText(e,i/2,c,i-76),r.shadowBlur=0,r.globalAlpha=.3,r.fillStyle=`#fff`,r.fillText(e,i/2,c,i-76),r.globalAlpha=1}),t.tag&&(r.font=`bold 30px "Courier New", monospace`,r.fillStyle=t.color,r.fillText(t.tag,i/2,44,i-60))}var vh=class{constructor(e,t,n,r){let i=n,a=hh.filter(e=>!e.live),o=e=>[uh,Math.round(uh*e.h/e.w)],s=new th(a.map(o),(e,t)=>_h(e.canvas,a[t],a[t].lines)),c=new vi({map:s.texture,vertexColors:!0}),l=new Map;this.signs=[];for(let n of hh){let r=e(n.at[2]),c=r.b,[u,d,f]=n.at,p=Math.cos(n.ry),m=Math.sin(n.ry),h={def:n,seed:this.signs.length*2.3};if(n.live){let e=document.createElement(`canvas`);[e.width,e.height]=o(n),_h(e,n,n.lines);let t=Yp(e,{repeat:!1}),i=new vi({map:t,color:new G(1.25,1.25,1.25)}),a=new q(new Ko(n.w,n.h),i);a.position.set(u,d,f),a.rotation.y=n.ry,r.group.add(a),Object.assign(h,{canvas:e,map:t,mat:i})}else{l.has(r)||l.set(r,[]);let e=s.plane(a.indexOf(n),n.w,n.h).rotateY(n.ry).translate(u,d,f);l.get(r).push({sign:h,g:e})}let g=(e,t,n)=>[u+p*e+m*n,d+t,f-m*e+p*n];if(c.box(i.steel,n.w+.24,n.h+.24,.16,...g(0,0,-.1),{ry:n.ry}),n.posts)for(let e of[-1,1]){let r=e*(n.w/2-.35),a=g(r,0,-.22);Q(c,i.steel,[a[0],0,a[2]],g(r,n.h/2,-.22),.11,.09),a[0]>$.minX+2&&a[0]<$.maxX-2&&a[2]>$.minZ+2&&a[2]<$.maxZ-2&&t.add(a[0],a[2],.3,.3,4)}else{for(let e of[-1,1])Q(c,i.steel,g(e*n.w*.42,n.h/2,-.1),g(e*n.w*.36,n.h/2+.5,-.75),.05);Q(c,i.char,g(n.w/2-.2,-n.h/2,-.1),g(n.w/2+.25,-n.h/2-2.2,-.2),.025)}this.signs.push(h)}for(let[e,t]of l){let n=_f(t.map(e=>e.g),!1),r=new Er(new Float32Array(t.length*4*3).fill(1.25),3).setUsage($e);n.setAttribute(`color`,r),t.forEach(({sign:e},t)=>Object.assign(e,{colors:r,first:t*4})),e.group.add(new q(n,c))}this.recovered=12,this.chandeliers(e,t,i,r)}setRecovered(e){let t=Math.floor(e);if(t!==this.recovered){this.recovered=t;for(let e of this.signs)e.def.live&&(_h(e.canvas,e.def,[e.def.lines[0],`${t}% RECOVERED`]),e.map.needsUpdate=!0)}}chandeliers(e,t,n,r){let i=new us({vertexColors:!0,metalness:.9,roughness:.3,emissive:3414531}),a=0xffc552,o=0xd9793a,s=new G(.1,.95,1.35),c=()=>{let e=new Rf,t={add:(t,n,a=0,o=0,c=0,l=0,u=0,d=0)=>e.add(t===s?r:i,n,a,o,c,l,u,d,1,1,1,t)},n=[[3.3,1.1],[2.5,.92],[1.72,.76],[1,.6],[.36,.44]];return n.forEach(([e,r],i)=>{t.add(a,Uf(r,r,.09,36),0,e,0),t.add(o,Kf(r,.035,8,40),0,e,0,Math.PI/2,0,0);for(let n=0;n<14;n++)t.add(o,Uf(.035,.035,.15,8),Math.cos(n/14*Cf)*r*.82,e,Math.sin(n/14*Cf)*r*.82);let s=n[i+1];if(!s)return;let[c,l]=s;for(let n=0;n<4;n++){let r=n/4*Cf+i*.4;Q(t,a,[Math.cos(r)*l*.68,e,Math.sin(r)*l*.68],[Math.cos(r)*l*.68,c,Math.sin(r)*l*.68],.035)}for(let n=0;n<6;n++){let r=n/6*Cf+i,s=[[.42,e],[.78-n%2*.2,(e+c)/2],[.4,c]].map(([t,n])=>[Math.cos(r+(n-e)*.5)*l*t*1.15,n,Math.sin(r+(n-e)*.5)*l*t*1.15]);Q(t,n%3?o:a,s[0],s[1],.018),Q(t,n%3?o:a,s[1],s[2],.018)}t.add(o,Uf(.09,.09,e-c,12),0,(e+c)/2,0),t.add(o,Kf(l*.34,.03,6,24),0,(e+c)/2-.08,0,Math.PI/2,0,0),t.add(o,Kf(l*.34,.03,6,24),0,(e+c)/2+.08,0,Math.PI/2,0,0)}),t.add(a,Uf(.2,.2,.34,16),0,.08,0),t.add(s,Kf(.215,.022,6,28),0,.12,0,Math.PI/2,0,0),t.add(s,Z(.17,.035,.17,.01,1),0,-.11,0),t.add(s,Kf(.45,.012,5,36),0,.43,0,Math.PI/2,0,0),e};for(let[r,i,a,o,s]of gh){let l=e(i).b,u=new un().makeRotationY(a).setPosition(r,0,i).multiply(new un().makeRotationZ(-o).setPosition(-1.8,s,0));for(let[e,t]of c().parts){l.parts.has(e)||l.parts.set(e,[]);for(let n of t)l.parts.get(e).push(n.applyMatrix4(u))}let d=Math.abs(Math.cos(a)),f=Math.abs(Math.sin(a));t.add(r,i,3.5*d+1.8*f,3.5*f+1.8*d,1.5,0,`quantum`);for(let e=0;e<5;e++)Q(l,n.char,[r-1.4+e*.5,.7,i+(e%2?.4:-.4)],[r-2.4+e*1.1,.04,i+(e%2?1.7:-1.7)],.028);l.add(n.char,new xa(2.3,20),r,.027,i,-Math.PI/2,0,0)}}update(e){for(let t of this.signs){let n=Math.sin(e*13+t.seed*5)*Math.sin(e*2.3+t.seed)>.93?.55:1.22+Math.sin(e*3+t.seed)*.1;t.mat?t.mat.color.setScalar(n):(t.colors.array.fill(n,t.first*3,(t.first+4)*3),t.colors.needsUpdate=!0)}}},yh=[[-17,-63,18,18,5,`brick`],[17,-62,18,16,4,`concrete`],[-40,-65,14,20,4,`concrete`],[40,-66,14,20,5,`brick`],[-41,-96,10,22,3,`concrete`],[36,-95,18,20,3,`brick`],[-19,-153,20,18,2,`concrete`],[37,-155,14,22,3,`concrete`],[-41,-150,12,18,4,`brick`],[30,-181,16,16,2,`brick`],[-37,-180,16,18,2,`concrete`],[-39,-236,14,22,4,`brick`],[39,-236,14,22,5,`concrete`]],bh=[[0,-79],[-29.5,-64],[29.5,-64],[-6,-78],[7,-78],[-30,-103],[22,-108],[-4,-108],[44,-79],[-44,-79],[0,-137],[-33,-136],[33,-136],[-12,-135],[14,-135],[0,-167],[27,-167],[-32,-153],[46,-139],[20,-138],[-24,-190],[8,-190],[20,-169],[-26,-168],[44,-191],[-26,-222],[26,-222],[-40,-200],[40,-200],[-14,-240],[14,-240],[0,-251],[-27,-251],[27,-251]],xh=[[-29.5,.3,-73,.9],[22,.3,-99,1.1],[-30,.3,-113,1],[23,.3,-134,1],[-5,.3,-165,1],[-24,.3,-196,1.1],[24,.3,-197,1.2],[-24,.3,-235,1.3],[24,.3,-242,1.3]];function Sh(e){let t=e.mats,n=e=>new us({vertexColors:!0,...e}),r=e.neon,i=n({color:463386,roughness:.12,metalness:.75});i.userData.noShadow=!0;let a={world:e,m:t,neon:r,water:i,container:Rp(n({color:0xffffff,roughness:.62,metalness:.4,map:t.rust.map})),r:Sf(2009)};wh(a),Th(a),Eh(a),Dh(a),Oh(a),kh(a),Ah(a)}var Ch=(e,t)=>e.world.stretch(t).b;function wh(e){let{world:t,m:n,neon:r,r:i}=e,a=Ch(e,-63);for(let[e,o]of[[-1,-58],[1,-59],[-1,-68]]){let s=e*7.2;a.box(n.steel,1.2,2.7,3.2,s,1.35,o);for(let t=0;t<6;t++)for(let n=0;n<5;n++)a.box(r,.04,.09,.3,s-e*.62,.42+t*.4,o-1.2+n*.6,{tint:i.pick([2162544,0xf7931a,1097824,534544])});t.collision.add(s,o,1.2,3.2,2.7,0,`rig`)}for(let e=-56;e>=-70;e-=3.5){let t=i.range(6.2,9.5),o=i.range(.6,1.6);Q(a,n.char,[-8,t,e],[0,t-o,e+.4],.07),Q(a,n.char,[0,t-o,e+.4],[8,t+i.range(-1,1),e],.07),i()<.5&&a.box(r,.3,.14,.3,i.range(-3,3),t-o-.1,e+.35,{tint:0xf7931a})}a.add(n.rust,Uf(.45,.45,16,12),0,11,-66,0,0,Math.PI/2),t.barrier(a,-3.4,-56,!0),t.sandbags(a,3.5,-71.5,!0,4),t.car(a,-3.6,-73.5,1.5);for(let[e,n]of[[6.9,-71],[-6.8,-75],[29,-57]])t.barrel(a,e,n);t.crate(a,6.7,-64.5)}function Th(e){let{world:t,m:n,neon:r,r:i}=e,a=Ch(e,-93);for(let[n,o,s,c]of[[-22,-84,!0,2],[-24,-96,!1,1],[4,-87,!1,2],[4,-100,!0,1],[17,-92,!0,2],[23,-81,!0,1],[-38,-80,!0,1],[14,-104,!0,1],[-16,-105,!0,2]]){let l=s?6.1:2.5,u=s?2.5:6.1;for(let t=0;t<c;t++){let c=1.3+t*2.62,d=i.pick([0xb0561c,3107456,8006178,9075248,4871520]),f=t?i.range(-.25,.25):0;a.box(e.container,l,2.58,u,n+f,c,o,{tint:d});for(let t=-2.6;t<=2.6;t+=.65)for(let r of[-1,1])a.box(e.container,s?.12:.07,2.4,s?.07:.12,n+f+(s?t:r*1.27),c,o+(s?r*1.27:t),{tint:d});a.box(r,s?1.1:.05,.12,s?.05:1.1,n+f+(s?0:1.33),c+.7,o+(s?1.33:0),{tint:i.pick([8413200,1081440])})}t.collision.add(n,o,l,u,c*2.62,0,`container`);for(let e of[-1,1])t.coverPoints.push(new U(n+(s?e*(l/2+.9):0),0,o+(s?0:e*(u/2+.9))))}for(let e of[-31,11])a.box(n.rust,.9,11,.9,e,5.5,-106,{tint:0xffc050}),t.collision.add(e,-106,.9,.9,11);a.box(n.rust,43,.8,.8,-10,11.3,-106,{tint:0xffc050}),Q(a,n.char,[-4,11,-106],[-4,6,-106],.04),a.box(e.container,3.4,1.6,1.6,-4,5.2,-106,{tint:3107456}),t.sandbags(a,-17,-92,!1,4),t.barrier(a,-3,-80.5,!0),t.barrier(a,11,-98,!1);for(let[e,n]of[[-31,-87],[9,-83],[25,-103],[-8,-103]])t.barrel(a,e,n);for(let[e,n]of[[10,-90],[-27,-104],[-20.5,-88]])t.crate(a,e,n)}function Eh(e){let{world:t,m:n,neon:r,water:i,r:a}=e,o=Ch(e,-123),{minZ:s,maxZ:c,crossings:l}=dp,u=c-s,d=(s+c)/2,f=(e,r,i,a)=>{o.box(n.concrete,i,.85,a,e,.42,r,{tint:0xc8c0b4}),o.box(n.rust,i+.04,.16,a+.04,e,.97,r,{tint:0xffc050}),t.collision.add(e,r,i,a,1.05,0,`parapet`)};for(let[e,n]of fp){let l=n-e,p=(e+n)/2;o.add(i,new Ko(l,u),p,.045,d,-Math.PI/2,0,0),t.collision.add(p,d,l,u-.8,3,0,`void`),f(p,c-.2,l,.4),f(p,s+.2,l,.4),e>$.minX&&f(e+.2,d,.4,u-.8),n<$.maxX&&f(n-.2,d,.4,u-.8);for(let t=0;t<l*.7;t++)o.box(r,a.range(.3,1.6),.01,.05,a.range(e+1,n-1),.06,a.range(s+.8,c-.8),{tint:a.pick([674400,4198496,6303752])})}for(let[e,t]of l)o.box(n.paving,t-e,.07,u+1.4,(e+t)/2,.02,d,{tint:0xa89c90});for(let e of[-1,1]){let i=e*7.8;for(let e of[c-.2,s+.2])o.box(n.concrete,1.2,14,1.2,i,7,e),o.box(r,.12,9,.06,i,7.5,e+.62,{tint:0xf7931a}),t.collision.add(i,e,1.2,1.2,14),Q(o,n.steel,[i,13.8,e],[i,1.1,e>d?e+6:e-6],.09);o.box(n.rust,.5,.7,u,i,12.3,d,{tint:0xffb050}),Q(o,n.steel,[i,14,c-.2],[i,9.4,d],.07),Q(o,n.steel,[i,9.4,d],[i,14,s+.2],.07)}for(let e of[c-.2,d,s+.2])o.box(n.rust,15.6,.45,.45,0,12.5,e,{tint:0xffb050});t.barrier(o,3,-122,!1),t.sandbags(o,-3.5,-112.5,!0,4),t.sandbags(o,5,-134,!0,4),t.sandbags(o,-33,-111,!0,3),t.car(o,18,-111.5,.15),t.car(o,-19,-136,-.2);for(let[e,n]of[[9.5,-114],[-10,-132],[39,-113]])t.barrel(o,e,n)}function Dh(e){let{world:t,m:n,neon:r,r:i}=e,a=Ch(e,-151);for(let[e,i]of[[4,-143],[4,-159],[24,-145],[24,-157],[8,-163.5],[20,-163.5]]){a.add(n.steel,Uf(1.1,1.1,4,16),e,2,i,0,0,0,1,1,1,0xdfeaf2),a.add(n.steel,Wf(1.1,16,8),e,4,i,0,0,0,1,.45,1,0xdfeaf2);for(let t of[.7,2.2,3.6])a.add(r,Kf(1.12,.035,6,24),e,t,i,Math.PI/2,0,0,1,1,1,1609920);Q(a,n.rust,[e,4.4,i],[e+(e>12?5:-5),6,i],.12),t.collision.add(e,i,2.2,2.2,4.4,0,`tank`)}for(let[e,o]of[[-2.5,-151],[31,-141],[-35.5,-166]]){a.box(n.steel,1.2,2.2,6,e,1.1,o);for(let t=0;t<36;t++){let n=t%2?1:-1;a.box(r,.04,.07,.22,e+n*.62,i.range(.3,1.95),o+i.range(-2.7,2.7),{tint:i.pick([2148607,1073312,0xa0e8ff])})}t.collision.add(e,o,1.2,6,2.2,0,`rack`)}a.add(n.steel,Uf(2.6,2.6,.5,28),-8.8,2.7,-149,0,0,Math.PI/2),a.add(r,Kf(2.75,.07,8,40),-8.55,2.7,-149,0,Math.PI/2,0,1,1,1,2148607);for(let e=0;e<4;e++)a.box(n.rust,.2,3.4,.22,-8.45,2.7,-149,{rx:e*Math.PI/4});t.barrier(a,14,-141,!0),t.sandbags(a,15,-161,!0,4),t.sandbags(a,-5.5,-142,!0,3);for(let[e,n]of[[28,-165],[-6,-160],[44,-141]])t.crate(a,e,n)}function Oh(e){let{world:t,m:n,neon:r,r:i}=e,a=Ch(e,-179);for(let[e,o,s]of[[-19,-172,3.2],[-2,-170.5,2.4],[-21,-186,2.6],[0,-187,3.4],[11,-176,2.8],[14,-188,2],[-44,-164,2.4]]){let c=i.range(-.12,.12),l=i.range(-.09,.09);a.box(n.concrete,s,s,s,e,s*.45,o,{ry:c,rz:l,tint:0xb9aca8});for(let t of[.18,.72])a.box(r,s*1.02,.06,s*1.02,e,s*t,o,{ry:c,rz:l,tint:4198506});for(let t=0;t<4;t++)Q(a,n.rust,[e+i.range(-.4,.4)*s,s*.85,o+i.range(-.4,.4)*s],[e+i.range(-.7,.7)*s,s*i.range(1.1,1.45),o+i.range(-.7,.7)*s],.03);t.collision.add(e,o,s*1.1,s*1.1,s*.92,0,`block`);for(let n of[-1,1])t.coverPoints.push(new U(e+n*(s*.55+.9),0,o))}let o=new Vi(new ya(1,1,1),new vi({color:new G(1.1,.3,2.2),wireframe:!0}),22),s=new Ln;for(let e=0;e<22;e++)s.position.set(i.range(-30,26),i.range(8,19),i.range(-192,-167)),s.rotation.set(i.range(-.8,.8),i.range(0,3),i.range(-.8,.8)),s.scale.setScalar(i.range(.5,2.1)),s.updateMatrix(),o.setMatrixAt(e,s.matrix);t.stretch(-179).group.add(o),t.sandbags(a,-9,-168.5,!0,4),t.sandbags(a,6,-182,!1,4),t.car(a,-26,-175,1.2),t.car(a,8,-168,-.3);for(let[e,n]of[[18,-187],[-15,-190],[44,-170]])t.barrel(a,e,n)}function kh(e){let{world:t,m:n,neon:r}=e,i=-210,a=Ch(e,i);for(let[e,o]of[[-49,-38],[-28,-15],[15,28],[38,49]]){a.box(n.concrete,o-e,3.2,1.4,(e+o)/2,1.6,i,{tint:0x9d9088});for(let t=e+1;t<o;t+=2.2)a.box(n.rust,.9,.5,1.5,t,3.4,i);a.box(r,o-e,.1,.05,(e+o)/2,2.4,-209.27,{tint:0xa01008}),t.collision.add((e+o)/2,i,o-e,1.4,3.2)}for(let e of[-1,1]){let o=e*12.5;a.box(n.concrete,5,17,5,o,8.5,i,{tint:9076088}),a.box(n.rust,5.6,1,5.6,o,17.4,i);for(let e of[-1.3,1.3])a.box(r,.22,14,.08,o+e,8.5,-207.45,{tint:0xc01408});t.collision.add(o,i,5,5,17)}a.box(n.rust,20,1.6,2.4,0,13.2,i),a.box(r,20,.14,.06,0,12.35,-208.78,{tint:0xc01408}),t.sandbags(a,-6.5,-195.5,!0,4),t.sandbags(a,6.5,-197,!0,4),t.barrier(a,-9.5,-203,!1),t.barrier(a,9.5,-204,!1),t.sandbags(a,-33,-216,!0,4),t.sandbags(a,33,-216,!0,4),t.car(a,-18,-200,.4),t.car(a,19,-203,-.25);for(let[e,n]of[[-10,-207],[10,-207],[-45,-206],[45,-206]])t.barrel(a,e,n)}function Ah(e){let{world:t,m:n,neon:r}=e,i=Ch(e,up.z),{x:a,z:o}=up;for(let e of[-1,1])t.barrier(i,a+e*10,o+10,!1),t.barrier(i,a+e*12,o-10,!1),t.sandbags(i,a+e*6.5,o+13,!0,4),t.sandbags(i,a+e*8,o-15,!0,4),t.crate(i,a+e*15,o+3),t.barrel(i,a+e*24,o-18),Q(i,n.rust,[a+e*12.5,.25,o-2],[a+e*32,.25,o-2],.22),i.box(r,18,.05,.08,a+e*22,.5,o-2,{tint:0xa01008})}var jh=[[18,-20,12,15,4,`concrete`],[36.5,-16.5,15,11,3,`brick`],[21,-39,14,10,5,`concrete`],[40,-36.5,12,15,4,`brick`],[-19,-21,13,14,5,`brick`],[-37,-16,14,10,3,`concrete`],[-20,-39.5,12,11,3,`concrete`],[-40,-37,13,14,5,`concrete`],[19,21,13,14,3,`brick`],[37.5,17,13,12,5,`concrete`],[22,39,14,12,4,`concrete`],[41,38,11,13,3,`brick`],[-18.5,20,12,13,4,`concrete`],[-37,16.5,14,11,4,`brick`],[-21,39.5,15,11,3,`brick`],[-41,38,11,14,5,`concrete`]],Mh=[...jh,...yh],Nh=[[0,-46],[-6,-44],[7,-45],[46,0],[46,-5],[-46,1],[-46,5],[31,-30],[-30,-25],[30,29],[-30,29]],Ph=[...Nh,...bh],Fh=[[-8.6,.3,29.5,1],[10.5,.3,-9,1.2],[-24,.3,-4.5,1.1],[27,.3,4.8,.9],[3.5,.3,-37,1.4],[-11.6,7.2,-19,1.1],[11.7,3.9,23,.9],[-30,.3,30,1],[31,.3,-31.5,.8],...xh],Ih=5,Lh=[[-50,62],[-110,-50],[-170,-110],[-268,-170]],Rh={full:{draw:125,detail:55,shadow:20,litter:45},lean:{draw:100,detail:40,shadow:8,litter:30}},zh=new U(0,1,0).cross(om).normalize(),Bh=om.clone().cross(zh).normalize(),Vh=62,Hh=new U,Uh=600,Wh=800,Gh=new G(.52,.47,.5),Kh=class{constructor(e,t){this.scene=e,this.mats=t,this.neon=new vi({color:new G(2,2,2),vertexColors:!0}),this.neon.userData.noShadow=!0,this.collision=new lh,this.coverPoints=[],this.rng=Sf(1337),this.root=new Rn,e.add(this.root),this.ranges=Rh.full,this.showAll=!1,this.stretches=Lh.map(([e,t])=>{let n=new Rn;return this.root.add(n),{minZ:e,maxZ:t,group:n,b:new Rf,litter:[],key:-1}}),this.sky=um(),e.add(this.sky),e.fog=new Kn(am,.0112),this.lights();let n=new Rf;this.ground(n);for(let e of Mh)this.building(this.stretch(e[1]).b,...e);this.perimeter(),this.skyline(n),this.props(this.stretches[0].b),Sh(this),this.quantum=new vh(e=>this.stretch(e),this.collision,t,this.neon),this.fireLights(),n.build(this.root);for(let e of this.stretches)e.b.build(e.group,{lod:!0});this.rubble(),ih(e=>this.stretch(e)),this.root.add(Jm(this.collision.boxes)),this.motes=new Qm,this.root.add(this.motes.points),zf(this.root)}stretch(e){return this.stretches.find(t=>e>=t.minZ)||this.stretches[this.stretches.length-1]}lights(){this.scene.add(new Vs(9874126,5585448,1.4));let e=new ic(0xffa258,4.1);e.position.copy(om).multiplyScalar(90),e.castShadow=!0,e.shadow.mapSize.set(2048,2048);let t=e.shadow.camera;t.left=-62,t.right=Vh,t.top=Vh,t.bottom=-62,t.near=10,t.far=200,e.shadow.bias=-25e-5,e.shadow.normalBias=.045,e.shadow.radius=1.6,this.scene.add(e,e.target),this.sun=e;let n=new ic(6264012,1.15);n.position.set(40,30,-30),this.scene.add(n)}followSun(e){let t=124/this.sun.shadow.mapSize.x;Hh.set(0,0,e.position.z-18);let n=Math.round(Hh.dot(zh)/t)*t,r=Math.round(Hh.dot(Bh)/t)*t,i=Hh.dot(om),a=this.sun.target.position.set(0,0,0).addScaledVector(zh,n).addScaledVector(Bh,r).addScaledVector(om,i);this.sun.position.copy(a).addScaledVector(om,90)}ground(e){let t=this.mats,n=new Ko(240,460),r=n.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*24,r.getY(e)*46);e.add(t.asphalt,n,0,0,-104,-Math.PI/2,0,0);for(let[n,r,i,a]of Mh)e.box(t.paving,i+3,.12,a+3,n,0,r,{tint:0xbbb2a8});e.add(t.paving,qh(.1,11,8),0,.025,0,0,Math.PI/8,0),e.add(t.paving,qh(.1,22,8),up.x,.025,up.z,0,Math.PI/8,0);for(let n=up.z+22;n<48;n+=5)Math.abs(n)>12&&(n<dp.minZ-1||n>dp.maxZ+1)&&e.box(t.concrete,.22,.02,2.3,0,.012,n,{tint:0xe0b768});for(let n=-47;n<48;n+=5)Math.abs(n)>12&&e.box(t.concrete,2.3,.02,.22,n,.012,0,{tint:0xe0b768});let i=this.rng;for(let[n,r,a]of[[4,24,1.8],[-14,5,1.4],[13,-33,2.1],[-5,-26,1.2],[33,2,1.6],[-33,-3,1.9],[5,-85,1.2],[-22,-112,1.8],[10,-140,1.6],[3,-176,2],[-9,-214,1.7],[16,-236,1.5]]){e.add(t.char,new xa(a,18),n,.02,r,-Math.PI/2,0,0);for(let o=0;o<18;o++){let s=o/18*Cf,c=a*i.range(.95,1.15);e.box(t.asphalt,i.range(.4,.9),.12,i.range(.25,.6),n+Math.cos(s)*c,.07,r+Math.sin(s)*c,{ry:-s,rz:i.range(.15,.5)})}}}building(e,t,n,r,i,a,o,s=!0){let c=this.mats,l=this.rng,u=c[o],d=3.3,f=l.pick([0xffffff,0xd9cfc2,0xc2b4a8,0xefe0cc,0xb9bcc0]);s&&this.collision.add(t,n,r,i,a*d);let p=l.range(-.5,.5),m=l.range(-.5,.5),h=[{len:r,nx:0,nz:1},{len:r,nx:0,nz:-1},{len:i,nx:1,nz:0},{len:i,nx:-1,nz:0}];for(let o of h){let s=Math.max(2,Math.round(o.len/3.1)),h=o.len/s,g=t+o.nx*(r-.5)/2,_=n+o.nz*(i-.5)/2,v=+!!o.nz,y=+!!o.nx,b=(t,n,r,i,a,s,c={},l=0)=>{let u=g+v*n+o.nx*l,d=_+y*n+o.nz*l;e.box(t,o.nz?i:s,a,o.nz?s:i,u,r,d,{tint:f,...c})},x=[];for(let e=0;e<=s;e++){let s=-o.len/2+e*h,c=(g+v*s-t)/r,u=(_+y*s-n)/i,d=Math.max(0,1-Math.hypot(c-p,u-m));x.push(Math.max(1.15,a-d*a*.75-l.range(-.15,.9)))}for(let e=0;e<=s;e++){let t=-o.len/2+e*h,n=x[e]*d,r=Math.max(-o.len/2+.3,Math.min(o.len/2-.3,t));b(u,r,n/2,.6,n,.55),l()<.8&&b(c.concrete,r+l.range(-.1,.1),n+.2,.3,l.range(.3,.9),.3,{rz:l.range(-.4,.4)});for(let e=0;e<2;e++)b(c.rust,r+l.range(-.2,.2),n+.45,.04,l.range(.5,1.3),.04,{rx:l.range(-.7,.7),rz:l.range(-.7,.7)})}for(let e=0;e<s;e++){let t=-o.len/2+(e+.5)*h,n=Math.min(x[e],x[e+1]);for(let e=0;e<Math.ceil(n);e++){let r=e*d,i=Math.min(1,n-e);if(i<.25)break;let a=l()<.1;e>0&&b(c.concrete,t,r,h,.36,.75,{rz:l()<.07?l.range(-.2,.2):0},.08);let o=e===0?1:.95;if(a?b(u,t+l.range(-.5,.5),r+.35,h*.4,.55,.38,{rz:l.range(-.3,.3)}):b(u,t,r+o/2+.1,h-.55,o*Math.min(1,i*2),.38),i>.85&&!a){if(b(u,t,r+d-.38,h-.55,.55,.38),l()<.65){let e=(h-.6)/2-.2;b(u,t-e,r+1.9,.42,1.75,.34),b(u,t+e,r+1.9,.42,1.75,.34),b(c.char,t,r+1.9,.07,1.75,.08),l()<.5&&b(c.char,t,r+2.1,h-1.4,.07,.08)}l()<.28&&b(c.char,t,r+2.75,h-.7,l.range(.2,.7),.04,{tint:0xffffff},.22),e===0&&l()<.3&&b(c.rust,t,r+2,h-.7,1.7,.1,{},-.05)}}}}let g=Math.max(1,a-2.2)*d;e.box(c.char,r-1.5,g,i-1.5,t,g/2,n,{tint:Gh});for(let o=0;o<7;o++){let o=l.range(1.5,r*.45),s=l.range(1.5,i*.45);e.box(c.concrete,o,.25,s,t+l.range(-1,1)*(r-o)*.45,l.int(1,Math.max(1,a-1))*d+l.range(-.2,.2),n+l.range(-1,1)*(i-s)*.45,{rx:l.range(-.22,.22),rz:l.range(-.22,.22),tint:f})}}perimeter(){let e=this.rng,t=this.mats,n=$.maxZ+6,r=$.minZ-6,i=(t,n,r)=>{let i=t;for(;i<n;){let t=e.range(9,15),n=e.int(3,6),a=e()<.5?`brick`:`concrete`;r(i+t/2,t-.3,n,a),i+=t}};for(let e of[-1,1])i(r-5,n+7,(t,n,r,i)=>this.building(this.stretch(t).b,e*(Math.abs(t)<10?66:55),t,9,n,r,i,!1));for(let[e,t]of[[n,1],[r,-1]])i(-62,62,(n,r,i,a)=>this.building(this.stretch(e).b,n,e+(Math.abs(n)<10?t*11:0),r,9,i,a,!1));for(let[n,r,i]of[[0,$.minZ-1,1],[0,$.maxZ+1,1],[$.minX-1,0,0],[$.maxX+1,0,0]]){let a=this.stretch(r).b;for(let o=-11;o<=11;o+=1.6){let s=n+(i?o:e.range(-.4,.4)),c=r+(i?e.range(-.4,.4):o);a.box(t.rust,1.7,e.range(1.4,3),1.3,s,.9,c,{ry:e.range(-.4,.4),rz:e.range(-.15,.15)}),a.box(t.concrete,2,.25,.8,s,e.range(.4,2.2),c,{ry:e.range(0,3),rz:e.range(-.7,.7)})}}}skyline(e){let t=this.mats,n=this.rng,r=new us({color:2892063,roughness:1,vertexColors:!0});r.userData.noShadow=!0;let i=[];for(let e=-320;e<=110;e+=12)for(let t of[-1,1])i.push([t*n.range(78,118),e+n.range(-4,4),t>0?0:Math.PI]);for(let e=-66;e<=66;e+=13)i.push([e+n.range(-4,4),n.range(88,118),Math.PI/2],[e+n.range(-4,4),n.range(-325,-296),-Math.PI/2]);for(let[a,o,s]of i){let i=n.range(6,13),c=n.range(10,38);e.box(r,i,c*.7,i,a,c*.35,o,{ry:-s});for(let t=0;t<6;t++){let t=n.range(2,c*.45);e.box(r,n.range(.6,i*.35),t,n.range(.6,2),a+n.range(-.45,.45)*i,c*.7+t/2,o+n.range(-.45,.45)*i,{ry:-s})}if(n()<.45)for(let r=0;r<7;r++)e.box(t.ember,.35,.5,.35,a-i*.52*Math.cos(s),n.range(2,c*.6),o-i*.52*Math.sin(s)+n.range(-2,2),{tint:7356464})}}props(e){this.glassMat=new us({color:658447,roughness:.25,metalness:.6,vertexColors:!0});for(let[t,n,r,i]of[[-4.5,29,1,5],[6,31.5,1,4],[7,13.5,1,5],[-7.5,14,1,4],[-6,-17,1,5],[7.5,-21,1,4],[0,-30,1,4],[15,5,0,5],[-16,-5,0,5],[29,-4,0,4],[-31,4.5,0,4],[12.5,-2,0,3],[-12.5,2.5,0,3]])this.sandbags(e,t,n,r,i);for(let[t,n,r]of[[-8,33,.35],[8.5,20,1.62],[-5,-35,1.45],[9,-29,.08],[-22,3.5,.05],[23,-3.8,-.1],[38,4,1.7],[-40,-3.5,1.5],[3,44,1.5],[-31,-29.5,.2]])this.car(e,t,n,r);for(let[t,n,r]of[[-3,11.5,1],[3.5,-12,1],[11,8.5,0],[-11,-8.5,0],[-9,41,1],[10,39,0],[20,1,0],[-27,-1.5,0],[2,-41,1],[43,-3,0],[-9,-31,0],[10,28,0]])this.barrier(e,t,n,r);for(let[t,n]of[[-10.6,23],[-10,24],[10.4,-24],[28,12.5],[-28,-12],[11,35],[-3,-44],[44,8],[-27,28],[29,-26]])this.barrel(e,t,n);for(let[t,n]of[[11,14],[10.2,13],[-11,-34],[-29,10],[30,-10],[-9.8,36.5]])this.crate(e,t,n);for(let[t,n,r]of[[-10.5,31,.05],[10.5,9,.22],[-10.5,-12,-.4],[10.5,-38,.08],[24,8.5,.12],[-25,-8.5,-.1],[-10.5,8,0],[10.5,44,-.15]])this.pole(e,t,n,r);this.monument(e)}monument(e){let t=this.mats;e.box(t.concrete,3.2,.55,3.2,0,.27,0),e.box(t.concrete,2.4,.5,2.4,0,.78,0,{ry:.12}),e.add(t.rust,Kf(1.15,.22,10,32),.2,1.65,0,.35,.5,.2,1,1,1,0xffb050),e.box(t.rust,.28,1.5,.2,.2,1.65,0,{rx:.35,ry:.5,tint:0xffb050}),this.collision.add(0,0,3.2,3.2,1.05,0,`monument`);for(let e of[-1,1])this.coverPoints.push(new U(e*2.6,0,0),new U(0,0,e*2.6))}sandbags(e,t,n,r,i){let a=this.mats,o=this.rng,s=Z(.78,.27,.48,.13,2);for(let c=0;c<4;c++)for(let l=0;l<i-c%2;l++){let u=(l-(i-1-c%2)/2)*.74;e.add(a.cloth,s,t+(r?u:o.range(-.04,.04)),.13+c*.25,n+(r?o.range(-.04,.04):u),o.range(-.05,.05),(r?0:Math.PI/2)+o.range(-.09,.09),o.range(-.06,.06),1,1,1,o.pick([0xffffff,0xd8cbb0,0xb9ad92,0xa9a58a]))}let c=i*.74;this.collision.add(t,n,r?c:.55,r?.55:c,1.05,0,`sandbag`);for(let e of[-1,1])this.coverPoints.push(new U(t+(r?0:e*.95),0,n+(r?e*.95:0)))}car(e,t,n,r){let i=this.mats,a=this.rng,o=new no;[[-2.15,.35],[2.15,.35],[2.2,.85],[1.35,1.02],[.7,1.55],[-.85,1.58],[-1.45,1.05],[-2.18,.98]].forEach(([e,t],n)=>n?o.lineTo(e,t):o.moveTo(e,t));let s=new Vo(o,{depth:1.7,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});s.translate(0,0,-.85);let c=a.pick([0xffffff,9411237,0xb08a70,7827560]),l=a.range(-.06,.06);e.add(i.rust,s,t,0,n,l,r,0,1,1,1,c);let u=(e,i,a)=>[t+Math.cos(r)*e+Math.sin(r)*a,i,n-Math.sin(r)*e+Math.cos(r)*a];for(let t of[-.945,.945]){for(let[n,i]of[[.35,.62],[-.55,.8]])e.box(this.glassMat,i,.36,.03,...u(n,1.26,t),{ry:r});for(let n of[-1.4,1.4]){let[a,o,s]=u(n,.36,t*.92);e.add(i.char,Kf(.28,.12,8,16),a,o,s,0,r,0),e.add(i.rust,Uf(.18,.18,.2,10),a,o,s,Math.PI/2,0,-r)}}e.box(i.char,1,.04,1.5,...u(1.75,1,0),{ry:r,rz:-.18}),e.add(i.char,new xa(2.9,20),t,.022+a()*.004,n,-Math.PI/2,0,0);let d=Math.abs(Math.cos(r)),f=Math.abs(Math.sin(r));this.collision.add(t,n,4.3*d+1.8*f,4.3*f+1.8*d,1.35,0,`car`);for(let e of[-1,1])this.coverPoints.push(new U(...u(0,0,e*1.8)))}barrier(e,t,n,r){let i=new no;[[-.34,0],[.34,0],[.34,.18],[.15,.42],[.12,1.02],[-.12,1.02],[-.15,.42],[-.34,.18]].forEach(([e,t],n)=>n?i.lineTo(e,t):i.moveTo(e,t));let a=new Vo(i,{depth:2.4,bevelEnabled:!1});a.translate(0,0,-1.2),e.add(this.mats.concrete,a,t,0,n,0,r?Math.PI/2:0,0,1,1,1,0xd8d0c4);for(let i=-2;i<=2;i++)e.box(this.mats.rust,r?.25:.27,.14,r?.27:.25,t+(r?i*.48:0),.8,n+(r?0:i*.48),{tint:0xffc050});this.collision.add(t,n,r?2.4:.5,r?.5:2.4,1.02,0,`barrier`);for(let e of[-1,1])this.coverPoints.push(new U(t+(r?0:e),0,n+(r?e:0)))}barrel(e,t,n){let r=this.mats,i=this.rng.pick([0xffffff,0xff8866,8952183]);e.add(r.rust,Uf(.4,.4,1.1,16),t,.55,n,0,0,0,1,1,1,i);for(let i of[.08,.4,.75,1.08])e.add(r.steel,Kf(.405,.025,6,20),t,i,n,Math.PI/2,0,0);this.collision.add(t,n,.8,.8,1.12)}crate(e,t,n){let r=this.mats,i=this.rng.range(-.2,.2);e.box(r.cloth,.95,.75,.95,t,.375,n,{ry:i,tint:7173712,uv:.8});for(let a of[.12,.63])e.box(r.steel,1,.08,1,t,a,n,{ry:i});this.collision.add(t,n,.95,.95,.75)}pole(e,t,n,r){let i=this.mats,a=[t+Math.sin(r)*6.5,Math.cos(r)*6.5,n];Q(e,i.steel,[t,0,n],a,.14,.09);let o=t>0?-1:1,s=[a[0]+o*1.4,a[1]+.15,n];Q(e,i.steel,a,s,.07),e.box(i.steel,.6,.18,.32,s[0],s[1],n);let c=a;for(let t=1;t<=8;t++){let r=t/8,o=[a[0]+this.rng.range(-.05,.05),a[1]*(1-r*r*.8),n+r*4.5];Q(e,i.char,c,o,.015),c=o}this.collision.add(t,n,.35,.35,5)}rubble(){let e=this.rng,t=this.mats,n=new Ta(.5,0),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=1+.35*Math.sin(r.getX(e)*17.3+r.getY(e)*9.1+r.getZ(e)*13.7);r.setXYZ(e,r.getX(e)*t,r.getY(e)*t*.75,r.getZ(e)*t)}n.computeVertexNormals();let i=new ya(1,.18,.7),a=new Sa(.018,.018,1,5),o=new Ko(.2,.28).rotateX(-Math.PI/2),s=new G(.9,.5,.38),c=[[n,t.concrete],[n,t.concrete],[i,t.concrete],[a,t.rust],[o,new us({color:0x9d927f,roughness:1,side:2})]],l=this.stretches.map(()=>c.map(()=>[])),u=(t,n,r,i,a,o=!1)=>{if(i>dp.minZ&&i<dp.maxZ)return;let s=o?0:e.range(-.6,.6),c=o?0:e.range(-.6,.6);l[this.stretches.indexOf(this.stretch(i))][t].push(If(n,r,i,t===3?e.range(.4,1.5):s,e.range(0,Cf),c,a).clone())},d=(t,n,r,i)=>{for(let a=0;a<i;a++){let i=e()*Cf,o=Math.sqrt(e())*r,s=e.range(.1,.55)*(1-o/r*.5),c=t+Math.cos(i)*o,l=n+Math.sin(i)*o,d=Math.max(0,1-o/r)*r*.28*e()+s*.2;u(e()<.65?0:1,c,d,l,s),a%6==0&&u(2,c,d+.15,l,e.range(.5,1.4)),a%9==0&&u(3,c,d+.35,l,e.range(.7,1.7))}},f=(t,n,r,i)=>{for(let[a,o,s,c]of t)for(let t=0;t<n;t++){let t=e.int(0,3),n=e.range(-.55,.55),l=a+(t<2?n*s:(t===2?1:-1)*(s/2+.2)),u=o+(t<2?(t?1:-1)*(c/2+.2):n*c);d(l,u,e.range(.9,2.1),e.int(r,i))}};f(jh,6,22,48),f(yh,4,18,36);let p=(t,n,r,i)=>{for(let i=0;i<r;i++)u(e()<.7?0:1,e.range(-49,49),.02,e.range(t,n),e.range(.04,.2)*(e()<.04?1.8:1));for(let r=0;r<i;r++)u(4,e.range(-47,47),e.range(.13,.16),e.range(t+2,n-2),e.range(.7,1.4),!0)};p(-49,49,1700,350),p($.minZ,-49,2200,450);for(let t=0;t<40;t++)d(e.range(-48,48),e()<.5?e.range($.minZ+1,$.minZ+4):e.range(45,48),1.2,10);for(let t=0;t<60;t++)d((e()<.5?-1:1)*e.range(45,48),e.range($.minZ,-52),1.2,9);let m=new G;this.stretches.forEach((n,r)=>{c.forEach(([i,a],c)=>{if(c===1)return;let u=c===0?[...l[r][0],...l[r][1]]:l[r][c];if(!u.length)return;let d=u.map((t,n)=>(m.setScalar(e.range(.55,1.05)),c===0&&n>=l[r][0].length&&m.multiply(s),m.clone())),f=a===t.concrete||a===t.rust?Yh(a):a,p=c===0&&u.length>Wh,h=(Math.max(n.minZ,$.minZ)+Math.min(n.maxZ,$.maxZ))/2,g=p?[[],[],[],[]]:[[]];u.forEach((e,t)=>g[p?(e.elements[12]<0?0:1)+(e.elements[14]<h?0:2):0].push(t));for(let e of g){if(!e.length)continue;let t=new Vi(i,f,e.length);e.forEach((e,n)=>{t.setMatrixAt(n,u[e]),t.setColorAt(n,d[e])}),t.computeBoundingSphere(),t.castShadow=i!==o,t.receiveShadow=!0,n.litter.push({mesh:t,fine:c>=3,cast:t.castShadow}),n.group.add(t)}})})}fireLights(){let e=this.mats,t=this.rng;for(let[n,r,i,a]of Fh){let o=this.stretch(i).b;for(let s=0;s<14;s++)o.box(e.char,t.range(.5,1.1)*a,.1,.13,n+t.range(-.5,.5)*a,r-.2+t()*.2,i+t.range(-.5,.5)*a,{ry:t()*3,rz:t.range(-.5,.5)});for(let s=0;s<10;s++)o.box(e.ember,.12,.06,.12,n+t.range(-.55,.55)*a,r-.22+t()*.12,i+t.range(-.55,.55)*a,{ry:t()*3,tint:0xa8a098})}this.lightsFire=Array.from({length:Ih},()=>{let e=new tc(0xff651a,20,18,1.8);return this.scene.add(e),e}),this.litAt=null,this.placeFireLights({x:0,z:40})}placeFireLights(e){if(this.litAt!==null&&Math.abs(e.z-this.litAt)<4)return;this.litAt=e.z;let t=[...Fh].sort((t,n)=>Math.hypot(t[0]-e.x,t[2]-e.z)-Math.hypot(n[0]-e.x,n[2]-e.z));this.lightsFire.forEach((e,n)=>{let[r,i,a,o]=t[n];e.position.set(r,i+1.6,a),e.userData.base=20*o})}setShadowSize(e){let t=this.sun.shadow;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.normalBias=2048/e*.045,t.map?.depthTexture?.dispose(),t.map?.dispose(),t.map=null)}setFireLights(e){this.lightsFire.forEach((t,n)=>{t.visible=n<e})}cull(e){let t=this.ranges;for(let n of this.stretches){let r=this.showAll?-1/0:Math.max(n.minZ-e,e-n.maxZ);n.group.visible=r<t.draw;let i=r<t.detail,a=r<t.shadow,o=r<t.litter,s=!!i|(a?2:0)|(o?4:0);if(n.group.visible&&s!==n.key){n.key=s,n.parts||=n.group.children.filter(e=>e.isMesh&&!e.isInstancedMesh).map(e=>({mesh:e,cast:e.castShadow,far:e.userData.farCount}));for(let{mesh:e,cast:t,far:r}of n.parts)e.castShadow=t&&a,r!==void 0&&(e.visible=i||r>=Uh||r>0&&!!e.material.userData.noShadow,e.geometry.setDrawRange(0,i?1/0:r));for(let e of n.litter)e.mesh.visible=e.fine?a:o,e.mesh.castShadow=e.cast&&a}}}update(e,t){this.sky.position.copy(t.position),this.sky.material.uniforms.time.value=e,this.cull(t.position.z),this.followSun(t),this.placeFireLights(t.position),this.quantum.update(e),this.motes.update(e);for(let t=0;t<this.lightsFire.length;t++){let n=this.lightsFire[t];n.intensity=n.userData.base*(.8+.2*Math.sin(e*11+t*3)+.15*Math.sin(e*27+t)+Math.random()*.08)}}};function qh(e,t,n){let r=new qo(e,t,n,1);r.rotateX(-Math.PI/2);let i=r.attributes.position,a=r.attributes.uv;for(let e=0;e<i.count;e++)a.setXY(e,i.getX(e)/5,i.getZ(e)/5);return r}var Jh=new Map;function Yh(e){if(!Jh.has(e)){let t=e.clone();t.vertexColors=!1,t.userData={},Rp(t),Jh.set(e,t)}return Jh.get(e)}function Xh(e,t,n){let r=e=>new us({vertexColors:!0,...e}),i=e=>r({map:e,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.28,roughness:.48,metalness:.15}),a=im(),o=r({map:e.robotFace,alphaTest:.5,metalness:.6,roughness:.34,color:0xffffff,envMap:n,envMapIntensity:1.5,emissive:0xffffff,emissiveMap:e.robotGlow,emissiveIntensity:3.2,side:2}),s=t.textures.metal,c=mm(e.robotFace,e.robotGlow),l=o.clone();l.setValues({map:c.map,emissiveMap:c.glow,emissiveIntensity:3.4});let u={gold:r({color:0xf0a81e,metalness:.72,roughness:.33,emissive:3809024}),orange:r({color:0xee8c12,metalness:.2,roughness:.5,emissive:3479040}),faceFront:i(e.coinFace),faceBack:r({map:a,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.1,roughness:.55,metalness:.15}),glove:r({color:0xf6f2e8,roughness:.65,emissive:2762788}),helmet:r({color:6976580,roughness:.7,metalness:.12,emissive:790535,map:t.textures.cloth.map}),boot:r({color:3484446,roughness:.8}),gunMetal:r({color:2434859,roughness:.42,metalness:.78}),gunPoly:r({color:1776669,roughness:.75,metalness:.2}),brass:r({color:0xc39a3c,roughness:.35,metalness:.9}),paint:r({color:0xffffff,roughness:.6}),laser:new vi({color:new G(5,.25,.15),vertexColors:!0}),chrome:r({color:0xd2d8e2,metalness:.88,roughness:.3,map:s.map,bumpMap:s.bumpMap,envMap:n,envMapIntensity:1.7}),darkMetal:r({color:6909819,metalness:.8,roughness:.42,map:s.map,envMap:n,envMapIntensity:1.2}),armor:r({color:0xaab3c2,metalness:.9,roughness:.27,bumpMap:s.bumpMap,bumpScale:.3,envMap:n,envMapIntensity:1.6}),gunmetal:r({color:6120818,metalness:.85,roughness:.34,envMap:n,envMapIntensity:1.35}),sentinelArmor:r({color:6179410,metalness:.9,roughness:.3,bumpMap:s.bumpMap,bumpScale:.3,envMap:n,envMapIntensity:1.55}),eliteArmor:r({color:0x9a6a18,metalness:.9,roughness:.28,bumpMap:s.bumpMap,bumpScale:.3,emissive:2755840,envMap:n,envMapIntensity:1.7}),helmetShell:r({color:5661238,roughness:.58,metalness:.18,emissive:724997}),strap:r({color:4866600,roughness:.85}),redGlow:new vi({color:new G(2.1,.04,.015),vertexColors:!0}),robotRed:new vi({color:new G(1.35,.004,.002),vertexColors:!0}),robotFace:o,phaseFace:l,phaseArmor:r({color:7166632,metalness:.88,roughness:.25,bumpMap:s.bumpMap,bumpScale:.3,emissive:1313328,envMap:n,envMapIntensity:1.7}),phaseGlow:new vi({color:new G(.08,1.7,2.3),vertexColors:!0}),violetGlow:new vi({color:new G(1.25,.22,2.5),vertexColors:!0})};for(let e of[`armor`,`gunmetal`,`sentinelArmor`])Bp(u[e],9225471,e===`gunmetal`?.55:.8);Bp(u.phaseArmor,6742271,.9),Bp(u.eliteArmor,0xffb040,1.1);for(let e of[`gold`,`orange`])Bp(u[e],0xffd27a,.6);for(let e of[`helmetShell`,`helmet`])Bp(u[e],0xc8dcb0,.35);return Bp(u.faceBack,0xffd27a,.35),u}var Zh=`bvs-sensitivity`,Qh=`bvs-graphics`,$h=.2,eg=[`auto`,`high`,`low`],tg=e=>Number.isFinite(e)&&e>0?Math.min(3,Math.max($h,e)):1,ng={sensitivity:(()=>{try{return tg(parseFloat(localStorage.getItem(Zh)))}catch{return 1}})(),setSensitivity(e){this.sensitivity=tg(e);try{localStorage.setItem(Zh,String(this.sensitivity))}catch{}},graphics:(()=>{try{let e=localStorage.getItem(Qh);return eg.includes(e)?e:`auto`}catch{return`auto`}})(),setGraphics(e){this.graphics=eg.includes(e)?e:`auto`;try{localStorage.setItem(Qh,this.graphics)}catch{}}},rg={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15};function ig(e,t,n=.15,r=1){let i=Math.hypot(e,t);if(!(i>n))return[0,0];let a=Math.min(1,(i-n)/(.97-n))**+r/i;return[e*a,t*a]}var ag=class{constructor(){this.prev=[],this.index=null,this.onConnection=()=>{},this.clear()}clear(){this.pressed=new Set,this.held=new Set,this.move=[0,0],this.look=[0,0],this.boost=0}get connected(){return this.index!==null}find(){let e=navigator.getGamepads?.()||[],t=null;for(let n of e)if(n&&n.connected!==!1){if(n.index===this.index)return n;t||=n}return t}poll(e){let t=this.find();if(!t){this.index!==null&&(this.index=null,this.prev=[],this.clear(),this.onConnection(!1));return}this.index===null&&(this.index=t.index,this.prev=[],this.onConnection(!0)),this.index=t.index,this.pressed.clear(),this.held.clear(),t.buttons.forEach((e,t)=>{let n=typeof e==`number`?e:e.value,r=t===rg.LT||t===rg.RT?n>(this.prev[t]?.2:.35):!!(e.pressed||n>.5);r&&this.held.add(t),r&&!this.prev[t]&&this.pressed.add(t),this.prev[t]=r});let n=t.axes;this.move=ig(n[0]||0,n[1]||0,.16,1.15),this.look=ig(n[2]||0,n[3]||0,.13,1.9),this.boost=Math.abs(this.look[0])>.92?Math.min(1,this.boost+e*2.5):0}rumble(e,t,n){let r=this.connected?this.find():null;try{r?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:n,strongMagnitude:e,weakMagnitude:t})?.catch?.(()=>{})}catch{}}},og=.0022,sg=.0056,cg=3.1,lg=2.1,ug=()=>({forward:0,strafe:0,sprint:!1,sprintToggle:!1,crouch:!1,crouchPressed:!1,crouchToggle:!1,jump:!1,reload:!1,fire:!1,firePressed:!1,ads:!1,lookX:0,lookY:0,padX:0,padY:0}),dg=class{constructor(e,{touch:t,pad:n}){this.el=e,this.touch=t,this.pad=n,this.keys=new Set,this.mouse={dx:0,dy:0,fire:!1,ads:!1},this.pressed=new Set,this.enabled=!1,this.state=ug(),this.lastDevice=`kb`,addEventListener(`keydown`,e=>{this.enabled&&[`Space`,`Tab`].includes(e.code)&&e.preventDefault(),e.repeat||this.pressed.add(e.code),this.keys.add(e.code),this.lastDevice=`kb`}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.reset()),addEventListener(`mousemove`,e=>{this.enabled&&this.locked&&(Math.abs(e.movementX)>900||Math.abs(e.movementY)>900||(this.mouse.dx+=e.movementX,this.mouse.dy+=e.movementY))}),e.addEventListener(`mousedown`,e=>{this.enabled&&(this.lastDevice=`kb`,e.button===0&&(this.mouse.fire=!0,this.pressed.add(`Fire`)),e.button===2&&(this.mouse.ads=!0))}),addEventListener(`mouseup`,e=>{e.button===0&&(this.mouse.fire=!1),e.button===2&&(this.mouse.ads=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault())}get locked(){return document.pointerLockElement===this.el}lock(){if(this.touch.active)return;let e=()=>{try{this.el.requestPointerLock?.()?.catch?.(()=>{})}catch{}};try{this.el.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(t=>{t?.name===`NotSupportedError`&&e()})}catch{e()}}down(...e){return e.some(e=>this.keys.has(e))}hit(e){return this.pressed.has(e)}command(e){let t=(...e)=>+!!this.down(...e),n=this.touch,r=this.pad,i=ng.sensitivity,a=e=>r.pressed.has(e),o=e=>r.held.has(e),s=e=>n.tapped.has(e);r.held.size||r.move[0]||r.move[1]||r.look[0]||r.look[1]?this.lastDevice=`pad`:(n.pointers.size||n.tapped.size)&&(this.lastDevice=`touch`);let c=1+r.boost*.35;return this.state={forward:wf(t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)-r.move[1]-n.y,-1,1),strafe:wf(t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`)+r.move[0]+n.x,-1,1),sprint:!!t(`ShiftLeft`,`ShiftRight`)||n.sprint,sprintToggle:a(rg.Y)||a(rg.L3)||s(`y`),crouch:!!t(`KeyC`),crouchPressed:this.hit(`KeyC`),crouchToggle:a(rg.B)||s(`b`),jump:this.hit(`Space`)||a(rg.A)||s(`a`),reload:this.hit(`KeyR`)||a(rg.X)||s(`x`),fire:this.mouse.fire||this.hit(`Fire`)||o(rg.RT)||n.held(`fire`)||s(`fire`),firePressed:this.hit(`Fire`)||a(rg.RT)||s(`fire`),ads:this.mouse.ads||o(rg.LT)||n.ads,lookX:(this.mouse.dx*og+n.dx*sg)*i,lookY:(this.mouse.dy*og+n.dy*sg)*i,padX:r.look[0]*cg*c*i*e,padY:r.look[1]*lg*i*e},this.state}endFrame(){this.pressed.clear(),this.mouse.dx=this.mouse.dy=0,this.touch.endFrame(),this.pad.pressed.clear()}reset(){this.keys.clear(),this.mouse.fire=this.mouse.ads=!1,this.touch.reset(),this.state=ug(),this.endFrame()}},fg=e=>`<kbd>${e}</kbd>`,pg=e=>`<i class="pb ${e.length===1?e.toLowerCase():`wide`}">${e}</i>`,mg={kb:{reload:`PRESS R TO RELOAD`,deploy:`CLICK TO DEPLOY`,resume:`CLICK TO RESUME`,restart:`RESTART MISSION`,controls:[[fg(`W A S D`),`Move`],[fg(`MOUSE`),`Aim`],[fg(`LMB`),`Fire`],[fg(`RMB`),`Aim sights`],[fg(`SHIFT`),`Sprint`],[fg(`SPACE`),`Jump`],[fg(`C`),`Crouch / slide`],[fg(`R`),`Reload`],[fg(`ESC`),`Pause`],[fg(`M`),`Mute`]]},pad:{reload:`PRESS ${pg(`X`)} TO RELOAD`,deploy:`${pg(`A`)} DEPLOY`,resume:`${pg(`A`)} RESUME`,restart:`${pg(`A`)} RESTART MISSION`,controls:[[pg(`LS`),`Move`],[pg(`RS`),`Look`],[pg(`RT`),`Fire`],[pg(`LT`),`Aim sights`],[pg(`A`),`Jump`],[pg(`B`),`Crouch / slide`],[pg(`X`),`Reload`],[`${pg(`Y`)}${pg(`L3`)}`,`Sprint`],[pg(`MENU`),`Pause`],[pg(`VIEW`),`Mute`]]},touch:{reload:`TAP ↻ TO RELOAD`,deploy:`TAP TO DEPLOY`,resume:`TAP TO RESUME`,restart:`RESTART MISSION`,controls:[[fg(`LEFT THUMB`),`Move, push far to sprint`],[fg(`RIGHT THUMB`),`Drag to look`],[fg(`FIRE`),`Shoot, either side`],[fg(`◎`),`Scope`],[fg(`▲`),`Jump`],[fg(`▼`),`Crouch / slide`],[fg(`↻`),`Reload`]]}};function hg(e,t){let n=mg[e],r=n.controls.map(([e,t])=>`<span>${e} ${t}</span>`).join(``);for(let e of document.querySelectorAll(`.controls`))e.innerHTML=r;for(let e of[`deploy`,`resume`,`restart`])document.getElementById(e).innerHTML=n[e];t.prompt.reload=n.reload,document.body.dataset.scheme=e}var gg=0;function _g(e){let t=document.getElementById(`notice`);t.textContent=e,t.classList.add(`show`),clearTimeout(gg),gg=setTimeout(()=>t.classList.remove(`show`),2600)}var vg=.6,yg={explosion:.9,collapse:.35,shield:.15},bg=class{constructor(){this.ctx=null,this.listener={x:0,z:0,yaw:0},this.muted=!1,this.held=!1,this.onReady=()=>{},this.onEffect=()=>{}}unlock(e=!1){if(e||!navigator.userActivation||navigator.userActivation.hasBeenActive){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.connect(t.destination),this.master=t.createGain(),this.master.gain.value=this.level(),this.master.connect(n);let r=t.createGain();r.gain.value=vg,r.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.ambience(),this.onReady(t,r)}this.resume()}}level(){return this.muted||this.held?0:vg}toggleMute(){this.muted=!this.muted,this.master&&(this.master.gain.value=this.level())}hold(e){this.held=e,this.master&&(this.master.gain.value=this.level())}suspend(){this.ctx?.suspend().catch(()=>{})}resume(){this.ctx&&!document.hidden&&this.ctx.state!==`running`&&this.ctx.state!==`closed`&&this.ctx.resume().catch(()=>{})}out(e,t){let n=this.ctx,r=0;if(e){let n=e.x-this.listener.x,i=e.z-this.listener.z,a=Math.hypot(n,i);t*=1/(1+(a/11)**1.6),a>.5&&(r=wf((n*Math.cos(this.listener.yaw)-i*Math.sin(this.listener.yaw))/a,-1,1)*.8)}let i=n.createGain();i.gain.value=t;let a=n.createStereoPanner();return a.pan.value=r,i.connect(a).connect(this.master),i}burst(e,{type:t=`lowpass`,f0:n=2e3,f1:r=200,dur:i=.2,gain:a=1,q:o=.8,delay:s=0}){let c=this.ctx,l=c.currentTime+s,u=c.createBufferSource();u.buffer=this.noise;let d=c.createBiquadFilter();d.type=t,d.Q.value=o,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+i);let f=c.createGain();f.gain.setValueAtTime(a,l),f.gain.exponentialRampToValueAtTime(.001,l+i),u.connect(d).connect(f).connect(e),u.start(l,X(0,1.2),i+.05)}tone(e,{type:t=`sine`,f0:n=440,f1:r=n,dur:i=.15,gain:a=.5,delay:o=0}){let s=this.ctx,c=s.currentTime+o,l=s.createOscillator();l.type=t,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,r),c+i);let u=s.createGain();u.gain.setValueAtTime(a,c),u.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(u).connect(e),l.start(c),l.stop(c+i+.02)}play(e,t=null,n=1){if(!this.ctx||this.ctx.state!==`running`)return;let r=this.out(t,n);switch(e===`glitch`?this.onEffect(e,0):yg[e]&&this.onEffect(e,yg[e]*Math.min(1,r.gain.value)),e){case`rifle`:this.burst(r,{type:`highpass`,f0:4800,f1:2400,dur:.022,gain:1.15}),this.burst(r,{f0:1e4,f1:500,dur:.1,gain:1.05}),this.burst(r,{type:`bandpass`,f0:1100,f1:220,dur:.2,gain:.65}),this.tone(r,{type:`triangle`,f0:230,f1:44,dur:.11,gain:1.15}),this.tone(r,{f0:110,f1:38,dur:.17,gain:.95}),this.tone(r,{f0:62,f1:31,dur:.14,gain:.5}),this.burst(r,{f0:1500,f1:90,dur:.62,gain:.2,delay:.03}),this.burst(r,{type:`bandpass`,f0:800,f1:220,dur:.3,gain:.14,delay:.14});break;case`rifle_far`:this.burst(r,{f0:5500,f1:450,dur:.12,gain:.8}),this.burst(r,{type:`bandpass`,f0:1100,f1:260,dur:.3,gain:.4}),this.tone(r,{type:`triangle`,f0:150,f1:45,dur:.1,gain:.7});break;case`laser`:this.tone(r,{type:`sawtooth`,f0:X(1500,1900),f1:180,dur:.22,gain:.35}),this.tone(r,{type:`square`,f0:900,f1:90,dur:.16,gain:.16});break;case`explosion`:this.burst(r,{f0:2600,f1:60,dur:1.1,gain:1.2}),this.tone(r,{f0:95,f1:28,dur:.8,gain:1.1});break;case`hit`:this.tone(r,{type:`square`,f0:2300,f1:1700,dur:.045,gain:.22}),this.burst(r,{type:`highpass`,f0:5e3,f1:4e3,dur:.025,gain:.25});break;case`headshot`:this.burst(r,{type:`highpass`,f0:7e3,f1:5e3,dur:.016,gain:1}),this.tone(r,{type:`square`,f0:2600,f1:1500,dur:.022,gain:.35}),this.burst(r,{type:`bandpass`,f0:2800,f1:1300,dur:.065,gain:1.4,q:2.5,delay:.028}),this.tone(r,{type:`triangle`,f0:3350,f1:3280,dur:.15,gain:.48,delay:.028}),this.tone(r,{f0:5020,f1:4960,dur:.11,gain:.26,delay:.028}),this.tone(r,{type:`triangle`,f0:560,f1:180,dur:.08,gain:.6,delay:.028});break;case`kill`:this.tone(r,{type:`triangle`,f0:880,f1:860,dur:.07,gain:.35,delay:.05}),this.tone(r,{type:`triangle`,f0:1320,f1:1280,dur:.14,gain:.35,delay:.12});break;case`collapse`:this.burst(r,{type:`bandpass`,f0:1800,f1:200,dur:.35,gain:.8,q:2}),this.tone(r,{type:`sawtooth`,f0:420,f1:40,dur:.6,gain:.25}),this.burst(r,{f0:500,f1:70,dur:.3,gain:.9,delay:.55});break;case`slide`:this.burst(r,{f0:1600,f1:250,dur:.6,gain:.45});break;case`land`:this.burst(r,{f0:520,f1:80,dur:.16,gain:.7}),this.tone(r,{f0:90,f1:40,dur:.12,gain:.5});break;case`magout`:this.burst(r,{type:`bandpass`,f0:1700,f1:1200,dur:.06,gain:.9,q:6}),this.burst(r,{type:`bandpass`,f0:700,f1:400,dur:.1,gain:.5,q:3,delay:.07});break;case`magin`:this.burst(r,{type:`bandpass`,f0:900,f1:700,dur:.08,gain:1.1,q:4}),this.burst(r,{type:`bandpass`,f0:2600,f1:2e3,dur:.05,gain:.9,q:7,delay:.06});break;case`charge`:this.burst(r,{type:`bandpass`,f0:1500,f1:2600,dur:.1,gain:.7,q:5}),this.burst(r,{type:`bandpass`,f0:3e3,f1:1300,dur:.08,gain:1.2,q:4,delay:.12}),this.tone(r,{type:`triangle`,f0:240,f1:90,dur:.07,gain:.5,delay:.12});break;case`clank`:this.burst(r,{type:`bandpass`,f0:3200,f1:2200,dur:.07,gain:.7,q:8});break;case`ricochet`:this.burst(r,{type:`highpass`,f0:2500,f1:5e3,dur:.06,gain:.35});break;case`empty`:this.burst(r,{type:`bandpass`,f0:2600,f1:2e3,dur:.04,gain:.5,q:9});break;case`hurt`:this.tone(r,{type:`sawtooth`,f0:190,f1:60,dur:.18,gain:.45}),this.burst(r,{f0:700,f1:100,dur:.2,gain:.6});break;case`step`:this.burst(r,{f0:X(500,800),f1:120,dur:.08,gain:.25});break;case`pickup`:this.tone(r,{f0:660,dur:.09,gain:.3}),this.tone(r,{f0:990,dur:.14,gain:.3,delay:.08});break;case`glitch`:for(let e=0;e<6;e++)this.tone(r,{type:`square`,f0:X(180,2800),f1:X(120,3200),dur:.028,gain:.2,delay:e*.03});this.burst(r,{type:`bandpass`,f0:6e3,f1:700,dur:.22,gain:.5,q:5});break;case`decrypt`:for(let e=0;e<4;e++)this.tone(r,{type:`square`,f0:X(900,2600),f1:X(300,900),dur:.04,gain:.16,delay:e*.034});this.tone(r,{type:`sawtooth`,f0:760,f1:150,dur:.2,gain:.22});break;case`overcharge`:[523,784,1046,1568,2093].forEach((e,t)=>this.tone(r,{type:`triangle`,f0:e,f1:e*1.02,dur:.3,gain:.28,delay:t*.055})),this.tone(r,{type:`sawtooth`,f0:70,f1:620,dur:.5,gain:.3}),this.burst(r,{type:`bandpass`,f0:500,f1:7e3,dur:.45,gain:.5,q:3});break;case`overend`:this.tone(r,{type:`sawtooth`,f0:600,f1:70,dur:.45,gain:.25});break;case`zap`:this.tone(r,{type:`square`,f0:X(1900,2300),f1:500,dur:.07,gain:.12});break;case`qdrop`:[1318,1975].forEach((e,t)=>this.tone(r,{f0:e,dur:.3,gain:.3,delay:t*.1}));break;case`alarm`:[0,.26].forEach(e=>this.tone(r,{type:`square`,f0:740,f1:520,dur:.18,gain:.16,delay:e}));break;case`wave`:for(let[e,t]of[110,110,146].entries())this.tone(r,{type:`sawtooth`,f0:t,f1:t*.97,dur:.55,gain:.22,delay:e*.28});break;case`spawn`:this.tone(r,{type:`sawtooth`,f0:60,f1:900,dur:.45,gain:.25});break;case`shield`:this.tone(r,{f0:300,f1:140,dur:.12,gain:.3});break;case`win`:[392,494,587,784].forEach((e,t)=>this.tone(r,{type:`triangle`,f0:e,dur:.7,gain:.35,delay:t*.17}));break;case`lose`:[300,250,200,130].forEach((e,t)=>this.tone(r,{type:`sawtooth`,f0:e,f1:e*.9,dur:.6,gain:.2,delay:t*.25}))}}ambience(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=260;let r=e.createGain();r.gain.value=.11,t.connect(n).connect(r).connect(this.master),t.start();let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=46;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=140,this.hum=e.createGain(),this.hum.gain.value=0,i.connect(a).connect(this.hum).connect(this.master),i.start(),this.rumbleT=4}update(e,t,n,r){if(Object.assign(this.listener,t),!this.ctx||this.ctx.state!==`running`)return;let i=Math.hypot(t.x-n.x,t.z-n.z),a=r?.3/(1+(i/12)**2):0;if(a!==this.humLevel&&(this.hum.gain.value=this.humLevel=a),this.rumbleT-=e,this.rumbleT<0){this.rumbleT=X(4,11);let e=this.out(null,X(.12,.28));this.burst(e,{f0:280,f1:40,dur:X(1,2),gain:1})}}},xg=Math.PI*2,Sg=32e3,Cg=44100,wg=e=>440*2**((e-69)/12),Tg=class{constructor(e,t,n,r,i=0){this.sr=r,this.x1=this.x2=this.y1=this.y2=0,this.set(e,t,n,i)}set(e,t,n=.707,r=0){let i=xg*Math.min(t,this.sr*.45)/this.sr,a=Math.cos(i),o=Math.sin(i)/(2*n),s,c,l,u=1+o,d=-2*a,f=1-o;if(e===`lp`)c=1-a,s=l=c/2;else if(e===`hp`)c=-(1+a),s=l=(1+a)/2;else if(e===`bp`)s=o,c=0,l=-o;else{let e=10**(r/40);s=1+o*e,c=-2*a,l=1-o*e,u=1+o/e,f=1-o/e}this.b0=s/u,this.b1=c/u,this.b2=l/u,this.a1=d/u,this.a2=f/u}run(e){let t=this.b0*e+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;return this.x2=this.x1,this.x1=e,this.y2=this.y1,this.y1=t,t}};function Eg(e,...t){for(let n=0;n<2;n++)for(let r=0;r<e.length;r++){let i=e[r];for(let e of t)i=e.run(i);n&&(Dg[r]=i)}e.set(Dg.subarray(0,e.length))}var Dg=new Float32Array,Og=(e,t)=>{if(e<t){let n=e/t;return n+n-n*n-1}if(e>1-t){let n=(e-1)/t;return n*n+n+n+1}return 0};function kg(e,t,n,{gain:r=1,vib:i=0,vibRate:a=5.3,phase:o=0,vibPhase:s=0,pulse:c=0}){let l=e.length,u=Math.max(1,Math.round(n*l/t)),d=Math.max(1,Math.round(a*l/t)),f=i*u/(xg*d),p=o+f*Math.sin(s-xg*d/l)-u/l;for(let t=0;t<l;t++){let n=o+u*t/l+f*Math.sin(xg*d*t/l+s),i=Math.min(.45,Math.abs(n-p));p=n;let a=n-Math.floor(n),m=2*a-1-Og(a,i);if(c){let e=a+c;e-=Math.floor(e),m-=2*e-1-Og(e,i)}e[t]+=m*r}}function Ag(e,t,n=.98){let r=0,i=0,a=0;for(let t of e)for(let e=0;e<t.length;e++)r+=t[e]*t[e],i=Math.max(i,Math.abs(t[e])),a++;let o=Math.min(t?t/Math.sqrt(r/a||1):1/0,n/(i||1));for(let t of e)for(let e=0;e<t.length;e++)t[e]*=o}function jg(e,t,n){let r=e.createBuffer(t.length,t[0].length,n);return t.forEach((e,t)=>r.getChannelData(t).set(e)),r}function Mg(e,t,n,r){let i=Sg,a=Math.round(r.seconds*i),o=wg(t);Dg.length<a&&(Dg=new Float32Array(a));let s=[0,1].map(()=>{let e=new Float32Array(a);for(let t=0;t<r.voices;t++){let a=(t+n())/r.voices-.5;kg(e,i,o*2**(a*2*r.detune/1200),{phase:n(),vib:r.vib*n.range(.6,1.3),vibRate:n.range(...r.vibRate),vibPhase:n()*xg,pulse:t%3==2?r.pulse:0})}if(r.air){let t=new Float32Array(a);for(let e=0;e<a;e++)t[e]=n()*2-1;Eg(t,new Tg(`bp`,r.airFreq,.8,i));for(let n=0;n<a;n++)e[n]+=t[n]*r.air*r.voices}return r.shape(e,o,i),e});return Ag(s,r.rms),{buffer:jg(e,s,i),midi:t}}var Ng=(e,t,n)=>Mg(e,t,n,{seconds:3,voices:8,detune:15,vib:.0055,vibRate:[4.6,6],pulse:0,air:.05,airFreq:3200,rms:.17,shape:(e,t,n)=>Eg(e,new Tg(`hp`,t*.75,.7,n),new Tg(`peak`,320,1,n,4),new Tg(`peak`,2400,1.2,n,3),new Tg(`lp`,Math.min(7500,1700+t*7),.6,n))}),Pg=(e,t,n)=>Mg(e,t,n,{seconds:2.5,voices:5,detune:9,vib:.0025,vibRate:[4.4,5.4],pulse:.5,air:.025,airFreq:1400,rms:.2,shape:(e,t,n)=>{for(let t=0;t<e.length;t++)e[t]=Math.tanh(e[t]*.55);Eg(e,new Tg(`hp`,t*.7,.7,n),new Tg(`peak`,520,1.1,n,5),new Tg(`peak`,1350,1.4,n,5),new Tg(`lp`,6e3,.7,n))}}),Fg={ah:[[730,5,1],[1120,7,.65],[2600,9,.3],[3400,10,.16]],oh:[[460,5,1],[820,7,.6],[2700,10,.1],[3300,10,.05]]},Ig=e=>(t,n,r)=>Mg(t,n,r,{seconds:3.2,voices:9,detune:22,vib:.013,vibRate:[4.5,6.2],pulse:.3,air:.2,airFreq:1800,rms:.15,shape:(t,n,r)=>{Eg(t,new Tg(`lp`,3600,.5,r));let i=new Float32Array(t.length),a=new Float32Array(t.length);for(let[o,s,c]of Fg[e]){a.set(t),Eg(a,new Tg(`bp`,Math.max(o,n*1.02),s,r));for(let e=0;e<t.length;e++)i[e]+=a[e]*c}a.set(t),Eg(a,new Tg(`lp`,Math.max(280,n*1.3),.8,r));for(let e=0;e<t.length;e++)t[e]=i[e]+a[e]*.12}});function Lg(e,t,n){let r=Cg,i=.42,a=Math.round(i*r),o=wg(t),s=[0,1].map(()=>{let e=new Float32Array(a);for(let t=0;t<6;t++){let i=n(),s=o*2**(((t+n())/6-.5)*26/1200)/r;for(let t=0;t<a;t++)i+=s,i>=1&&--i,e[t]+=(2*i-1-Og(i,s))/6}let t=new Tg(`lp`,5e3,.9,r),s=new Tg(`hp`,o*.7,.7,r),c=new Tg(`peak`,380,1,r,5),l=new Tg(`bp`,2300,.9,r);for(let u=0;u<a;u++){let a=u/r;u&31||t.set(`lp`,500+o*3+4200*Math.exp(-a/.055),.9);let d=Math.min(1,a/.007)*(.8*Math.exp(-a/.075)+.2*Math.exp(-a/.2))*Math.min(1,(i-a)/.08);e[u]=c.run(s.run(t.run(e[u])))*d+l.run(n()*2-1)*.5*Math.exp(-a/.022)*Math.min(1,a/.002)}return e});return Ag(s,0,.75),{buffer:jg(e,s,r),midi:t}}function Rg(e,t,n,r,i,a){let o=Cg,s=Math.round(n*o),c=(r?[0,1]:[0]).map(e=>{let n=new Float32Array(s),r=a(o,e);for(let e=0;e<s;e++)n[e]=r(e/o,t()*2-1)*Math.min(1,(s-e)/(o*.04));return n});return Ag(c,0,i),jg(e,c,o)}var zg=(e,t,{f0:n,f1:r,decay:i,seconds:a,crack:o=1,skin:s=1,drive:c=1.8})=>Rg(e,t,a,!0,.95,(e,t)=>{let a=0,l=0,u=0,d=1+(t?.006:-.006),f=new Tg(`lp`,2600,.7,e),p=new Tg(`bp`,n*2.2,1.4,e),m=new Tg(`lp`,n*4,.7,e);return(t,h)=>{let g=(r+(n-r)*Math.exp(-t/.045))*d;a+=xg*g/e,l+=xg*g*1.58/e,u+=xg*g*2.31/e;let _=Math.sin(a)*Math.exp(-t/i)+.42*Math.sin(l)*Math.exp(-t/(i*.42))+.22*Math.sin(u)*Math.exp(-t/(i*.22))+s*2.2*p.run(h)*Math.exp(-t/(i*.3))+s*.8*m.run(h)*Math.exp(-t/(i*.55));return Math.tanh(_*c*Math.min(1,t/.0025))+o*.8*f.run(h)*Math.exp(-t/.011)}}),Bg=(e,t)=>Rg(e,t,3.6,!0,.95,(e,t)=>{let n=0,r=new Tg(`lp`,140,.8,e),i=new Tg(`lp`,900,.7,e);return(a,o)=>(n+=xg*(36+62*Math.exp(-a/.13)+(t?.15:0))/e,Math.tanh(2.4*Math.sin(n)*Math.exp(-a/1.05)*Math.min(1,a/.004)*Math.min(1,(3.6-a)/1.2))*.8+r.run(o)*3.2*Math.exp(-a/.8)*Math.min(1,(3.6-a)/1.2)+i.run(o)*1.1*Math.exp(-a/.09)*Math.min(1,(3.6-a)/1.2))}),Vg=(e,t)=>Rg(e,t,.5,!1,.9,e=>{let t=0,n=wg(26);return r=>(t+=xg*n*(1+.5*Math.exp(-r/.025))/e,Math.tanh(1.7*(Math.sin(t)+.45*Math.sin(2*t)+.2*Math.sin(3*t)))*Math.min(1,r/.012)*Math.exp(-r/.16))}),Hg=(e,t)=>Rg(e,t,.7,!0,.9,e=>{let t=0,n=new Tg(`bp`,1900,.7,e),r=new Tg(`hp`,5200,.7,e),i=new Tg(`bp`,420,1.2,e);return(a,o)=>(t+=xg*(165+90*Math.exp(-a/.018))/e,Math.tanh(1.6*(Math.sin(t)*Math.exp(-a/.075)+n.run(o)*2.4*Math.exp(-a/.13)+r.run(o)*.55*Math.exp(-a/.17)+i.run(o)*1.6*Math.exp(-a/.09)))*Math.min(1,a/.0015))}),Ug=[[1,1,.55],[1.483,.7,.42],[2.756,.8,.3],[3.91,.5,.22],[5.404,.45,.16],[8.933,.28,.08]],Wg=(e,t)=>Rg(e,t,1.5,!0,.8,(e,t)=>{let n=538*(t?1.004:.996),r=new Tg(`hp`,3e3,.7,e);return(e,t)=>{let i=0;for(let[t,r,a]of Ug)i+=r*Math.sin(xg*n*t*e)*Math.exp(-e/a);return i*Math.min(1,e/.001)+r.run(t)*2.5*Math.exp(-e/.014)}}),Gg=(e,t)=>Rg(e,t,.12,!0,.6,e=>{let t=new Tg(`bp`,7600,1.1,e);return(e,n)=>t.run(n)*Math.min(1,e/.012)*Math.exp(-e/.028)}),Kg=(e,t)=>Rg(e,t,3.4,!0,.8,e=>{let n=new Tg(`hp`,3400,.7,e),r=new Tg(`peak`,8200,1,e,5),i=new Tg(`bp`,900,.6,e),a=Array.from({length:14},()=>[t.range(2400,9800),t()*xg]);return(e,t)=>{let o=0;for(let[t,n]of a)o+=Math.sin(xg*t*e+n+2.5*Math.sin(xg*t*.4142*e));return(r.run(n.run(t*.9+o*.11))+i.run(t)*.35*Math.exp(-e/.25))*Math.min(1,e/.003)*(.55*Math.exp(-e/.28)+.45*Math.exp(-e/1.15))*Math.min(1,(3.4-e)/1.3)}});function qg(e,t){let n=t.sampleRate,r=Math.round(2.6*n),i=[0,1].map(e=>{let i=t.getChannelData(e),a=new Float32Array(r);for(let e=0;e<r;e++){let t=e/r;a[e]=i[r-1-e]*t*t*Math.min(1,(r-e)/(n*.012))*Math.min(1,e/(n*.05))}return a});return Ag(i,0,.8),jg(e,i,n)}var Jg=(e,t)=>Rg(e,t,1.8,!0,.85,(e,t)=>{let n=wg(38)*(t?1.002:.998),r=new Tg(`lp`,700,.7,e);return(e,t)=>(Math.sin(xg*n*e)*Math.exp(-e/.6)+.6*Math.sin(xg*n*1.504*e)*Math.exp(-e/.4)+.35*Math.sin(xg*n*1.99*e)*Math.exp(-e/.28)+r.run(t)*2*Math.exp(-e/.025))*Math.min(1,e/.004)}),Yg=(e,t)=>Rg(e,t,.13,!1,.7,()=>{let e=0,t=0;return(n,r)=>(t--<=0&&(t=6,e=Math.round(4*(Math.sin(xg*wg(86)*n+2*Math.sin(xg*wg(93)*n))+r*.12))/4),e*Math.min(1,n/.002)*Math.exp(-n/.032))});function Xg(e,t){return jg(e,[0,1].map(()=>Float32Array.from({length:Cg*2},()=>(t()*2-1)*.5)),Cg)}function Zg(e,t=2.8){let n=Sf(9001),r=e.sampleRate,i=Math.round(t*r),a=Math.round(.022*r);return jg(e,[0,1].map(()=>{let e=new Float32Array(i),t=0;for(let o=a;o<i;o++){let s=(o-a)/r,c=.12+.75*Math.exp(-s/.7);t+=c*(n()*2-1-t),e[o]=t*Math.exp(-s/.46)*Math.min(1,s/.018)*Math.min(1,(i-o)/(r*.3))}for(let t=0;t<9;t++)e[a+Math.round(n.range(.004,.085)*r)]+=(n()<.5?-1:1)*n.range(.15,.5);return e}),r)}function Qg(e,t){let n=({channels:t,sampleRate:n})=>jg(e,t,n);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,Array.isArray(t)?t.map(e=>({midi:e.midi,buffer:n(e.buffer)})):n(t)]))}function $g(e){let t={strings:[],brass:[],ah:[],oh:[],spic:[]},n=[],r=100,i=e=>{let t=Sf(r++);n.push(()=>e(t))},a=(n,r,a)=>{for(let o of a)i(i=>t[n].push(r(e,o,i)))},o=(n,r)=>i(i=>{t[n]=r(e,i)});return o(`taiko`,(e,t)=>zg(e,t,{f0:165,f1:68,decay:.38,seconds:1.4,crack:1.4,skin:1.5})),o(`taikoLow`,(e,t)=>zg(e,t,{f0:124,f1:54,decay:.52,seconds:1.9,crack:1,skin:1.4,drive:2.2})),o(`taikoHi`,(e,t)=>zg(e,t,{f0:205,f1:104,decay:.15,seconds:.55,crack:1.3,skin:1.2})),o(`tom`,(e,t)=>zg(e,t,{f0:168,f1:88,decay:.3,seconds:1.1,crack:.7,skin:.6,drive:1.3})),o(`boom`,Bg),o(`sub`,Vg),a(`strings`,Ng,[38,45,50,57,62,69,74,81]),a(`oh`,Ig(`oh`),[50,57,62]),a(`ah`,Ig(`ah`),[57,62,69,74]),a(`brass`,Pg,[38,45,50,57,62,69,74]),a(`spic`,Lg,[38,42,46,50,54,58,62,66,70,74,78,82]),o(`snare`,Hg),o(`anvil`,Wg),o(`shaker`,Gg),i(n=>{t.crash=Kg(e,n),t.swell=qg(e,t.crash)}),o(`timpani`,Jg),o(`blip`,Yg),o(`noise`,Xg),{bank:t,jobs:n}}var e_=.25,t_=25,n_=.12,r_=640,i_=[80,96,96,100,104,108,120],a_={Dm:{root:38,tri:[0,3,7]},Bb:{root:34,tri:[0,4,7]},Gm:{root:31,tri:[0,3,7]},A:{root:33,tri:[0,4,7]},Asus:{root:33,tri:[0,5,7]},F:{root:41,tri:[0,4,7]},C:{root:36,tri:[0,4,7]}},o_=e=>e.split(` `),s_=o_(`Dm Dm Bb Bb Gm Gm A A`),c_=o_(`Dm Dm Bb Bb Gm Gm Dm A`),l_=[...s_,...o_(`Bb Bb F F Gm Bb Asus A`)],u_=[[[62,1.5],[69,2.5]],[[67,1],[65,1],[64,.5],[65,.5],[62,1]],[[65,1.5],[70,2.5]],[[69,1],[67,1],[65,1],[67,1]],[[67,1.5],[74,2.5]],[[72,1],[70,1],[69,1],[70,1]],[[69,2],[76,2]],[[73,3],[69,1]]],d_=[[[74,2],[77,2]],[[74,1.5],[72,.5],[70,2]],[[72,2],[77,2]],[[81,3],[79,1]],[[79,2],[74,1],[79,1]],[[77,2],[74,2]],[[76,2],[74,2]],[[76,2],[73,2]]],f_=[...u_,...d_],p_=[0,0,2,0,1,0,2,0,0,0,3,2,1,0,2,1],m_=`9449449494494494`,h_={1:{taiko:`9...6...8...6...`,hi:`..............4.`},2:{taiko:`9.....6.8...6...`,low:`9...............`,hi:`...3..3....3..45`},3:{taiko:`9..5..6.8.65....`,low:`9.......7.......`,hi:`..3...3...3..346`,snare:`....8.......8...`},4:{taiko:`9..6..7.8.76..6.`,low:`9.......8.....6.`,hi:`.34..43..34..456`,snare:`....9.......9...`,anvil:`............7...`},5:{taiko:`9..7..7.9..7..78`,low:`9.....7.9.....7.`,hi:`4344434443444567`,snare:`....9.......9..6`,anvil:`....5.......8...`},6:{taiko:`9..7..8.9..7..8.`,low:`9..6....9..6..78`,hi:`5354535453545678`,snare:`....9.......9...`,anvil:`....7.......8.6.`}},g_=[{drums:.5,hats:0,sub:.28,osti:0,pad:.75,high:.45,brass:.45,choir:.5,shimmer:0},{drums:.56,hats:0,sub:.31,osti:1.3,pad:.6,high:0,brass:.55,choir:0,shimmer:0},{drums:.66,hats:.7,sub:.36,osti:.98,pad:.62,high:.3,brass:.75,choir:0,shimmer:0},{drums:.7,hats:.75,sub:.38,osti:.95,pad:.66,high:.4,brass:.9,choir:.7,shimmer:.32},{drums:.76,hats:.8,sub:.4,osti:.98,pad:.72,high:.7,brass:1.02,choir:.9,shimmer:.32},{drums:.84,hats:.95,sub:.42,osti:1.08,pad:.76,high:.85,brass:1.1,choir:1.05,shimmer:.38},{drums:.94,hats:1,sub:.46,osti:1.12,pad:.88,high:.95,brass:1.4,choir:1.5,shimmer:.32}],__={drums:.5,hats:0,sub:.7,osti:.75,brass:.6,shimmer:.7},v_=[1200,2300,3200,4200,5600,7200,9e3],y_=[.62,.58,.66,.74,.82,.9,1],b_={drums:.3,hats:.12,sub:0,osti:.24,pad:.5,high:.55,brass:.42,choir:.85,shimmer:.6,fx:.5,sting:.55},x_=e=>{let t=new Float32Array(2048);for(let n=0;n<t.length;n++){let r=n/(t.length-1)*2-1,i=Math.abs(r);t[n]=Math.sign(r)*(i<e?i:e+(1-e)*Math.tanh((i-e)/(1-e)))}return t},S_=class e{constructor(e=null,t=null,{busGain:n=e_,maxVoices:r=112}={}){this.busGain=n,this.maxVoices=r,this.level=0,this.target=0,this.calm=!1,this.muted=!1,this.paused=!1,this.sting=null,this.ctx=null,this.ready=!1,this.pending=null,this.riser=null,this.timer=0,this.offlineTime=null,this.solo=null,this.stats={steps:0,notes:0,dropped:0,lost:0,peakVoices:0,ducks:0,drops:0,risers:0},this.voiceStart=new Float64Array(r_),this.voiceEnd=new Float64Array(r_),this.voiceSrc=Array(r_).fill(null),this.voiceGain=Array(r_).fill(null),e&&this.attach(e,t||e.destination)}get now(){return this.offlineTime??this.ctx.currentTime}get ctxState(){return this.ctx?.state??`none`}get barSeconds(){return 240/i_[this.level]}attach(e,t,{sync:n=!1}={}){if(this.ctx)return;this.ctx=e,this.rng=Sf(21e6);let r=(t,n)=>{let r=e.createGain();return r.gain.value=t,n&&r.connect(n),r},i=(t,n,r=.707,i=0)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.gain.value=i,a},a=(...e)=>{for(let t=0;t<e.length-1;t++)e[t].connect(e[t+1]);return e[0]};this.filterNode=i,this.muteGain=r(+!this.muted,t),this.bus=r(this.busGain,this.muteGain),this.duckGain=r(1,this.bus),this.pauseGain=r(this.paused?.25:1,this.duckGain),this.pauseFilter=i(`lowpass`,this.paused?480:2e4,.5),this.pauseFilter.connect(this.pauseGain);let o=e.createWaveShaper();o.curve=x_(.62);let s=r(.9,this.pauseFilter);o.connect(s);let c=e.createDynamicsCompressor();c.threshold.value=-17,c.knee.value=8,c.ratio.value=2.6,c.attack.value=.018,c.release.value=.22;let l=r(.82,o);c.connect(l),this.trim=r(y_[this.level]),this.mix=r(.9),a(this.mix,i(`highpass`,36),i(`highpass`,32),i(`lowshelf`,90,.7,-5),i(`peaking`,330,.8,-1),i(`peaking`,1500,.6,4),i(`highshelf`,4800,.7,6.5),this.trim,c),this.reverb=e.createConvolver(),this.reverb.buffer=Zg(e);let u=r(.95,this.mix);this.reverb.connect(u);let d=r(1);a(d,i(`highpass`,130),this.reverb),this.layers={};for(let e of Object.keys(b_)){let t=r(+(e===`fx`||e===`sting`)),n=t;if(e===`osti`&&(this.ostiFilter=i(`lowpass`,v_[this.level],.8),t.connect(this.ostiFilter),n=this.ostiFilter),e===`pad`){let e=i(`lowpass`,4200,.5);t.connect(e),n=e}n.connect(e===`sting`?c:this.mix),b_[e]&&n.connect(r(b_[e],d)),this.layers[e]=t}this.echo=e.createDelay(1),this.echo.delayTime.value=.42;let f=r(.38,this.echo);this.echo.connect(i(`highpass`,1500)).connect(f),this.echo.connect(this.layers.shimmer);let p=e=>{for(let t of[`strings`,`brass`,`ah`,`oh`,`spic`])e[t].sort((e,t)=>e.midi-t.midi);this.bank=e,this.ready=!0,this.restartGrid(),n||(this.timer=setInterval(()=>this.pump(),t_),this.pump())},m=()=>{let{bank:t,jobs:r}=$g(e);if(n){for(let e of r)e();p(t);return}let i=0,a=()=>{let e=performance.now()+12;do r[i++]();while(i<r.length&&performance.now()<e);i<r.length?setTimeout(a,4):p(t)};setTimeout(a,0)};n?m():this.prepare().then(t=>t?p(Qg(e,t)):m())}prepare(){return this.prepared||=new Promise(e=>{try{let t=new Worker(new URL(new URL(`musicWorker-Bn4_fGzD.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),n=n=>{t.terminate(),e(n)};t.onmessage=e=>n(e.data),t.onerror=e=>{e.preventDefault(),n(null)}}catch{e(null)}})}setIntensity(e,{calm:t=!1}={}){e=wf(e|0,0,6);let n=this.sting!==null;this.target=e,this.cancelRiser(),!this.ready||n?(this.level=e,this.calm=t,this.pending=null,n&&(this.sting=null,this.ready&&(this.fade(this.layers.sting,0,this.now,.12),this.flush(this.now,.3),this.restartGrid()))):(e!==this.level||t!==this.calm||this.pending)&&(this.pending={level:e,calm:t,beat:this.level===0&&e>0,after:0,impact:!1})}intermission(){this.setIntensity(this.target,{calm:!0})}countdown(e,t){!this.live()||this.riser||this.sting||this.paused||t>480/i_[wf(e,1,6)]||t<.8||this.startRiser(this.now+.03,this.now+t,e)}waveStart(e){this.drop(wf(e,1,5))}core(){(this.target!==6||this.sting)&&this.drop(6)}win(){this.playSting(`win`)}lose(e=`death`){this.playSting(e===`cracked`?`cracked`:`death`)}pause(e){if(e=!!e,e===this.paused||(this.paused=e,!this.ctx))return;e&&this.cancelRiser();let t=this.ctx.currentTime;this.fade(this.pauseGain,e?.25:1,t,.09),this.fade(this.pauseFilter.frequency,e?480:2e4,t,e?.09:.14)}setMuted(e){if(e=!!e,e===this.muted||(this.muted=e,!this.ctx))return;let t=this.muteGain.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setValueAtTime(t.value,n),t.linearRampToValueAtTime(+!e,n+.06),!e&&this.ready&&!this.sting&&(this.flush(n,.05),this.restartGrid(),this.pump())}duck(e){if(!this.live()||this.sting||e<.04)return;let t=this.ctx.currentTime;if(t<(this.duckUntil||0)&&e<=this.duckAmount)return;this.duckUntil=t+.12,this.duckAmount=e,this.stats.ducks++;let n=this.duckGain.gain;n.cancelScheduledValues(t),n.setTargetAtTime(1-.55*Math.min(1,e),t,.012),n.setTargetAtTime(1,t+.14,.22)}glitch(){if(!(!this.live()||this.sting||this.level<3||this.now<(this.glitchAt||0))){this.glitchAt=this.now+.6,this.duck(.2);for(let e=0;e<5;e++)this.shot(`blip`,`fx`,this.now+.02+e*.038,.09,.6+this.rng()*1.3,this.rng()*1.4-.7)}}live(){return this.ready&&!this.muted&&(this.offlineTime!==null||this.ctx.state===`running`)}restartGrid(){this.next=this.now+.08,this.step=0,this.bar=0,this.pending&&=(this.level=this.pending.level,this.calm=this.pending.calm,null),this.applyMix(this.next,.25)}pump(){if(!this.live()||this.sting)return;let e=this.now;if(this.next<e-.01){let t=15/i_[this.level],n=Math.ceil((e+.02-this.next)/t);this.next+=n*t,this.step+=n,this.bar+=Math.floor(this.step/16),this.step%=16}for(;this.next<e+n_;){let e=this.pending;e&&this.next>=e.after-.001&&(this.step===0||e.beat&&this.step%4==0)&&this.apply(e,this.next),this.playStep(this.next),this.next+=15/i_[this.level],this.stats.steps++,++this.step===16&&(this.step=0,this.bar++)}}apply(e,t){this.pending=null;let n=e.level!==this.level;this.level=e.level,this.calm=e.calm,this.step=0,(n||e.impact)&&(this.bar=0,this.flush(t,e.impact?.14:.5)),this.applyMix(t,e.impact?.12:this.barSeconds/3),e.impact&&(this.cancelRiser(t),this.impact(t))}applyMix(e,t){for(let[n,r]of Object.entries(g_[this.level]))this.fade(this.layers[n].gain,this.solo&&!this.solo.has(n)?0:r*(this.calm?__[n]??1:1),e,t);this.solo&&(this.layers.fx.gain.value=+!!this.solo.has(`fx`)),this.fade(this.trim.gain,y_[this.level],e,t),this.fade(this.ostiFilter.frequency,v_[this.level]*(this.calm?.6:1),e,t),this.fade(this.echo.delayTime,45/i_[this.level],e,.05)}fade(e,t,n,r){let i=e.gain||e;i.cancelScheduledValues(n),i.setTargetAtTime(t,n,r)}drop(e){let t=this.sting!==null;if(this.target=e,!this.ready||t){this.setIntensity(e);return}let n=this.riser!==null,r=this.now+(n?0:1.6),i=15/i_[this.level],a=this.next,o=this.step;for(;o%4||a<r-.001;)a+=i,o++;!n&&this.live()&&this.startRiser(this.now+.03,a,e),this.pending={level:e,calm:!1,beat:!0,after:a-.002,impact:!0}}slot(e,t=!1,n=``){let r=t?.72:n===`brass`||n===`fx`||n===`sting`?1.3:1,i=-1,a=0,o=this.now;for(let t=0;t<r_;t++)this.voiceEnd[t]<=o?(this.voiceSrc[t]=this.voiceGain[t]=null,i<0&&(i=t)):this.voiceEnd[t]>e&&this.voiceStart[t]<=e&&a++;return i<0||a>=this.maxVoices*r?(this.stats.dropped++,t||this.stats.lost++,-1):(a+1>this.stats.peakVoices&&(this.stats.peakVoices=a+1),i)}hold(e,t,n,r,i){this.voiceSrc[e]=t,this.voiceGain[e]=n,this.voiceStart[e]=r,this.voiceEnd[e]=i,this.stats.notes++}flush(e,t){for(let n=0;n<r_;n++){let r=this.voiceGain[n];if(!r||this.voiceEnd[n]<=e+t)continue;let i=this.voiceStart[n]>=e,a=i?e:e+t*1.5;i||r.gain.setTargetAtTime(0,e,t/4);try{this.voiceSrc[n].stop(a)}catch{}this.voiceEnd[n]=a}}panned(e,t,n){if(!t){e.connect(n);return}let r=this.ctx.createStereoPanner();r.pan.value=t,e.connect(r).connect(n)}shot(e,t,n,r,i=1,a=0,o=this.layers[t],s=e===`shaker`||e===`blip`&&t===`shimmer`){let c=this.bank[e],l=this.slot(n,s,e===`boom`?`fx`:t);if(l<0)return;let u=this.ctx.createBufferSource(),d=this.ctx.createGain();u.buffer=c,u.playbackRate.value=i,d.gain.value=r,u.connect(d),this.panned(d,a,o),u.start(n),this.hold(l,u,d,n,n+c.duration/i)}nearest(e,t){let n=this.bank[e],r=n[0];for(let e=1;e<n.length;e++)Math.abs(n[e].midi-t)<Math.abs(r.midi-t)&&(r=n[e]);return r}bow(e,t,n,r,i=0,a=!1){let o=this.slot(t,a);if(o<0)return;let s=this.nearest(`spic`,n),c=this.ctx.createBufferSource(),l=this.ctx.createGain();c.buffer=s.buffer,c.playbackRate.value=2**((n-s.midi)/12),l.gain.value=r,c.connect(l),this.panned(l,i,this.layers[e]),c.start(t+this.rng()*.006),this.hold(o,c,l,t,t+.45)}sustain(e,t,n,r,i,a,{attack:o=.4,release:s=.6,pan:c=0,open:l=0,bite:u=.12,bend:d=0,to:f=this.layers[t]}={}){let p=this.slot(n,!1,t);if(p<0)return;let m=this.ctx,h=this.nearest(e,r),g=m.createBufferSource(),_=m.createGain(),v=2**((r-h.midi)/12);g.buffer=h.buffer,g.loop=!0,g.playbackRate.value=v,d&&(g.playbackRate.setValueAtTime(v,n),g.playbackRate.exponentialRampToValueAtTime(v*2**(d/12),n+i+s));let y=n+Math.min(o,i*.9),b=n+i;_.gain.value=0,_.gain.setValueAtTime(0,n),_.gain.linearRampToValueAtTime(a,y),_.gain.setValueAtTime(a,b),_.gain.linearRampToValueAtTime(0,b+s);let x=m.createGain();if(l){let e=this.filterNode(`lowpass`,260,1.1);e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(l,n+u),e.frequency.setTargetAtTime(l*.55,n+u,.35),e.frequency.setTargetAtTime(300,b,s/3),g.connect(e).connect(_)}else g.connect(_);_.connect(x),this.panned(x,c,f),g.start(n,this.rng()*h.buffer.duration),g.stop(b+s+.05),this.hold(p,g,x,n,b+s+.05)}horn(e,t,n,r,i=2400,a=0,o=`brass`){this.sustain(`brass`,o,e,t,Math.max(.1,n-.07),r,{attack:.06,release:.22,open:i*1.45,bite:Math.min(.2,n*.4),pan:a})}braam(e,t,n,r,i=`fx`){let a=this.ctx,o=a.createWaveShaper(),s=a.createGain();o.curve=this.braamCurve||=Float32Array.from({length:1024},(e,t)=>Math.tanh((t/1023*2-1)*4)),s.gain.value=r;let c=this.filterNode(`lowpass`,200,3);c.frequency.setValueAtTime(160,e),c.frequency.exponentialRampToValueAtTime(2100,e+.13),c.frequency.setTargetAtTime(240,e+.2,n*.35),o.connect(c).connect(s).connect(this.layers[i]);for(let[r,a,s]of[[-12,.55,0],[0,.5,-.5],[.12,.45,.5],[7,.22,0]])this.sustain(`brass`,i,e,t+r,n,a,{attack:.05,release:.8,pan:s,to:o,bend:-.25})}startRiser(e,t,n){let r=this.ctx,i=t-e;if(i<.3)return;let a=r.createGain();a.connect(this.layers.fx);let o=.55+n*.075;a.gain.setValueAtTime(o,e);let s=[],c=(n,i,a,o)=>{let s=r.createGain();return s.gain.value=0,s.gain.setValueAtTime(8e-4,e),s.gain.exponentialRampToValueAtTime(i,t),s.gain.linearRampToValueAtTime(0,t+.05),a&&(n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(o,t)),s},l=r.createBufferSource();l.buffer=this.bank.noise,l.loop=!0;let u=this.filterNode(`bandpass`,260,1.6),d=c(u,.42,220,6800);l.connect(u).connect(d).connect(a),s.push(l);let f=this.filterNode(`lowpass`,300,2),p=c(f,.07,280,4200);f.connect(p).connect(a);for(let[n,i]of[[50,12],[57,12],[62.15,19]]){let a=r.createOscillator();a.type=`sawtooth`,a.frequency.setValueAtTime(wg(n),e),a.frequency.exponentialRampToValueAtTime(wg(n+i),t),a.connect(f),s.push(a)}for(let n of s)n.start(e),n.stop(t+.1);let m=this.bank.swell.duration,h=Math.min(m,i),g=r.createBufferSource(),_=r.createGain();g.buffer=this.bank.swell,_.gain.value=.5,g.connect(_).connect(a),g.start(t-h,m-h),s.push(g);let v=r.createGain();v.connect(a);for(let e=t-Math.min(i,1.6),n=.2;e<t-.04;e+=n,n=Math.max(.065,n*.87)){let n=1-(t-e)/1.7;this.shot(`taikoHi`,`fx`,e,.06+.26*n*n,.85+.2*n,(this.rng()-.5)*.6,v)}this.riser={out:a,sources:s,end:t,size:o},this.stats.risers++}cancelRiser(e){let t=this.riser;if(!t)return;this.riser=null;let n=e??this.now;t.out.gain.cancelScheduledValues(n),t.out.gain.setTargetAtTime(0,n,.03);for(let e of t.sources)try{e.stop(n+.2)}catch{}}impact(e){let t=this.level,n=.62+t*.063;this.stats.drops++,this.shot(`boom`,`fx`,e,.62*n),this.shot(`taikoLow`,`fx`,e,.55*n,.92,-.25),this.shot(`taiko`,`fx`,e+.008,.45*n,.97,.3),this.shot(`crash`,`fx`,e,.18+t*.035),this.braam(e,38,t===6?2.6:1.5,.16+t*.025)}playStep(e){let t=this.level,n=this.step,r=t===0?c_:t===6?l_:s_,i=this.bar%r.length,a=a_[r[i]],o=15/i_[t],s=o*16;if(n===0){if(i===0||r[i-1]!==r[i]||this.bar===0){let t=1;for(;i+t<r.length&&r[i+t]===r[i];)t++;this.playChord(e,a,s*t,i)}this.playBar(e,a,i,s)}t!==0&&(this.playDrums(e,n,i),this.playOstinato(e,n,a,o))}playChord(e,t,n,r){let i=this.level,{root:a,tri:o}=t,s=a<36?a+12:a,c=a+12<48?a+24:a+12,l={attack:i===0?1.6:i<3?.7:.3,release:i===0?1.6:.7};if(this.sustain(`strings`,`sub`,e,a,n,.42,l),this.sustain(`strings`,`pad`,e,s,n,.34,{...l,pan:.2}),this.sustain(`strings`,`pad`,e,c+o[2],n,.26,{...l,pan:-.35}),this.sustain(`strings`,`pad`,e,c+12,n,.2,{...l,pan:.35}),this.sustain(`strings`,`pad`,e,c+12+o[1],n,.22,l),i===0&&(r>=2&&this.sustain(`oh`,`choir`,e+.4,c+o[2],n-.4,.26,{attack:2.2,release:2}),r>=4&&this.sustain(`oh`,`choir`,e+.8,c+12,n-.8,.2,{attack:2.4,release:2}),(r===4||r===7)&&this.sustain(`brass`,`brass`,e+.2,c,n-.6,.2,{attack:1.8,release:1.6,open:700,bite:2})),i>=1&&i<=2&&this.sustain(`brass`,`brass`,e,a+12,n,.1+i*.02,{attack:n*.8,release:.5,open:520,bite:n}),i>=3){let t=i>=5?`ah`:`oh`,r={attack:i===6?.22:.9,release:.9};this.sustain(t,`choir`,e,c,n,.34,{...r,pan:-.25}),this.sustain(t,`choir`,e,c+o[2],n,.3,{...r,pan:.25}),i>=4&&this.sustain(`ah`,`choir`,e,c+12,n,.28,r),i>=5&&this.sustain(`ah`,`choir`,e,c+12+o[1],n,.24,{...r,pan:.4}),i===6&&(this.sustain(`ah`,`choir`,e,c+12+o[2],n,.26,{...r,pan:-.4}),this.sustain(`oh`,`choir`,e,s,n,.28,r))}(i===2||i===3)&&this.sustain(`strings`,`high`,e,c+24+o[2]-12,n,.18,{attack:n*.6,release:.8}),i>=4&&(this.sustain(`strings`,`high`,e,c+24,n,.2,{attack:.5,release:.6,pan:-.45}),this.sustain(`strings`,`high`,e,c+24+o[i===6?2:1],n,.17,{attack:.5,release:.6,pan:.45})),i>=4&&(this.horn(e,s,n*.96,.17,i===6?1700:1100,-.2),this.horn(e,s+7,n*.96,.12,i===6?1700:1100,.25))}playBar(e,t,n,r){let i=this.level,a=r/4,{root:o,tri:s}=t;if(i===0){this.bar%2==0&&(this.shot(`taikoLow`,`drums`,e,.5,.86),this.shot(`taikoLow`,`drums`,e+a*.75,.28,.9,.15)),n===0&&this.shot(`boom`,`drums`,e,.4,.9),n===7&&this.shot(`swell`,`fx`,e+r-this.bank.swell.duration,.14);return}let c=n%8==0;if(c&&this.bar>0&&(this.shot(`boom`,`sub`,e,i===6?.7:.45),i>=3&&this.shot(`crash`,`fx`,e,i===6?.34:.16),i>=4&&this.braam(e,38+(o<36?0:o-38),i===6?2:1.3,i===6?.28:.2)),i===6&&n%4==0&&!c&&this.shot(`crash`,`fx`,e,.24,1.08,.3),n%8==7&&i>=2&&this.shot(`swell`,`fx`,e+r-Math.min(r,this.bank.swell.duration),.16+i*.02),i>=2&&!this.calm&&(n%2==0||i>=5)){let t=(e,t,n)=>{this.horn(e,o+12,t,n,1900,-.3),this.horn(e,o+19,t,n*.75,1900,.3),i>=4&&this.horn(e,o,t,n*.9,1100)};t(e,a*.7,i>=5?.26:.34),(i===2||i>=4)&&t(e+a*2.5,a*.4,.2),i>=5&&t(e+a*3.5,a*.4,.18)}if(i>=3){let r=i===6?f_:u_,s=e;for(let[e,c]of r[n%r.length]){let n=c*a;i===3&&(this.horn(s,e-12,n,.34,1500,-.15),this.horn(s,e-12,n,.18,1200,.3)),i===4&&(this.horn(s,e-12,n,.36,2100,-.2),this.horn(s,this.below(e,t)-12,n,.24,1700,.35)),i===5&&(this.horn(s,e-12,n,.34,2400,-.3),this.horn(s,e,n,.26,2800,.15),this.horn(s,this.below(e,t)-12,n,.22,1900,.4)),i===6&&(this.horn(s,e-12,n,.38,2600,-.35),this.horn(s,e,n,.36,3800,.2),this.horn(s,this.below(e,t)-12,n,.22,2200,.45),this.sustain(`ah`,`choir`,s,e,n-.05,.3,{attack:.09,release:.25}),this.sustain(`strings`,`high`,s,e+12,n-.05,.24,{attack:.07,release:.2}),c>=1.5&&this.shot(`timpani`,`drums`,s,.22,2**(((o-38+18)%12-6)/12))),s+=n}}if(i>=4&&!this.calm&&n%2==1){let t=[0,2,3,5,7,8,10],o=i>=5?16:8,s=(i>=5?2:1)*a;for(let i=0;i<o;i++){let a=i+(n%4==3?2:0),c=62+t[a%7]+12*Math.floor(a/7);this.bow(`high`,e+r-s+i*s/o,c,.16+i/o*.2,-.55+i/o*1.1)}}if(i===5&&!this.calm&&n%4==2&&this.tension(e,r*2),i>=3&&n%2==0){let t=[0,s[2],12,s[1]+12,s[2]+12,12,s[1],24],n=(o-38+18)%12-6;for(let r=0;r<8;r++)this.rng()<.3||this.shot(`blip`,`shimmer`,e+a*2+r*a/4,.16+this.rng()*.12,2**((n+t[r*3%8])/12),r%2?.7:-.7,this.echo)}}below(e,{root:t,tri:n}){for(let r=e-3;r>e-10;r--)if(n.includes(((r-t)%12+12)%12))return r;return e-5}tension(e,t){let n=this.ctx,r=n.createBufferSource(),i=n.createGain(),a=this.filterNode(`bandpass`,400,3);r.buffer=this.bank.noise,r.loop=!0,i.gain.value=0,a.frequency.setValueAtTime(400,e),a.frequency.exponentialRampToValueAtTime(5200,e+t),i.gain.setValueAtTime(8e-4,e),i.gain.exponentialRampToValueAtTime(.16,e+t-.05),i.gain.linearRampToValueAtTime(0,e+t),r.connect(a).connect(i).connect(this.layers.fx),r.start(e),r.stop(e+t+.02),this.sustain(`strings`,`high`,e,69,t-.2,.2,{attack:t*.9,release:.15,bend:7})}playDrums(e,t,n){let r=this.level,i=h_[r],a=this.calm,o=e=>{let n=i[e]?.[t];return n&&n!==`.`?(n-`0`)/9:0},s=()=>this.rng()*.007,c=!a&&r>=2&&n%4==3&&t>=12,l=o(`taiko`);if(l&&!(a&&t%8)&&(this.shot(`taiko`,`drums`,e+s(),.62*l,.97+this.rng()*.05,-.18),r>=4&&this.shot(`taiko`,`drums`,e+.012+s(),.3*l,1.12,.5,this.layers.drums,!0),r===6&&this.shot(`taiko`,`drums`,e+.019+s(),.26*l,.86,-.55,this.layers.drums,!0)),l=o(`low`),l&&!a&&this.shot(`taikoLow`,`drums`,e,.55*l,1,.12),a||(l=o(`hi`),l&&this.shot(`taikoHi`,`drums`,e+s(),.34*l,.96+this.rng()*.09,t%4<2?.45:-.45),c&&this.shot(`tom`,`drums`,e+s(),.2+(t-12)*.09,1.35-(t-12)*.17,-.5+(t-12)*.33),l=o(`snare`),l&&this.shot(`snare`,`drums`,e,.34*l),l=o(`anvil`),l&&this.shot(`anvil`,`drums`,e,.15*l,1,.35),r>=2&&this.shot(`shaker`,`hats`,e+s(),(t%4==2?.34:t%2?.12:.2)*(.8+this.rng()*.4),.94+this.rng()*.12,t%2?.4:-.25)),r===1?t%4==0:r<5?t%8==0||t===6:t%2==0){let i=a_[(r===6?l_:s_)[n]].root-38;i<-5&&(i+=12),this.shot(`sub`,`sub`,e,(t%4==0?.34:.2)*(r>=5&&t%4?.7:1),2**(i/12))}}playOstinato(e,t,{root:n,tri:r},i){let a=this.level;if((a===1||this.calm)&&t%2)return;let o=[0,r[1],r[2],12],s=n<36?n+12:n,c=s+o[a===1?t%8==6?2:0:p_[t]],l=(m_[t]-`0`)/9;if(this.bow(`osti`,e,c,.5*l,-.28),a>=2&&this.bow(`osti`,e,c+12,.3*l,.32),a>=4&&this.bow(`osti`,e,s+24+o[p_[(t+4)%16]],.16*l,.6,!0),a>=5&&!this.calm){let n=s+24+o[p_[(t+2)%16]];this.bow(`osti`,e+i/2,n-12,.17*l,-.6,!0),t>=12&&this.bow(`osti`,e+i/2,n,.14,.15,!0)}}playSting(e){if(this.sting||(this.sting=e,this.pending=null,!this.ready))return;let t=this.now+.03;this.cancelRiser(t),this.flush(t,.25);for(let e of Object.keys(g_[0]))this.fade(this.layers[e].gain,0,t,.08);this.fade(this.duckGain.gain,1,t,.05);let n=this.layers.sting.gain;n.cancelScheduledValues(t),n.setValueAtTime(1,t),this.muted||(e===`win`?this.victory(t):this.defeat(t,e===`cracked`))}victory(e){let t=`sting`,n=e+1.25;this.shot(`boom`,t,e,.5),this.shot(`taikoLow`,t,e,.4);for(let r=e,i=0;r<n-.05;r+=.068,i++)this.shot(`timpani`,t,r,.06+.016*i,1,i%2?.2:-.2);this.shot(`swell`,t,n-1.25,.001);let r=this.ctx,i=r.createBufferSource(),a=r.createGain();i.buffer=this.bank.swell,a.gain.value=.36,i.connect(a).connect(this.layers.sting),i.start(n-1.25,this.bank.swell.duration-1.25);for(let[n,r,i]of[[0,.28,69],[.31,.13,69],[.46,.13,69],[.62,.62,74]])this.horn(e+n,i-12,r,.46,2600,-.3,t),this.horn(e+n,i,r,.4,3200,.3,t);this.shot(`boom`,t,n,.55),this.shot(`taikoLow`,t,n,.6,.95,-.2),this.shot(`taiko`,t,n+.01,.45,1,.3),this.shot(`crash`,t,n,.42);for(let[e,r,i]of[[38,.3,0],[45,.24,-.3],[50,.28,.3],[54,.22,-.45],[57,.24,.45],[66,.2,-.15],[74,.24,.15]])this.sustain(`brass`,t,n,e,3.8,r*(e>50?1.45:1),{attack:.07,release:1.4,open:3600,bite:.5,pan:i});for(let[e,r,i]of[[62,.34,-.4],[66,.3,.4],[69,.28,-.2],[74,.3,.2],[78,.18,0]])this.sustain(`ah`,t,n,e,3.9,r*1.3,{attack:.3,release:2.2,pan:i});for(let[e,r]of[[38,0],[50,-.3],[66,.3],[74,-.5],[81,.5],[86,0]])this.sustain(`strings`,t,n,e,4.2,.2,{attack:.25,release:3.2,pan:r});this.horn(n+1.7,78,.45,.3,3400,.1,t),this.horn(n+2.15,81,1.8,.34,3400,.1,t);for(let e=0;e<26;e++)this.shot(`timpani`,t,n+1.6+e*.075,.05+.007*e,1,e%2?.2:-.2);this.shot(`boom`,t,n+3.6,.45),this.shot(`timpani`,t,n+3.6,.5),this.shot(`crash`,t,n+3.6,.26)}defeat(e,t){let n=`sting`;this.shot(`boom`,n,e,.64,.85),this.shot(`taikoLow`,n,e,.6,.72),this.braam(e,38,1.6,.24,n);for(let[t,r,i]of[[26,.34,0],[38.2,.34,-.4],[37.8,.34,.4],[44,.15,0]])this.sustain(`strings`,n,e,t,3.2,r*(t<30?.8:1.15),{attack:.15,release:1.8,pan:i,bend:-7});for(let[t,r]of[[62,-.6],[63,.6],[68,-.25],[69.3,.25],[75,0]])this.sustain(`strings`,n,e+.15,t,2.4,.3,{attack:.5,release:2.2,pan:r,bend:-1.2});if(this.sustain(`oh`,n,e+.5,50,2.6,.4,{attack:1,release:1.8,bend:-2}),this.sustain(`oh`,n,e+.5,51,2.6,.3,{attack:1.2,release:1.8,bend:-2}),this.shot(`boom`,n,e+2.5,.4,.68),!t)return;let r=e+.5;for(let t=0;t<34&&r<e+4.8;t++){let e=(.28+this.rng()*1.5)*(1-t/60),i=this.rng()<.3?4:1;for(let a=0;a<i;a++)this.shot(`blip`,n,r+a*.032,.36*(1-t/40),e,this.rng()*1.6-.8);r+=.04+this.rng()*.07+t*.0045}}static async renderOffline(t){let n=t.sampleRate||44100,r=new OfflineAudioContext(2,Math.ceil(t.seconds*n),n),i=new e(null,null,{busGain:t.busGain??1,maxVoices:t.maxVoices});i.level=i.target=t.level??0,i.offlineTime=0,t.solo&&(i.solo=new Set(t.solo)),i.attach(r,r.destination,{sync:!0});let a=[...t.events||[]].sort((e,t)=>e[0]-t[0]),o=0,s=e=>{for(i.offlineTime=e;o<a.length&&a[o][0]<=e+1e-6;){let[,e,...t]=a[o++];i[e](...t)}for(let t=0;t<.049999;t+=t_/1e3)i.offlineTime=e+t,i.pump();i.offlineTime=e},c=128/n,l=e=>{let n=Math.round(e*.05/c)*c;n>=t.seconds-c||r.suspend(n).then(()=>{s(n),l(e+1),r.resume()})};return s(0),l(1),{buffer:await r.startRendering(),stats:i.stats}}},C_=e=>document.getElementById(e),w_=new U,T_=new U,E_=new U,D_=`<svg class="gun" viewBox="0 0 40 14"><path d="M0 5h9l2-2h8V1h5v2h7v2h9v2h-9v1h-6l1 5h-4l-2-5h-3l-2 4h-4l1-4H9L2 11H0z"/></svg>`,O_=`<svg class="hs" viewBox="0 0 16 16"><path d="M8 1a6 6 0 0 0-6 6c0 2 1 3.300 2.500 4.200V15h7v-3.800C13 10.300 14 9 14 7a6 6 0 0 0-6-6zM5.500 9a1.600 1.600 0 1 1 0-3.200 1.600 1.600 0 0 1 0 3.200zm5 0a1.600 1.600 0 1 1 0-3.200 1.600 1.600 0 0 1 0 3.200z" fill-rule="evenodd"/></svg>`,k_={SATOSHI:`#ffc43a`,HODL:`#4aa8ff`,"LASER EYES":`#7fd0ff`},A_=e=>Object.hasOwn(k_,e)?k_[e]:`#4aa8ff`,j_={0:`N`,45:`NE`,90:`E`,135:`SE`,180:`S`,225:`SW`,270:`W`,315:`NW`},M_=[0,0];function N_(){let e=document.createElement(`canvas`);e.width=640,e.height=360;let t=e.getContext(`2d`),n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=(e,n,r,i)=>{let a=t.createRadialGradient(e,n,0,e,n,r);a.addColorStop(0,`rgba(105,3,0,${i})`),a.addColorStop(.6,`rgba(130,6,0,${i*.55})`),a.addColorStop(1,`rgba(130,6,0,0)`),t.fillStyle=a,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()};for(let e=0;e<150;e++){let e=r()*Math.PI*2,t=.92+r()*.35,n=320+Math.max(-1,Math.min(1,Math.cos(e)*1.35))*320*t,a=180+Math.max(-1,Math.min(1,Math.sin(e)*1.35))*180*t;i(n,a,14+r()*58,.25+r()*.5);for(let e=0;e<4;e++)i(n+(320-n)*r()*.22,a+(180-a)*r()*.22,1.5+r()*5,.75)}return e.toDataURL()}var P_=class{constructor(){this.el=C_(`hud`),this.map=C_(`minimap`).getContext(`2d`),this.compass=C_(`compass`).getContext(`2d`),this.prompt={reload:`PRESS R TO RELOAD`},C_(`vignette`).style.setProperty(`--blood`,`url("${N_()}")`),this.cache={},this.vars={},this.scoreShown=null,this.scoreText=``,this.numbers=[],this.tags=new Map,this.reset()}reset(){for(let e of[`toasts`,`feed`,`numbers`,`indicators`,`popups`])C_(e).innerHTML=``;this.numbers=[],this.indicators=[],this.bannerT=0,this.markT=0,this.vignette=0,this.calloutT=0,this.scanT=0,C_(`banner`).classList.remove(`show`),C_(`overcharge`).classList.remove(`on`),C_(`hud`).classList.remove(`charged`)}set(e,t,n=`textContent`){let r=this.cache[n]||={};r[e]!==t&&(r[e]=t,n===`textContent`||n===`innerHTML`||n===`className`?C_(e)[n]=t:C_(e).style[n]=t)}setVar(e,t,n){this.vars[t]!==n&&(this.vars[t]=n,C_(e).style.setProperty(t,n))}objective(e){this.set(`objective-text`,e)}banner(e,t){C_(`banner`).querySelector(`h2`).textContent=e,C_(`banner`).querySelector(`p`).textContent=t,C_(`banner`).classList.add(`show`),this.bannerT=3}push(e,t,n,r,i){let a=document.createElement(`div`);a.className=n,a.innerHTML=t;let o=C_(e);for(o.appendChild(a);o.children.length>i;)o.firstChild.remove();setTimeout(()=>a.remove(),r)}toast(e,t,n=!1){this.push(`toasts`,`<b>${e}</b> ${t}`,n?`toast bad`:`toast`,3400,4)}callout(e,t){this.calloutT<=0&&(this.calloutT=2.5,this.toast(e,t))}kill(e,t,{head:n=!1,ally:r=!1}={}){let i=r?A_(e):`#ffc43a`,a=r?`<span class="sep">▸</span>`:`${D_}${n?O_:``}`;this.push(`feed`,`<b style="color:${i}">${e}</b>${a}<em>${t}</em>`,`entry${r?` ally`:` mine`}${n?` headshot`:``}`,4200,5)}popup(e,t=``,n=``){let r=typeof e==`number`?`+${e}`:e;this.push(`popups`,`<b>${r}</b>${t?`<small>${t}</small>`:``}`,`popup ${n}`,1300,3)}hitmarker(e,t){let n=C_(`hitmarker`);this.markT>.2&&n.classList.contains(`kill`)&&!e||(n.className=``,n.offsetWidth,n.className=[e&&`kill`,t&&`head`].filter(Boolean).join(` `)||`body`,this.markT=e?.45:t?.24:.14,this.set(`hitmarker`,`1`,`opacity`))}damageNumber(e,t,n){let r=document.createElement(`span`);r.textContent=t,n&&(r.className=`head`),C_(`numbers`).appendChild(r),this.numbers.push({el:r,p:e.clone(),t:.75,dx:(Math.random()-.5)*30}),this.numbers.length>24&&this.numbers.shift().el.remove()}hurt(e){this.vignette=Math.min(1,this.vignette+.4);let t=document.createElement(`i`);C_(`indicators`).appendChild(t),this.indicators.push({el:t,from:e.clone(),t:1.1}),this.indicators.length>6&&this.indicators.shift().el.remove()}project(e,t){return w_.copy(e).project(t),w_.z>1||Math.abs(w_.x)>1.1||Math.abs(w_.y)>1.1?null:(M_[0]=(w_.x*.5+.5)*innerWidth,M_[1]=(-w_.y*.5+.5)*innerHeight,M_)}update(e,t){let n=e.player;this.calloutT-=t;let r=Math.ceil(n.hp);this.set(`hp-num`,String(r)),this.set(`hp-fill`,`${n.hp/n.maxHp*100}%`,`width`),C_(`health`).classList.toggle(`low`,r<35),this.set(`ammo-mag`,String(n.ammo)),this.set(`ammo-res`,String(n.reserve));let i=n.ammo<=8;C_(`ammo`).classList.toggle(`low`,i);let a=n.ammo===0&&n.reserve===0,o=n.alive?n.reloading?`RELOADING`:a?`NO AMMO`:i&&n.reserve>0?this.prompt.reload:i?`LOW AMMO`:``:n.downT>0?`DOWN · BACK IN ${Math.ceil(n.downT)}s`:``;this.set(`reload-prompt`,o,`innerHTML`),this.set(`reload-prompt`,n.reloading?`busy`:o?`flash`:``,`className`),this.setVar(`reload-prompt`,`--p`,n.reloadProgress.toFixed(3)),this.set(`kills`,String(e.kills)),e.score!==this.scoreShown&&(this.scoreText=(this.scoreShown=e.score).toLocaleString(`en-US`)),this.set(`score`,this.scoreText),this.set(`wave`,e.wave>s?`FINAL ASSAULT`:e.wave===0?`STAND BY`:`WAVE ${e.wave} / ${s}`);let c=e.core;this.set(`corebar`,e.phase===`core`?`block`:`none`,`display`),e.phase===`core`&&this.set(`core-fill`,`${(c.hp/c.maxHp*100).toFixed(1)}%`,`width`);let l=Math.floor(e.decrypt);this.set(`decrypt-num`,`${l}%`),this.set(`decrypt-fill`,`${e.decrypt.toFixed(1)}%`,`width`),C_(`decrypt`).classList.toggle(`high`,l>=60),C_(`decrypt`).classList.toggle(`critical`,l>=85);let u=n.overcharged&&n.alive;C_(`overcharge`).classList.toggle(`on`,u),this.el.classList.toggle(`charged`,u),u&&(this.set(`overcharge-fill`,`${(n.overT/pp.time*100).toFixed(1)}%`,`width`),this.set(`overcharge-num`,`${n.overT.toFixed(1)}s`));let d=5+Math.max(0,n.spread)*18+n.bloom*20;this.setVar(`crosshair`,`--gap`,`${d.toFixed(1)}px`),this.set(`crosshair`,String(n.alive?wf(1-n.ads*1.6,0,1)*(n.sprinting?.25:1):0),`opacity`),this.markT-=t,this.set(`hitmarker`,this.markT>0?`1`:`0`,`opacity`),this.bannerT-=t,this.bannerT<=0&&C_(`banner`).classList.remove(`show`),this.vignette=Math.max(0,this.vignette-t*.9);let f=n.alive?wf((80-n.hp)/70,0,1)**1.1:1,p=n.alive&&n.hp<35?.08*Math.sin(e.time*7):0;this.set(`vignette`,wf(this.vignette*.85+f+p,0,1).toFixed(2),`opacity`),Of(this.indicators,e=>{e.t-=t;let r=e.from.x-n.pos.x,i=e.from.z-n.pos.z,a=Math.atan2(r*Math.cos(n.yaw)-i*Math.sin(n.yaw),-r*Math.sin(n.yaw)-i*Math.cos(n.yaw));return e.el.style.transform=`rotate(${a}rad)`,e.el.style.opacity=wf(e.t,0,1),e.t<=0?(e.el.remove(),!1):!0}),Of(this.numbers,n=>{n.t-=t;let r=this.project(n.p,e.camera);return r&&(n.el.style.transform=`translate(${r[0]+n.dx}px, ${r[1]-(.75-n.t)*60}px)`),n.el.style.opacity=r?wf(n.t*2.5,0,1):0,n.t<=0?(n.el.remove(),!1):!0}),this.tags.forEach((t,n)=>{e.teammates.includes(n)||(t.remove(),this.tags.delete(n))});for(let t of e.teammates){let r=this.tags.get(t);r||(r=document.createElement(`div`),r.className=`tag`,r.innerHTML=`<span></span><div><i></i></div>`,r.shown={},C_(`tags`).appendChild(r),this.tags.set(t,r));let i=n.pos.distanceTo(t.pos),a=this.project(w_.set(t.pos.x,t.pos.y+(t.alive?1.88:.9),t.pos.z),e.camera),o=r.shown,s=a?`block`:`none`;if(o.display!==s&&(r.style.display=o.display=s),!a)continue;let c=`translate(${a[0]}px, ${a[1]}px) translate(-50%,-100%) scale(${wf(11/(i+4),.65,1)})`;o.transform!==c&&(r.style.transform=o.transform=c);let l=t.alive?t.name:`${t.name} · DOWN ${Math.ceil(t.downT)}s`;o.label!==l&&(r.firstChild.textContent=o.label=l);let u=`${t.hp/t.maxHp*100}%`;o.health!==u&&(r.lastChild.firstChild.style.width=o.health=u),r.classList.toggle(`down`,!t.alive),r.classList.toggle(`human`,!!t.human)}this.scan(e,t),this.minimap(e),this.heading(e)}scan(e,t){if(this.scanT-=t,this.scanT>0)return;this.scanT=.15;let n=e.player,r=n.eyePos(T_),i=-Math.sin(n.yaw),a=-Math.cos(n.yaw);for(let t of e.enemies){let o=t.pos.x-n.pos.x,s=t.pos.z-n.pos.z,c=Math.hypot(o,s)||1;c<50&&(o*i+s*a)/c>.5&&e.world.collision.visible(r,t.center(E_))&&(t.pingT=Math.max(t.pingT,.6))}}heading(e){let t=this.compass,n=e.player,r=(-n.yaw*180/Math.PI%360+360)%360,i=e=>360+(((e-r)%360+540)%360-180)*6;t.clearRect(0,0,720,52),t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<360;e+=15){let n=i(e);n<0||n>720||(t.globalAlpha=1-(Math.abs(n-360)/360)**3,t.fillStyle=`#f2ece2`,j_[e]?(t.font=e%90?`bold 20px sans-serif`:`bold 28px sans-serif`,t.fillText(j_[e],n,20)):t.fillRect(n-1,14,2,12))}if(t.globalAlpha=1,e.area&&!e.reached){let[r,a]=e.area.at,o=wf(i(Math.atan2(r-n.pos.x,n.pos.z-a)*180/Math.PI),12,708);t.fillStyle=`#ffd34a`,t.beginPath(),t.moveTo(o-9,33),t.lineTo(o+9,33),t.lineTo(o,49),t.fill()}if(e.core.alive){let r=wf(i(Math.atan2(e.core.pos.x-n.pos.x,n.pos.z-e.core.pos.z)*180/Math.PI),12,708);t.fillStyle=e.core.shielded?`#4a8dff`:`#ff2a1a`,t.beginPath(),t.moveTo(r,34),t.lineTo(r+8,42),t.lineTo(r,50),t.lineTo(r-8,42),t.fill()}t.fillStyle=`#f7931a`,t.fillRect(358.5,0,3,9)}areaPing(e,t,n){let r=this.map,i=e.player,[a,o]=e.area.at,s=(a-i.pos.x)*n,c=(o-i.pos.z)*n,l=Math.cos(i.yaw),u=Math.sin(i.yaw),d=Math.min(1,(t/2-15)/(Math.hypot(s,c)||1)),f=t/2+(s*l-c*u)*d,p=t/2+(s*u+c*l)*d,m=e.time*1.3%1,h=(e,t,n)=>{r.globalAlpha=n,r.lineWidth=t,r.beginPath(),r.arc(f,p,e,0,Math.PI*2),r.stroke()};r.strokeStyle=r.fillStyle=`#ffd34a`,h(9,3.5,1),h(9+m*13,2.5,1-m),r.globalAlpha=1,r.beginPath(),r.arc(f,p,3.5,0,Math.PI*2),r.fill()}minimap(e){let t=this.map,n=e.player,r=2.3;t.clearRect(0,0,180,180),t.save(),t.beginPath(),t.arc(90,90,88,0,Math.PI*2),t.clip(),t.fillStyle=`rgba(14,12,11,.72)`,t.fillRect(0,0,180,180),t.translate(90,90),t.rotate(n.yaw),t.scale(r,r),t.translate(-n.pos.x,-n.pos.z),t.fillStyle=`rgba(160,140,120,.42)`;for(let[e,n,r,i]of Mh)t.fillRect(e-r/2,n-i/2,r,i);t.fillStyle=`rgba(50,120,150,.5)`;for(let[e,n]of fp)t.fillRect(e,dp.minZ,n-e,dp.maxZ-dp.minZ);t.strokeStyle=`rgba(255,255,255,.18)`,t.lineWidth=1,t.strokeRect($.minX,$.minZ,$.maxX-$.minX,$.maxZ-$.minZ);let i=(e,n,r,i)=>{t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()},{x:a,z:o}=e.core.pos;i(a,o,3.4,e.core.shielded?`#4a8dff`:`#ff2a1a`),i(a,o,1.8,e.core.alive?`#ff2a1a`:`#444`);let s=e.phase===`wave`&&!e.queue.length&&e.enemies.length<=2;for(let n of e.enemies){let e=s?1:wf(n.pingT/.6,0,1);e<=0||(t.globalAlpha=e,i(n.pos.x,n.pos.z,n.kind===`elite`?3:n.kind===`sentinel`?2.4:1.6,`#ff3526`))}t.globalAlpha=1;for(let t of e.teammates)i(t.pos.x,t.pos.z,1.4,t.alive?t.def.name===`SATOSHI`?`#ffc43a`:`#4aa8ff`:`#777`);for(let n of e.pickups){let{x:e,z:r}=n.mesh.position;t.fillStyle=n.type===`qubit`?`#5ff0ff`:`#ffd36a`,n.type===`qubit`?(t.beginPath(),t.moveTo(e,r-2.2),t.lineTo(e+2.2,r),t.lineTo(e,r+2.2),t.lineTo(e-2.2,r),t.fill()):t.fillRect(e-.7,r-.7,1.4,1.4)}t.restore(),e.area&&(e.phase===`intermission`?e.wave>0:!e.reached)&&this.areaPing(e,180,r),t.fillStyle=`#fff`,t.beginPath(),t.moveTo(90,83),t.lineTo(95,95),t.lineTo(90,92),t.lineTo(85,95),t.fill(),t.strokeStyle=`rgba(247,147,26,.8)`,t.lineWidth=2,t.beginPath(),t.arc(90,90,88,0,Math.PI*2),t.stroke(),t.fillStyle=`#f7931a`,t.font=`bold 12px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`N`,90+Math.sin(n.yaw)*78,90-Math.cos(n.yaw)*78)}},F_=.98,I_=.52;function L_(e,t,n,r,i,a=1,o=0,s=0,c=0){let l=new Rf;l.add(t.glove,Wf(.085),0,0,0,0,0,0,1.05,.9,1.1);for(let e=0;e<3;e++){let n=-.058+e*.058;l.add(t.glove,Gf(.03,.07),-.065,-.015,n,0,0,.55),l.add(t.glove,Gf(.028,.045),-.062,-.07,n,0,0,-.9)}l.add(t.glove,Gf(.033,.06),.015,.075,-.05,.9,0,.5),l.add(t.glove,Uf(.085,.07,.07,14),.02,-.01,.1,Math.PI/2,0,0),l.add(t.glove,Kf(.085,.022,8,18),.02,-.01,.13);let u=l.build(new Rn);u.position.set(n,r,i),u.rotation.set(o,s,c),u.scale.setScalar(a),u.updateMatrixWorld(!0);for(let t of u.children){let n=t.geometry.clone().applyMatrix4(u.matrix);e.parts.has(t.material)||e.parts.set(t.material,[]),e.parts.get(t.material).push(n)}}function R_(e,t){let n=new Rf;n.add(t.gunMetal,Z(.1,.14,.42,.02),0,0,0),n.add(t.gunPoly,Z(.11,.11,.3,.03),0,-.005,.34),n.add(t.gunMetal,Uf(.022,.022,.28,8),0,.01,.6,Math.PI/2,0,0),n.add(t.gunMetal,Uf(.034,.034,.08,8),0,.01,.75,Math.PI/2,0,0),n.add(t.gunPoly,Z(.075,.13,.28,.02),0,-.035,-.32),n.add(t.gunMetal,Z(.065,.24,.1,.015),0,-.16,.1,-.28,0,0),n.add(t.gunPoly,Z(.06,.15,.075,.02),0,-.12,-.11,.35,0,0),n.add(t.gunMetal,Z(.05,.08,.17,.015),0,.105,.02);let r=n.build(new Rn);r.position.set(-.04,.64,.43),r.rotation.set(0,.55,0),r.updateMatrixWorld(!0);for(let t of r.children){let n=t.geometry.applyMatrix4(r.matrix);e.parts.has(t.material)||e.parts.set(t.material,[]),e.parts.get(t.material).push(n)}return new U(0,.01,.8).applyMatrix4(r.matrix)}var z_=.45,B_=.34,V_=.31,H_=1.4;function U_(e,t,n=1){let r=Math.sin(e),i=Math.cos(e),a=-.13*Math.abs(r)**3-.1*Math.max(0,-i)**1.5,o=t*Math.PI/2,s=Math.max(0,Math.cos(o))**.78*n,c=Math.sin(o)**.9;return new U(r*s*z_,H_+a*(1-c)+c*V_*n,i*s*B_-.012)}function W_(e,t,n){return new $o(new Fa(Array.from({length:48},(n,r)=>U_(r/48*Math.PI*2,e,t)),!0),96,n,8,!0)}function G_(e,t,n){let r=new Xo(1,48,14,0,Math.PI*2,0,Math.PI/2),i=r.attributes.position,a=r.attributes.uv;for(let e=0;e<i.count;e++){let t=U_(a.getX(e)*Math.PI*2-Math.PI/2,Math.asin(zt.clamp(i.getY(e),0,1))/(Math.PI/2));i.setXYZ(e,t.x,t.y,t.z)}r.computeVertexNormals();let o=r.attributes.normal,s=0;for(let e=0;e<i.count;e++)s+=o.getX(e)*i.getX(e)+o.getZ(e)*(i.getZ(e)+.012);s<0&&(r.index.array.reverse(),r.computeVertexNormals()),e.add(t.helmetShell,r),e.add(t.helmetShell,W_(0,1.035,.022)),e.add(t.helmet,W_(.22,1.012,.017)),e.add(t.strap,new xa(1,40),0,1.396,-.012,Math.PI/2,0,0,z_,B_,1),e.add(t.gunPoly,Z(.1,.085,.035,.012),0,1.515,.30500000000000005,-.4,0,0);let c=U_(.72,.43,1.02);e.add(t.paint,Z(.1,.058,.016,.006,1),c.x,c.y,c.z,-.6,.78,0,1,1,1,n);for(let n of[-1,1]){let r=U_(n*Math.PI/2,.14,1.04);e.add(t.gunPoly,Z(.03,.045,.19,.012),r.x,r.y,r.z,0,0,n*.35);let i=[n*.45,1.28,.08],a=[n*.455,.88,.148],o=[n*.11,.5700000000000001,.15];Q(e,t.strap,i,a,.014),Q(e,t.strap,a,o,.014),e.add(t.gunPoly,Z(.045,.06,.025,.008,1),...a)}e.add(t.strap,Z(.23,.07,.035,.016),0,.575,.145)}function K_(e,{accent:t=0xf7931a,laserEyes:n=!1}={}){let r=new Rn,i=new Rn;r.add(i);let a=new Rf;a.add(e.gold,Uf(I_,I_,.24,48,!0),0,F_,0,Math.PI/2,0,0);for(let t=0;t<56;t++){let n=t/56*Math.PI*2;a.add(e.gold,Z(.025,.035,.2,.008,1),Math.cos(n)*.526,F_+Math.sin(n)*.526,0,0,0,n+Math.PI/2)}a.add(e.faceFront,new xa(I_,48),0,F_,.122),a.add(e.faceBack,new xa(I_,48),0,F_,-.122,0,Math.PI,0);for(let t of[-.12,.12])a.add(e.gold,Kf(.508,.026,8,56),0,F_,t);G_(a,e,t),a.add(e.helmet,Z(.4,.23,.15,.06),0,.63,-.21),a.add(e.paint,Z(.18,.05,.02,.008,1),0,.66,-.29,0,0,0,1,1,1,t);let o=R_(a,e),s=[-.14,.52,.34],c=[.14,.58,.64];Q(a,e.orange,[-.47,.86,0],[-.55,.6,.13],.062),Q(a,e.orange,[-.55,.6,.13],[-.22,.51,.33],.058),Q(a,e.orange,[.47,.86,0],[.52,.6,.27],.062),Q(a,e.orange,[.52,.6,.27],[.21,.55,.6],.058);for(let t of[[-.55,.6,.13],[.52,.6,.27]])a.add(e.orange,Wf(.065),...t);L_(a,e,...s,1.15,.2,-2.3,.2),L_(a,e,...c,1.15,-.2,2.1,-.3),a.build(i);let l=[-1,1].map(t=>{let n=new Rn;n.position.set(t*.2,.52,0);let i=new Rf;return Q(i,e.orange,[0,.03,0],[t*.02,-.38,0],.075,.065),i.add(e.boot,Uf(.092,.1,.13,12),t*.02,-.38,0),i.add(e.boot,Z(.2,.13,.31,.065,3),t*.025,-.45,.065),i.add(e.gunPoly,Z(.215,.04,.33,.015,1),t*.025,-.5,.065),i.build(n),r.add(n),n});if(q_(r,[e.strap,e.gunMetal]),n){let t=new Zr({map:e.glowTex,color:new G(5,.35,.2),blending:2,depthWrite:!1});for(let e of[-1,1]){let n=new di(t);n.position.set(e*.2,.9349999999999999,.17),n.scale.set(.44,.13,1),i.add(n)}}return{root:r,body:i,legs:l,muzzle:o}}function q_(e,t){e.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingSphere();let n=e.geometry.attributes.position.count/3,r=e.geometry.boundingSphere.radius;(t.includes(e.material)||n<250||r<.2&&n<700)&&(e.castShadow=!1)})}function J_(e,t,n,r){let i=Math.sin(t);e.legs[0].rotation.x=i*.85*n,e.legs[1].rotation.x=-i*.85*n,e.legs[0].position.y=.52+Math.max(0,Math.cos(t))*.08*n,e.legs[1].position.y=.52+Math.max(0,-Math.cos(t))*.08*n,e.body.position.y=Math.abs(Math.cos(t))*.07*n+Math.sin(r*2.4)*.012*(1-n),e.body.rotation.z=i*.07*n,e.body.rotation.x=.09*n}var Y_=[{name:`SATOSHI`,accent:0xf7931a,tracer:0xff9a2a,slot:[-2.8,-.8]},{name:`HODL`,accent:3116287,tracer:4892927,slot:[4.4,-3]},{name:`LASER EYES`,accent:0xd8261c,tracer:5622015,slot:[3,-1.2],laserEyes:!0}],X_=14,Z_=1,Q_=.55;function $_(e,t,n){let r=Math.sin(e.aimYaw),i=Math.cos(e.aimYaw),a=t.x-e.pos.x,o=t.z-e.pos.z,s=-r*a-i*o,c=i*a-r*o,l=Z_+s*Q_;if(s<=0||s>X_||Math.abs(c)>=l)return null;let u=Math.sign(Math.abs(c)>.5?c:n)*(l+.6)-c;return new U(t.x+i*u,0,t.z-r*u)}function e1(e,t,n){let r=$_(e.player,t,n);if(r)return r;for(let r of e.teammates){let i=r.kind===`player`&&r!==e.player&&r.alive&&$_(r,t,n);if(i)return i}return null}var t1=new U,n1=new U,r1=new U,i1=class extends np{constructor(e,t,n){super(`teammate`,`coin`,150,.42),this.name=n.name,this.def=n,this.model=K_(t,n),this.model.root.scale.setScalar(1.02),e.add(this.model.root),this.reset(new U)}center(e=new U){return e.set(this.pos.x,this.pos.y+.95,this.pos.z)}reset(e){let[t,n]=this.def.slot;this.pos.set(e.x+t,0,e.z-n),this.vel.set(0,0,0),this.hp=this.maxHp,this.yaw=Math.PI,this.downT=0,this.fall=0,this.target=null,this.thinkT=Math.random()*.3,this.burst=0,this.shotT=0,this.restT=X(.5,1.5),this.mag=30,this.reloadT=0,this.phase=0,this.amount=0,this.sinceHit=9,this.stuckT=0,this.path=[],this.posed=!1}damage(e,t){this.alive&&(this.hp-=t*.7,this.sinceHit=0,this.alive||(this.hp=0,this.downT=18,this.target=null,e.hud.toast(this.name,Df([`I'm down!`,`Rekt! Cover me!`,`Taking a dip...`]),!0)))}revive(e,t=!1){let n=e.leader.pos,r=n.clone().add(new U(X(-3,3),0,X(2,4)));this.reset(n);let i=e.nav.nearestFree(r.x,r.z);e.nav.cellCenter(i,this.pos),e.fx.flash(this.center(),[3,1.7,.3],2.4,.4),e.emit(`revive`,this.center()),t||e.hud.toast(this.name,Df([`Back in the fight!`,`Buying the dip!`,`Still stacking.`]))}findTarget(e){let t=this.center(t1);t.y+=.2;let n=null,r=44;for(let i of e.enemies){if(!i.alive)continue;let a=this.pos.distanceTo(i.pos)*(i===this.target?.7:1);a<r&&e.world.collision.visible(t,i.center(n1))&&(n=i,r=a)}let i=e.core;return i.vulnerable&&(!n||r>18)&&this.pos.distanceTo(i.pos)<40&&e.world.collision.visible(t,i.aimPoint)&&(n=i),n}update(e,t,n){let r=this.model;if(this.posed){r.root.position.copy(this.pos),r.root.rotation.set(0,this.yaw,0,`YXZ`),J_(r,this.phase,this.amount,n+this.id);return}if(!this.alive){this.fall=Ef(this.fall,1,7,t),this.downT-=t,r.root.position.set(this.pos.x,this.pos.y+this.fall*.2,this.pos.z),r.root.rotation.set(-this.fall*1.5,this.yaw,0,`YXZ`),J_(r,0,0,0),this.downT<=0&&this.revive(e);return}if(this.sinceHit+=t,this.sinceHit>5&&(this.hp=Math.min(this.maxHp,this.hp+15*t)),this.thinkT-=t,this.thinkT<=0){this.thinkT=.3;let t=this.target;this.target=this.findTarget(e),!t&&this.target&&Math.random()<.35&&e.hud.callout(this.name,Df([`Contact!`,`Tangos ahead!`,`Machines inbound!`,`Eyes on!`]))}this.target&&(!this.target.alive||this.target===e.core&&!e.core.vulnerable)&&(this.target=null);let i=e.leader,[a,o]=this.def.slot,s=Math.cos(i.yaw),c=Math.sin(i.yaw),l=r1.set(i.pos.x+s*a-c*o,0,i.pos.z-c*a-s*o);e.nav.isFree(l.x,l.z)||l.set(i.pos.x+s*a*.5,0,i.pos.z-c*a*.5);let u=Math.hypot(l.x-this.pos.x,l.z-this.pos.z),d=u>(this.target?4:1.1);if(d)this.strafeGoal=null;else if(this.target&&(!this.strafeGoal||Math.random()<t*.6)){let t=this.pos.clone().add(new U(X(-1.5,1.5),0,X(-1.5,1.5)));t=e1(e,t,a)||t,this.strafeGoal=e.nav.isFree(t.x,t.z)?t:null}let f=Math.min(8.8,2.6+u*.9),p=d?null:e1(e,this.pos,a)||this.strafeGoal&&e1(e,this.strafeGoal,a);p&&(e.nav.isFree(p.x,p.z)||(p=l),this.strafeGoal=null),this.navigate(e,d?l:p||this.strafeGoal,d?f:p?4.5:1.6,t,.6),this.separateFrom(e.player,t),this.separate(e.teammates,t),this.separate(e.enemies,t),this.stuckT=u>14?this.stuckT+t:0,(u>38||this.stuckT>7)&&this.revive(e,!0);let m=Math.hypot(this.vel.x,this.vel.z),h=this.yaw;if(this.target){let t=this.target===e.core?e.core.aimPoint:this.target.pos;h=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)}else h=m>.8?Math.atan2(this.vel.x,this.vel.z):i.yaw+Math.PI;this.yaw=kf(this.yaw,h,9,t),this.shoot(e,t,h),this.amount=Ef(this.amount,Math.min(1,m/3.5),8,t),this.phase+=t*(3+m*2)*(m>.2),r.root.position.copy(this.pos),r.root.rotation.set(0,this.yaw,0,`YXZ`),J_(r,this.phase,this.amount,n+this.id)}shoot(e,t,n){if(this.reloadT>0){this.reloadT-=t,this.reloadT<=0&&(this.mag=30);return}if(this.mag<=0){this.reloadT=2,e.hud.callout(this.name,`Reloading!`);return}if(this.shotT-=t,this.burst<=0){this.restT-=t,this.restT<=0&&this.target&&(this.burst=3+(Math.random()*3|0),this.restT=X(.5,1.2));return}if(!this.target||this.shotT>0||Math.abs(Math.atan2(Math.sin(n-this.yaw),Math.cos(n-this.yaw)))>.35){this.target||(this.burst=0);return}this.shotT=.12,this.burst--,this.mag--,this.model.root.updateMatrixWorld(!0);let r=this.model.muzzle.clone();this.model.body.localToWorld(r);let i=this.target===e.core,a=i?e.core.aimPoint.clone():this.target.center(),o=r.distanceTo(a),s=Math.random()<(i?.85:Math.max(.2,.68-o*.009)),c=s?.15:1.3;a.x+=X(-c,c),a.y+=X(-c,c)*.6,a.z+=X(-c,c);let l=a.clone().sub(r).normalize(),u=e.world.collision.raycast(r,l,80),d=u?u.point:r.clone().addScaledVector(l,60),f=null;if(s&&i){let t=Af(r,l,e.core.aimPoint,e.core.hitRadius);t<(u?.t??80)&&(d=r.clone().addScaledVector(l,t),e.damageCore(6,d,this))}else s&&(!u||u.t>o-.5)?(d=a,e.damageEnemy(this.target,11,{point:a,dir:l,source:this})):u&&e.fx.impact(f=u);e.fx.tracer(r,d,this.def.tracer,.014),e.fx.flash(r,[4,2.2,.6],.42,.06),e.audio.play(`rifle_far`,this.pos,.35),e.emit(`ai`,this.id,r,d,this.def.tracer,f?.normal)}},a1=22,o1=70,s1=class{constructor(e,t,n){this.center=t,this.group=new Rn,e.add(this.group);let r=(e,t,n,r=1)=>new vi({color:new G(e,t,n),transparent:!0,opacity:r,blending:2,depthWrite:!1}),i=r(.05,1.05,1.7),a=r(.85,.1,1.9),o=new Xo(.11,12,8),s=new vi({color:new G(1.5,2.6,3.4)});this.rings=[[3.42,1.2,.25,.55,i],[3.66,.55,-.6,-.4,a],[3.9,1.9,.75,.29,i]].map(([e,n,r,i,a],c)=>{let l=new Rn,u=new Rn;return l.position.copy(t),l.add(u),u.add(new q(_f([Kf(e,.032,6,120),Kf(e+.11,.008,4,120)]),a)),u.add(new q(_f(Array.from({length:2+c},(t,n)=>{let r=n/(2+c)*Cf;return o.clone().translate(Math.cos(r)*e,Math.sin(r)*e,0)})),s)),this.group.add(l),{pivot:l,spin:u,tiltX:n,tiltZ:r,speed:i}}),this.ends=[0,1,3].map(e=>{let n=Cf/8+e*Cf/4;return new U(t.x+Math.cos(n)*3,7.75,t.z+Math.sin(n)*3)}),this.ends[2].set(t.x+Math.cos(Cf/8+3*Cf/4)*4.25,2.7,t.z+Math.sin(Cf/8+3*Cf/4)*4.25);let c=this.ends.length*a1*2,l=e=>new Er(new Float32Array(e*3),3).setUsage($e),u=new Br;u.setAttribute(`position`,l(c));let d=new Float32Array(c*3);for(let e=0;e<c;e++)d.set((e%2?fm:dm).map(e=>e*.65),e*3);u.setAttribute(`color`,new Er(d,3)),this.points=new fa(u,new sa({size:.36,map:n,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));let f=new Br;f.setAttribute(`position`,l(this.ends.length*a1*2)),this.threads=new oa(f,new Ji({color:new G(.7,.8,1.8),transparent:!0,opacity:.3,blending:2,depthWrite:!1}));let p=this.ends.length*2*o1*2,m=new Br;m.setAttribute(`position`,l(p));let h=new Float32Array(p*3);for(let e=0;e<p;e++)h.set((Math.floor(e/140)%2?fm:dm).map(e=>e*.55),e*3);m.setAttribute(`color`,new Er(h,3)),this.strands=new oa(m,new Ji({vertexColors:!0,transparent:!0,opacity:.7,blending:2,depthWrite:!1}));for(let e of[this.points,this.threads,this.strands])e.frustumCulled=!1,this.group.add(e);this.fringeMat=new cs({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0},power:{value:1}},vertexShader:`varying vec3 p, n, v; void main(){ p = position; vec4 mv = modelViewMatrix*vec4(position,1.0); n = normalize(normalMatrix*normal); v = -mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float time, power; varying vec3 p, n, v;
        void main(){
          float a = sin(length(p - vec3(1.4, 0.7, 0.6))*17.0 - time*7.0);
          float b = sin(length(p - vec3(-1.2, -0.5, 1.0))*17.0 - time*5.3);
          float fringe = smoothstep(0.8, 1.9, abs(a + b));
          float slice = step(0.93, fract(sin(floor(p.y*9.0) + floor(time*11.0)*7.31)*43758.5));
          float rim = pow(1.0 - abs(dot(normalize(n), normalize(v))), 2.0);
          vec3 col = mix(vec3(0.1, 1.5, 2.2), vec3(1.2, 0.15, 2.4), 0.5 + 0.5*sin(time*1.7 + p.y*2.0));
          float flick = 0.7 + 0.3*sin(time*23.0)*sin(time*3.1);
          gl_FragColor = vec4(col, (fringe*0.42 + slice*0.55 + rim*0.2) * flick * power);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.fringe=new q(new Xo(1.42,40,28),this.fringeMat),this.fringe.position.copy(t),this.group.add(this.fringe),this.suckT=0}set visible(e){this.group.visible=e}strandPoint(e,t,n,r,i){let a=this.ends[e],o=this.center,s=o.x-a.x,c=o.y-a.y,l=o.z-a.z,u=Math.hypot(s,c,l),d=Math.hypot(s,l)||1,f=-l/d,p=s/d,m=-s*c/(d*u),h=d/u,g=-l*c/(d*u),_=n*(1-1.35/u),v=Math.sin(Math.PI*Math.min(1,n*.92+.04))*.55,y=n*Cf*2.5-r*3.2+e*2+t*Math.PI,b=Math.cos(y)*v,x=Math.sin(y)*v,S=Math.sin(Math.PI*n)*.8;return i.set(a.x+s*_+f*b+m*x-s/d*S*.3,a.y+c*_+h*x+S,a.z+l*_+p*b+g*x-l/d*S*.3)}update(e,t,n,{shielded:r,hurt:i}){let a=c1,o=this.points.geometry.attributes.position,s=this.threads.geometry.attributes.position,c=this.strands.geometry.attributes.position,l=0,u=0;for(let e=0;e<this.ends.length;e++){for(let n=0;n<a1;n++){let r=(t*.2+n/a1)%1;for(let i=0;i<2;i++)this.strandPoint(e,i,r,t,a),o.setXYZ(l++,a.x,a.y,a.z),n%2==0&&s.setXYZ(u++,a.x,a.y,a.z)}for(let n=0;n<2;n++){let r=(e*2+n)*o1*2;for(let i=0;i<=o1;i++)this.strandPoint(e,n,i/o1,t,a),i>0&&c.setXYZ(r++,a.x,a.y,a.z),i<o1&&c.setXYZ(r++,a.x,a.y,a.z)}}o.needsUpdate=!0,s.needsUpdate=!0,c.needsUpdate=!0,this.threads.geometry.setDrawRange(0,u);let d=r?1:1.8+i*2;for(let e of this.rings)e.pivot.rotation.set(e.tiltX+Math.sin(t*e.speed*.7)*.18,t*e.speed*.55*d,e.tiltZ),e.spin.rotation.z=t*e.speed*2.4*d;this.fringeMat.uniforms.time.value=t,this.fringeMat.uniforms.power.value=r?.6:.85,this.suckT-=e;let f=0;for(;this.suckT<=0&&f++<4;){this.suckT+=.045;let e=X(Cf),t=X(5.5,10),r=this.center,i=r.x+Math.cos(e)*t,a=r.z+Math.sin(e)*t,o=X(1.2,10.5),s=X(1.1,1.9),c=X(.8,1.8),l=.9/s;n.glyph({x:i,y:o,z:a,life:s,fadeIn:.2,color:Math.random()<.55?l1:u1,vx:(r.x-i)*l-Math.sin(e)*c,vy:(r.y-o)*l,vz:(r.z-a)*l+Math.cos(e)*c,s0:X(.55,.9),s1:.14,a:1.4})}this.suckT<0&&(this.suckT=0)}},c1=new U,l1=dm.map(e=>e*1.35),u1=fm.map(e=>e*1.35);function d1(e,t){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,J.fog_fragment.replace(`gl_FragColor.rgb = mix(`,`fogFactor = min(fogFactor, ${t.toFixed(2)});\n gl_FragColor.rgb = mix(`))},e.customProgramCacheKey=()=>`looming-${t}`,e.userData.noShadow=!0,e}var f1=(e,t,n,r)=>new vi({color:new G(e,t,n),transparent:!0,opacity:r,blending:2,depthWrite:!1,fog:!1,vertexColors:!0});function p1(e,t,n){let r=new Sa(e,t,n,12,12,!0).translate(0,n/2,0),i=r.attributes.position,a=new Float32Array(i.count*4).fill(1);for(let e=0;e<i.count;e++)a[e*4+3]=Math.max(0,1-i.getY(e)/n)**.6;return r.setAttribute(`color`,new Er(a,4))}var m1=class{constructor(e,t,n){let r=d1(new vi({color:1510162}),.6),i=new vi({color:new G(2.4,.12,.08),fog:!1});i.userData.noShadow=!0;let a=new Rf;for(let e of[-1,1])for(let o of[-16,15]){let s=n.x+e*19,c=n.z+o,l=[[s,0,c],[n.x+e*22,24,n.z+o*1.12],[n.x+e*11,52,n.z+o*.55]];Q(a,r,l[0],l[1],1.7,1.15),Q(a,r,l[1],l[2],1.15,.15);let u=([t,n,r])=>[t-e*1.35,n,r];Q(a,i,u(l[0]),u(l[1]),.16,.12),Q(a,i,u(l[1]),l[2],.12,.05),t.add(s,c,3,3,12,0,`spire`)}a.build(e,{receive:!1}),this.root=new Rn,this.root.position.set(n.x,0,n.z),this.beamMat=f1(2.6,.12,.07,.7),this.haloMat=f1(1.3,.08,.16,.16);let o=new q(p1(.7,.9,240),this.beamMat),s=new q(p1(3.8,3.8,190),this.haloMat);o.position.y=s.position.y=6;let c=f1(2.2,.1,.3,.8);c.vertexColors=!1,this.crown=new q(Kf(13,.35,6,56),c),this.crown.position.y=47,this.upper=new q(Kf(8,.25,6,44),c),this.upper.position.y=63,this.root.add(o,s,this.crown,this.upper),e.add(this.root)}set visible(e){this.root.visible=e}setDetail(e){this.upper.visible=e}update(e,t){this.beamMat.opacity=.55+t*.3,this.haloMat.opacity=.11+t*.08,this.crown.rotation.set(Math.PI/2+Math.sin(e*.35)*.16,Math.cos(e*.27)*.16,e*.2),this.upper.rotation.set(Math.PI/2+Math.cos(e*.45)*.22,Math.sin(e*.33)*.2,-e*.3)}},h1=110,g1=150,_1=4200,v1=[0xff1a0c,2279679,0x9a30ff],y1=[[2.2,.06,.03],[.1,1.7,2.4],[1.3,.15,2.6]],b1=[0xe00c04,683232,7999704],x1=class{constructor(e,t,n){let{x:r,z:i}=up;this.pos=new U(r,0,i),this.aimPoint=new U(r,4.7,i),this.hitRadius=1.65,this.shieldRadius=3.2,this.maxHp=_1;let a=t.collision;a.add(r,i,6,6,1.1,0,`core`);let o=new Rf;o.add(n.darkMetal,Uf(3.4,4.3,.55,8),0,.27,0,0,Cf/16,0),o.add(n.darkMetal,Uf(2.2,3.1,.7,8),0,.85,0,0,Cf/16,0),o.add(n.chrome,Uf(.9,1.7,1.2,8),0,1.75,0),o.add(n.redGlow,Kf(2.65,.06,6,48),0,.92,0,Math.PI/2,0,0),o.add(n.redGlow,Uf(.55,.55,.08,24),0,2.38,0);for(let e=0;e<4;e++){let t=Cf/8+e*Cf/4,s=Math.cos(t),c=Math.sin(t),l=[[4.7,0],[5.1,2.6],[4.5,5.4],[3,7.7]];for(let e=0;e<3;e++){let[r,i]=l[e],[a,u]=l[e+1];Q(o,n.darkMetal,[s*r,i,c*r],[s*a,u,c*a],.42-e*.1,.32-e*.1),o.add(n.chrome,Z(.78-e*.17,.35,.78-e*.17,.08),s*a,u,c*a,0,-t,0),Q(o,n.redGlow,[s*(r-.45+e*.1),i,c*(r-.45+e*.1)],[s*(a-.35+e*.1),u,c*(a-.35+e*.1)],.035)}a.add(r+s*4.8,i+c*4.8,.8,.8,5,0,`pylon`);let u=[s*5,.1,c*5];for(let r=1;r<=8;r++){let i=5+r*.9,a=t+Math.sin(r*1.3+e)*.14,s=[Math.cos(a)*i,.09,Math.sin(a)*i];Q(o,n.gunPoly,u,s,.09),u=s}}this.structure=o.build(new Rn),this.structure.position.copy(this.pos),e.add(this.structure),zf(this.structure),this.orbMat=new us({color:2426890,metalness:.7,roughness:.3,emissive:0xe00c04,emissiveIntensity:1.2,flatShading:!0}),this.orb=new q(new Wo(1.25,1),this.orbMat),this.cage=new q(new Wo(1.6,1),new vi({color:new G(2.2,.06,.03),wireframe:!0})),this.orb.position.copy(this.aimPoint),this.cage.position.copy(this.aimPoint),this.rings=[2,2.35,2.7].map((e,t)=>{let r=new q(Kf(e,.07-t*.012,8,64),t===1?n.redGlow.clone():n.chrome.clone());return r.material.vertexColors=!1,r.position.copy(this.aimPoint),r}),this.beacon=new m1(e,t.collision,this.pos),this.shieldMat=new cs({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{time:{value:0},power:{value:1},flash:{value:0}},vertexShader:`varying vec3 n, v, p; void main(){ p = position; vec4 mv = modelViewMatrix*vec4(position,1.0); n = normalize(normalMatrix*normal); v = -mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float time, power, flash; varying vec3 n, v, p;
        float hex(vec2 q){ vec2 r=vec2(1.0,1.732), h=r*0.5; vec2 a=mod(q,r)-h, b=mod(q-h,r)-h; vec2 g=dot(a,a)<dot(b,b)?a:b; g=abs(g); return smoothstep(0.43,0.5,max(g.x, dot(g,normalize(r)))); }
        void main(){
          float f = pow(1.0 - abs(dot(normalize(n), normalize(v))), 2.2);
          vec2 q = vec2(atan(p.z,p.x)*8.0/3.14159*1.5, p.y*3.2);
          float pulse = 0.6 + 0.4*sin(p.y*3.0 - time*3.0);
          float a = (f*0.85 + hex(q)*(0.12 + 0.2*pulse) + flash*0.25) * power;
          gl_FragColor = vec4(vec3(0.25,0.6,1.8)*(1.0+flash), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.shield=new q(new Xo(this.shieldRadius,48,32),this.shieldMat),this.shield.position.copy(this.aimPoint),this.light=new tc(0xff1a0c,90,30,1.6),this.light.position.set(r,5.2,i),e.add(this.orb,this.cage,...this.rings,this.shield,this.light),this.quantum=new s1(e,this.aimPoint,n.glowTex),this.reset()}get alive(){return this.hp>0}get vulnerable(){return this.alive&&!this.shielded}reset(){this.hp=this.maxHp,this.shielded=!0,this.hitFlash=0,this.shieldFlash=0,this.shieldPower=1;for(let e of[this.orb,this.cage,this.beacon,this.shield,this.quantum,...this.rings])e.visible=!0}destroy(){for(let e of[this.orb,this.cage,this.beacon,this.shield,this.quantum,...this.rings])e.visible=!1}update(e,t,n,r){this.hitFlash=Ef(this.hitFlash,0,10,e),this.shieldFlash=Ef(this.shieldFlash,0,8,e),this.shieldPower=Ef(this.shieldPower,+!!this.shielded,1.6,e),this.shieldMat.uniforms.time.value=t,this.shieldMat.uniforms.power.value=this.shieldPower,this.shieldMat.uniforms.flash.value=this.shieldFlash,this.shield.visible=this.alive&&this.shieldPower>.01,this.shield.scale.setScalar(1+(1-this.shieldPower)*.7);let i=r?Math.hypot(r.x-this.pos.x,r.z-this.pos.z):0;if(this.structure.visible=i<g1,this.orb.visible=this.cage.visible=this.alive&&i<g1,!this.alive){this.light.intensity=Ef(this.light.intensity,0,2,e);return}let a=this.shielded?1:1+(1-this.hp/this.maxHp)*3,o=.5+.5*Math.sin(t*2.6*a);this.orbMat.emissiveIntensity=.5+o*1.1+this.hitFlash*4,this.orb.scale.setScalar(.96+o*.08),this.orb.rotation.set(t*.3,t*.5,0),this.cage.rotation.set(-t*.2,-t*.35,t*.1),this.rings.forEach((e,n)=>e.rotation.set(t*(.5+n*.23)+n,t*(.31-n*.2),n*1.1)),this.beacon.update(t,o);let s=i<h1;this.quantum.visible=s;for(let e of this.rings)e.visible=s;this.light.intensity=60+o*70;let c=Math.sin(t*7.3)*Math.sin(t*2.9)+Math.sin(t*19.1)*.25,l=c>.72?1:c<-.82?2:0;if(this.light.color.setHex(v1[l]),this.cage.material.color.setRGB(...y1[l]),this.orbMat.emissive.setHex(b1[l]),s&&this.quantum.update(e,t,n,{shielded:this.shielded,hurt:1-this.hp/this.maxHp}),!this.shielded&&Math.random()<e*(2+a*4)){let e=X(Cf);n.sparks({x:this.pos.x+Math.cos(e)*1.4,y:4.7+X(-1,1),z:this.pos.z+Math.sin(e)*1.4},{x:Math.cos(e),y:.4,z:Math.sin(e)},[4,.7,.3],7,6,.1)}}},{minX:S1,minZ:C1}=$,w1=$.maxX-S1,T1=$.maxZ-C1,E1=w1*T1,D1=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[-1,1,1.414],[1,-1,1.414],[-1,-1,1.414]],O1=e=>S1+e%w1+.5,k1=e=>C1+(e/w1|0)+.5,A1=class{constructor(e){this.blocked=new Uint8Array(E1);let t=.42;for(let n of e.boxes)if(!(n.maxy<=.4||n.miny>=1.4))for(let e=this.row(n.minz-t);e<=this.row(n.maxz+t);e++)for(let r=this.col(n.minx-t);r<=this.col(n.maxx+t);r++){let i=S1+r+.5,a=C1+e+.5;i>n.minx-t&&i<n.maxx+t&&a>n.minz-t&&a<n.maxz+t&&(this.blocked[e*w1+r]=1)}this.g=new Float32Array(E1),this.from=new Int32Array(E1),this.mark=new Uint32Array(E1),this.done=new Uint32Array(E1),this.stamp=0,this.costs=new Float64Array(1024),this.ids=new Int32Array(1024),this.size=0,this.route=[]}push(e,t){if(this.size===this.ids.length){let e=new Float64Array(this.size*2),t=new Int32Array(this.size*2);e.set(this.costs),t.set(this.ids),this.costs=e,this.ids=t}let{costs:n,ids:r}=this,i=this.size++;for(;i>0;){let t=i-1>>1;if(n[t]<=e)break;n[i]=n[t],r[i]=r[t],i=t}n[i]=e,r[i]=t}pop(){let{costs:e,ids:t}=this,n=t[0],r=--this.size,i=e[r],a=t[r];if(r){let n=0;for(;;){let a=n*2+1;if(a>=r||(a+1<r&&e[a+1]<e[a]&&a++,e[a]>=i))break;e[n]=e[a],t[n]=t[a],n=a}e[n]=i,t[n]=a}return n}col(e){return Math.max(0,Math.min(w1-1,Math.floor(e-S1)))}row(e){return Math.max(0,Math.min(T1-1,Math.floor(e-C1)))}isFree(e,t){return!this.blocked[this.row(t)*w1+this.col(e)]}cellCenter(e,t=new U){return t.set(O1(e),0,k1(e))}nearestFree(e,t){let n=this.col(e),r=this.row(t);for(let e=0;e<12;e++)for(let t=-e;t<=e;t++)for(let i=-e;i<=e;i++){let e=n+i,a=r+t;if(e>=0&&a>=0&&e<w1&&a<T1&&!this.blocked[a*w1+e])return a*w1+e}return r*w1+n}clearLine(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/.4);for(let i=1;i<=a;i++)if(!this.isFree(e+(n-e)*i/a,t+(r-t)*i/a))return!1;return!0}path(e,t){if(this.clearLine(e.x,e.z,t.x,t.z))return[new U(t.x,0,t.z)];let n=this.nearestFree(e.x,e.z),r=this.nearestFree(t.x,t.z),i=++this.stamp,a=r%w1,o=r/w1|0;this.size=0,this.g[n]=0,this.mark[n]=i,this.from[n]=-1,this.push(0,n);let s=!1;for(;this.size;){let e=this.pop();if(e===r){s=!0;break}if(this.done[e]===i)continue;this.done[e]=i;let t=e%w1,n=e/w1|0;for(let r=0;r<D1.length;r++){let s=D1[r],c=s[0],l=s[1],u=t+c,d=n+l;if(u<0||d<0||u>=w1||d>=T1)continue;let f=d*w1+u;if(this.blocked[f]||this.done[f]===i||c&&l&&(this.blocked[n*w1+u]||this.blocked[d*w1+t]))continue;let p=this.g[e]+s[2];this.mark[f]===i&&this.g[f]<=p||(this.mark[f]=i,this.g[f]=p,this.from[f]=e,this.push(p+Math.hypot(u-a,d-o),f))}}if(!s)return[];let c=this.route;c.length=0;for(let e=r;e!==-1;e=this.from[e])c.push(e);c.reverse();let l=[],u=e.x,d=e.z,f=0;for(;f<c.length-1;){let e=f+1;for(;e+1<c.length&&this.clearLine(u,d,O1(c[e+1]),k1(c[e+1]));)e++;l.push(this.cellCenter(c[e])),u=O1(c[e]),d=k1(c[e]),f=e}return l.length?l:c.map(e=>this.cellCenter(e))}},j1=[{name:`GENESIS ROW`,at:[0,40],spawns:5,ammo:[]},{name:`LEDGER WEST`,at:[-24,0],spawns:4,ammo:[[-22,-4],[-20.2,.8],[-28.4,0]]},{name:`EAST BLOCK`,at:[27,0],spawns:4,ammo:[[30.9,2],[23.1,-2],[24.2,3]]},{name:`NORTH NODE`,at:[0,-25],spawns:5,ammo:[[-3,-21.8],[3,-28.2],[-3.2,-28]]},{name:`HASH ALLEY`,at:[0,-63],spawns:5,ammo:[[-2.5,-60],[2.5,-66],[-2.8,-67.5]]},{name:`MEMPOOL YARDS`,at:[-10,-93],spawns:6,ammo:[[-13.5,-90],[-6.5,-96.5],[-14,-96.5]]},{name:`HALVING BRIDGE`,at:[0,-123],spawns:6,ammo:[[-4,-120],[4,-125],[-4.2,-126.5]]},{name:`COLD STORAGE`,at:[14,-151],spawns:6,ammo:[[10.5,-148],[17.5,-154],[10.8,-155]]},{name:`ORPHAN BLOCKS`,at:[-10,-178],spawns:6,ammo:[[-13.5,-176],[-7,-181],[-13,-182]]},{name:`CORE GATE`,at:[0,-202],spawns:7,ammo:[[-3,-199],[3,-204],[-3.4,-205]]}].map(e=>{let t=([t,n])=>Math.hypot(t-e.at[0],n-e.at[1]);if(e.at[1]>-50)return{...e,spawns:[...Nh].sort((e,n)=>t(e)-t(n)).slice(0,e.spawns)};let n=n=>t(n)+(n[1]>e.at[1]+10?25:0);return{...e,spawns:Ph.filter(e=>t(e)>20).sort((e,t)=>n(e)-n(t)).slice(0,e.spawns)}}),M1=Ph.filter(([,e])=>e<-195),N1=[1.9,1.05,.1],P1=e=>new vi({color:new G(...N1),vertexColors:!0,transparent:!0,opacity:e,depthWrite:!1,side:2,fog:!1});function F1(e,t=()=>1){let n=e.attributes.position,r=new Float32Array(n.count*4).fill(1);for(let e=0;e<n.count;e++)r[e*4+3]=t(n.getY(e));return e.setAttribute(`color`,new Er(r,4))}var I1=(e,t)=>F1(new Sa(e,e,t,10,24,!0).translate(0,t/2,0),e=>Math.min(1,e/t*14)*Math.max(0,1-e/t)**.8),L1=(e,t,n=0,r=Math.PI*2)=>F1(new qo(e,t,64,1,n,r)).rotateX(-Math.PI/2);function R1(){let e=new no;return e.moveTo(-.5,.28),e.lineTo(0,-.14),e.lineTo(.5,.28),e.lineTo(.5,.06),e.lineTo(0,-.36),e.lineTo(-.5,.06),F1(new Jo(e))}var z1=class{constructor(e){this.root=new Rn,this.beamMat=P1(.95),this.glowMat=P1(.2),this.stemMat=P1(0),this.ringMat=P1(.9),this.chevronMat=P1(.95),this.echoMat=P1(.45),this.edgeMat=P1(0),this.edgeMat.color.setRGB(.02,.012,0);let t=new Rn;t.position.y=.16,t.add(new q(L1(3.22,3.31),this.ringMat)),this.arcs=new Rn;for(let e=0;e<4;e++)this.arcs.add(new q(L1(3.45,3.62,e*Math.PI/2,Math.PI/7),this.ringMat));t.add(this.arcs),this.beam=new Rn,this.beam.add(new q(I1(1,42),this.beamMat),new q(I1(2.4,42),this.glowMat)),this.stem=new q(F1(new Sa(1,1,1,10,8,!0).translate(0,.5,0),e=>Math.min(1,e*3)),this.stemMat);let n=R1();this.icon=new Rn;let r=new q(n,this.echoMat);r.position.y=.42;let i=new q(n,this.edgeMat);i.scale.set(1.18,1.35,1),i.position.set(0,.015,-.02),i.renderOrder=1;let a=new q(n,this.chevronMat);a.renderOrder=r.renderOrder=2,this.icon.add(i,a,r),this.root.add(t,this.beam,this.stem,this.icon),this.root.visible=!1,e.add(this.root)}update(e,t,n){if(this.root.visible=!!e,!e)return;let[r,i]=e.at;this.root.position.set(r,0,i);let a=t.pos.x-r,o=t.pos.z-i,s=Math.hypot(a,o),c=.5+.5*Math.sin(n*4);this.ringMat.opacity=.7+.25*c,this.arcs.rotation.y=n*.7;let l=zt.smoothstep(s,12,32),u=zt.clamp(s/12,.8,4);this.icon.position.y=3.5+u*.3+Math.sin(n*2.4)*.15,this.icon.rotation.y=Math.atan2(a,o),this.icon.scale.setScalar(u),this.edgeMat.opacity=.6*l;let d=zt.clamp(s*.0042,.03,.05),f=zt.clamp(s*.015,.2,.75),p=zt.lerp(d,f,l);this.beam.position.y=this.icon.position.y+u*.75,this.beam.scale.set(p,1,p),this.beamMat.opacity=.82+.15*c,this.glowMat.opacity=.14+.1*c,this.stem.visible=l>0,this.stem.scale.set(p*.55,this.icon.position.y-u*.5,p*.55),this.stemMat.opacity=(.6+.15*c)*l}},B1=class{constructor(){this.stemGeo=I1(.018,1.5).translate(0,.2,0),this.gemGeo=F1(new Go(.11).scale(1,1.45,1).translate(0,.62,0)),this.stemMat=P1(.8),this.gemMat=P1(.95)}create(){let e=new Rn;return e.add(new q(this.stemGeo,this.stemMat),new q(this.gemGeo,this.gemMat)),e}},V1={grunt:`Grunt`,phase:`Phase Drone`,sentinel:`Sentinel`,elite:`Warden`},H1=.025,U1={start:12,intermission:.08,breakScale:7/18,wave:[.125,.0125],core:[.22,.008],kill:{grunt:.3,phase:.5,sentinel:1.5,elite:3},waveClear:3,coreDamage:20,warnings:[[50,`SATOSHI`,`Decryption past 50%. Keep dropping them!`],[75,`HODL`,`75% decrypted! Stop that core!`],[90,`LASER EYES`,`It's about to crack Bitcoin! MOVE!`]]},W1=new U,G1=new U,K1=new U,q1=new U,J1=new U,Y1=new U,X1=new U,Z1=new U,Q1=new U,$1=new U,e0=new U,t0=new U,n0=new U,r0=new U,i0=new U(.05,.01,-.05),a0=e=>e.add(r0.set(X(-.09,.09),X(-.09,.09),X(-.09,.09))),o0=class{rumble(){}invalidateShadows(){}net=null;mirror=null;match=0;constructor({scene:e,camera:t,world:n,fx:r,audio:i,music:a,hud:o,viewmodel:s,materials:c}){Object.assign(this,{scene:e,camera:t,world:n,fx:r,audio:i,music:a,hud:o,viewmodel:s,M:c}),this.core=new x1(e,n,c),this.nav=new A1(n.collision),this.player=new Pm,this.teammates=Y_.map(t=>new i1(e,c,t)),this.enemies=[],this.corpses=[],this.ghosts=[],this.bolts=[],this.pickups=[],this.boltGeo=new Sa(.045,.045,.95,6).rotateX(Math.PI/2),this.boltMat=new vi({color:new G(7,.35,.2)}),this.pickupGeo=Z(.42,.26,.28,.05),this.pickupMat=new us({color:0xf7931a,emissive:0xf7931a,emissiveIntensity:.9,metalness:.5,roughness:.4}),this.beamGeo=new Sa(.032,.032,1.5,6).rotateX(Math.PI/2),this.beamShellGeo=new Sa(.085,.085,1.15,8,1,!0).rotateX(Math.PI/2),this.beamMat=new vi({color:new G(1.4,4.4,5.5)}),this.beamShellMat=new vi({color:new G(1.3,.2,2.8),transparent:!0,opacity:.55,blending:2,depthWrite:!1}),this.muzzleLight=new tc(0xffa850,0,14,1.7),this.qubitLight=new tc(6982911,0,9,1.7),e.add(this.muzzleLight,this.qubitLight),this.marker=new z1(e),this.crateTag=new B1,this.state=`title`,this.reset()}humanNear(e,t,n){let r=r=>Math.hypot(r.pos.x-e,r.pos.z-t)<n;return r(this.player)||this.teammates.some(e=>e.kind===`player`&&r(e))}humans(){let e=this.crew,t=1,n=!!e&&e[0]===this.player;for(let r of this.teammates)r.kind===`player`&&r!==this.player&&(n&&e[t]!==r&&(n=!1),t++);return n&&e.length===t?e:this.crew=[this.player,...this.teammates.filter(e=>e.kind===`player`&&e!==this.player)]}get leader(){return this.player.alive?this.player:this.humans().find(e=>e.alive)||this.player}hudFor(e){return e===this.player?this.hud:e.feed.hud}audioFor(e){return e===this.player?this.audio:e.feed.audio}rumbleFor(e,t,n,r){e===this.player&&this.rumble(t,n,r)}emit(...e){this.net?.event(e)}reset(){this.onReset?.(),this.match++,this.clearMachines();for(let e of this.bolts)this.scene.remove(e.mesh);for(let e of this.pickups)this.scene.remove(e.mesh);this.bolts.length=0,this.pickups.length=0,this.fx.clear(),this.viewmodel.reset(),this.shieldHint=!1,this.reinforce=0,this.muzzleT=0,this.core.reset(),this.player.reset();for(let e of this.teammates)e.reset(this.player.pos);this.wave=0,this.phase=`intermission`,this.timer=4,this.queue=[],this.spawnT=0,this.kills=0,this.score=0,this.headshots=0,this.endT=0,this.time=0,this.reached=!0,this.marker.update(null),this.decrypt=U1.start,this.warned=0,this.hud.reset(),this.hud.objective(`STOP THE QUANTUM DECRYPTION`),this.invalidateShadows()}get area(){return this.phase===`intermission`?j1[this.wave]||null:this.phase===`wave`?j1[this.wave-1]:null}startWave(r){this.invalidateShadows(),this.wave=r,this.phase=`wave`;let i=n[r-1];this.queue=Array(i.grunt).fill(`grunt`);let a=i.phase||0;for(let e=0;e<a;e++)this.queue.splice(1+Math.floor(e*this.queue.length/a),0,`phase`);let o=this.queue.length;for(let e=0;e<i.sentinel;e++)this.queue.splice(Math.floor(o*(.4+.5*e/i.sentinel))+e,0,`sentinel`);for(let e=0;e<(i.elite||0);e++)this.queue.splice(Math.floor(this.queue.length*.35),0,`elite`);this.spawnT=.2,this.hud.banner(`WAVE ${r}`,t[r-1]),this.audio.play(`wave`),this.music.waveStart(e(r)),this.emit(`wave`,r),i.elite&&this.hud.toast(`LASER EYES`,`A Warden is coming. Focus fire!`,!0),r===3&&(this.dropQubit(this.spotAhead(7),45),this.audio.play(`qdrop`),this.hud.toast(`SATOSHI`,`Quantum cell dead ahead. Grab it and overcharge!`))}startCorePhase(){this.wave=s+1,this.phase=`core`,this.core.shielded=!1,this.queue=[],this.spawnT=3;for(let e of this.humans())e.reserve=270;this.emit(`stage`,`core`),this.hud.banner(`QUANTUM SHIELD DOWN`,`Destroy the core`),this.hud.objective(`QUANTUM SHIELD DOWN — DESTROY THE CORE`),this.hud.toast(`SATOSHI`,`The shield's down! Light up that quantum core!`),this.music.core(),this.audio.play(`wave`),this.audio.play(`explosion`,this.core.pos,1)}clearMachines(){for(let e of this.enemies)this.scene.remove(e.model.root);for(let e of this.corpses)e.remove(this);for(let e of this.ghosts)e.remove();this.enemies.length=0,this.corpses.length=0,this.ghosts.length=0}aimFriction(){let e=this.player,t=e.eyePos(W1),n=e.forward(G1),r=K1,i=1;for(let e of this.enemies){let a=e.T.scale;r.set(e.pos.x,e.pos.y+1.45*a,e.pos.z).sub(t);let o=r.length();if(o>45||o<.5)continue;let s=Math.acos(Math.min(1,r.dot(n)/o)),c=Math.atan2(.75*a,o);s>c*1.6||!this.world.collision.visible(t,e.center(q1))||(i=Math.min(i,.58+.42*Math.max(0,Math.min(1,(s-c*.6)/c))))}return i}skipToWave(e){this.clearMachines(),this.core.reset(),this.removePickups(e=>e.type===`qubit`),this.decrypt>=100&&(this.decrypt=U1.start,this.warned=0);for(let e of this.bolts)this.scene.remove(e.mesh);this.bolts.length=0;let t=Math.max(1,Math.min(s+1,e|0));this.teleport(j1[Math.min(t,s)-1]),t>s?this.startCorePhase():this.startWave(t)}teleport(e){let[t,n]=e.at,r=(e,r,i)=>{e.pos.set(t+r,0,n+i),e.vel.set(0,0,0),e.vy=0,e.path=[],this.world.collision.resolve(e.pos,e.radius)};this.humans().forEach((e,t)=>{r(e,t*1.4,4),e.yaw=0,e.pitch=.04,e!==this.player&&e.respawns++}),this.teammates.forEach((e,t)=>{e.kind!==`player`&&(r(e,[-3,3.2,4.2][t],[2,3.5,1][t]),e.model.root.position.copy(e.pos))}),this.reached=!0,this.invalidateShadows()}spawnEnemy(e,t){if(!t){let e=this.humans().filter(e=>e.alive);e.length||e.push(this.player);let n=([t,n])=>Math.min(...e.map(e=>Math.hypot(t-e.pos.x,n-e.pos.z))),r=e=>n(e)>24,i=this.phase===`wave`?j1[this.wave-1]:null,a=(i?i.spawns:this.phase===`core`?M1:Ph).filter(r);if(!a.length){let t=i?i.at:[e[0].pos.x,e[0].pos.z];a=Ph.filter(e=>r(e)&&Math.hypot(e[0]-t[0],e[1]-t[1])<70)}let o=a.length?Df(a):Ph.reduce((e,t)=>n(t)>n(e)?t:e);t=new U(o[0]+X(-1.2,1.2),0,o[1]+X(-1.2,1.2)),n([t.x,t.z])<=24&&t.set(o[0],0,o[1])}let r=1+Math.max(0,this.wave-1)*H1,i=new jp(this.scene,this.M,e,t,r*(e===`elite`&&n[this.wave-1]?.eliteHp||1));this.world.collision.resolve(i.pos,i.radius),this.enemies.push(i);let a=i.center();return this.fx.flash(a,[3,.2,.12],.45,.18),this.fx.sparks(a,{x:0,y:1,z:0},[5,.5,.3],16,5,.09),this.audio.play(`spawn`,t,.5),i}playerShot(e,t,n=this.player){let r=n===this.player,i=this.hudFor(n),a=this.audioFor(n),o=this.world.collision.raycast(e,t,160),s=o?.t??160,c=null,l=null,u=null,d=r?null:this.net?.rewind(n);for(let n of this.enemies){let r=n.hitTest(e,t);r&&r.t<s&&(s=r.t,c=n,l=r.part)}if(d?.(),this.core.alive){let n=this.core.shielded?this.core.shieldRadius:this.core.hitRadius,r=Af(e,t,this.core.aimPoint,n);r<s&&(s=r,u=this.core,c=null)}let f=e.clone().addScaledVector(t,s),p=n.overcharged,m=p?pp.damage:1;if(r?this.ownShotEffects(e,t,f,p):this.shotEffects(n,e.clone().addScaledVector(t,.9).setY(e.y-.45),f,p),this.mirror)!c&&!u&&o&&this.fx.impact(o);else if(this.net&&this.net.shot(n,f,p,!c&&!u&&o),c){let e=l===`head`,r=Math.round((e?56:l===`limb`?19:25)*m*X(.92,1.08));i.damageNumber(f,r,e);let o=this.damageEnemy(c,r,{point:f,dir:t,head:e,source:n});i.hitmarker(o,e),a.play(e?`headshot`:`hit`),o&&a.play(`kill`),this.rumbleFor(n,o?.5:.2,e?.8:.4,o?160:80)}else if(u){if(u.shielded)u.shieldFlash=1,this.fx.sparks(f,t.clone().negate(),[.6,1.8,5],8,4,.08),this.audio.play(`shield`,f,.8),this.emit(`shield`,f,t),this.shieldHint||(this.shieldHint=!0,this.hud.toast(`LASER EYES`,`Core's shielded! Clear the waves first.`));else{let e=Math.round(24*m);i.damageNumber(f,e,!1),i.hitmarker(!1,!1),this.damageCore(e,f,n),a.play(`hit`),r&&this.music.duck(.12)}}else o&&(this.fx.impact(o),Math.random()<.35&&this.audio.play(`ricochet`,o.point,.7))}ownShotEffects(e,t,n,r){this.viewmodel.fire();let i=this.viewmodel.muzzleWorld(this.camera,void 0,J1),a=Y1.copy(i).addScaledVector(t,.6);r?(this.zapFlip=!this.zapFlip,this.fx.tracer(a,n,this.zapFlip?3528447:0xa050ff,.017,.11),this.fx.sparks(n,Q1.copy(t).negate(),this.zapFlip?dm:fm,5,4,.08),this.audio.play(`zap`,null,.7)):this.fx.tracer(a,n,0xffc266,.007,.06),this.muzzleLight.color.set(r?6988031:0xffa850),this.muzzleLight.position.copy(e).addScaledVector(t,1.1),this.muzzleT=.055;let o=this.viewmodel.muzzleWorld(this.camera,i0,X1),s=Z1.set(1,0,0).applyQuaternion(this.camera.quaternion).multiplyScalar(X(1.6,2.4));s.y+=X(1,1.8),this.fx.shell(o,s.add(this.player.vel)),this.audio.play(`rifle`,null,.6),this.rumble(.12,.35,70)}shotEffects(e,t,n,r){this.fx.tracer(t,n,r?3528447:e.def?.tracer||0xffc266,r?.017:.014,.08),this.fx.flash(t,r?[1,2.6,5]:[4,2.2,.6],.42,.06),this.audio.play(`rifle_far`,e.pos,.45)}damageEnemy(e,t,{point:n,dir:r,head:i=!1,source:a}){if(!e.alive||(e.hp-=t,e.react(this,n,r,i),this.audio.play(`clank`,e.pos,.55),this.emit(`react`,e.id,n,r,i),e.alive))return!1;e.hp=0,e.die(this,r,i),this.emit(`die`,e.id,r,i);let o=a===this.player,s=a.kind===`player`,c=V1[e.kind];if(this.pushDecryption(U1.kill[e.kind]),this.hud.kill(o?`You`:a.name,c,{head:i,ally:!o}),this.net?.kill(a,c,i),s){a.tally.kills++;let t=e.T.score+(i?50:0);this.kills++,this.score+=t,i&&this.headshots++,this.hudFor(a).popup(t,i?`HEADSHOT`:e.kind===`grunt`?``:`${c.toUpperCase()} DOWN`)}else this.score+=Math.round(e.T.score*.25),Math.random()<.25&&this.hud.callout(a.name,Df([`Got one!`,`Scrap metal!`,`To the moon!`,`Few understand.`]));return(e.T.heavy||Math.random()<.42)&&this.dropAmmo(e.pos),this.phase!==`victory`&&Math.random()<pp.dropChance&&this.dropQubit(new U(e.pos.x+.7,e.pos.y,e.pos.z)),!0}damageCore(e,t,n){let r=this.core;if(!r.vulnerable||this.phase===`cracked`||this.phase===`defeat`)return;let i=r.hp,a=n.kind===`player`;r.hp=Math.max(0,r.hp-e*(a?1:.6)),this.pushDecryption((i-r.hp)/r.maxHp*U1.coreDamage),r.hitFlash=1,this.score+=a?5:0;let o=t.clone().sub(r.aimPoint).normalize();this.fx.sparks(t,o,[5,1.2,.4],7,7,.1),this.emit(`core`,t),i>r.maxHp/2&&r.hp<=r.maxHp/2&&this.hud.toast(`HODL`,`Core at half! Keep pushing!`),r.hp<=0&&this.winSequence()}winSequence(){this.phase=`victory`,this.endT=3.4,this.score+=5e3,this.core.destroy(),this.music.win(),this.emit(`stage`,`victory`);for(let e of this.enemies){let t=new U(e.pos.x-this.core.pos.x,0,e.pos.z-this.core.pos.z).normalize();e.hp=0,e.die(this,t),this.emit(`die`,e.id,t,!1)}this.enemies.length=0;for(let e of this.bolts)this.scene.remove(e.mesh);this.bolts.length=0,this.fx.explosion(this.core.aimPoint,4),this.audio.play(`explosion`,null,1.2),this.hud.banner(`CORE DESTROYED`,`Decryption stopped — Bitcoin is safe`),this.hud.objective(`DECRYPTION STOPPED`)}spawnBolt(e,t,n,r,i){let a=i.kind===`phase`,o=new q(a?this.beamGeo:this.boltGeo,a?this.beamMat:this.boltMat);a&&o.add(new q(this.beamShellGeo,this.beamShellMat)),o.position.copy(e),o.lookAt(e0.copy(e).add(t)),this.scene.add(o),this.bolts.push({mesh:o,dir:t.clone(),speed:n,damage:r,source:i.pos.clone(),life:2.5,beam:a,codeT:0}),this.fx.flash(e,a?[.8,2.4,4.5]:[5,.4,.2],.55,.09),this.audio.play(a?`decrypt`:`laser`,e,.65),this.emit(`bolt`,e,t,n,a)}updateBolts(e){if(!this.bolts.length)return;let t=this.player,n=this.targets||=[];n.length=0,n.push(t);for(let e of this.teammates)n.push(e);Of(this.bolts,r=>{let i=r.speed*e,a=r.mesh.position,o=this.world.collision.raycast(a,r.dir,i),s=o?.t??i,c=null;for(let e of n){if(!e.alive)continue;let t=e.center(q1),n=Af(a,r.dir,t,e.kind===`player`?.46:.52);t.y-=.55,n=Math.min(n,Af(a,r.dir,t,.3)),n<=s&&(s=n,c=e)}if(r.life-=e,c){let e=$1.copy(a).addScaledVector(r.dir,s);if(c!==t&&this.fx.sparks(e,Q1.copy(r.dir).negate(),[5,2,.4],8,4,.08),this.mirror||(c.kind===`player`?this.hurtPlayer(r.damage,r.source,c):c.damage(this,r.damage)),r.beam)for(let t=0;t<6;t++)this.fx.glyph({x:e.x,y:e.y,z:e.z,vx:X(-1.5,1.5),vy:X(-.5,1.5),vz:X(-1.5,1.5),drag:3,life:.45})}else if(o){if(this.fx.sparks(o.point,o.normal,r.beam?dm:[5,.5,.2],9,4,.08),this.fx.decal(o.point,o.normal),this.fx.flash(o.point,r.beam?[.9,1.4,4]:[4,.4,.2],.5,.1),r.beam)for(let e=0;e<6;e++)this.fx.glyph({x:o.point.x,y:o.point.y,z:o.point.z,vx:o.normal.x*X(.5,2)+X(-1,1),vy:X(-.3,1.4),vz:o.normal.z*X(.5,2)+X(-1,1),drag:3,life:.5})}else if(a.addScaledVector(r.dir,i),r.beam?this.beamTrail(r,e,i):this.fx.glow.emit({x:a.x,y:a.y,z:a.z,life:.07,s0:.42,s1:.15,a:.8,r:4,g:.25,b:.15}),r.life>0)return!0;return this.scene.remove(r.mesh),!1})}beamTrail(e,t,n){let r=e.mesh.position,i=a0(t0.copy(r).addScaledVector(e.dir,-Math.max(.7,n*1.4)));this.fx.tracer(i,a0(n0.copy(r)),Math.random()<.5?3203327:0x9a48ff,.016,.14),e.mesh.scale.x=e.mesh.scale.y=X(.65,1.45),this.fx.glow.emit({x:r.x,y:r.y,z:r.z,life:.07,s0:.45,s1:.15,a:.75,r:.4,g:1.6,b:4}),e.codeT-=t,e.codeT<=0&&(e.codeT=.028,this.fx.glyph({x:i.x+X(-.12,.12),y:i.y+X(-.12,.12),z:i.z+X(-.12,.12),vy:X(-.5,.2),life:X(.25,.5),s0:X(.12,.2),s1:.07}))}hurtPlayer(e,t,n=this.player){n.alive&&this.phase!==`victory`&&this.phase!==`cracked`&&(this.hudFor(n).hurt(t),this.audioFor(n).play(`hurt`),this.rumbleFor(n,.7,.4,180),n.shake=Math.min(1,n.shake+.45),n.god||(n.hp=Math.max(0,n.hp-e),n.sinceHit=0,n.alive||this.humanDown(n)))}humanDown(e){this.checkSquadDown()||(e.downT=18,this.hud.toast(e.name,`is down!`,!0))}checkSquadDown(){return this.humans().some(e=>e.alive)||[`victory`,`defeat`,`cracked`].includes(this.phase)?!1:(this.phase=`defeat`,this.endT=1.8,this.audio.play(`lose`),this.music.lose(`death`),this.emit(`stage`,`defeat`),!0)}reviveHuman(e){let t=(this.humans().find(t=>t!==e&&t.alive)||e).pos,n=this.nav.nearestFree(t.x+X(-3,3),t.z+X(2,4)),r=this.nav.cellCenter(n);e.pos.set(r.x,0,r.z),e.vel.set(0,0,0),e.vy=0,e.hp=e.maxHp,e.downT=0,e.deadT=0,e.sinceHit=99,e.ammo=e.magSize,e.reloadT=0,e.reserve=Math.max(e.reserve,90),e.respawns=(e.respawns||0)+1,e===this.player&&this.invalidateShadows(),this.fx.flash(e.center(),[3,1.7,.3],2.4,.4),this.emit(`revive`,e.center())}updateDowned(e){if(this.phase!==`victory`&&this.phase!==`defeat`&&this.phase!==`cracked`){this.countDown(this.player,e);for(let t of this.teammates)t.kind===`player`&&t!==this.player&&this.countDown(t,e)}}countDown(e,t){!e.alive&&e.downT>0&&(e.downT-=t,e.downT<=0&&this.reviveHuman(e))}dropAmmo(e,t=30){let n=new q(this.pickupGeo,this.pickupMat);n.position.set(e.x,.5,e.z),this.scene.add(n);let r={type:`ammo`,mesh:n,life:t};return this.pickups.push(r),r}startBreak(){this.phase=`intermission`,this.timer=18,this.reached=!1;let e=this.area;for(let[t,n]of e.ammo){let{mesh:e}=this.dropAmmo({x:t,z:n},48);e.scale.setScalar(1.35),e.add(this.crateTag.create())}this.music.intermission(),this.emit(`stage`,`break`),this.hud.banner(`WAVE CLEARED`,`NEXT: ${e.name} — ammo and health restored`)}spotAhead(e){let t=this.leader,n=t.eyePos();for(let r=e;r>=2.5;r-=.75)for(let e of[0,.35,-.35,.8,-.8,1.6,-1.6,Math.PI]){let i=t.pos.x-Math.sin(t.yaw+e)*r,a=t.pos.z-Math.cos(t.yaw+e)*r;if(i>$.minX+2&&i<$.maxX-2&&a>$.minZ+2&&a<$.maxZ-2&&this.nav.isFree(i,a)&&this.world.collision.visible(n,new U(i,.9,a)))return new U(i,0,a)}return this.nav.cellCenter(this.nav.nearestFree(t.pos.x,t.pos.z-3))}dropQubit(e,t=25){let n=gp(this.M.glowTex);n.root.position.set(e.x,0,e.z),this.world.collision.resolve(n.root.position,.5),n.root.position.y=this.world.collision.floorAt(n.root.position.x,n.root.position.z,e.y,.3),_p(n,0,.85),this.scene.add(n.root);let r={type:`qubit`,mesh:n.root,q:n,life:t};return this.pickups.push(r),this.fx.glitch(n.root.position.clone().setY(n.root.position.y+.9),.6,10),r}setOvercharge(e=!0,t=this.player){t.overT=e?pp.time:0,e&&(this.audioFor(t).play(`overcharge`),this.rumbleFor(t,.5,.8,260),this.hudFor(t).popup(`×1.6`,`QUANTUM OVERCHARGE`,`quantum`))}removePickups(e){this.pickups=this.pickups.filter(t=>!e(t)||(this.scene.remove(t.mesh),!1))}updatePickups(e){if(!this.pickups.length){this.lightQubit();return}let t=this.player,n=this.humans(),r=null;Of(this.pickups,i=>{i.life-=e;let a=e=>Math.hypot(i.mesh.position.x-e.pos.x,i.mesh.position.z-e.pos.z),o=a(t);if(i.type===`qubit`){_p(i.q,this.time+i.mesh.position.x,.85),i.mesh.visible=i.life>5||Math.sin(i.life*18)>-.4,Math.random()<e*7&&this.fx.glyph({x:i.mesh.position.x+X(-.4,.4),y:i.mesh.position.y+X(.2,.9),z:i.mesh.position.z+X(-.4,.4),vy:X(.4,.9),life:.8,s0:.11,s1:.06});let t=n.find(e=>e.alive&&a(e)<1.4);if(t){let e=i.mesh.position.clone().setY(i.mesh.position.y+.8);this.fx.glitch(e,.7,16),this.emit(`qget`,e),this.setOvercharge(!0,t)}else if(i.life>0)return(!r||o<r.reach)&&(r={k:i,reach:o}),!0;return this.scene.remove(i.mesh),!1}i.mesh.rotation.y+=e*2,i.mesh.position.y=.5+Math.sin(this.time*3+i.life)*.1;let s=n.find(e=>e.alive&&e.reserve<270&&a(e)<1.3);return s&&(s.reserve=Math.min(270,s.reserve+60),this.audioFor(s).play(`pickup`),this.hudFor(s).popup(`+60`,`AMMO`,`ammo`)),s||i.life<=0?(this.scene.remove(i.mesh),!1):!0}),this.lightQubit(r?.k)}lightQubit(e){this.qubitLight.intensity=e?14+Math.sin(this.time*9)*3:0,e&&this.qubitLight.position.copy(e.mesh.position).setY(e.mesh.position.y+1.1)}pushDecryption(e){this.decrypt=Math.max(0,this.decrypt-e)}updateDecryption(e){let t=U1.intermission*(this.wave===0?1:U1.breakScale),[n,r]=this.phase===`wave`?U1.wave:this.phase===`core`?U1.core:[t,0];for(this.decrypt=Math.min(100,this.decrypt+(n+r*Math.min(9,this.enemies.length))*e);this.warned>0&&this.decrypt<U1.warnings[this.warned-1][0]-10;)this.warned--;let i=U1.warnings[this.warned];i&&this.decrypt>=i[0]&&this.decrypt<100&&(this.warned++,this.hud.toast(i[1],i[2],!0),this.audio.play(`alarm`)),this.decrypt>=100&&(this.phase=`cracked`,this.endT=2.4,this.hud.banner(`BITCOIN CRACKED`,`Quantum decryption complete`),this.hud.objective(`DECRYPTION COMPLETE`),this.core.shieldFlash=1,this.fx.glitch(this.core.aimPoint,5,140),this.music.lose(`cracked`),this.emit(`stage`,`cracked`),this.audio.play(`lose`),this.audio.play(`glitch`,null,1.2))}updateWaves(t){let r=this.enemies.length,i=this.area;if(i&&this.humanNear(i.at[0],i.at[1],7)&&(this.reached=!0),this.phase===`intermission`){this.timer-=t,this.music.countdown(e(this.wave+1),this.timer);let n=this.wave===0?`STOP THE QUANTUM DECRYPTION — first contact`:`${this.reached?`HOLD`:`MOVE TO`} ${i.name} — next wave`;this.hud.objective(`${n} in ${Math.max(0,Math.ceil(this.timer))}…`),this.timer<=0&&this.startWave(this.wave+1)}else if(this.phase===`wave`){let e=n[this.wave-1];this.spawnT-=t,this.queue.length&&r<e.alive&&this.spawnT<=0&&(this.spawnT=X(.6,1.5),this.spawnEnemy(this.queue.shift()));let i=this.queue.length+r;if(this.hud.objective(`STOP THE QUANTUM DECRYPTION — ${i} ${i===1?`machine`:`machines`} remaining`),!this.queue.length&&!r){this.score+=500*this.wave;for(let e of this.humans())e.tally.waves++;this.pushDecryption(U1.waveClear),this.hud.popup(500*this.wave,`WAVE BONUS`),this.player.alive||this.reviveHuman(this.player),this.player.reserve=Math.max(this.player.reserve,180),this.player.hp=this.player.maxHp;for(let e of this.teammates)e.alive||e.revive(this),e.hp=e.maxHp,e.kind===`player`&&(e.reserve=Math.max(e.reserve,180));this.wave>=s?this.startCorePhase():this.startBreak()}}else this.phase===`core`&&(this.spawnT-=t,this.spawnT<=0&&r<8&&(this.spawnT=3.2,this.reinforce=(this.reinforce||0)+1,this.spawnEnemy(this.reinforce%8==0?`sentinel`:this.reinforce%3==0?`phase`:`grunt`)))}update(e,t){this.time+=e;let n=this.player;if(n.alive?n.update(this,t,e):n.sinceHit+=e,n.applyCamera(this.camera,this.time,e),this.viewmodel.update(e,n,n.alive?t:null,this.time),this.phase!==`victory`&&this.phase!==`defeat`&&this.phase!==`cracked`&&this.updateDecryption(e),this.phase===`victory`||this.phase===`defeat`||this.phase===`cracked`){if(this.endT-=e,this.phase===`victory`&&Math.random()<e*7){let e=this.core.aimPoint.clone().add(new U(X(-4,4),X(-3,4),X(-4,4)));this.fx.explosion(e,X(.8,1.8)),this.audio.play(`explosion`,e,.8)}this.endT<=0&&this.onEnd(this.phase===`victory`)}else this.updateWaves(e);this.marker.update(this.phase===`intermission`&&this.wave>0?this.area:null,n,this.time);for(let t of this.teammates)t.update(this,e,this.time);for(let t of this.enemies)t.update(this,e,this.time);Of(this.enemies,e=>e.alive),Of(this.corpses,t=>t.update(this,e)),Of(this.ghosts,t=>t.update(e,this.time)),this.updateBolts(e),this.updatePickups(e),this.updateDowned(e),this.muzzleT=Math.max(0,(this.muzzleT||0)-e),this.muzzleLight.intensity=this.muzzleT>0?30:0}},s0=zt.degToRad;function c0(e,{deploy:t,params:n,input:r,tick:i,music:a,pipeline:o,online:c}){window.__game={get net(){return c?.()?.info||{role:null,code:null,peers:0,lastSnapshotAge:null}},get state(){return e.state},get phase(){return e.phase},get player(){return e.player},get teammates(){return e.teammates},get enemies(){return e.enemies},get core(){return e.core},get wave(){return e.wave},get kills(){return e.kills},get score(){return e.score},get corpses(){return e.corpses},get ghosts(){return e.ghosts},get pickups(){return e.pickups},get decryption(){return e.decrypt},setDecryption(t){e.decrypt=Math.max(0,Math.min(100,+t))},get music(){return{level:a.level,target:a.target,calm:a.calm,muted:a.muted,paused:a.paused,sting:a.sting,ready:a.ready,riser:!!a.riser,pending:a.pending&&{...a.pending},ctx:{state:a.ctxState,time:a.ctx?.currentTime??0},busGain:a.bus?.gain.value??null,muteGain:a.muteGain?.gain.value??null,pauseGain:a.pauseGain?.gain.value??null,lowpass:a.pauseFilter?.frequency.value??null,duckGain:a.duckGain?.gain.value??null,stats:{...a.stats},raw:a}},overcharge(t=!0){return e.setOvercharge(!!t),e.player.overT},input:{get state(){return r.state},get move(){return{forward:r.state.forward,strafe:r.state.strafe}},get look(){return{x:r.state.lookX+r.state.padX,y:r.state.lookY+r.state.padY}},get fire(){return r.state.fire},get scheme(){return r.touch.active&&!r.pad.connected?`touch`:r.pad.connected?`pad`:`kb`},get lastDevice(){return r.lastDevice},get gamepad(){return r.pad.connected},raw:r},tick(e=1/60,t=1){for(let n=0;n<t;n++)i(e)},skipToWave(n){e.state!==`playing`&&t(!1),e.skipToWave(n)},get spawnPoints(){return Ph},get districts(){return j1.map((e,t)=>({wave:t+1,name:e.name,at:e.at,ammo:e.ammo,spawns:e.spawns}))},teleport(n){let r=typeof n==`number`?j1[n-1]:j1.find(e=>e.name===n);return r?(e.state!==`playing`&&t(!1),e.teleport(r),!0):!1},overview(e=!0){d(e)},setView(t,n=0){e.player.yaw=s0(t),e.player.pitch=s0(n)},godMode(t=!0){e.player.god=!!t},snapshot(){return[e.player,...e.teammates,...e.enemies].map(e=>e.serialize())},pipeline:o,perf(){return o.perf()},raw:e};let l=null,u=0,d=n=>{if(!!l==!!n)return;let{world:r,scene:i}=e;if(r.showAll=n,r.sky.visible=!n,document.getElementById(`hud`).style.visibility=n?`hidden`:``,!n){i.fog.density=u,o.override=null,l.remove(),l=null;return}e.state!==`playing`&&t(!1),u=i.fog.density,i.fog.density=0;let a=innerWidth/innerHeight,s=$.maxZ-$.minZ,c=$.maxX-$.minX,d=Math.max(s/2+12,(c/2+12)*a),f=d/a,p=($.minZ+$.maxZ)/2,m=new nc(-d,d,f,-f,1,900);m.position.set(0,400,p),m.up.set(-1,0,0),m.lookAt(0,0,p),m.updateMatrixWorld(),o.override=m,l=document.createElement(`div`),l.id=`overview-labels`,[...j1.map((e,t)=>[`${t+1} · ${e.name}`,e.at,`#ffd34a`]),[`SINGULARITY CORE`,[up.x,up.z],`#ff5a48`]].forEach(([e,[t,n],r],i)=>{let a=new U(t,0,n).project(m),o=document.createElement(`div`);o.textContent=e,o.style.cssText=`position:fixed;z-index:99;left:${(a.x*.5+.5)*100}%;top:${(-a.y*.5+.5)*100}%;transform:translate(-50%,${i%2?`40%`:`-140%`});font:700 ${innerWidth<1e3?9:13}px sans-serif;color:${r};background:rgba(0,0,0,.72);padding:2px 5px;white-space:nowrap;pointer-events:none`,l.appendChild(o)}),document.body.appendChild(l)},f=(e,t,n,r)=>{e.pos.set(t,0,n),e.vel.set(0,0,0),r!==void 0&&(e.yaw=r)},p=t=>{for(let n=0;n<t;n++)e.core.update(.05,n*.05,e.fx),e.fx.update(.05,e.player.pos)},m=t=>{let n=e.player;if(e.player.god=!0,t===`combat`){e.skipToWave(3),f(n,.5,30),n.yaw=.02,n.pitch=0,f(e.teammates[0],-2.4,25.6,Math.PI),f(e.teammates[1],2.9,24.4,Math.PI),f(e.teammates[2],3.6,29,Math.PI);for(let[t,n,r]of[[`grunt`,-3,17],[`grunt`,2.5,15.5],[`sentinel`,0,11.5],[`grunt`,6.5,19],[`grunt`,-7,11]]){let i=e.spawnEnemy(t,new U(n,0,r));i.spawnT=0,i.sync(0)}e.queue.splice(0,5)}else if(t===`core`)e.skipToWave(s+1),f(n,up.x+.8,up.z+17.5),n.yaw=.045,n.pitch=.17,e.teammates.forEach((e,t)=>f(e,up.x+[-3.4,3.8,4.5][t],up.z+[13.6,10.5,16.5][t],Math.PI)),e.core.shieldPower=0,e.decrypt=58,p(24);else if(t===`quantum`){e.skipToWave(3),e.queue=[],e.decrypt=37,e.removePickups(()=>!0),f(n,1.2,17.5),p(24),n.yaw=.03,n.pitch=.075,e.teammates.forEach((e,t)=>f(e,[-5.4,6.4,5][t],[10.5,11.2,19][t],Math.PI));let t=e.spawnEnemy(`phase`,new U(-.75,0,11));t.spawnT=0,t.target=n,t.yaw=.35,t.sync(0);let r=t.phaseJump(e,new U(-2.9,0,12.1));r.hold=!0,r.life=r.max*.9,t.yaw=.12,t.arrive=0;let a=e.dropQubit(new U(1.15,0,12.9),9999);a.life=9999;let o=0;t.update=(e,n,i)=>{o+=n,t.sync(i);let a=t.center();for(let t=0;t<3;t++){let t=Math.random();e.fx.glyph({x:r.base.x+(a.x-r.base.x)*t+(Math.random()-.5)*.4,y:.7+Math.random()*1.3,z:r.base.z+(a.z-r.base.z)*t,life:.5,s0:.15,s1:.1})}let s=t.model.root.localToWorld(t.model.muzzle.clone()),c=new U(-2.3,.3,15.6);for(let t=1;t<9;t++){let n=s.clone().lerp(c,(t-Math.random())/11);e.fx.glyph({x:n.x,y:n.y+(Math.random()-.5)*.22,z:n.z,life:.16,s0:.12,s1:.1})}e.fx.tracer(s,s.clone().lerp(c,.8),3726591,.011,.1),e.fx.tracer(s.clone().add(new U(0,.05,0)),s.clone().lerp(c,.55),0x9a48ff,.022,.06)},e.setOvercharge(!0);for(let e=0;e<10;e++)i(.05)}else if(t===`squad`)e.phase=`intermission`,e.timer=9999,f(n,0,37),n.yaw=0,n.pitch=-.1,e.teammates.forEach((e,t)=>{f(e,[-1.75,0,1.75][t],[33.8,33.2,33.8][t],[.3,0,-.3][t]),e.posed=!0,e.phase=.9+t,e.amount=t===1?0:.35});else if(t===`robot`){e.phase=`intermission`,e.timer=9999,f(n,0,37),n.yaw=0,n.pitch=0,e.teammates.forEach((e,t)=>f(e,-9+t,46)),e.teammates.forEach(e=>{e.hp=0,e.downT=9999});for(let[t,n]of[[`grunt`,-1.4],[`sentinel`,1.6]]){let r=e.spawnEnemy(t,new U(n,0,32.8));r.spawnT=0,r.yaw=0,r.sync(0),r.update=()=>{}}}};return{start(){let e=n.get(`shot`);e!==`title`&&(n.get(`autostart`)===`1`||e)&&(t(!1),e===`overview`?d(!0):e&&m(e))}}}var l0=`D9QYM3FqVt1tygtXwvCc7YLEcpXsuyxMAUoccHEipump`;function u0(e){let t=String(e??``).trim();if(!t)return null;let n=`CA: ${t}`;return{value:t,full:n,short:t.length>8?`CA: ${t.slice(0,4)}…${t.slice(-4)}`:n}}function d0(e,t=l0){let n=u0(t),r=e.querySelector(`#coin-ca`);if(!n||!r)return!1;let i=r.querySelector(`.ca-copy`),a=r.querySelector(`.ca-full`),o=r.querySelector(`.ca-short`),s=`Copy contract address ${n.value}`,c=(e,t,n)=>{a.textContent=e,o.textContent=t,i.setAttribute(`aria-label`,n)};c(n.full,n.short,s);let l=0;return i.addEventListener(`click`,()=>{let e=e=>{c(e,e,e),clearTimeout(l),l=window.setTimeout(()=>c(n.full,n.short,s),1500)},t=navigator.clipboard;!t||typeof t.writeText!=`function`?e(`Copy failed`):t.writeText(n.value).then(()=>e(`Copied`),()=>e(`Copy failed`))}),r.hidden=!1,r.classList.remove(`hidden`),!0}var f0=e=>document.getElementById(e),p0=new URLSearchParams(location.search),m0=c();async function h0(){let e=new zs,t=async(t,n=!0)=>{let r=await e.loadAsync(`./assets/${t}`);return n&&(r.colorSpace=qe),qp(r)},[n,r,i]=await Promise.all([t(`coin_face.jpg`),t(`robot_face.png`),t(`robot_glow.jpg`)]);return{coinFace:n,robotFace:r,robotGlow:i}}async function g0(){let e=f0(`game`),t=new gf(e,{guess:!p0.has(`shot`)&&!p0.has(`autostart`)}),n=await h0(),c=new qn,d=new $s(76,innerWidth/innerHeight,.08,600),f=Qp(),p=new Kc(t.renderer),m=new qn;m.add(um());let h=p.fromScene(m,.02,.1,500).texture;c.environment=h,c.environmentIntensity=.65;for(let[e,t,n,r,i,a]of[[0x9fb6e8,60,45,60,55,30],[0xffb070,-80,25,30,25,50],[0xdfe6ff,0,90,20,60,25],[0xff3a22,-10,30,-90,30,30]]){let o=new q(new Ko(i,a),new vi({color:new G(e).multiplyScalar(2.4),side:2}));o.position.set(t,n,r),o.lookAt(0,0,0),m.add(o)}let g=p.fromScene(m,.02,.1,500).texture,_=new Kh(c,f),v=new Em(c,Fh),y=Xh(n,f,g);y.glowTex=v.glowTex;let b=new qm(y,h);t.setup(c,d,b.scene,b.camera),t.onTier=e=>{_.setShadowSize(e.shadow),_.setFireLights(e.fires),_.motes.pixelRatio=e.ratio,Jp(e.aniso),v.density=e.density;let t=e.density<1||!e.bloom;_.ranges=t?Rh.lean:Rh.full,C=!t,x?.core.beacon.setDetail(C)};let x,S,C=!0;t.setQuality(ng.graphics);let w=new Xm(c),T=new bg,E=new S_(null,null,{maxVoices:Yd?88:112});E.prepare(),T.onReady=(e,t)=>E.attach(e,t),T.onEffect=(e,t)=>{e===`glitch`?E.glitch():E.duck(t)};let D=new P_,O=new ag,k=``,A=()=>{let e=O.connected?`pad`:M.active?`touch`:`kb`;e!==k&&hg(k=e,D)},j=()=>{T.unlock(),T.toggleMute(),E.setMuted(T.muted),M.root.querySelector(`.mute`).classList.toggle(`off`,T.muted),_g(T.muted?`SOUND OFF`:`SOUND ON`)},M=new tf({force:p0.get(`touch`)===`1`,onFirstTouch:e=>{T.unlock();let t=document.documentElement;e&&t.requestFullscreen&&!document.fullscreenElement&&t.requestFullscreen().then(()=>screen.orientation?.lock?.(`landscape`).catch(()=>{})).catch(()=>{})},onPause:()=>{x.state===`playing`?I():x.state===`paused`&&oe()},onMute:j,onActive:()=>{x&&(A(),S.locked&&document.exitPointerLock())}});S=new dg(e,{touch:M,pad:O}),x=new o0({scene:c,camera:d,world:_,fx:v,audio:T,music:E,hud:D,viewmodel:b,materials:y}),x.core.beacon.setDetail(C),x.invalidateShadows=()=>t.invalidateShadows(),x.rumble=(e,t,n)=>{S.lastDevice===`pad`&&O.rumble(e,t,n)},await Mp({pipeline:t,game:x,fx:v,actorShadows:w}),t.resize();let N=u(x);x.onReset=()=>N.end(),addEventListener(`pagehide`,()=>N.end({unloading:!0}));let P=!1,F=0,ee=null,te=null,ne=null,re=null,ie=e=>{for(let t of[`title`,`pause`,`end`])f0(t).classList.toggle(`hidden`,t!==e);f0(`hud`).classList.toggle(`hidden`,x.state===`title`||x.state===`won`||x.state===`lost`)},ae=e=>{x.state=e,S.enabled=e===`playing`,S.reset(),M.setMode(e===`playing`?`play`:e===`paused`?`paused`:`hidden`),T.hold(e===`paused`),E.pause(e===`paused`),ie(e===`title`?`title`:e===`paused`?`pause`:e===`playing`?null:`end`),t.invalidateShadows(),e===`playing`&&t.hold()},oe=(e=!0)=>{T.unlock(),ae(`playing`),e&&S.lock()},se=(e=!0)=>{ne?.isGuest?(T.unlock(),_g(`WAITING FOR HOST`)):(x.reset(),p0.has(`shot`)||N.begin(`solo`),E.setIntensity(1,{calm:!0}),oe(e))};function I(){x.state===`playing`&&(ae(`paused`),S.locked&&document.exitPointerLock())}x.onEnd=e=>{N.end(),ae(e?`won`:`lost`),F=performance.now(),S.locked&&document.exitPointerLock(),e&&T.play(`win`),f0(`end`).classList.toggle(`lost`,!e);let t=x.phase===`cracked`;f0(`end-title`).textContent=e?`DECRYPTION STOPPED\xA0— BITCOIN IS SAFE`:t?`BITCOIN CRACKED`:`YOU GOT REKT`,f0(`end-sub`).textContent=e?`The quantum core is scrap. Humanity keeps its keys.`:t?`The Singularity finished decrypting. Drop machines faster to hold it back.`:`The machines overran your position, and the decryption rolls on.`,f0(`end-decrypt`).textContent=`${Math.floor(x.decrypt)}%`,f0(`end-kills`).textContent=x.kills,f0(`end-heads`).textContent=x.headshots,f0(`end-score`).textContent=x.score.toLocaleString(`en-US`),f0(`end-wave`).textContent=x.wave>s?`CORE`:`${x.wave} / ${s}`};let ce=f0(`sens`),le=()=>{ce.value=ng.sensitivity,f0(`sens-value`).textContent=`${ng.sensitivity.toFixed(2)}×`};ce.addEventListener(`input`,()=>{ng.setSensitivity(parseFloat(ce.value)),le()}),f0(`options`).addEventListener(`click`,e=>e.stopPropagation()),le();let ue=[...f0(`graphics`).querySelectorAll(`button`)],de=()=>{for(let e of ue)e.setAttribute(`aria-pressed`,String(e.dataset.graphics===ng.graphics))};f0(`graphics`).addEventListener(`click`,e=>{e.stopPropagation();let n=e.target.closest(`button`);n&&(n.blur(),n.dataset.graphics!==ng.graphics&&(ng.setGraphics(n.dataset.graphics),t.setQuality(ng.graphics),de()))}),de(),f0(`title`).addEventListener(`click`,()=>se());let fe=f0(`title`).querySelector(`.legal`);for(let e of[`click`,`contextmenu`,`selectstart`])fe.addEventListener(e,e=>e.stopPropagation());fe.addEventListener(`keydown`,e=>{e.code===`Enter`&&e.stopPropagation()}),d0(fe),f0(`pause`).addEventListener(`click`,()=>oe()),f0(`restart`).addEventListener(`click`,()=>se());let pe=()=>{x.reset(),E.setIntensity(0),ae(`title`)};f0(`quit`).addEventListener(`click`,e=>{e.stopPropagation(),ne?.isGuest?ne.leave(`You left the online game.`):pe()});let me=()=>re||=a(()=>import(`./session-CXBnV3Zo.js`).then(e=>ne=e.createSession({game:x,input:S,pad:O,touch:M,audio:T,music:E,hud:D,stats:N,setState:ae,play:oe,toTitle:pe,openProfile:_e,tick:e=>Ce(e),refreshPrompts:()=>hg(k,D)})),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(e=>{throw re=null,_g(`COULD NOT LOAD ONLINE PLAY`),e}),he=()=>{T.unlock(),me().then(e=>e.open()).catch(console.error)};f0(`online`).addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget.blur(),he()});let ge=()=>te||=a(()=>import(`./screen-CtT41yl7.js`).then(e=>ee=e.createProfileScreen({inRoom:()=>!!ne?.info.role,onTitle:()=>x.state===`title`,playing:()=>x.state===`playing`,onChange:()=>{ve(),ne?.profileChanged()}})),__vite__mapDeps([4,5,2,6,7,1,8]),import.meta.url).catch(e=>{throw te=null,_g(`COULD NOT LOAD THE PROFILE`),e});function _e(){T.unlock(),ge().then(e=>{x.state!==`playing`&&e.open()}).catch(console.error)}function ve(){let e=f0(`profile-btn`),t=!i();e.classList.toggle(`signed-out`,t),e.querySelector(`.pf-main`).textContent=t?`SIGN IN WITH PHANTOM`:`PROFILE`,e.querySelector(`.pf-sub`).hidden=!t}ve(),f0(`profile-btn`).addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget.blur(),_e()}),e.addEventListener(`mousedown`,()=>{T.unlock(),x.state===`playing`&&!S.locked&&S.lock()}),document.addEventListener(`pointerlockchange`,()=>{S.locked?P=!0:P&&(P=!1,M.active||I())}),addEventListener(`keydown`,e=>{e.code===`KeyM`&&!e.repeat&&j(),e.code!==`Escape`&&e.code!==`KeyP`||e.repeat||(x.state===`playing`?I():x.state===`paused`&&e.code===`KeyP`&&oe()),ne?.panelOpen||ee?.isOpen||(e.code===`Enter`&&x.state===`title`&&se(),e.code===`KeyO`&&!e.repeat&&x.state===`title`&&(e.preventDefault(),he()),e.code===`KeyP`&&!e.repeat&&x.state===`title`&&(e.preventDefault(),_e()))}),document.addEventListener(`visibilitychange`,()=>{document.hidden?((P||M.active||O.connected)&&I(),T.suspend()):T.resume()});for(let e of[`pointerdown`,`pointerup`,`touchend`,`keydown`,`click`])addEventListener(e,()=>T.unlock(),!0);matchMedia(`(orientation: portrait)`).addEventListener(`change`,e=>{e.matches&&M.active&&!document.body.classList.contains(`rotate-ok`)&&I()}),addEventListener(`resize`,()=>t.resize()),O.onConnection=e=>{A(),_g(e?`Controller connected`:`Controller disconnected`),e||I()};let ye=()=>{if(!O.pressed.size)return;let e=e=>O.pressed.has(e);T.unlock(!0);let t=x.state;if(e(rg.VIEW)&&j(),ee?.isOpen)ee.padMenu(O.pressed);else if(ne?.panelOpen)ne.padMenu(O.pressed);else if(t===`title`&&e(rg.X))_e();else if(t===`title`&&e(rg.Y))he();else if(t===`title`)(e(rg.A)||e(rg.MENU))&&se(!1);else if(t===`playing`)e(rg.MENU)&&I();else if(t===`paused`){(e(rg.A)||e(rg.MENU))&&oe(!1);let t=+!!e(rg.RIGHT)-!!e(rg.LEFT);t&&(ng.setSensitivity(ng.sensitivity+t*.1),le())}else e(rg.A)&&performance.now()-F>700&&se(!1)},be=ug(),xe={x:0,z:0,yaw:0},Se=0,Ce=(e,n=0)=>{O.poll(e),ye();let r=x.state,i=!!ne?.live;if(r!==`paused`||i){if(Se+=e,r===`playing`||r===`paused`&&i){let i=r===`playing`?S.command(e):be;ne?.isGuest?ne.play(e,i):x.update(e,x.player.alive?i:be),M.paint(x.player.sprinting||x.player.sprintLock),D.update(x,e),n&&t.adapt(n)}else if(r===`title`){d.position.set(Math.sin(Se*.07)*6,3.2,31),d.lookAt(0,4,0);for(let e of x.teammates)e.model.root.position.copy(e.pos)}_.update(Se,d),_.quantum.setRecovered(x.decrypt),x.core.update(e,Se,v,d.position),w.update(x.teammates,x.enemies,_.collision),v.update(e,d.position);let a=x.player;xe.x=a.pos.x,xe.z=a.pos.z,xe.yaw=a.yaw,T.update(e,xe,x.core.pos,x.core.alive)}ne?.afterTick(e),S.endFrame()},we=c0(x,{deploy:se,params:p0,input:S,tick:Ce,music:E,pipeline:t,online:()=>ne}),Te=new uc,Ee=!1,De=e=>{Te.update(e);let n=Te.getDelta();Ce(wf(n,0,.05),p0.has(`shot`)?0:n);let r=x.state;r===`title`&&Ee||(t.render(Se,r===`playing`||r===`paused`),Ee=!0)};f0(`loading`).remove(),A(),ae(`title`),f0(`title`).style.setProperty(`--art`,`url("${new URL(`./assets/keyart.jpg`,location.href).href}")`),we.start(),(m0||o())&&ge().then(e=>e.resumePhantom(m0)).catch(console.error);try{sessionStorage.getItem(`bvs.stale.resume`)&&(sessionStorage.removeItem(r),_e())}catch{}l(),p0.get(`host`)===`1`?me().then(e=>e.host()).catch(console.error):p0.get(`join`)&&me().then(e=>e.join(p0.get(`join`))).catch(console.error),t.renderer.setAnimationLoop(De)}g0().catch(e=>{console.error(e);let t=document.getElementById(`loading`);t&&(t.textContent=`Failed to start: ${e.message}`)});export{ug as a,dm as c,_p as d,Ef as f,_g as i,jp as l,U as m,i1 as n,rg as o,X as p,J_ as r,Pm as s,Y_ as t,Sp as u};
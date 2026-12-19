(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,L=35840,R=35841,z=35842,B=35843,ee=36196,V=37492,te=37496,H=37488,ne=37489,re=37490,ie=37491,ae=37808,oe=37809,se=37810,ce=37811,le=37812,ue=37813,de=37814,fe=37815,pe=37816,me=37817,he=37818,ge=37819,_e=37820,ve=37821,ye=36492,be=36494,xe=36495,Se=36283,Ce=36284,we=36285,Te=36286,Ee=2201,U=2202,et=2300,tt=2301,nt=2302,W=2303,rt=2400,it=2401,at=2402,ot=2500,st=2501,ct=3200,lt=`srgb`,ut=`srgb-linear`,dt=`linear`,ft=`srgb`,pt=7680,mt=35044,ht=35048,gt=2e3;function _t(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bt(){let e=yt(`canvas`);return e.style.display=`block`,e}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function wt(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,G(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:cn,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new q,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:ut,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ut]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=yt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new q,or=class e extends tn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=sn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new q,mr=new fr,hr=new q(0,0,0),gr=new q(1,1,1),_r=new q,vr=new q,yr=new q,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new q,Er=new gn,ei=new fr,ti=new q,ni=new q,ri=new q,ii=new gn,ai=new q(1,0,0),oi=new q(0,1,0),si=new q(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Sr,r=new gn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(wt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):wt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new q(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=ln(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=gi[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Cn.workingToColorSpace(bi.copy(this),e),Math.round(cn(bi.r*255,0,255))*65536+Math.round(cn(bi.g*255,0,255))*256+Math.round(cn(bi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=lt){Cn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=un(_i.h,vi.h,t),r=un(_i.s,vi.s,t),i=un(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new J;J.NAMES=gi;var xi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new q,wi=new q,Ti=new q,Ei=new q,ea=new q,ta=new q,na=new q,ra=new q,ia=new q,aa=new q,oa=new sr,sa=new sr,ca=new sr,la=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new q,new q,new q,new q,new q,new q,new q,new q],fa=new q,pa=new ua,ma=new q,ha=new q,ga=new q,_a=new q,va=new q,ya=new q,ba=new q,xa=new q,Sa=new q,Ca=new q;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ea(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=cn(e,-65504,65504),Ta.floatView[0]=e;let t=Ta.uint32View[0],n=t>>23&511;return Ta.baseTable[n]+((t&8388607)>>Ta.shiftTable[n])}function eo(e){let t=e>>10;return Ta.uint32View[0]=Ta.mantissaTable[Ta.offsetTable[t]+(e&1023)]+Ta.exponentTable[t],Ta.floatView[0]}var to=class{static toHalfFloat(e){return Ea(e)}static fromHalfFloat(e){return eo(e)}},no=new q,ro=new K,io=0,ao=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint8Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new ua,uo=new q,fo=new q,po=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new fr,go=new fi,_o=new q,vo=new ua,yo=new ua,bo=new q,xo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_t(e)?co:so)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bo),bo.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(vo.min,yo.min),vo.expandByPoint(bo),bo.addVectors(vo.max,yo.max),vo.expandByPoint(bo)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Co(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wo=new q,To=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix4(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyNormalMatrix(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.transformDirection(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){St(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){St(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},Eo=new q,es=new q,ts=new yn,ns=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eo.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint(Eo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},os,ss=new q,cs=new q,ls=new q,us=new K,ds=new K,fs=new fr,ps=new q,ms=new q,hs=new q,gs=new K,_s=new K,vs=new K,ys=class extends fi{constructor(e=new as){if(super(),this.isSprite=!0,this.type=`Sprite`,os===void 0){os=new xo;let e=new So(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);os.setIndex([0,1,2,0,2,3]),os.setAttribute(`position`,new To(e,3,0,!1)),os.setAttribute(`uv`,new To(e,2,3,!1))}this.geometry=os,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),cs.setFromMatrixScale(this.matrixWorld),fs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;bs(ps.set(-.5,-.5,0),ls,a,cs,r,i),bs(ms.set(.5,-.5,0),ls,a,cs,r,i),bs(hs.set(.5,.5,0),ls,a,cs,r,i),gs.set(0,0),_s.set(1,0),vs.set(1,1);let o=e.ray.intersectTriangle(ps,ms,hs,!1,ss);if(o===null&&(bs(ms.set(-.5,.5,0),ls,a,cs,r,i),_s.set(0,1),(o=e.ray.intersectTriangle(ps,hs,ms,!1,ss))===null))return;let s=e.ray.origin.distanceTo(ss);s<e.near||s>e.far||t.push({distance:s,point:ss.clone(),uv:la.getInterpolation(ss,ps,ms,hs,gs,_s,vs,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function bs(e,t,n,r,i,a){us.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ds.copy(us):(ds.x=a*us.x-i*us.y,ds.y=i*us.x+a*us.y),e.copy(t),e.x+=ds.x,e.y+=ds.y,e.applyMatrix4(fs)}var xs=new q,Ss=new q,Cs=new q,ws=new q,Ts=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ss.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=ws.dot(this.direction),s=-ws.dot(Cs),c=ws.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ss).addScaledVector(Cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),r=xs.dot(xs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,ee=j-P*N,V=M-F*N,te=ee*B-V*z,H=L*V-R*ee,ne=z*R-B*L;if(r){if(te<0||H<0||ne<0)return null}else if((te<0||H<0||ne<0)&&(te>0||H>0||ne>0))return null;let re=te+H+ne;if(re===0)return null;let ie=I*(te*D+H*A+ne*N);return(re>0?ie<0:ie>0)?null:this.at(ie/re,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ec=new fr,tc=new Ts,nc=new po,rc=new q,ic=new q,ac=new q,oc=new q,sc=new q,cc=new q,lc=new q,uc=new q,dc=class extends fi{constructor(e=new xo,t=new Es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){cc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sc.fromBufferAttribute(s,e),a?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(t),r))}t.add(cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(i),tc.copy(e.ray).recast(e.near),nc.containsPoint(tc.origin)===!1&&(tc.intersectSphere(nc,rc)===null||tc.origin.distanceToSquared(rc)>(e.far-e.near)**2)||(ec.copy(i).invert(),tc.copy(e.ray).applyMatrix4(ec),(n.boundingBox===null||tc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}function pc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ic),e.getVertexPosition(c,ac),e.getVertexPosition(l,oc);let u=fc(e,t,n,r,ic,ac,oc,lc);if(u){let e=new q;la.getBarycoord(lc,ic,ac,oc,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};la.getNormal(ic,ac,oc,t.normal),u.face=t,u.barycoord=e}return u}var mc=new sr,hc=new sr,gc=new sr,_c=new sr,vc=new fr,yc=new q,bc=new po,xc=new fr,Sc=new Ts,Cc=class extends dc{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new fr,this.bindMatrixInverse=new fr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new po),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(r),e.ray.intersectsSphere(bc)!==!1&&(xc.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(xc),this.boundingBox===null||Sc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Sc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():G(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hc.fromBufferAttribute(r.attributes.skinIndex,e),gc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(mc.copy(t),t.set(0,0,0,0)):(mc.set(t.x,t.y,t.z,1),t.set(0,0,0)),mc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=gc.getComponent(e);if(r!==0){let i=hc.getComponent(e);vc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(_c.copy(mc).applyMatrix4(vc),r)}}return t.isVector4&&(t.w=mc.w),t.applyMatrix4(this.bindMatrixInverse)}},wc=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Tc=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ec=new fr,el=new fr,tl=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){G(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:el;Ec.multiplyMatrices(i,t[r]),Ec.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(G(`Skeleton: No bone found with UUID:`,r),i=new wc),this.bones.push(i),this.boneInverses.push(new fr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},nl=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rl=new fr,il=new fr,al=[],ol=new ua,sl=new fr,cl=new dc,ll=new po,ul=class extends dc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ol.copy(e.boundingBox).applyMatrix4(rl),this.boundingBox.union(ol)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ll.copy(e.boundingSphere).applyMatrix4(rl),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(n),e.ray.intersectsSphere(ll)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rl),il.multiplyMatrices(n,rl),cl.matrixWorld=il,cl.raycast(e,al);for(let e=0,n=al.length;e<n;e++){let n=al[e];n.instanceId=i,n.object=this,t.push(n)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dl=new po,fl=new K(.5,.5),pl=new q,ml=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dl)}intersectsSprite(e){return dl.center.set(0,0,0),dl.radius=.7071067811865476+fl.distanceTo(e.center),dl.applyMatrix4(e.matrixWorld),this.intersectsSphere(dl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hl=new fr,gl=class e{constructor(){this.coordinateSystem=gt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ml),n[e].setFromProjectionMatrix(hl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ml),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_l=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new q,yl=new q,bl=new fr,xl=new Ts,Sl=new po,Cl=new q,wl=new q,Tl=class extends fi{constructor(e=new xo,t=new _l){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vl.fromBufferAttribute(t,e-1),yl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vl.distanceTo(yl);e.setAttribute(`lineDistance`,new Y(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=El(this,e,xl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=El(this,e,xl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=El(this,e,xl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=El(this,e,xl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function El(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vl.fromBufferAttribute(s,i),yl.fromBufferAttribute(s,a),n.distanceSqToSegment(vl,yl,Cl,wl)>r)return;Cl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cl);if(!(c<t.near||c>t.far))return{distance:c,point:wl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var eu=new q,tu=new q,nu=class extends Tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)eu.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+eu.distanceTo(tu);e.setAttribute(`lineDistance`,new Y(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ru=class extends Tl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},iu=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},au=new fr,ou=new Ts,su=new po,cu=new q,lu=class extends fi{constructor(e=new xo,t=new iu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(r),su.radius+=i,e.ray.intersectsSphere(su)===!1)return;au.copy(r).invert(),ou.copy(e.ray).applyMatrix4(au);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);cu.fromBufferAttribute(l,n),uu(cu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)cu.fromBufferAttribute(l,a),uu(cu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=ou.distanceSqToPoint(e);if(s<n){let n=new q;ou.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var du=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pu=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mu=class extends pu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hu=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gu=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_u=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vu=class e extends _u{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yu=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bu=class e extends yu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Su=class extends xu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cu=class extends Su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tu=new q,Eu=new q,ed=new wu,td=new wu,nd=new wu,rd=class extends xu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Eu.subVectors(r[0],r[1]).add(r[0]),c=Eu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Tu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Tu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ed.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),td.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ed.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),td.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ed.calc(s),td.calc(s),nd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ad(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function od(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var sd=class extends xu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(od(e,r.x,i.x,a.x,o.x),od(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cd=class extends xu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(od(e,r.x,i.x,a.x,o.x),od(e,r.y,i.y,a.y,o.y),od(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ld=class extends xu{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends xu{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends xu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ad(e,r.x,i.x,a.x),ad(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fd=class extends xu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ad(e,r.x,i.x,a.x),ad(e,r.y,i.y,a.y),ad(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class extends xu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(id(o,s.x,c.x,l.x,u.x),id(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},md=Object.freeze({__proto__:null,ArcCurve:Cu,CatmullRomCurve3:rd,CubicBezierCurve:sd,CubicBezierCurve3:cd,EllipseCurve:Su,LineCurve:ld,LineCurve3:ud,QuadraticBezierCurve:dd,QuadraticBezierCurve3:fd,SplineCurve:pd}),hd=class extends xu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new md[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new md[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gd=class extends hd{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ld(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dd(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sd(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Su(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_d=class extends gd{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gd().fromJSON(n))}return this}};function vd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Ed(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xd(a,o,n,s,c,l,0),o}function yd(e,t,n,r,i){let a;if(i===wf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xf(i/r|0,e[i],e[i+1],a);return a&&pf(a,a.next)&&(Sf(a),a=a.next),a}function bd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pf(n,n.next)||ff(n.prev,n,n.next)===0)){if(Sf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&af(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cd(e,r,i,a):Sd(e))t.push(c.i,e.i,l.i),Sf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wd(bd(e),t),xd(e,t,n,r,i,a,2)):o===2&&Td(e,t,n,r,i,a):xd(bd(e),t,n,r,i,a,1);break}}}function Sd(e){let t=e.prev,n=e,r=e.next;if(ff(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&uf(i,s,a,c,o,l,m.x,m.y)&&ff(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ff(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=sf(p,m,t,n,r),v=sf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uf(s,u,c,d,l,f,y.x,y.y)&&ff(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uf(s,u,c,d,l,f,b.x,b.y)&&ff(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uf(s,u,c,d,l,f,y.x,y.y)&&ff(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uf(s,u,c,d,l,f,b.x,b.y)&&ff(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pf(r,i)&&mf(r,n,n.next,i)&&vf(r,i)&&vf(i,r)&&(t.push(r.i,n.i,i.i),Sf(n),Sf(n.next),n=e=i),n=n.next}while(n!==e);return bd(n)}function Td(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&df(o,e)){let s=bf(o,e);o=bd(o,o.next),s=bd(s,s.next),xd(o,t,n,r,i,a,0),xd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ed(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cf(o))}i.sort(ef);for(let e=0;e<i.length;e++)n=tf(i[e],n);return n}function ef(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tf(e,t){let n=nf(e,t);if(!n)return t;let r=bf(n,e);return bd(r,r.next),bd(n,n.next)}function nf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pf(e,n))return n;do{if(pf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function rf(e,t){return ff(e.prev,e,t.prev)<0&&ff(t.next,e,e.next)<0}function af(e,t,n,r){let i=e;do i.z===0&&(i.z=sf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,of(i)}function of(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function sf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function uf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lf(e,t,n,r,i,a,o,s)}function df(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_f(e,t)&&(vf(e,t)&&vf(t,e)&&yf(e,t)&&(ff(e.prev,e,t.prev)||ff(e,t.prev,t))||pf(e,t)&&ff(e.prev,e,e.next)>0&&ff(t.prev,t,t.next)>0)}function ff(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pf(e,t){return e.x===t.x&&e.y===t.y}function mf(e,t,n,r){let i=gf(ff(e,t,n)),a=gf(ff(e,t,r)),o=gf(ff(n,r,e)),s=gf(ff(n,r,t));return!!(i!==a&&o!==s||i===0&&hf(e,n,t)||a===0&&hf(e,r,t)||o===0&&hf(n,e,r)||s===0&&hf(n,t,r))}function hf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gf(e){return e>0?1:e<0?-1:0}function _f(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vf(e,t){return ff(e.prev,e,e.next)<0?ff(e,t,e.next)>=0&&ff(e,e.prev,t)>=0:ff(e,t,e.prev)<0||ff(e,e.next,t)<0}function yf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function bf(e,t){let n=Cf(e.i,e.x,e.y),r=Cf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xf(e,t,n,r){let i=Cf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Sf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Tf=class{static triangulate(e,t,n=2){return vd(e,t,n)}},Ef=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ep(e),tp(n,e);let a=e.length;t.forEach(ep);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,tp(n,t[e]);let o=Tf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ep(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var np=class e extends xo{constructor(e=new _d([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ef.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ef.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||wt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Ef.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);z(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);z(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Ef.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),z(x.x,x.y,x.z)):z(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),z(x.x,x.y,x.z)):z(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);z(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?z(i.x,i.y+g[s-1].y,g[s-1].x+n):z(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];B(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];B(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ee(t+r+n,t+i+n,t+i+a,t+r+a)}}}function z(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);te(o[0]),te(o[1]),te(o[2])}function ee(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);te(s[0]),te(s[1]),te(s[3]),te(s[1]),te(s[2]),te(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function te(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ip(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new md[i.type]().fromJSON(i)),new e(r,t.options)}},rp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function ip(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ap=class e extends yu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},op=class e extends yu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sp=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cp=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lp=class e extends xo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function up(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fp(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dp(e){let t={};for(let n=0;n<e.length;n++){let r=up(e[n]);for(let e in r)t[e]=r[e]}return t}function fp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var hp={clone:up,merge:dp},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vp=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=up(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yp=class extends vp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bp=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xp=class extends bp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Sp=class extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wp=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function em(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function tm(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function nm(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var rm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},im=class extends rm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rt,endingEnd:rt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case it:i=e,o=2*t-n;break;case at:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case it:a=e,s=2*n-t;break;case at:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},am=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},om=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sm=class extends rm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=um(n,t,g,y,r);i[p]=cm(x,o,_,b,m)}return i}};function cm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function um(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var dm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tp(t,this.TimeBufferType),this.values=Tp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tp(e.times,Array),values:Tp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Array),outTangents:Tp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case et:t=this.InterpolantFactoryMethodDiscrete;break;case tt:t=this.InterpolantFactoryMethodLinear;break;case nt:t=this.InterpolantFactoryMethodSmooth;break;case W:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return et;case this.InterpolantFactoryMethodLinear:return tt;case this.InterpolantFactoryMethodSmooth:return nt;case this.InterpolantFactoryMethodBezier:return W}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ep(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ep(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(wt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){wt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){wt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){wt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}dm.prototype.ValueTypeName=``,dm.prototype.TimeBufferType=Float32Array,dm.prototype.ValueBufferType=Float32Array,dm.prototype.DefaultInterpolation=tt;var mm=class extends dm{constructor(e,t,n){super(e,t,n)}};mm.prototype.ValueTypeName=`bool`,mm.prototype.ValueBufferType=Array,mm.prototype.DefaultInterpolation=et,mm.prototype.InterpolantFactoryMethodLinear=void 0,mm.prototype.InterpolantFactoryMethodSmooth=void 0;var hm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`color`;var gm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};gm.prototype.ValueTypeName=`number`;var _m=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}};vm.prototype.ValueTypeName=`quaternion`,vm.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends dm{constructor(e,t,n){super(e,t,n)}};ym.prototype.ValueTypeName=`string`,ym.prototype.ValueBufferType=Array,ym.prototype.DefaultInterpolation=et,ym.prototype.InterpolantFactoryMethodLinear=void 0,ym.prototype.InterpolantFactoryMethodSmooth=void 0;var bm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`vector`;var xm=class{constructor(e=``,t=-1,n=[],r=ot){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Cm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(dm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=em(o);o=tm(o,1,c),s=tm(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new gm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sm(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return gm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return bm;case`color`:return hm;case`quaternion`:return vm;case`bool`:case`boolean`:return mm;case`string`:return ym}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Cm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Sm(e.type),n;if(e.times===void 0){let t=[],n=[];nm(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Float32Array),outTangents:Tp(e.settings.outTangents,Float32Array)}),n}var wm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Em=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},eh=class{constructor(e){this.manager=e===void 0?Em:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var th={},nh=class extends Error{constructor(e,t){super(e),this.response=t}},rh=class extends eh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=wm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(th[e]!==void 0){th[e].push({onLoad:t,onProgress:n,onError:r});return}th[e]=[],th[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&G(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=th[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new nh(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{wm.add(`file:${e}`,t);let n=th[e];delete th[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=th[e];if(n===void 0)throw this.manager.itemError(e),t;delete th[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ih=new WeakMap,ah=class extends eh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ih.get(a);e===void 0&&(e=[],ih.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=ih.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ih.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wm.remove(`image:${e}`);let n=ih.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ih.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},oh=class extends eh{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Tc,o=new rh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?wt(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Tc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?n:t.wrapS,e.wrapT=t.wrapT===void 0?n:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},sh=class extends eh{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ch=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lh=class extends ch{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uh=new fr,dh=new q,fh=new q,ph=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mh=new q,hh=new gn,gh=new q,_h=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=gt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mh,hh,gh),gh.x===1&&gh.y===1&&gh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,hh,gh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mh,hh,gh),gh.x===1&&gh.y===1&&gh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,hh,gh.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vh=new q,yh=new K,bh=new K,xh=class extends _h{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vh.x,vh.y).multiplyScalar(-e/vh.z),vh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vh.x,vh.y).multiplyScalar(-e/vh.z)}getViewSize(e,t){return this.getViewBounds(e,yh,bh),t.subVectors(bh,yh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sh=class extends ph{constructor(){super(new xh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ch=class extends ch{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wh=class extends ph{constructor(){super(new xh(90,1,.5,500)),this.isPointLightShadow=!0}},Th=class extends ch{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Eh=class extends _h{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eg=class extends ph{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tg=class extends ch{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new eg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ng=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rg=new WeakMap,ig=class extends eh{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&G(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&G(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{rg.has(a)===!0?(r&&r(rg.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return wm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),rg.set(s,t),wm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});wm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ag=-90,og=1,sg=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xh(ag,og,e,t);r.layers=this.layers,this.add(r);let i=new xh(ag,og,e,t);i.layers=this.layers,this.add(i);let a=new xh(ag,og,e,t);a.layers=this.layers,this.add(a);let o=new xh(ag,og,e,t);o.layers=this.layers,this.add(o);let s=new xh(ag,og,e,t);s.layers=this.layers,this.add(s);let c=new xh(ag,og,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cg=class extends xh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lg=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){gn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},ug=RegExp(`[\\[\\]\\.:\\/]`,`g`),dg=`[^\\[\\]\\.:\\/]`,fg=`((?:WC+[\\/:])*)`.replace(`WC`,dg),pg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dg),mg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dg),hg=RegExp(`^`+fg+`([^\\[\\]:\\/]+)?`+pg+mg+`$`),gg=[`material`,`materials`,`bones`,`map`],_g=class{constructor(e,t,n){let r=n||vg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ug,``)}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){wt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){wt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){wt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){wt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){wt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){wt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vg.Composite=_g,vg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vg.prototype.GetterByBindingType=[vg.prototype._getValue_direct,vg.prototype._getValue_array,vg.prototype._getValue_arrayElement,vg.prototype._getValue_toArray],vg.prototype.SetterByBindingTypeAndVersioning=[[vg.prototype._setValue_direct,vg.prototype._setValue_direct_setNeedsUpdate,vg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_array,vg.prototype._setValue_array_setNeedsUpdate,vg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_arrayElement,vg.prototype._setValue_arrayElement_setNeedsUpdate,vg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_fromArray,vg.prototype._setValue_fromArray_setNeedsUpdate,vg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yg=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:rt,endingEnd:rt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ee,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case st:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case ot:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===U;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=it,r.endingEnd=it):(r.endingStart=e?this.zeroSlopeAtStart?it:rt:at,r.endingEnd=t?this.zeroSlopeAtEnd?it:rt:at)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},bg=new Float32Array(1),xg=class extends tn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new lg(vg.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new am(new Float32Array(2),new Float32Array(2),1,bg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?xm.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?ot:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new yg(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?xm.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Sg(e,t,n,r){let i=Cg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:case B:return Math.max(e,16)*Math.max(t,8)/4;case L:case z:return Math.max(e,8)*Math.max(t,8)/2;case ee:case V:case H:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case re:case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _e:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ye:case be:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*8;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function wg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Eg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},e_={basic:{uniforms:dp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Eg.meshbasic_vert,fragmentShader:Eg.meshbasic_frag},lambert:{uniforms:dp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Eg.meshlambert_vert,fragmentShader:Eg.meshlambert_frag},phong:{uniforms:dp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Eg.meshphong_vert,fragmentShader:Eg.meshphong_frag},standard:{uniforms:dp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Eg.meshphysical_vert,fragmentShader:Eg.meshphysical_frag},toon:{uniforms:dp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Eg.meshtoon_vert,fragmentShader:Eg.meshtoon_frag},matcap:{uniforms:dp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Eg.meshmatcap_vert,fragmentShader:Eg.meshmatcap_frag},points:{uniforms:dp([X.points,X.fog]),vertexShader:Eg.points_vert,fragmentShader:Eg.points_frag},dashed:{uniforms:dp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Eg.linedashed_vert,fragmentShader:Eg.linedashed_frag},depth:{uniforms:dp([X.common,X.displacementmap]),vertexShader:Eg.depth_vert,fragmentShader:Eg.depth_frag},normal:{uniforms:dp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Eg.meshnormal_vert,fragmentShader:Eg.meshnormal_frag},sprite:{uniforms:dp([X.sprite,X.fog]),vertexShader:Eg.sprite_vert,fragmentShader:Eg.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Eg.background_vert,fragmentShader:Eg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:Eg.backgroundCube_vert,fragmentShader:Eg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Eg.cube_vert,fragmentShader:Eg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Eg.equirect_vert,fragmentShader:Eg.equirect_frag},distance:{uniforms:dp([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Eg.distance_vert,fragmentShader:Eg.distance_frag},shadow:{uniforms:dp([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Eg.shadow_vert,fragmentShader:Eg.shadow_frag}};e_.physical={uniforms:dp([e_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:Eg.meshphysical_vert,fragmentShader:Eg.meshphysical_frag};var t_={r:0,b:0,g:0},n_=new fr,r_=new yn;r_.set(-1,0,0,0,1,0,0,0,1);function i_(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(t_,mp(e)),n.buffers.color.setClear(t_.r,t_.g,t_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new dc(new gu(1,1,1),new vp({name:`BackgroundCubeMaterial`,uniforms:up(e_.backgroundCube.uniforms),vertexShader:e_.backgroundCube.vertexShader,fragmentShader:e_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(r_),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ft,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dc(new sp(2,2),new vp({name:`BackgroundMaterial`,uniforms:up(e_.background.uniforms),vertexShader:e_.background.vertexShader,fragmentShader:e_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ft,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function a_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function o_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function s_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function c_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var l_=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new du(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gu(5,5,5),i=new vp({name:`CubemapFromEquirect`,uniforms:up(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new sg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},u_=256,d_=3,f_=20,p_=256,m_=16,h_=3,g_=new q,__=new J,v_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sg(1,10,null),this._boxMesh=new dc(new gu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=g_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(__));let h=new sg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u_,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?u_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=y_(e,!1,!1),n=Math.log2(e)-d_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=y_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=T_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=S_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/m_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-h_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(p_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function y_(e,t,n){return new l_(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ut,depthBuffer:n})}function b_(e,t,n){return new vp({name:e,uniforms:t,vertexShader:Eg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function x_(){return b_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p_}u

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
	`)}function S_(){return b_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m_}},`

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
	`)}function C_(){return b_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function w_(){return b_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function T_(){return b_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new l_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new v_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new v_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function e1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function t1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?co:so)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function n1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function r1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:wt(`WebGLInfo: Unknown draw mode:`,r)}}}}function i1(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new K(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function a1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var o1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function s1(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new yp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dc(u,d),p=new Eh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=o1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var c1=new or,l1=new pu(1,1),u1=new mu(1),d1=new ur,f1=new dr,p1=new du,m1=[],h1=[],g1=new Float32Array(16),_1=new Float32Array(9),v1=new Float32Array(4);function y1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=m1[i];if(a===void 0&&(a=new Float32Array(i),m1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function b1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function x1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function S1(e,t){let n=h1[t];n===void 0&&(n=new Int32Array(t),h1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function C1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2fv(this.addr,t),x1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(b1(n,t))return;e.uniform3fv(this.addr,t),x1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4fv(this.addr,t),x1(n,t)}}function e0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;v1.set(r),e.uniformMatrix2fv(this.addr,!1,v1),x1(n,r)}}function t0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;_1.set(r),e.uniformMatrix3fv(this.addr,!1,_1),x1(n,r)}}function n0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;g1.set(r),e.uniformMatrix4fv(this.addr,!1,g1),x1(n,r)}}function r0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2iv(this.addr,t),x1(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b1(n,t))return;e.uniform3iv(this.addr,t),x1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4iv(this.addr,t),x1(n,t)}}function s0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2uiv(this.addr,t),x1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b1(n,t))return;e.uniform3uiv(this.addr,t),x1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4uiv(this.addr,t),x1(n,t)}}function d0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?d0(l1):c1,n.setTexture2D(t||a,i)}function p0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||f1,i)}function m0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?d0(u1):p1,n.setTextureCube(t||a,i)}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||d1,i)}function g0(e){switch(e){case 5126:return C1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return r0;case 35667:case 35671:return i0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return s0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}function _0(e,t){e.uniform1fv(this.addr,t)}function v0(e,t){let n=y1(t,this.size,2);e.uniform2fv(this.addr,n)}function y0(e,t){let n=y1(t,this.size,3);e.uniform3fv(this.addr,n)}function b0(e,t){let n=y1(t,this.size,4);e.uniform4fv(this.addr,n)}function x0(e,t){let n=y1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S0(e,t){let n=y1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function C0(e,t){let n=y1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w0(e,t){e.uniform1iv(this.addr,t)}function T0(e,t){e.uniform2iv(this.addr,t)}function E0(e,t){e.uniform3iv(this.addr,t)}function ev(e,t){e.uniform4iv(this.addr,t)}function tv(e,t){e.uniform1uiv(this.addr,t)}function nv(e,t){e.uniform2uiv(this.addr,t)}function rv(e,t){e.uniform3uiv(this.addr,t)}function iv(e,t){e.uniform4uiv(this.addr,t)}function av(e,t,n){let r=this.cache,i=t.length,a=S1(n,i),o;b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?d0(l1):c1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ov(e,t,n){let r=this.cache,i=t.length,a=S1(n,i);b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||f1,a[e])}function sv(e,t,n){let r=this.cache,i=t.length,a=S1(n,i),o;b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?d0(u1):p1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cv(e,t,n){let r=this.cache,i=t.length,a=S1(n,i);b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||d1,a[e])}function lv(e){switch(e){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return b0;case 35674:return x0;case 35675:return S0;case 35676:return C0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return rv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return cv}}var uv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},dv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},fv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pv=/(\w+)(\])?(\[|\.)?/g;function mv(e,t){e.seq.push(t),e.map[t.id]=t}function hv(e,t,n){let r=e.name,i=r.length;for(pv.lastIndex=0;;){let a=pv.exec(r),o=pv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mv(n,l===void 0?new uv(s,e,t):new dv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fv(s),mv(n,e)),n=e}}}var gv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _v(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vv=37297,yv=0;function bv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xv=new yn;function Sv(e){Cn._getMatrix(xv,Cn.workingColorSpace,e);let t=`mat3( ${xv.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bv(e.getShaderSource(t),r)}return i}var wv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Tv=new q;function Ev(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ey(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ty(e){return e!==``}function ny(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ry(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ay(e){return e.replace(iy,oy)}function oy(e,t){let n=Eg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ay(n)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cy(e){return e.replace(sy,ly)}function ly(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var dy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fy={302:`ENVMAP_MODE_REFRACTION`},py={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function my(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:py[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ty).join(`
`),p=Ev(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(g+=`
`)):(h=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ty).join(`
`),g=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Eg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wv[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Eg.colorspace_pars_fragment,function(e,t){let n=Sv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(Tv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tv.x.toFixed(4)}, ${Tv.y.toFixed(4)}, ${Tv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ty).join(`
`)),o=ay(o),o=ny(o,n),o=ry(o,n),s=ay(s),s=ny(s,n),s=ry(s,n),o=cy(o),s=cy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_v(i,i.VERTEX_SHADER,v),x=_v(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cv(i,b,`vertex`),n=Cv(i,x,`fragment`);wt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gv(i,m),w=ey(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hy=0,gy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _y(e),t.set(e,n)),n}},_y=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function vy(e,t,n,r,i,a){let o=new Cr,s=new gy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=e_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,ee=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,te=!!i.displacementMap,H=!!i.emissiveMap,ne=!!i.metalnessMap,re=!!i.roughnessMap,ie=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ie&&!!i.anisotropyMap,pe=ae&&!!i.clearcoatMap,me=ae&&!!i.clearcoatNormalMap,he=ae&&!!i.clearcoatRoughnessMap,ge=oe&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=de&&!!i.transmissionMap,Te=de&&!!i.thicknessMap,Ee=!!i.gradientMap,U=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,W=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(W=e.toneMapping);let rt=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?rt.length-1:null,envMapSize:R?rt[0].width:null,aoMap:z,lightMap:B,bumpMap:ee,normalMap:V,displacementMap:te,emissiveMap:H,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:re,anisotropy:ie,anisotropyMap:fe,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:oe,diffuseRoughnessMap:ge,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:de,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:U,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:ee&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:re&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:U&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||ie),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||U),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:W,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=e_[t];n=hp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new my(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function by(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||by),r.length>1&&r.sort(t||xy),i.length>1&&i.sort(t||xy)}}}function Cy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sy,e.set(t,[i])):n>=r.length?(i=new Sy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ey=0;function e2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t2(e){let t=new wy,n=Ty(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ey++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n2(e){let t=new t2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n2(e),t.set(n,[a])):r>=i.length?(a=new n2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
}`,o2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],s2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],c2=new fr,l2=new q,u2=new q;function d2(e,t,n){let r=new ml,a=new K,o=new K,c=new sr,l=new Cp,u=new wp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new vp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:i2,fragmentShader:a2}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new xo;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){G(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new pu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new l_(a.x),p.map.depthTexture=new mu(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new pu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l2.setFromMatrixPosition(d.matrixWorld),e.position.copy(l2),u2.copy(e.position),u2.add(o2[t]),e.up.copy(s2[t]),e.lookAt(u2),e.updateMatrixWorld(),n.makeTranslation(-l2.x,-l2.y,-l2.z),c2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(c2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f2(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ee(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ee(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new sr().fromArray(F),R=new sr().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ee(e.DEPTH_TEST),r.setFunc(3),re(!1),ie(1),ee(e.CULL_FACE),ne(0);function ee(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(ee(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:wt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:wt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:wt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:wt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(te[n],te[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function re(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ie(t){t===0?V(e.CULL_FACE):(ee(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ae(t,n,i){t?(ee(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ee,disable:V,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):ee(e.CULL_FACE);let o=t.side===1;a&&(o=!o),re(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ae(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:ie,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ae,setScissorTest:function(t){t?ee(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p2(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):yt(`canvas`)}function O(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?dt:Cn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){z(e.target)}function R(e){B(e.target)}function z(e){e.removeEventListener(`dispose`,L),I(e),ee(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function B(e){e.removeEventListener(`dispose`,R),I(e),te(e)}function ee(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&V(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function V(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function te(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&z(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let H=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ie(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?pe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ae={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},oe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ae[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ae[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ae[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,oe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,oe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,se[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ne(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&V(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&s===c&&ue(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function fe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=le(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=xe(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ce(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&de(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Sg(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Sg(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Se(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Se(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function pe(t,n,r){if(n.image.length!==6)return;let i=le(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Cn.getPrimaries(Cn.workingColorSpace),s=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=xe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(ce(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Se(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function me(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ye(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ie(n.depthTexture,0):re(n.depthTexture,0);let s=a.__webglTexture,c=ye(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ge(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(n.__webglFramebuffer[0],t,0):ge(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),he(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),he(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(p.maxSamples,e.samples)}function be(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):wt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=H;return e>=p.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),H+=1,e},this.resetTextureUnits=function(){H=0},this.getTextureUnits=function(){return H},this.setTextureUnits=function(e){H=e},this.setTexture2D=re,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ie,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&me(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&be(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),he(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ce(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)me(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ce(s,i),me(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ce(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else me(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?B(t):z(t))}C.clear(),b.clear()}}function m2(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,_2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vp({vertexShader:h2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dc(new sp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v2=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new _2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new K,k=null,A=null,j=new xh;j.viewport=new sr;let M=new xh;M.viewport=new sr;let N=[j,M],P=new cg,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new pu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,P,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let V=null,te=new wg;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new xh,o.layers.enable(n),o.viewport=new sr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}V&&V(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){V=e},this.dispose=function(){}}},y2=new fr,b2=new yn;b2.set(-1,0,0,0,1,0,0,0,1);function x2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w2=null;function T2(){return w2===null&&(w2=new Tc(C2,16,16,A,_),w2.name=`DFG_LUT`,w2.minFilter=s,w2.magFilter=s,w2.wrapS=n,w2.wrapT=n,w2.generateMipmaps=!1,w2.needsUpdate=!0),w2}var E2=class{constructor(e={}){let{canvas:t=bt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,z=null,B=null,ee=null;this._outputColorSpace=lt;let V=0,te=0,H=null,ne=-1,re=null,ie=new sr,ae=new sr,oe=null,se=new J(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new sr(0,0,le,ue),he=new sr(0,0,le,ue),ge=!1,_e=new ml,ve=new gl,ye=!1,be=!1,xe=new fr,Se=new q,Ce=new sr,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return H===null?de:1}let U=n;function et(e,n){return t.getContext(e,n)}let tt,nt,W,rt,it,at,ot,st,ct,ut,dt,ft,pt,mt,ht,_t,vt,yt,xt,Ct,Tt,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,an,!1),t.addEventListener(`webglcontextrestored`,on,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),U===null){let t=`webgl2`;if((U=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),wt(`WebGLRenderer: `+e.message),e}function nn(){tt=new e1(U),tt.init(),Tt=new m2(U,tt),nt=new s_(U,tt,e,Tt),W=new f2(U,tt),nt.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),z=U.createFramebuffer(),B=U.createFramebuffer(),ee=U.createFramebuffer(),rt=new r1(U),it=new yy,at=new p2(U,tt,W,it,nt,Tt,rt),ot=new E_(I),st=new Tg(U),en=new a_(U,st),ct=new t1(U,st,rt,en),ut=new a1(U,ct,st,en,rt),yt=new i1(U,nt,at),ht=new c_(it),dt=new vy(I,ot,tt,nt,en,ht),ft=new x2(I,it),pt=new Cy,mt=new r2(tt),vt=new i_(I,ot,W,ut,x,s),_t=new d2(I,ut,nt),tn=new S2(U,rt,nt,W),xt=new o_(U,tt,rt),Ct=new n1(U,tt,rt),rt.programs=dt.programs,I.capabilities=nt,I.extensions=tt,I.properties=it,I.renderLists=pt,I.shadowMap=_t,I.state=W,I.info=rt}S!==1009&&(F=new s1(S,t.width,t.height,o,r,i));let rn=new v2(I,U);this.xr=rn,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){rn.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)wt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),W.viewport(ie.copy(me).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),W.scissor(ae.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){W.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(H!==null){let t=H.texture.format;e=C.has(t)}if(e){let e=H.texture.type,t=w.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferuiv(U.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,U.clearBufferiv(U.COLOR,0,E))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),vt.dispose(),pt.dispose(),mt.dispose(),at.dispose(),it.dispose(),ot.dispose(),ut.dispose(),ct.dispose(),en.dispose(),tn.dispose(),dt.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,dn),rn.removeEventListener(`sessionend`,fn),pn.stop()};function an(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),L=!0}function on(){St(`WebGLRenderer: Context Restored.`),L=!1;let e=rt.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;nn(),rt.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function sn(e){wt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cn(e){let t=e.target;t.removeEventListener(`dispose`,cn),function(e){(function(e){let t=it.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial&&dt.releaseShaderCache(e))})(e),it.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=st.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(tt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=it.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ln(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),ye===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),A=mt.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),R!==null&&R.updateLights(A.state.lightsArray),be=this.localClippingEnabled,(ye=ht.init(this.clippingPlanes,be))===!0&&ht.setGlobalState(this.clippingPlanes,t),R!==null&&_t.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ln(o,n,t,e),r.add(o)}else ln(i,n,t,e),r.add(i)}}),A=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=it.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let un=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new wg;pn.setAnimationLoop(function(e){un&&un(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){un=e,rn.setAnimationLoop(e),e===null?pn.stop():pn.start()},rn.addEventListener(`sessionstart`,dn),rn.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){wt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=F!==null&&(H===null||n)&&F.begin(I,H);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,H),A=mt.get(e,P.length),A.init(t),A.state.textureUnits=at.getTextureUnits(),P.push(A),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,gt,t.reversedDepth),be=this.localClippingEnabled,ye=ht.init(this.clippingPlanes,be),O=pt.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,I.sortObjects)}mn(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(fe,pe),(Te=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&vt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ht.beginShadows();let i=A.state.shadowsArray;if(_t.render(i,e,t),ye===!0&&ht.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)K(n,r,e,i[t]);Te&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(O,e,n,n.viewport)}}else r.length>0&&K(n,r,e,t),Te&&vt.render(e),hn(O,e,t)}H!==null&&te===0&&(at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),en.resetDefaultState(),ne=-1,re=null,P.pop(),P.length>0?(A=P[P.length-1],at.setTextureUnits(A.state.textureUnits),ye===!0&&ht.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=ut.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),ye===!0&&ht.setGlobalState(I.clippingPlanes,n),r&&W.viewport(ie.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function K(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=tt.has(`EXT_color_buffer_half_float`)||tt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(se),(ce=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),Te&&vt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),ye===!0&&ht.setGlobalState(I.clippingPlanes,r),gn(e,n,r),at.updateMultisampleRenderTarget(a),at.updateRenderTargetMipmap(a),tt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(at.updateMultisampleRenderTarget(a),at.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(se,ce),p!==void 0&&(r.viewport=p),I.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=we);let r=it.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=dt.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=it.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=it.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=we),at.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=H===null?I.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=it.get(r),y=A.state.lights;if(ye===!0&&(be===!0||e!==re)){let t=e===re&&r.id===ne;ht.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?bn(r,t,i,s,h):yn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(W.useProgram(S.program)&&(T=w=C=!0),r.id!==ne&&(ne=r.id,w=!0),C||re!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(U,`projectionMatrix`,e.projectionMatrix),E.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(U,Se.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&E.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(U,`sunShadowMap`,y.state.sunShadowMap,at),y.state.directionalShadowMap.length>0&&E.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,at),y.state.spotShadowMap.length>0&&E.setValue(U,`spotShadowMap`,y.state.spotShadowMap,at),y.state.pointShadowMap.length>0&&E.setValue(U,`pointShadowMap`,y.state.pointShadowMap,at)),i.isSkinnedMesh){E.setOptional(U,i,`bindMatrix`),E.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(U,`boneTexture`,e.boneTexture,at))}i.isBatchedMesh&&(E.setOptional(U,i,`batchingTexture`),E.setValue(U,`batchingTexture`,i._matricesTexture,at),E.setOptional(U,i,`batchingIdTexture`),E.setValue(U,`batchingIdTexture`,i._indirectTexture,at),E.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(U,`batchingColorTexture`,i._colorsTexture,at));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&yt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=T2()),w){if(E.setValue(U,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Tn(O,T),a&&r.fog===!0&&ft.refreshFogUniforms(O,a),ft.refreshMaterialUniforms(O,r,de,ue,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}gv.upload(U,xn(v),O,at)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gv.upload(U,xn(v),O,at),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(U,`center`,i.center),E.setValue(U,`modelViewMatrix`,i.modelViewMatrix),E.setValue(U,`normalMatrix`,i.normalMatrix),E.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,S),tn.bind(n,S)}}return S}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(e,t,n){let r=it.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),it.get(e.texture).__webglTexture=t,it.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=it.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){H=e,V=t,te=n;let r=null,i=!1,a=!1;if(e){let o=it.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),ne=-1;return}if(o.__webglFramebuffer===void 0)at.setupRenderTarget(e);else if(o.__hasExternalTextures)at.rebindTextures(e,it.get(e.texture).__webglTexture,it.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&it.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);at.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=it.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&at.useMultisampledRTT(e)===!1?it.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(me).multiplyScalar(de).floor(),ae.copy(he).multiplyScalar(de).floor(),oe=ge;if(n!==0&&(r=z),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),i){let r=it.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=it.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=it.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}ne=-1};function En(e){let t=it.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=it.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Tt.convert(c),Tt.convert(l),a)}finally{let e=H===null?null:it.get(H).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=it.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Tt.convert(l),Tt.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=H===null?null:it.get(H).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Et(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;at.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Tt.convert(t.format),_=Tt.convert(t.type),v;t.isData3DTexture?(at.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(at.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(at.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=it.get(e),r=it.get(t),h=it.get(n.__renderTarget),g=it.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||it.has(e)){let n=it.get(e),r=it.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,B),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){it.get(e).__webglFramebuffer===void 0&&at.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?at.setTextureCube(e,0):e.isData3DTexture?at.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?at.setTexture2DArray(e,0):at.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){V=0,te=0,H=null,W.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},e4={coin:`<circle cx="12" cy="12" r="9.5"/><path d="m12 5 5 7-5 7-5-7z" fill="currentColor"/>`,warrior:`<path d="M12 2 3 5v6q0 6 9 11 9-5 9-11V5zM12 5v13M7 8l5-2 5 2" />`,mage:`<path d="M3 21 14 10m-6 1 5 5M12 5l3 4 4 3 3-10zM5 2v6M2 5h6m11 11v5m-2.5-2.5h5"/>`,assassin:`<path d="m3 2 5 2 11 14-2 2L4 7zM21 2l-5 2-4 5 3 3 5-5zM4 14l6 6M7 17l-5 5m12-2 6-6m-3 3 5 5M9 13l-4 5 2 2 5-5"/>`,priest:`<path d="M10 2h4v5h6v4h-6v8l-2 3-2-3v-8H4V7h6z"/><path d="M7 3a8 8 0 0 0 0 13M17 3a8 8 0 0 1 0 13"/>`,bow:`<path d="M2 4q19-1 18 18L2 4ZM4 20 22 2m-6 0h6v6M3 16l1 4 4 1"/>`,fire:`<path d="M11 2c8 3 11 12 7 17-4 5-15 3-14-5 0-3 3-6 3-6 0 4 2 4 2 4s5-4 2-10zM13 13q-5 4-2 8 6-1 2-8"/>`,storm:`<path d="M14 1 4 14h7l-1 9 10-14h-7z"/>`,ice:`<path d="M12 1v22M3 7l18 10M3 17 21 7M9 3l3 3 3-3M3 11l4-2-1-4M3 13l4 2-1 4M9 21l3-3 3 3m6-8-4 2 1 4m3-8-4-2 1-4"/>`,back:`<path d="M20 12H3m8-8-8 8 8 8"/>`,turn:`<path d="M19 7c-3-4-16-3-17 3s10 7 15 6M14 13l4 3-4 4m6-16v5l-5-1"/>`,diamond:`<path d="m12 1 9 11-9 11-9-11zM12 6l4 6-4 6-4-6z" />`,solo:`<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-2c0-4 3-6 8-6s8 2 8 6v2z"/>`,party:`<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-3 3-5 7-5s7 2 7 5v2zM15 5a3 3 0 0 1 0 6m3 3q4 1 4 6h-3"/>`,swap:`<path d="M3 8h17l-4-4M21 16H4l4 4"/>`,gear:`<path d="m10 2-.7 2.5-2 .9-2.3-1-2 3.5 1.8 1.8v4.6L3 16.1l2 3.5 2.3-1 2 .9L10 22h4l.7-2.5 2-.9 2.3 1 2-3.5-1.8-1.8V9.7L21 8l-2-3.6-2.3 1-2-.9L14 2z"/><circle cx="12" cy="12" r="3.6"/>`,book:`<path d="M12 6c-2-2-5-3-10-2v15q5-1.5 10 1 5-2.5 10-1V4q-6-1-10 2v14M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1"/>`,bag:`<path d="M9 6V4q3-3 6 0v2M5 15V9q0-3 3-3h8q3 0 3 3v6M5 11l5 2h4l5-2M5 13q-4 0-3 7l3 1m14-8q4 0 3 7l-3 1M5 15v6h14v-6M11 12h2v4h-2z"/>`,sound:`<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>`,mute:`<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>`,close:`<path d="M5 5l14 14M5 19 19 5"/>`,mouse:`<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v8M5 10h14"/><path fill="currentColor" d="M6 9h5V3q-5 1-5 6"/>`,quest:`<path d="M12 1 22 12 12 23 2 12Z"/><path stroke="none" fill="currentColor" d="m12 5 2.2 5L18 12l-3.8 2L12 19l-2.2-5L6 12l3.8-2Z"/>`,pin:`<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 23Q3.5 15 3.5 10a8.5 8.5 0 0 1 17 0Q20.5 15 12 23M12 4l-4 6 4 5 4-5Z"/>`,slash:`<g transform="rotate(43 12 12)" fill="currentColor" stroke="none">
    <path d="m12 .2-2 3.9.57 10.3 1.43 1 1.43-1L14 4.1zM11.6 4.8l.4-2.3v11.8z" fill-rule="evenodd"/>
    <path d="m6 13.2 4.1 1.8 1.9 1 1.9-1 4.1-1.8-1.6 2.5-2.4.9-2 2-2-2-2.4-.9zM11.25 18.3l.75.9.75-.9v2.3l.65.7-1.4 2.3-1.4-2.3.65-.7z"/></g>
    <path fill="currentColor" stroke="none" d="M3 16Q2 8 14 2 3 5.6 3 16M9 21Q18 20 22 9 21.5 20 9 21M4.2 3l.66 2.2L7 6l-2.14.6L4 9l-.55-2.4L1 6l2.45-.8Z"/> `,nova:`<g fill="currentColor" stroke="none"><path fill-rule="evenodd" d="m12 0 2.15 8 5.75-3.9-3.9 5.75L24 12l-8 2.15 3.9 5.75-5.75-3.9L12 24l-2.15-8-5.75 3.9L8 14.15 0 12l8-2.15-3.9-5.75L9.85 8zm0 5.8L10.8 11l-4.3 1 4.3 1 1.2 5.2 1.2-5.2 4.3-1-4.3-1z"/></g><circle cx="12" cy="12" r="8.7" stroke-dasharray="3 1.56" stroke-width=".65"/>`,dodge:`<g fill="currentColor" stroke="none"><path d="m1 12 9-1-2 2zM3 15l6-.9-2.1 2.3zM0 18l5.5-.6-2 2zM4 9l8-1-2 2zM6 20l8.5-10-2.9-4L23 4l-4 11-2.8-3z"/><path d="m10.5 20 5.8-6.3 1.8 2.4z"/></g>`,chat:`<path d="M2 10q0-7 10-7t10 7-10 7H9l-5 4v-6q-2-1-2-5z"/><path d="M7 10h.2m4.8 0h.2m4.8 0h.2" stroke-width="2.6"/>`};function t4(e){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">`+e4[e]+`</svg>`}var n4=class e extends dc{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new J(8355711):new J(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ns,d=new q,f=new q,p=new q,m=new fr,h=new q(0,0,-1),g=new sr,v=new q,y=new q,b=new sr,x=new fr,S=new lr(a,o,{samples:l,type:_}),C=new vp({name:c.name===void 0?`unspecified`:c.name,uniforms:hp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};n4.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var r4=new Map;function i4(e,n=1,r=!1){let i=e+`/`+n+`/`+r;if(r4.has(i))return r4.get(i);let a=new sh().load(`./art/valley/`+e+`.webp`);return r||(a.colorSpace=lt),a.wrapS=a.wrapT=t,a.anisotropy=n>1?6:2,a.repeat.set(n,n),r4.set(i,a),a}function a4(){let e=i4(`lane`,39),t=i4(`lane-normal`,39,!0),n=i4(`lane-arm`,1,!0),r=i4(`floor`),i=i4(`path`),a=i4(`floor-normal`,1,!0),o=new bp({map:e,normalMap:t,vertexColors:!0,roughness:.94});return o.onBeforeCompile=e=>{Object.assign(e.uniforms,{meadow:{value:r},meadowN:{value:a},trail:{value:i},arm:{value:n}}),e.vertexShader=`attribute float paved; varying float vPaved;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPaved=paved;`),e.fragmentShader=`varying float vPaved; uniform sampler2D meadow, meadowN, trail, arm;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 pathUV=mat2(.89,.456,-.456,.89)*vMapUv*1.3;
        vec3 earth=texture2D(trail,pathUV).rgb;
        vec3 lawn=texture2D(meadow,vMapUv*.85).rgb;
        vec3 stone=texture2D(map,vMapUv).rgb;
        vec3 params=texture2D(arm,vMapUv).rgb;
        float roughnessSample=texture2D(trail,vMapUv*.37).r;
        float cobble=smoothstep(.08,.99,vPaved+(.085-earth.r)*1.84);
        float dry=smoothstep(.03,.9,vColor.g+(.18-lawn.g)*1.78);
        vec3 wild=mix(lawn*vec3(.61,.93,.54),earth*vec3(2.38,2.11,1.61),dry);
        stone*=vec3(1.18,1.11,1.031)*(.45+.55*params.r);
        float damp=smoothstep(.122,.285,roughnessSample+earth.r*.42);
        diffuseColor.rgb=mix(wild,stone,cobble)*vColor.r*(1.-.27*damp);
      `).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`
        float roughnessFactor=mix(.96,clamp(.22+params.g*.83-.28*damp,.33,.97),cobble);
      `).replace(`#include <normal_fragment_maps>`,`
        vec3 wall=texture2D(normalMap,vMapUv).xyz*2.-1.;
        vec3 blades=texture2D(meadowN,vMapUv*.85).xyz*2.-1.;
        normal=normalize(tbn*mix(vec3(blades.xy*.41,blades.z),vec3(wall.xy*1.03,wall.z),cobble));
      `)},o}function o4(e,t,n){let{sin:r,cos:i,abs:a}=Math,o=(e,t)=>.7*r(e*1.4+t*.54)+.44*i(e*4.3-t*1.14)+.17*i(e*10+t*.8),s=(e,t)=>Math.abs(r(t*.65+e*.071+r(e*.22)*.4))**.32,c=e=>14.9+hn.smoothstep(a(e),2.4,6.1)*(1.8+1.3*o(e,.12)+2.7*r(e*.17)+.9*r(e*.67)+Math.min(3.1,a(e)*.22));for(let l of[1,-1]){let u=new sp(126,1,252,52),d=u.attributes.position,f=u.attributes.uv,p=[];for(let e=0;e<d.count;e++){let t=d.getX(e),n=d.getY(e)+.5,u=-2+n*(l>0?c(t):c(t*.45+18)*.8)+.12*o(t,n*2),m=s(t,u),h=o(t,u*.2)+.7*m+.45*o(t*.31,u),g=hn.smoothstep(a(t),1.9,5.2),_=l>0?-56.2-4*n+(h+.005*t*t+3.1*i(.23*t)-2.4-1.6*n)*g:40+7*n+h;d.setXYZ(e,t,u,_),f.setXY(e,t*.142,u*.161);let v=.66+.4*m+.19*o(t*.37,u*.4),y=(n>.75||n<.3)&&i(t*.87)+r(t*.32+u*.94)>.6;p.push(v*(y?.46:1),v*(y?.61:1),v*(y?.36:1))}u.setAttribute(`color`,new Y(p,3)),u.computeVertexNormals();let m=new bp({map:i4(`cliff`),normalMap:i4(`cliff-normal`,1,!0),normalScale:new K(1.12,1.12),vertexColors:!0,side:2,roughness:.91});m.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float val=dot(diffuseColor.rgb,vec3(.35,.45,.2));
        diffuseColor.rgb=mix(vec3(1.12,1.14,1.21)*val,diffuseColor.rgb,.22);
      `)};let h=new dc(u,m);e.add(h);for(let e=0;e<165;e++){let e=t(-50,50),r=t(2.4,6.7);l>0&&a(e)<5||n(e,(l>0?c(e):c(e*.45+18)*.8)-3.4+r*.45,l>0?-65+.005*e*e+3.1*i(.23*e):48,r*.42,r,1,8952195,e)}}}var s4=`
  uniform mat4 textureMatrix;
  varying vec4 mirrorUv;
  varying vec3 worldPoint;
  void main(){
    mirrorUv=textureMatrix*vec4(position,1.);
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
  }`,c4=`
  uniform sampler2D tDiffuse;
  uniform sampler2D rippleMap;
  uniform float clock;
  uniform float reflection;
  uniform vec2 phase;
  varying vec4 mirrorUv;
  varying vec3 worldPoint;
  void main(){
    vec2 p=worldPoint.xz;
    vec2 n=(texture2D(rippleMap,p*vec2(.033,.086)+clock*vec2(.016,.003)).xy-.5)
          +(texture2D(rippleMap,p.yx*vec2(.121,.072)-clock*.018).yx-.5)*.62;
    vec3 eye=normalize(cameraPosition-worldPoint);
    float view=1.-max(0.,dot(normalize(vec3(n.x*.16,1.,n.y*.16)),eye));
    float edge=smoothstep(2.7,5.,abs(p.y+36.)+n.x*.73);
    vec3 tone=mix(vec3(1.),vec3(.91,.66,.5),phase.x)*mix(vec3(1.),vec3(.16,.2,.35),phase.y);
    vec3 bottom=mix(vec3(.013,.093,.103),vec3(.164,.245,.16),edge)*tone;
    vec2 sampleUv=mirrorUv.xy/max(.01,mirrorUv.w);
    vec3 refl=texture2D(tDiffuse,sampleUv+n.xy*vec2(.033,.091)).rgb;
    refl=mix(vec3(.22,.32,.38)*tone,refl,reflection);
    vec3 water=mix(bottom,refl,.16+.72*pow(view,3.));
    water+=tone*(.014+.032*edge)*n.y;
    water+=tone*vec3(1.,.92,.76)*smoothstep(.34,.5,n.y+.26*n.x);
    gl_FragColor=vec4(water,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function l4(e){let t=new n4(new sp(116,11),{textureWidth:512,textureHeight:288,clipBias:.002,multisample:0,shader:{uniforms:{textureMatrix:{value:new fr},color:{value:new J},tDiffuse:{value:null},rippleMap:{value:null},clock:{value:0},reflection:{value:0},phase:{value:new K}},vertexShader:s4,fragmentShader:c4}}),n=t.material.uniforms;n.rippleMap.value=i4(`cliff-normal`,1,!0),t.position.set(0,-.51,-36),t.rotation.x=-Math.PI/2;let r=t.onBeforeRender;return t.onBeforeRender=function(e,t,i,...a){let o=e.shadowMap.enabled&&e.extensions.has(`EXT_color_buffer_float`);n.reflection.value=o?hn.smoothstep(-i.position.z,9,22):0,n.reflection.value>0&&r.call(this,e,t,i,...a)},e.add(t),(e,t)=>{n.clock.value=e,n.phase.value.copy(t)}}var{cos:u4,sin:d4,PI:f4,sqrt:p4}=Math,m4=2*f4,h4=(e,t,n)=>new q(e,t,n);function g4(e){let t=35278,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=[],i=[],a=[],o=[],s=[];function c(e,t,n,c,l){let u=r.length/3,[d,f,p,m]=l,h=t.clone().cross(n).normalize();h.y<0&&h.multiplyScalar(-1),h.y+=.82,h.normalize();for(let s of[0,1])for(let l of[-1,1]){let u=e.clone().addScaledVector(t,s).addScaledVector(n,l);r.push(...u.toArray()),i.push(...h.toArray()),a.push(l===1?f:d,s?m:p);let g=c*(s?1.12:.58);o.push(g,g,g)}s.push(u,u+1,u+2,u+2,u+1,u+3)}if(e)for(let e=0;e<16;e++){let t=e/16,r=.115+t*.87,i=e<9?9:7;for(let a=0;a<i;a++){let o=a/i*m4+e*2.399+n()*.45,s=.74+n()*.46,l=(.54-.48*t)*s,u=r-.444+n()*.052,d=h4(u4(o),0,d4(o));c(h4(0,u,0),d.multiplyScalar(l).add(h4(0,-.078+.124*t-.072*n(),0)),h4(-d4(o)*l*.78,.081*d4(o*4+e),u4(o)*l*.78),(.64+t*.84)*(.72+.62*n()),e%3?[.31,.64,.222,.606]:[.64,.967,.166,.551])}}else{let e=[[0,.157,.47,1],[.157,.34,.48,1],[.34,.506,.48,1],[.506,.661,.48,1],[.661,.824,.48,1],[0,.167,0,.409],[.167,.36,0,.409],[.36,.58,0,.409]];for(let t=0;t<75;t++){let r=1-2*(t+.5)/75,i=t*2.399+n()*.31,a=p4(1-r*r),o=d4(i),s=u4(i),l=h4(s*a,r,o*a),u=l.clone().multiplyScalar(.18+n()*.18),d=h4(-o,0,s),f=l.clone().cross(d),p=.62+r*.36+n()*.45;for(let r=0;r<9;r++){let i=r*2.38+t,a=.066+.039*n(),o=u.clone().addScaledVector(l,r*.021),s=d.clone().multiplyScalar(d4(i)).addScaledVector(f,u4(i));c(o,s.clone().multiplyScalar(a).addScaledVector(l,.042+n()*.036),l.clone().cross(s).multiplyScalar(.036+.012*n()),p*(.7+.65*n()),e[Math.floor(n()*e.length)])}}}let l=new xo;for(let[e,t,n]of[[`position`,r,3],[`normal`,i,3],[`uv`,a,2],[`color`,o,3]])l.setAttribute(e,new Y(t,n));return l.setIndex(s),l}function _4(e,t){let n=new Sp({map:i4(e+`-diff-map`),alphaMap:i4(e+`-alpha-map`,1,!0),alphaTest:e===`twig`?.23:.49,side:2,vertexColors:!0});return n.onBeforeCompile=e=>{e.uniforms.clock=t,e.vertexShader=`uniform float clock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      vec3 transformed=position;
      float bend=sin(dot(instanceMatrix[3].xz,vec2(.4,.73))+position.y*2.1+clock*1.41);
      transformed.x+=(.5+position.y)*(.021*bend+.006*sin(clock*3.27+position.x*12.));
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*.128;
      #include <opaque_fragment>
    `)},n}function v4(e,t,n,r){let i=e(g4(!1),_4(`leaves`,n)),a=e(g4(!0),_4(`twig`,n),!1,!1);return{fir:function(e,t,n,i,o,s,c,l){if(o<1)return;let u=t-o*.5,d=new J(c).multiplyScalar(.87);a(e,t,n,i,o,i,d,l),r(h4(e,u-.31,n),h4(e,u+o*.966,n),o*.013,9074527)},clump:function(e,n,r,a,o,s){let c=new J(s).multiplyScalar(n>2?2.62:2.38);n>2&&(c.b*=1.66,c.g*=1.12),i(e,n,r,a,o,a,c,t(0,m4))},bake(){i.bake(),a.bake()}}}var y4=`
  #include <map_fragment>
  vec3 ray=normalize(vHorizon);
  float d=distance(ray,normalize(vec3(-.157,.31,-1.)));
  float v=vMapUv.y;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.64,.75),.34*(1.-smoothstep(.42,.87,v)));
  float l=dot(diffuseColor.rgb,vec3(.262,.632,.106));
  vec3 evening=mix(diffuseColor.rgb*vec3(1.14,.51,.49),vec3(.39,.095,.13)*l,.32);
  float air=smoothstep(.33,.86,v);
  evening+=air*vec3(.55,.125,.023)*(1.-smoothstep(.82,1.,v));
  evening+=vec3(1.,.42,.08)*(.38*exp(-d*4.)+2.*exp(-d*25.)+2.*(1.-smoothstep(.02,.022,d)));
  vec3 night=diffuseColor.rgb*vec3(.041,.078,.181)+vec3(.004,.008,.037);
  night+=vec3(.12,.32,.6)*(.33*exp(-d*5.)+exp(-d*34.));
  night+=vec3(.85,.94,1.)*(1.-smoothstep(.022,.023,d));
  vec2 cell=ray.xy*206.;
  float star=fract(sin(dot(floor(cell),vec2(35.8,64.33)))*368.56);
  night+=smoothstep(.74,.86,v)*step(.954,star)*(1.-smoothstep(.02,.29,length(fract(cell)-.5)))*star;
  diffuseColor.rgb=mix(diffuseColor.rgb,evening,phase.x);
  diffuseColor.rgb=mix(diffuseColor.rgb,night,phase.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,zenith,smoothstep(.914,1.,v));
`;function b4(e,t,n,r,i,a){let o=new Th(t,0,a);return o.position.set(n,r,i),e.add(o),o}function x4(e,t,n,r,i,a,o,s){let c=new K,l=new K;t.material.onBeforeCompile=t=>{t.uniforms.zenith={value:e.background},t.uniforms.phase={value:c},t.vertexShader=`varying vec3 vHorizon;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHorizon=position+vec3(0.,17.,0.);`),t.fragmentShader=`uniform vec3 zenith;uniform vec2 phase;varying vec3 vHorizon;
`+t.fragmentShader.replace(`#include <map_fragment>`,y4)};let u=b4(e,4452351,-4.6,2.82,3.7,7.8),d=Array.from({length:3},()=>b4(e,0xffa24e,0,0,0,7)),f=a.map(([e,t,n])=>n?new q(e,n,t):new q(e+(e<0?.43:-.43),2.37,t+.26)),p=new J;function m(e,t,n,r){e.setHex(t).lerp(p.setHex(n),c.x).lerp(p.setHex(r),c.y)}let h=0,g=0,_=[`晴晝`,`金色夕照`,`星夜`];return{phase:c,get name(){return _[h]},cycle(){return h=(h+1)%3,l.set(+(h===1),+(h===2)),_[h]},update(t,a){let p=t-g;g=t,c.lerp(l,1-Math.exp(-p*4.5));let{x:h,y:_}=c,v=.38*h+_,y=1-_-h;m(e.background,8037319,6314098,792635),m(e.fog.color,0xc1d3dc,0xe1a079,3161977),e.fog.density=.0098+.004*h+.006*_,e.environmentIntensity=.38-.21*h-.34*_,m(r.color,0xc7dcff,0xdfa4f7,9542399),m(r.groundColor,0xf5d9c9,0xffad89,7503044),r.intensity=.56-.06*_,m(n.color,0xffebce,0xffc174,8959999),n.intensity=3.15+.55*h-2.05*_;let b=Math.round(a.x/3)*3,x=Math.round(a.z/3)*3-3;n.target.position.set(b,0,x),n.position.set(b-14-12*h+3*_,24-9*h-2*_,x-26*y-32*h-28*_),m(i.color,0xfff1d6,0xffddb7,7248878),i.intensity=.52-.16*h-.19*_,i.position.set(10,6,-21+39*(h+_));for(let e of s)m(e.color,0xffffff,0xf5b478,4547233);o.twilight.value=v,f.sort((e,t)=>(a.x-e.x)**2+(a.z-e.z)**2-((a.x-t.x)**2+(a.z-t.z)**2)),d.forEach((e,n)=>{e.position.copy(f[n]),e.intensity=v*(28+1.5*Math.sin(t*3.7+n))}),u.intensity=(1+v*11)*(.97+Math.sin(t*2.6)*.08)}}}function S4(e){let n=new Uint8Array(262144),r=new Float32Array(65536);for(let t=4;t<=256;t*=2){let n=Float32Array.from({length:t*t},()=>e()-.5),i=(e,r)=>n[e%t+r%t*t];for(let e=0;e<r.length;e++){let n=e%256*t/256,a=(e/256|0)*t/256,o=n|0,s=a|0,c=n-o,l=a-s;r[e]+=((i(o,s)*(1-c)+i(o+1,s)*c)*(1-l)+(i(o,s+1)*(1-c)+i(o+1,s+1)*c)*l)/(1+Math.log2(t)*.28)}}let{sin:i,cos:a,PI:o,exp:c}=Math,u=Float32Array.from({length:256},()=>e()-.5),d=e=>Math.max(0,Math.min(255,e));for(let t=0;t<r.length;t++){let s=t%256/256,l=(t/256|0)/256,f=r[t],p=2*o*s,m=2*o*l,h=c(25*(a(p-1.3)-1)+14*(a(m-3.7)-1)),g=l+.009*i(p+m*4)+.004*i(3*p-m)+.31*h*i(m-3.7),_=g*256+256|0,v=Math.max(0,a(2*o*g*17+f*.68))**6,y=e()<.019?53:0;n[t*4]=d(162+89*f-y),n[t*4+1]=d(181+35*f+u[_%256]*72-64*v-79*h-y),n[t*4+2]=d(140+e()*84+55*f-y),n[t*4+3]=255}let f=new Tc(n,256,256);return f.magFilter=s,f.minFilter=l,f.wrapS=f.wrapT=t,f.generateMipmaps=!0,f.needsUpdate=!0,f}var C4={chalk:0,wood:1,gold:2,glass:3,iron:4,canvas:5,wall:6,granite:7,stone:8,slate:9};function w4(e){let n={},r=new sh;function i(n,i){if(typeof document>`u`)return e;let a=r.load(`./art/buildings/`+n+`_`+i+`.webp`);return a.wrapS=a.wrapT=t,a.anisotropy=4,i===`diff`&&(a.colorSpace=lt),a}for(let[e,t]of[[`timber`,`rough_wood`],[`plaster`,`white_plaster_rough_01`],[`masonry`,`granite_wall`],[`granule`,`rock_01`]])n[e+`Color`]={value:i(t,`diff`)},n[e+`Normal`]={value:i(t,`nor_gl`)};return n}function T4(e,t,n){e.uniforms.twilight=t,Object.assign(e.uniforms,n);let r=`uniform float twilight; varying vec4 vEdges; varying vec2 vFinish;
`;e.vertexShader=`attribute vec4 rim; attribute float surface;
`+r+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vEdges=rim;
    vFinish=vec2(surface,position.y);
    `),e.fragmentShader=Object.keys(n).map(e=>`uniform sampler2D `+e+`;
`).join(``)+r+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 pigment=texture2D(map,vMapUv).rgb;
      vec2 closest=min(vEdges.xy,vEdges.zw);
      float inset=min(closest.x,closest.y);
      float bevel=1.-smoothstep(.001,.009,inset);
      float surfaceID=vFinish.x;
      float gold=1.-step(.25,abs(surfaceID-2.));
      float glass=1.-step(.25,abs(surfaceID-3.));
      float iron=1.-step(.25,abs(surfaceID-4.));
      float timber=1.-step(.25,abs(surfaceID-1.));
      float cotton=1.-step(.25,abs(surfaceID-5.));
      float wall=1.-step(.25,abs(surfaceID-6.));
      float foot=1.-step(.25,abs(surfaceID-7.));
      float rock=step(7.5,surfaceID);
      float slate=step(8.5,surfaceID);
      vec3 grainNormal=vec3(.0,.0,1.);
      vec2 dx=dFdx(vMapUv),dy=dFdy(vMapUv);
      vec3 mineral=vec3(1.);
      if(timber>.5) {
        mineral=textureGrad(timberColor,vMapUv,dx,dy).rgb*vec3(6.6,7.65,9.);
        grainNormal=textureGrad(timberNormal,vMapUv,dx,dy).rgb*2.-1.;
        grainNormal.xy*=.58;
      } else if(wall>.5) {
        mineral=textureGrad(plasterColor,vMapUv,dx,dy).rgb*vec3(4.91,5.8,8.8);
        grainNormal=textureGrad(plasterNormal,vMapUv,dx,dy).rgb*2.-1.;
        grainNormal.xy*=1.21;
      } else if(foot>.5) {
        mineral=textureGrad(masonryColor,vMapUv,dx,dy).rgb*vec3(5.27,6.7,10.46);
        grainNormal=textureGrad(masonryNormal,vMapUv,dx,dy).rgb*2.-1.;
        grainNormal.xy*=.76;
      } else if(rock>.5) {
        mineral=textureGrad(granuleColor,vMapUv,dx,dy).rgb*vec3(5.7,6.79,8.94);
        grainNormal=textureGrad(granuleNormal,vMapUv,dx,dy).rgb*2.-1.;
        grainNormal.xy*=.78-.21*slate;
        mineral=mix(mineral,vec3(1.),.36-.08*slate);
      }
      float age=texture2D(map,vMapUv*vec2(2.11,.54)).r;
      float wear=.83+pigment.r*.21+.069*age;
      wear*=mix(1.,.56+.58*pigment.b,gold+iron+cotton);
      float ambient=smoothstep(.0,.45,vFinish.y+.27*(age-.6));
      wear*=mix(.39,1.,ambient);
      wear*=mix(1.,.49+.51*smoothstep(.0,.5,inset+age*.09),wall);
      float topLight=1.-smoothstep(.0,.017,min(vEdges.x,vEdges.w));
      wear+=bevel*(.39*topLight-.09)*pigment.b+.12*gold*bevel;
      // The recess and drip darkening sit only in the plaster below the beams.
      float floorY=mod(vFinish.y+.055,2.96);
      float drips=smoothstep(2.52,2.88,floorY+age*.27);
      wear*=1.-.29*drips*wall;
      diffuseColor.rgb*=wear*min(mineral,vec3(2.4));
      float oxide=gold*smoothstep(.54,.75,pigment.r)*smoothstep(.56,.77,age);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.047,.128,.12),oxide*.63);
    `).replace(`#include <normal_fragment_maps>`,`
      normal=normalize(tbn*grainNormal);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.22*(age-.5)-.46*gold-.37*iron-.73*glass-.13*timber+.32*oxide-.09*rock,.092,.98);
    `).replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      metalnessFactor=.74*gold+.64*iron+.22*glass-.39*oxide;
    `).replace(`#include <opaque_fragment>`,`
      float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
      vec3 enamel=mix(vec3(.05,.026,.008),vec3(.69,.39,.14),grazing*grazing);
      outgoingLight+=gold*enamel*(.49+bevel*.56);
      outgoingLight+=iron*vec3(.084,.098,.126)*grazing;
      // The glow is occluded by the dividers and a folded curtain set back
      // inside the room, so every window doesn't look like the same flat light.
      if(glass>.5) {
        vec2 pane=vEdges.xy/max(vEdges.xy+vEdges.zw,vec2(.001));
        float hem=abs(pane.x-.5)-.09*pane.y+.08*sin(5.3*pane.y);
        float curtain=smoothstep(.218,.225,hem);
        float cloth=.7+.28*sin(78.*pane.x-3.*pane.y);
        float recess=.29+.71*smoothstep(.0,.16,inset);
        float glow=recess*(1.1-.62*pane.y)*mix(1.,.56*cloth,curtain);
        outgoingLight+=glow*(twilight*vec3(1.76,.668,.183)+.12*curtain*cloth*vec3(.49,.39,.29));
        outgoingLight+=vec3(.08,.13,.17)*(.19+grazing*grazing);
      }
      #include <opaque_fragment>
    `)}function E4(e,t,n){let r=S4(e),i=w4(r),a=new bp({vertexColors:!0,map:r,normalMap:i.granuleNormal.value,side:2,roughness:.83});a.onBeforeCompile=e=>T4(e,n,i);let o=new Es({vertexColors:!0,side:2}),s=new bp({vertexColors:!0,side:2,transparent:!0,opacity:.8,depthWrite:!1,roughness:.195,metalness:.11,emissive:927016});return s.onBeforeCompile=e=>function(e,t,n){e.uniforms.springTime=t,e.uniforms.evening=n;let r=`uniform float springTime; varying vec3 vLocal;
`;e.vertexShader=r+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vLocal=position;
    float fall=smoothstep(.69,1.23,position.y)*(1.-smoothstep(1.76,1.92,position.y));
    float theta=atan(position.x,position.z+.000001);
    transformed.xz+=fall*.012*vec2(sin(position.y*11.+springTime*7.+theta*21.),cos(position.y*9.+springTime*5.+theta*27.));
  `),e.fragmentShader=r+`uniform float evening;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 p=vLocal.xz;
      float radius=length(p);
      float phase=springTime*3.7;
      float angle=atan(p.x,p.y+.000001);
      float sheet=smoothstep(.717,.768,vLocal.y)*(1.-smoothstep(1.926,1.953,vLocal.y));
      // Ripples expand away from each of the eight impact points.
      float a=mod(angle+.392699,.785398)-.392699;
      float dist=length(vec2(radius*cos(a)-1.61,radius*sin(a)));
      float bounce=sin(57.*dist-phase*3.6+sin(11.*angle+phase))*(1.-smoothstep(.0,.75,dist));
      float ripple=sin(26.*radius-phase*1.44+sin(7.*p.x+phase))*.44+.53*bounce;
      float flow=sin(21.*vLocal.y+phase*4.91+sin(47.*angle));
      float threads=sin(192.*angle+2.3*flow+sin(vLocal.y*22.+phase));
      float wave=cos(32.*p.x-19.*p.y+phase*1.15+sin(8.*radius-phase));
      vec3 chop=vec3(ripple,.0,.66*wave+.43*ripple);
      chop=mix(chop,vec3(threads,.63*flow,-threads*.7),sheet);
      normal=normalize(normal+mat3(viewMatrix)*chop*(.14+.12*sheet));
    `).replace(`#include <opaque_fragment>`,`
      float caustic=smoothstep(.43,.88,mix(.81*ripple+.21*wave,.64*threads+.36*flow,sheet));
      float fresnel=1.-abs(dot(normal,normalize(vViewPosition)));
      float foam=(1.-smoothstep(.055,.231,dist))*(.42+.48*wave)*step(vLocal.y,.757);
      float brightness=.99-.69*evening;
      outgoingLight+=brightness*vec3(.018,.108,.136)*(.75+.23*ripple)*(1.-sheet);
      outgoingLight+=brightness*(vec3(.21,.3,.38)*fresnel*fresnel+vec3(.31,.4,.39)*caustic+vec3(.72,.77,.79)*foam);
      outgoingLight+=vec3(.04,.083,.081)*(.43+.49*flow)*sheet;
      diffuseColor.a=clamp(.79-sheet*.43+caustic*.18+(.12*threads)*sheet+fresnel*.14+foam,0.,.991);
      #include <opaque_fragment>
    `)}(e,t,n),[a,o,s]}function e3(){let e=new Uint8Array(36864);for(let t=0;t<9216;t++){let n=Math.min(1,Math.hypot(t%96-47.5,(t/96|0)-47.5)/48);e.set([255,255,255,Math.round(255*(1-n)**2.7)],t*4)}let t=new Tc(e,96,96);return t.minFilter=t.magFilter=s,t.needsUpdate=!0,t}var{PI:t3,sin:n3,cos:r3,hypot:i3}=Math,a3=2*t3,o3=[-1,1],s3=(e,t,n)=>new q(e,t,n),Z=7359545,c3=9527617,l3=0xb68054,u3=4337187,d3=3684658,Q=0xc6914b,f3=0xe2cca8,p3=9854513,m3=[0xe1c8a5,0xcfa485,0xded5c0],h3=[4936796,0x994d32,4875617],g3=[3627613,8730415,5522256];function _3(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var v3=new Map;for(let e of[Z,c3,l3,u3,9786675,0xb97347,0xbe8049,8933434,9984316,9259314,0xc1844f])v3.set(e,C4.wood);for(let e of[p3,Q])v3.set(e,C4.gold);for(let e of[5004633,4541004,6194067])v3.set(e,C4.glass);for(let e of m3)v3.set(e,C4.wall);for(let e of[...g3,0xb67c3b,0x9c392a,4420455,0xe4d5b5])v3.set(e,C4.canvas);v3.set(d3,C4.iron);for(let e of h3)v3.set(e,C4.slate);for(let e of[0xd3b386,0xe6cfaa,0xffefcf,1670273,1398378,0xcdb395,0xba9e81,0xe3c199,0xb19883,0xd4b99d,0xb4977e])v3.set(e,C4.stone);for(let e of[0xa49889,0xb19877])v3.set(e,C4.granite);function y3(e,t){let n=_3(t),r=e.map(()=>({p:[],c:[],n:[],uv:[],rim:[],surface:[],index:[]})),i=new fr,a=s3(0,0,0),o=s3(0,0,0),s=new J,c=new yn,l=new gu,u=new ap(1),d=new _u(1,1,1,7),f=s3(0,1,0);function p(e,t,n,r,a){let o=i;i=o.clone().multiply(new fr().makeRotationY(r).setPosition(e,t,n)),a(),i=o}let m=0;function h(e,t,n,r,i,c,l){if(e.c.push(s.r*t,s.g*t,s.b*t),e.p.push(a.x,a.y,a.z),e.n.push(o.x,o.y,o.z),e.surface.push(n),r){let t=c*r,a=l*i;if(e.rim.push(t,a,r-t,i-a),n===C4.wood){e.uv.push((r>i?a:t)*.81+m,(r>i?t:a)*.47+m*.52);return}}else e.rim.push(1,1,1,1);let u=Math.abs(o.y)>.7,d=n===C4.wall?.28:n===C4.granite?.35:.68,f=Math.abs(o.x)>.7&&!u;e.uv.push((f?a.z:a.x)*d,(u?a.z:a.y)*d+.053)}function g(e,t,n,u,d,f,p=0,g=.11){let _=new fr().multiplyMatrices(i,f.setPosition(t,n,u));c.getNormalMatrix(_);let{position:v,normal:y}=e.attributes,b=r[p],x=b.p.length/3;s.set(d);let S=v3.get(d)??C4.chalk;m=t*.581+u*.72+n*1.002;let C=e===l?s3(0,0,0).setFromMatrixScale(_):null;for(let t=0;t<v.count;t++){a.fromBufferAttribute(v,t).applyMatrix4(_),o.fromBufferAttribute(y,t).applyMatrix3(c).normalize();let n=1+g*v.getY(t);C?h(b,n,S,y.getX(t)?C.z:C.x,y.getY(t)?C.z:C.y,e.attributes.uv.getX(t),e.attributes.uv.getY(t)):h(b,n,S)}if(e.index)for(let t of e.index.array)b.index.push(x+t);else for(let e=0;e<v.count;e++)b.index.push(x+e)}function _(e,t,n,r,i,a,o,s=0,c=0,u=.11){g(l,e,t,n,o,new fr().makeRotationZ(s).scale(s3(r,i,a)),c,u)}function v(e,t,n,r,i,a,o,s=0,c=0){g(u,e,t,n,o,new fr().makeRotationZ(c).scale(s3(r,i,a)),s,.23)}function y(e,t,n,r,i,a,o,s=12,c=0){g(new _u(r,i,1,s),e,t,n,o,new fr().makeScale(1,a,1),c)}function b(e,t,n,r,i=0){let a=s3(...t),o=s3(...e),s=a.clone().sub(o),c=o.add(a).multiplyScalar(.5),l=new gn().setFromUnitVectors(f,s.clone().normalize());g(d,c.x,c.y,c.z,r,new fr().makeRotationFromQuaternion(l).scale(s3(n,s.length(),n)),i)}function x(e,t,n,r,i,a,o,s){_((e+n)/2,(t+r)/2,i,i3(n-e,r-t),a,o,s,Math.atan2(r-t,n-e))}function S(e,t,n=[],c=0){let l=r[c],u=l.p.length/3,[d,f,p]=e.map(e=>s3(...e));o.crossVectors(f.sub(d),p.sub(d)).normalize().transformDirection(i),s.set(t),e.forEach((e,r)=>{a.set(...e).applyMatrix4(i),h(l,n[r]??1,v3.get(t)??C4.chalk),r>1&&l.index.push(u,u+r-1,u+r)})}function C(e,t,n,r=1){let i=(i,a,o,s,c,l)=>y(e,t+i*r,n,a*r,o*r,s*r,c,6,l);i(.116,.161,.146,.095,0xe6b46d,1),i(-.009,.146,.137,.157,0xffe9b2,1),i(-.124,.137,.125,.075,0xeaba68,1),i(.069,.151,.154,.014,p3),i(-.088,.148,.144,.015,p3),i(.21,.052,.212,.105,d3),i(.16,.204,.204,.028,Q),i(-.18,.164,.085,.07,p3),i(-.156,.161,.163,.017,Q),i(.251,.068,.107,.029,Q),i(-.237,.08,.015,.065,d3);for(let i=0;i<6;i++){let a=r3(i*t3/3)*r,o=n3(i*t3/3)*r;b([e+o*.17,t+r*.17,n+a*.17],[e+o*.13,t-r*.17,n+a*.13],.014*r,d3),b([e+o*.21,t+.176*r,n+a*.21],[e+o*.054,t+.263*r,n+a*.054],.0085*r,Q)}}let w=[3429166,4676653,5005351,6650420,6648121,8687690];function T(e,t,n,r,i,a,o,s){let c=n3(r),l=r3(r),u=(r,s,u)=>[e+c*r*i+l*s*o,t+a*r+u*o,n+l*r*i-c*s*o],d=u(0,0,0),f=u(.43,0,.6),p=u(1,0,0);for(let e of o3)S([d,f,p,u(.44,e,.21)],s,[.33,1.28,.94,e<0?.77:.91])}function E(e,t,r,i,a){let o=.15+n()*.62,s=n()*a3;for(let n=0;n<5;n++){let c=s+n*a3/5;function l(n,a,s){let l=i*n*n3(c);return[e+i*(n*r3(c)-a*n3(c)),t+l+a*i*r3(c),r-l*o+s*i]}S([l(0,0,0),l(.83,.52,.39),l(1.06,0,.25),l(.86,-.47,.35)],a,[.19,1.15,1.23,.84])}let c=i*.16;S([[e-c,t,r+c],[e,t+c,r+c],[e+c,t,r+c],[e,t-c,r+c]],0xf4bd52)}function D(e,t,r,i){_(e,t,r+.155,i,.21,.325,Z),_(e,t+.102,r+.155,i+.045,.066,.367,c3),_(e,t+.137,r+.169,i-.042,.009,.274,3482394);for(let n of o3)_(e+n*i*.37,t-.015,r+.164,.047,.268,.365,d3),_(e+n*i*.37,t-.087,r+.341,.096,.065,.021,d3),_(e+n*i*.37,t-.14,r+.145,.059,.05,.339,d3);let a=[[0xc43239,0xf57065,0xe44d3e],[0xe7abb0,0xd1486c,0xae253f],[0xf0dfa1,0xfff5ea,0xdf974b]][n()*3|0];for(let o=0;o<Math.ceil(12*i);o++){let s=e+(n()-.5)*i,c=t+.155+n()*.151,l=r+.27+n()*.068;for(let e=0;e<5;e++){let e=n()*a3,r=n()*.08+.066;T(s,t+.128,l-.067,e,r,c-t-.027,r*.38,w[n()*6|0])}for(let e=0;e<2;e++){let r=s+.09*n()-.045,i=c+.046+e*.041;S([[s-.005,t+.136,l-.067],[s+.005,t+.136,l-.067],[r+.003,i,l+.06],[r-.003,i,l+.06]],w[1],[.52,.57,.97,.91]),E(r,i,l+.06,.028+n()*.038,a[n()*3|0])}if(o%4==0){let e=[s,t+.159,r+.268],i=3+Math.floor(n()*5);for(let a=0;a<i;a++){let i=[s+.054*n3(o+a*.54),t+.099-a*.058,r+.396-.04*n3(a*.47)];b(e,i,.004,w[1]),T(...i,(a%2?1:-1)*.96,.095,-.039,.046,w[n()*6|0]),e=i}}}}function O(){y(0,.077,0,.266,.221,.154,8933428),y(0,.255,0,.362,.263,.211,0xa36441,20),y(0,.423,0,.331,.362,.132,0xae6b48,20),y(0,.537,0,.278,.33,.108,0xb4714e,20),y(0,.587,0,.31,.3,.039,0xb77850,20),y(0,.598,0,.274,.274,.021,3416859);for(let e=0;e<4;e++)y(0,.337+e*.028,0,.361-e*.004,.36-e*.004,.013,8868403,20);b([0,.6,0],[.021,1.068,.016],.048,u3),b([.021,1.068,.016],[-.043,1.631,-.027],.036,Z);for(let e=0;e<25;e++){let t=e*2.4,r=.79+e*.03,i=.35*(1-e*.026),a=i*n3(t),o=i*r3(t),s=r+.26+n()*.172;b([e>10?-.019:0,r,0],[a,s,o],.012,Z);for(let e=0;e<15;e++){let i=.52+n()*.5,c=s*i+r*(1-i),l=n()*.116+.079,u=t+(e%2?-1:1)*n()*2.34;T(a*i,c,o*i,u,l,.064+n()*.135,l*.235,w[n()*6|0])}}for(let e=0;e<26;e++)T(n()*.21-.105,.61,n()*.21-.105,e*2.41,.193,.12,.072,w[n()*6|0])}function k(e,t,n,r){p(e,0,t,0,()=>{let e=e=>n*(1-.58*(e-.5)**2);for(let t=0;t<16;t++){let n=t*a3/16,i=(t+.981)*a3/16,a=[8933434,Z,9984316,c3,9259314][t%5],o=(t,n)=>[n3(t)*e(n),n*r,r3(t)*e(n)];for(let e=0;e<4;e++){let t=e*.25,r=t+.25;S([o(n,t),o(i,t),o(i,r),o(n,r)],a,[.64,.98,1.14,.93])}}y(0,.967*r,0,n*.86,n*.86,.019,Z,16);for(let t of[.075,.257,.745,.929])y(0,t*r,0,e(t+.023)+.011,e(t-.023)+.011,r*.051,d3,16),v(0,t*r,e(t)+.013,.018,.018,.01,d3)})}function A(e,t,n,r,i,a,o){let s=a===1?5004633:4541004;if(_(e,t,n+.022,r+.18,i+.2,.066,u3),_(e,t,n+.06,r,i,.034,s,0,0,.98),o){_(e,t+i*.5+.081,n+.115,r+.301,.077,.252,l3),_(e,t+i*.5+.145,n+.148,r+.36,.045,.314,h3[a]);for(let a=-2;a<=2;a++)_(e+a*r*.196,t+i*.5+.063,n+.254,.08,.08,.051,Z,t3/4);_(e,t+i*.5+.063,n+.279,.066,.066,.023,Q,t3/4)}for(let s of o3)if(_(e+r/2*s,t,n+.09,.088,i+.12,.158,Z),_(e,t+i/2*s,n+.118,r+.215,.092,.18,s>0?Z:c3),o){let o=e+(r/2+.233)*s;_(o,t,n+.066,.322,i,.064,h3[a]);for(let e of o3)_(o,t+i*.341*e,n+.109,.336,.067,.046,u3),_(o+.103*s,t+i*.341*e,n+.141,.031,.031,.015,Q,t3/4),_(o+.062*e,t,n+.101,.008,i-.08,.006,3688268);x(o-.144,t-i*.333*s,o+.144,t+i*.333*s,n+.109,.046,.033,c3),_(e+r/2*s,t+i*.435,n+.171,.14,.092,.121,l3),_(e+r/2*s,t-i*.425,n+.174,.138,.092,.124,c3)}if(_(e,t,n+.104,.061,i,.079,l3),_(e,t+.148*i,n+.097,r,.062,.069,l3),_(e,t-.22*i,n+.097,r,.047,.069,l3),o){for(let a of o3){let o=e+a*r*.25,s=t+.32*i;for(let e of o3)x(o-.23*r,s,o,s+e*i*.16,n+.091,.031,.033,f3),x(o+.23*r,s,o,s+e*i*.16,n+.091,.031,.033,f3)}D(e,t-i/2-.126,n+.08,r+.172)}}function j(e,t,n,r){for(let i=0;i<12;i++){let a=i*a3/12,o=(i+1)*a3/12,s=e+r3(a)*r,c=t+n3(a)*r,l=e+r3(o)*r,u=t+n3(o)*r;S([[e,t,n],[s,c,n],[l,u,n]],i%2?3240583:6004394),x(s,c,l,u,n,r*.181,.118,Z),x(s,c,l,u,n+.065,r*.063,.022,Q),i%2==0&&x(s,c,e,t,n+.022,r*.101,.082,c3)}_(e,t,n+.074,r*.421,r*.421,.061,Q,t3/4),_(e,t,n+.111,r*.264,r*.264,.032,f3,t3/4)}function M(e,t,r,i,a,o=!1){let s=o?1:.61,c=e+i,l=t+i,u=h3[a],d=a===1?9714729:3228500,f=t=>r*(1-t/e)+.12*s*(t/e)**4;for(let i of o3)p(0,0,0,i===1?0:t3,()=>{S([[-e,0,t],[e,0,t],[0,r,t]],m3[a],[.83,.92,.57]);for(let n of o3)x(0,r,n*e,0,t+.03,.16*s,.18*s,Z),o&&(x(n*.68*e,.04,n*.245*e,r*.62,t+.04,.138,.158,Z),x(0,r,n*e*.61,0,t+.056,.136,.145,c3),_(n*e*.625,.59,t+.041,.125,1.167,.148,Z),_(n*e*.853,.216,t+.041,.121,.482,.148,Z));o?(_(0,r*.666,t+.068,.181,r*.67,.148,Z),j(0,r*.344,t+.127,.672)):_(0,r*.41,t+.053,.114,r*.911,.084,Z);let i=Math.ceil(i3(c,r)/.357),p=Math.ceil(2*l/.427);for(let e=0;e<i;e++){let t=c*e/i,r=c*(e+1)/i,a=f(t),o=f(r);x(t,a-.059,r,o-.059,0,.139,l*2,d),x(t,a,r,o,l-.031,.193*s,.242*s,Z),x(t,a,r,o,l+.088*s,.075*s,.024*s,l3),x(t,a,r,o,-l+.031,.193*s,.242*s,Z),x(t,a,r,o,-l-.088*s,.075*s,.024*s,l3);for(let i=0;i<p+e%2;i++){let s=i-e%2*.5,c=(Math.max(0,s)*2/p-1)*l,d=(Math.min(p,s+1)*2/p-1)*l,f=.79+n()*.43,m=.082+n()*.024;S([[t,a+.038,c],[t,a+.038,d],[r,o+m,d],[r,o+m,c]],u,[f*.62,f*.7,f*1.34,f*1.23]),S([[r,o+m,c],[r,o+m,d],[r,o+.026,d],[r,o+.026,c]],u,[f,f,.59,.59])}}if(_(c,f(c)-.087,0,.163,.242*s,2*l+.17,Z),_(c+.08,f(c)-.047,0,.036,.066*s,2*l+.219,l3),o){let e=f(c)-.256;for(let t=0;t<13;t++){let n=(t/12-.5)*l*1.91;x(c-.85,e+.108,c+.028,e,n,.117,.122,Z),_(c-.015,e,n,.112,.119,.143,c3)}b([c+.108,e+.122,-l],[c+.108,e+.122,l],.066,d3);let t=l-.95;b([c+.108,e+.122,t],[c-.47,e-.42,t],.06,d3),b([c-.47,e-.42,t],[c-.47,-5.23,t],.06,d3),b([c-.47,-5.23,t],[c-.39,-5.494,t],.061,d3);for(let e=1;e<5;e++)b([c-.47,-e-.016,t],[c-.47,-e+.016,t],.072,p3)}for(let e of o3){let t=e*c;_(t,f(c)-.042,l+.111,.142*s,.142*s,.049,p3,t3/4),o&&(x(t,f(c)+.01,t+e*.147,f(c)+.281,l,.085,.11,l3),_(t+e*.155,f(c)+.299,l,.123,.123,.126,Q,t3/4))}v(0,r+.172*s,l,.115*s,.35*s,.115*s,Q),_(0,r+.018,l,.256*s,.256*s,.355*s,Z,t3/4),_(0,r+.018,l+.175*s,.142*s,.142*s,.044,Q,t3/4)});_(0,r+.065,0,.263*s,.196*s,l*2+.231,d),_(0,r+.155*s,0,.146*s,.084*s,l*2+.237,l3)}function N(e,t,n,r,i=1.07){p(e,t,n,0,()=>{_(0,.227,0,i*2,1.5,2.28,m3[r]),_(0,-.476,1.146,i*2+.116,.177,.228,Z);for(let e of o3)_((i-.071)*e,.227,1.14,.134,1.53,.15,Z);A(0,.229,1.14,i*.921,.969,r,!1),p(0,.968,-.423,0,()=>M(i,1.563,1.16,.244,r))})}function P(e,t,r){_(e,t-1.092,r,.72,2.371,.719,0xb19877);for(let i=0;i<8;i++)_(e+(n()-.5)*.44,t-i*.236,r+.363,.246,.144,.021,0xb58169),_(e+.363,t-i*.239,r+(n()-.5)*.44,.023,.154,.278,0xad7d65);_(e,t,r,.832,.144,.839,0xad785c),_(e,t+.153,r,.747,.216,.749,8413526),_(e,t+.334,r,.893,.165,.887,0xe9ceaa);for(let n of o3)y(e+.194*n,t+.578,r,.13,.165,.339,9458233,8),y(e+.194*n,t+.753,r,.184,.184,.081,0xb87751,8)}function F(e,t,n,r){S([[e-.358,t,n],[e-.358,t-1.29,n],[e,t-1.673,n+.143],[e+.358,t-1.29,n],[e+.358,t,n]],r,[.61,.92,1.22,1.14,.72]);for(let r of o3){x(e+r*.314,t,e+r*.314,t-1.271,n+.011,.026,.021,Q),b([e+r*.314,t-1.271,n+.011],[e,t-1.591,n+.142],.019,Q);for(let i of o3)x(e+r*.215,t-.689,e,t-.689+i*.361,n+.018,.039,.025,f3)}_(e,t-.689,n+.021,.158,.158,.044,Q,t3/4),b([e-.461,t,n],[e+.461,t,n],.036,p3),v(e,t-1.69,n+.149,.053,.117,.049,Q)}function I(){_(0,3.06,3.462,3.232,.254,.966,Z),_(0,3.11,3.935,3.317,.066,.062,l3);for(let e of o3)_(1.542*e,3.63,3.451,.108,.093,.976,c3),_(1.542*e,3.831,3.451,.108,.101,.976,c3);for(let e=-4;e<=4;e++)_(e*.38,3.481,3.891,.091,.721,.108,Z),_(e*.38,3.493,3.891,.131,.131,.135,l3,t3/4);_(0,3.861,3.891,3.211,.11,.148,c3),D(0,3.637,3.932,2.828)}function L(e,t){p(e,0,2.784,0,()=>{_(0,.079,.481,2.091,.187,1.013,0xba9e81),_(0,.202,.293,1.882,.146,.617,0xe3c199),_(0,1.212,.083,1.484,2.206,.21,u3);for(let e=0;e<8;e++)_((e-3.5)*.147,1.26,.19,.139,1.985,.069,e%2?8933434:Z);_(0,1.761,.23,.62,.57,.045,u3),_(0,1.761,.256,.513,.46,.013,4541004);for(let e of o3){_(e*.278,1.761,.269,.048,.536,.045,c3),_(0,1.761+e*.253,.269,.512,.043,.044,c3);for(let t of[.077,.18])b([e*t,1.53,.279],[e*t,1.991,.279],.009,d3);_(0,1.762+e*.074,.282,.516,.017,.023,d3);for(let t of[.58,1.294,2.112]){_(e*.467,t,.24,.322,.054,.027,d3);for(let n of[.319,.566])v(e*n,t,.259,.015,.015,.012,p3);_(e*.598,t,.26,.052,.127,.029,d3)}}_(.413,1.034,.241,.119,.291,.026,d3),v(.413,1.124,.284,.043,.037,.047,p3),v(.413,1.006,.262,.02,.023,.011,1512984),_(.413,.978,.262,.014,.043,.019,1512984);for(let e=0;e<12;e++){let t=e=>[.413+.068*n3(e*a3/12),1.057+.067*r3(e*a3/12),.314];b(t(e),t(e+1),.011,e<6?p3:Q)}let e=e=>.826*r3(e),n=e=>2.143+.638*n3(e);for(let t=0;t<11;t++){let r=t*t3/11,i=(t+1)*t3/11;if(x(e(r),n(r),e(i),n(i),.169,.184,.217,c3),x(e(r),n(r),e(i),n(i),.287,.039,.049,Q),t%2==1){let t=(r+i)*.5;_(e(t),n(t),.283,.133,.133,.095,l3,t),v(e(t),n(t),.344,.031,.031,.023,Q)}}for(let e of o3)_(e*.753,1.284,.154,.181,2.144,.29,c3),_(e*.753,2.265,.189,.274,.181,.293,l3),_(e*.753,.435,.155,.292,.37,.335,0xb19883),_(e*.66,1.288,.214,.088,2.01,.068,Z),_(e*.753,.719,.158,.232,.091,.339,l3),_(e*.753,2.08,.153,.231,.093,.321,Z),_(e*.753,1.947,.307,.087,.087,.051,Q,t3/4);for(let t=0;t<11;t++){let r=t*t3/11,i=(t+1)*t3/11;S([[0,2.225,.124],[e(r)*.91,n(r),.124],[e(i)*.91,n(i),.124]],4541004),t%2==1&&x(0,2.225,e(r)*.92,n(r),.146,.023,.046,d3)}_(0,2.246,.182,1.827,.104,.252,Z),_(0,2.281,.192,1.812,.042,.308,c3),_(0,2.276,.353,.238,.131,.024,g3[t]);for(let e of o3)v(.095*e,2.276,.372,.012,.012,.01,Q);for(let e=0;e<=t;e++)_(.038*(e-t*.5),2.276,.371,.015,.063,.009,f3,.1);C(-1.043,1.984,.356,.914),b([-1.043,2.223,.356],[-1.043,2.366,.028],.032,d3);for(let e of o3)p(1.416*e,0,0,-t3/2,()=>{x(0,2.134,.81,2.956,0,.149,.156,Z),_(.075,2.331,0,.194,1.127,.193,Z)})})}function R(e,t,r,i){for(let a=0;a<3;a++){let o=[e,.012,t],s=14+a*6;for(let c=1;c<=s;c++){let l=c/s,u=l*i*(.49+.24*a),d=e+r*(.14*n3(c*.71+a)+Math.max(0,l-.62)*a*1.03),f=t+.048*n3(c*.4+a*2.1),p=[d,u,f];(c===1||c%2==0)&&(b(o,p,.014-.01*l,5719083),o=p);for(let e=0;e<7;e++){let e=n()*.23-.112,t=u+n()*.137,r=n()*3.07-1.52,i=.046+.025*n();T(d+e,t,f+n()*.087,r,.154,-.065-n()*.102,i,w[n()*5|0])}}}}function z(e,t){let n=.424;p(e,.436,t,.164,()=>{for(let e=0;e<16;e++){let t=e*a3/16,r=(e+1)*a3/16,i=e=>[n*r3(e),n*n3(e),.074-.093*n3(e)],a=i(t),o=i(r);b(a,o,.036,Z),b(a.map((e,t)=>t<2?e*1.061:e),o.map((e,t)=>t<2?e*1.061:e),.012,d3),e%2==0&&b([0,0,.074],a,.026,c3)}b([0,0,-.04],[0,0,.148],.081,Z),b([0,0,.139],[0,0,.176],.057,d3)})}return{house:function(e){let t=e===1,n=m3[e];_(0,1.438,0,6.564,3.064,5.566,n,0,0,-.289),_(0,4.46,0,7.004,2.948,6.002,n,0,0,-.314),_(0,2.954,0,7.225,.298,6.215,Z),_(0,3.121,0,7.247,.076,6.24,l3),_(0,2.791,0,6.967,.097,6.022,u3),_(0,5.822,0,7.163,.224,6.184,Z),_(0,5.63,0,7.115,.054,6.119,c3),_(0,.371,0,6.647,.903,5.637,0xa49889),_(0,.817,0,6.784,.106,5.76,0xcdb395);for(let t=0;t<4;t++)p(0,0,0,t*t3/2,()=>{let n=t%2,r=n?3:3.5,i=n?3.5:3,a=t===0,o=t<2;for(let e=0;e<3;e++)for(let n of o3)_(n*(r-.31),.125+e*.27,i-.19,.29+.074*((e+t)%2),.257,.114,0xb4977e);for(let t of o3){let s=(r-.128)*t,c=(r-.254)*t;_(s,4.46,i,.197,2.868,.186,Z),_(c,1.831,i-.211,.186,2.002,.183,Z),_(1.141*t,4.418,i,.133,2.635,.137,Z),x(1.143*t,3.105,1.51*t,3.911,i,.092,.115,c3),x(1.143*t,5.781,1.727*t,5.167,i,.112,.119,Z),x(s,5.695,s-.562*t,5.124,i,.118,.127,Z),_(s,5.369,i,.245,.134,.219,c3),a&&_(s,5.364,i+.124,.119,.119,.039,Q,t3/4);for(let e=0;e<3;e++)_(c-.123*t,1.023+e*.514,i-.154,.386-e%2*.14,.224,.157,0xd4b99d);A((r-1.284)*t,1.792,i-.207,n?.803:1.061,1.27,e,o),A((r+1.03)*.5*t,4.418,i,n?.861:1.039,1.454,e,o)}if(a&&e!==2?(A(0,4.288,i,1.462,1.91,e,!1),I()):(A(0,4.431,i,1.034,1.382,e,!1),x(-1.123,3.087,-.59,3.736,i,.105,.129,Z),x(1.123,3.087,.59,3.736,i,.105,.129,Z)),!a){_(0,1.795,i-.215,.188,1.98,.19,Z);for(let e of o3)x(0,1.908,e*.821,2.726,i-.204,.133,.164,Z)}});L(0,e),e===2&&p(0,2.947,3.243,0,()=>M(1.16,.464,.658,.216,e)),p(0,5.883,0,t?t3/2:0,()=>{let n=t?3:3.5,r=t?3.5:3;M(n,r,e===2?3.75:3.183,.58,e,!0);for(let r of o3)p(0,0,0,r*t3/2,()=>{if(t&&r===1)for(let t of o3)N(1.655*t,.324,n-1.157,e);else N(0,.501,n-1.159,e,t?1.702:1.144)});P(-1.21,3.224,-r*.665)});let r=e===1?-3.066:3.069;b([r,4.018,3.068],[r,4.018,4.143],.051,d3),b([r,4.407,3.032],[r,4.018,3.788],.038,p3),v(r,4.018,4.145,.08,.097,.094,Q),p(r,4.018,3.713,t3*.337,()=>F(0,0,0,g3[e])),p(-r,0,3.29,0,O),k(r*.9,3.145,.298,.821),e===1?z(r*.589,3.006):k(r*.723,3.112,.227,.584),R(e===0?3.127:-3.127,3.081,e===0?-1:1,e===2?3.1:4.87)},stall:function(e){let t=[0xb67c3b,0x9c392a,4420455][e];for(let e of o3){for(let t of o3)_(1.5*e,1.19,.782*t,.117,2.49,.117,Z),_(1.5*e,1.97,.782*t,.15,.1,.15,Q);_(1.5*e,2.7,0,.128,.795,.12,Z),_(1.5*e,2.342,0,.117,.117,1.746,Z),v(1.5*e,3.149,0,.087,.187,.087,Q),y(1.5*e,3.055,0,.153,.154,.077,p3,8),y(1.5*e,3.092,0,.077,.143,.052,Q,8),_(0,2.261,.78*e,3.43,.116,.114,c3),x(1.5*e,1.91,1.03*e,2.38,.782,.084,.097,c3),_(1.5*e,1.124,.782,.166,.101,.167,p3)}_(0,2.979,0,3.49,.087,.14,Z),_(0,.452,0,3.09,.87,1.71,Z);for(let e=0;e<15;e++)_((e-7)*.206,.466,.857,.196,.833,.057,e%2?c3:9984316);_(0,.155,.88,3.2,.153,.115,l3),_(0,.911,0,3.28,.141,1.928,c3),_(0,.877,.966,3.25,.032,.014,l3),_(0,.726,.892,3.126,.032,.022,p3);for(let e of o3){_(e*1.427,.46,.905,.122,.756,.072,Z);for(let t of[.26,.677])_(e*1.427,t,.946,.098,.098,.042,Q,t3/4);x(e*1.336,.256,e*.942,.692,.911,.072,.064,l3)}p(0,.821,.934,0,()=>{S([[-.36,0,0],[-.33,-.401,.033],[0,-.593,.045],[.33,-.401,.033],[.36,0,0]],g3[e],[.64,.84,1.17,1,.73]);for(let e of o3)x(e*.32,-.036,e*.291,-.379,.046,.022,.021,Q),x(e*.295,-.378,0,-.547,.053,.022,.021,Q),x(e*.137,-.284,0,-.103,.057,.031,.021,f3),x(e*.137,-.284,0,-.461,.057,.031,.021,f3);_(0,-.282,.063,.122,.122,.025,Q,t3/4)});let r=[[0,3.06],[.32,2.755],[.61,2.53],[.96,2.402],[1.157,2.39]];for(let e of o3)p(0,0,0,e===1?0:t3,()=>{for(let e=0;e<11;e++){let n=(e-5)*.324,i=e%2?0xe4d5b5:t,a=e=>.083*(1-(e/1.782)**2);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=n+(s-.5)*.324,u=n+(c-.5)*.324,d=(e,t,n)=>.022*n3(t3*e)-a(t)-n*.012;for(let e=1;e<r.length;e++){let[t,n]=r[e-1],[a,o]=r[e],f=.86+.21*n3(t3*s),p=.86+.21*n3(t3*c);S([[l,n+d(s,l,t),t],[l,o+d(s,l,a),a],[u,o+d(c,u,a),a],[u,n+d(c,u,t),t]],i,[f,f,p,p])}let f=(e,t)=>2.247-.103*n3(e*t3)-a(t),p=f(s,l),m=f(c,u);S([[l,2.39+d(s,l,1.157),1.157],[l,p,1.18],[u,m,1.18],[u,2.39+d(c,u,1.157),1.157]],i,[.67,.99,1.12,.76]),S([[l,p+.02,1.181],[l,p,1.181],[u,m,1.181],[u,m+.02,1.181]],e%2?t:Q)}e%2||(_(n,2.261-a(n),1.183,.059,.059,.015,f3,t3/4),v(n,2.112-a(n),1.18,.023,.049,.023,Q))}});C(-1.475,1.83,1.025,.88),b([-1.475,2.04,1.025],[-1.475,2.38,1.025],.019,p3);let i=[[0x9c2e21,7871252,0xb44b27],[0x9eae46,0xb6a737,8488760],[0xedaf43,0xc3881c,0xe29124],[6373987,5648195,4336706],[0xcc5127,0xb86019,0xce7b29]],a=i.map((e,t)=>{let n=new cp(1,8,6),r=n.attributes.position;for(let e=0;e<r.count;e++){let i=r.getY(e),a=t===1?1-.36*i:t===0?1+.119*i:1,o=t<2?a*(1+.037*n3(a3*n.attributes.uv.getX(e)*5)):a;r.setXYZ(e,r.getX(e)*o,t===2?i:i-.22*Math.max(0,i)**12,r.getZ(e)*o)}return n.computeVertexNormals(),n});for(let t=0;t<3;t++){let r=(t-1)*.925;for(let e of o3){_(r+e*.431,1.065,.43,.052,.2,.872,9259314),_(r,1.065,.43+e*.405,.865,.196,.058,0xc1844f),_(r,1.127,.43+e*.405,.91,.034,.077,l3);for(let t of o3)v(r+e*.385,1.063+t*.046,.865,.013,.013,.008,d3)}let o=e+t,s=i[o];for(let e=0;e<=1;e++){let t=e?4:5;for(let i=0;i<t;i++)for(let c=0;c<t;c++){let l=r+(i-(t-1)*.5)*.151+(n()-.5)*.027,u=.425+(c-(t-1)*.5)*.146+(n()-.5)*.025,d=1.101+e*.119+n()*.025,f=.075+n()*.011,p=f*[1.09,1.38,1.21,1.08,1.03][o],m=(n()-.5)*1.05,h=new fr().makeRotationZ(m).scale(s3(f,p,f));if(g(a[o],l,d,u,s[n()*3|0],h,0,.58),e&&n()>.28){let e=l-n3(m)*p,t=d+r3(m)*p;b([l,d+p*.42,u],[e,t+.019,u],.005,Z),T(e,t+.014,u,n()*a3,.074,-.034,.023,w[n()*5|0])}}}let c=r+.212;_(c,1.272,.756,.021,.339,.022,Z),_(c,1.354,.754,.222,.134,.029,c3,-.058),_(c,1.354,.771,.197,.116,.011,3683891,-.058);for(let e=0;e<2+t;e++)x(c-.063+e*.024,1.324,c-.052+e*.024,1.38,.78,.006,.006,f3);x(c-.081,1.33,c+.013,1.366,.781,.006,.006,f3);for(let e=0;e<8;e++){let t=e*a3/8,n=(e+1)*a3/8;x(c+.059+.019*n3(t),1.352+.022*r3(t),c+.059+.019*n3(n),1.352+.022*r3(n),.781,.004,.005,f3)}_(c+.059,1.352,.781,.011,.011,.006,Q,t3/4)}for(let t=0;t<6;t++){let r=1.2-.479*t,i=.245+n()*.231,a=[8013873,8738617,6315081][(e+t)%3],o=[[0,.123],[.18,.173],[.54,.189],[.75,.137],[.83,.096],[.99,.091]];for(let e=1;e<o.length;e++){let[t,n]=o[e-1],[s,c]=o[e];y(r,.98+.5*(t+s)*i,-.44,c,n,(s-t)*i,a)}y(r,.98+i,-.44,.11,.109,.044,a),y(r,.996+i,-.44,.092,.094,.027,3285789),y(r,.973+i*.77,-.44,.147,.143,.016,f3)}let o=e=>[e*1.49,2.229-.171*(1-e*e),.633];for(let e=0;e<14;e++)b(o(e/7-1),o((e+1)/7-1),.008,9397559);for(let t of[-.77,-.576,.48,.664,.845]){let[r,i,a]=o(t),s=.18+n()*.134;b([r,i,a],[r,i-s,a],.016,8941636);for(let t=0;t<24;t++){let o=n(),c=e===2?w[n()*5|0]:[0xac6434,0x9a7b40,0xc6a15e,0xad773a][t%4];T(r,i-.084-o*s*.66,a,t*2.418,.047+n()*.055,-.112-n()*.096,.022,c)}y(r,i-.087,a,.029,.024,.031,f3)}},crate:function(){_(0,.39,0,.784,.757,.784,Z);for(let e=0;e<4;e++)p(0,0,0,e*t3/2,()=>{for(let e=0;e<4;e++)_(0,.103+e*.196,.392,.765,.183,.014,[c3,9786675,0xb97347,c3][e]);for(let e of o3){_(.37*e,.4,.397,.079,.8,.06,l3),_(0,.4+.355*e,.396,.68,.09,.065,l3);for(let t of[.057,.74])_(.321*e,t,.431,.117,.061,.012,d3),v(.368*e,t,.442,.018,.018,.009,Q),v(.289*e,t,.442,.013,.013,.009,p3)}if(_(0,.4,.416,.885,.089,.04,0xbe8049,t3/4),e%2==0){_(0,.418,.441,.141,.141,.012,p3,t3/4),_(0,.418,.449,.107,.107,.013,2639190,t3/4);for(let e of o3)_(0,.418,.458,.025,.108,.009,Q,e*t3/4)}});for(let e=0;e<5;e++)_(-.31+e*.154,.785,0,.146,.05,.79,c3)},lamp:function(){for(let[e,t,n,r,i]of[[.12,.15,.235,.29,d3],[.32,.132,.17,.15,p3],[.6,.08,.13,.48,d3],[.87,.1,.1,.065,Q],[1.95,.052,.087,2.16,d3],[2.45,.084,.1,.08,p3],[2.93,.095,.085,.12,Q],[3.07,.063,.1,.14,d3],[3.22,.005,.081,.2,Q]])y(0,e,0,t,n,r,i,8);let e=[[0,2.58,0],[0,2.92,.19],[0,3.02,.39],[0,2.99,.57],[0,2.84,.63],[0,2.73,.58]];for(let t=1;t<e.length;t++)b(e[t-1],e[t],.034,d3);b([0,2.46,.04],[0,3.01,.46],.023,p3);let t=e=>[0,2.709+.174*(1-e*.81)*r3(-2.44+e*6.91),.321+.174*(1-e*.81)*n3(-2.44+e*6.91)];for(let e=0;e<14;e++)b(t(e/14),t((e+1)/14),.017,d3);v(...t(1),.021,.033,.033,Q),y(0,.421,0,.134,.142,.041,Q),y(0,.771,0,.122,.123,.043,p3);for(let e=0;e<6;e++)p(0,0,0,e*a3/6,()=>{_(0,.547,.123,.046,.226,.037,p3),_(0,.701,.112,.068,.068,.034,Q,t3/4)});C(0,2.36,.58,1.38),v(0,1.956,.58,.047,.112,.047,Q)},sign:function(){_(0,1.06,0,.15,2.14,.15,Z),y(0,.13,0,.147,.2,.31,0xa79982,7),y(0,2.13,0,.145,.145,.064,Q,8),v(0,2.3,0,.106,.21,.106,5871751);for(let e of o3)p(0,1.5+e*.216,0,e===1?-.19:.31,()=>{_(.08*e,0,0,1.33,.339,.188,c3),_(.08*e,0,0,1.24,.257,.195,Z),_(.742*e,0,0,.24,.24,.182,c3,t3/4);for(let t of o3){for(let e=0;e<4;e++)_(e*.232-.354,0,t*.101,.065,.065,.01,f3,t3/4);for(let n of o3)x(e*.525,n*.078,e*.624,0,t*.105,.037,.014,Q)}})},fountain:function(){let e=0xd3b386,t=0xe6cfaa,r=0xffefcf,i=1670273,a=1398378;function o(e,t,n,r,i,a=16,o=0){y(0,e,0,t,n,r,i,a,o)}o(.041,2.451,2.451,.229,e),o(.16,2.439,2.45,.036,t),o(.185,2.406,2.439,.028,r),o(.25,2.268,2.268,.103,e),o(.316,2.302,2.302,.079,r),o(.426,2.012,2.124,.146,t),o(.406,2.11,2.16,.033,e),o(.474,2.07,2.056,.031,i),o(.535,2.07,2.061,.069,p3),o(.559,2.084,2.07,.027,Q);for(let n=0;n<16;n++)p(0,0,0,(n+.5)*a3/16,()=>{_(0,.633,1.935,.784,.213,.166,t),_(0,.626,2.02,.776,.127,.022,n%2?a:i),_(0,.707,1.944,.787,.037,.196,e),_(0,.762,1.924,.802,.079,.266,r),_(0,.817,1.924,.797,.037,.227,t),_(0,.837,1.924,.787,.014,.202,r),_(0,.627,2.026,.145,.145,.05,p3,t3/4),_(0,.627,2.058,.091,.091,.025,Q,t3/4),_(0,.627,2.076,.057,.057,.018,i,t3/4);for(let e of o3)_(e*.243,.627,2.037,.281,.019,.019,Q),_(e*.328,.627,2.047,.045,.045,.017,f3,t3/4),x(e*.102,.627,e*.169,.682,2.043,.013,.012,Q),x(e*.102,.627,e*.169,.574,2.043,.013,.012,Q);n%2==0&&_(0,.844,1.924,.072,.072,.069,Q,t3/4)});o(.582,1.903,1.903,.015,a,32),o(.655,1.9,1.9,.039,5279379,48,2);for(let[n,i,s,c,l]of[[.77,.688,.845,.24,r],[.926,.672,.682,.094,Q],[1.161,.402,.586,.439,t],[1.34,.469,.476,.058,Q],[1.413,.543,.516,.096,p3],[1.488,.763,.526,.09,e],[1.587,.96,.763,.11,t],[1.704,1.119,.942,.179,r],[1.78,1.125,1.112,.042,a],[1.813,1.148,1.148,.068,Q],[1.882,1.108,1.146,.083,r],[2.023,.244,.388,.247,e],[2.15,.271,.256,.069,Q],[2.254,.407,.215,.155,r]])o(n,i,s,c,l);o(1.934,1.114,1.114,.052,0xabc3b7,32,2);for(let n=0;n<16;n++)p(0,0,0,n*a3/16,()=>{b([0,.976,.568],[0,1.373,.428],.058,t),b([0,1.435,.531],[0,1.688,1.013],.051,e),v(0,1.708,1.049,.057,.057,.053,Q),_(0,1.881,1.104,.048,.048,.042,p3,t3/4)});for(let e=0;e<8;e++)p(0,0,0,e*a3/8,()=>{_(0,1.716,1.041,.144,.144,.106,p3,t3/4),_(0,1.716,1.104,.097,.097,.039,2594460,t3/4),v(0,1.148,.523,.076,.263,.094,f3);let t=e%2?.165:.254;v(0,2.335,.367,.084,t,.085,Q),v(0,2.335,.395,.058,t*.77,.083,i),v(0,2.332+t,.361,.029,.058,.029,0xd9ffff,1),b([0,1.837,.784],[0,2.197,.298],.035,p3);let r=e%2==0?.161:.088;function a(t,n){let i=.009*n3(t*17+e*.74+n*1.53);return[n*r*(1-.31*t)+i,1.969-1.308*t*t-.012*n*n,1.015+.595*t-.039*n*n*t+i]}let o=[0xd7f5ee,8890532,0xb2ccc7,7771800,0xdce9e9],s=[-1,-.87,-.29,-.12,.89,1];for(let e=0;e<14;e++){let t=e/14,n=(e+1)/14;for(let e=0;e<5;e++){let r=s[e],i=s[e+1];S([a(t,r),a(n,r),a(n,i),a(t,i)],o[e],[.79,1,1,.79],2)}}for(let e=0;e<11;e++)v((n()-.5)*.276,.667+n()*.038,1.518+n()*.173,.066,.03,.036,0xb1ccc9,2)})},crystal:function(){let e=[0xbbf6e5,8506301,6930872,2453105,9554879,0xcce9de];for(let t=0;t<6;t++){let n=t*a3/6,r=n+a3/6,i=[.289*r3(n),-.074,.289*n3(n)],a=[.289*r3(r),-.074,.289*n3(r)],o=[.237*r3(n),.148,.237*n3(n)],s=[.237*r3(r),.148,.237*n3(r)],c=[0,.674,0];S([o,c,s],e[t],[.65,1.76,1.12],1),S([i,o,s],e[(t+2)%6],[.36,1.07,.54],1),S([i,s,a],e[(t+3)%6],[.57,.98,1.31],1),S([i,a,[0,-.581,0]],e[t],[.93,.55,1.34],1),b(o,c,.006,0xffffff,1),b(i,a,.019,Q),t%2==1&&(b(i,[0,-.581,0],.012,Q),v(i[0]*1.542,.126,i[2]*1.542,.041,.105,.041,0xffffb9,1))}let t=(e,t=1)=>[.587*r3(e)*t,.627*n3(e)*t,.195*n3(e)*t];for(let e=0;e<48;e++){let n=e*a3/48,r=(e+1)*a3/48;if(b(t(n),t(r),e%12<2?.029:.017,Q),e%12<=8&&b(t(n,1.14),t(r,1.14),.012,p3),e%3==0&&b(t(n),t(n,1.14),.012,Q),e%12==0){let[e,r,i]=t(n,1.084);_(e,r,i,.117,.117,.072,Q,t3/4),_(e,r,i,.074,.074,.09,0xe4ffff,t3/4,1)}}v(0,.713,.197,.058,.144,.053,Q)},finish:function(){let t=new pi;return r.forEach(({p:n,c:r,n:i,uv:a,rim:o,surface:s,index:c},l)=>{if(!n.length)return;let u=new xo;for(let[e,t,o]of[[`position`,n,3],[`normal`,i,3],[`color`,r,3],[`uv`,a,2]])u.setAttribute(e,new Y(t,o));l===0&&(u.setAttribute(`rim`,new Y(o,4)),u.setAttribute(`surface`,new Y(s,1))),u.setIndex(c);let d=new dc(u,e[l]);d.castShadow=d.receiveShadow=l===0,t.add(d)}),t}}}function b3(){let e={value:0},t={value:0},n=E4(_3(592),e,t),r=e3(),i=e=>new as({map:r,color:e,transparent:!0,depthWrite:!1,blending:2}),a=i(0xffa339);function o(e,t,n,r,i,a){let o=new ys(t);return o.scale.setScalar(a),o.position.set(n,r,i),e.add(o),o}let s=new Map;function c(e,t=0){t=Math.abs(t|0)%3;let r=e+t;if(!s.has(r)){let i=y3(n,10153+t);i[e](t);let c=i.finish();e===`lamp`&&o(c,a,0,2.36,.58,1.46),c.name=e,s.set(r,c)}return s.get(r).clone()}return{twilight:t,house:e=>c(`house`,e),stall:e=>c(`stall`,e),lamp:()=>c(`lamp`),crate:()=>c(`crate`),sign:()=>c(`sign`),fountain(){let r=c(`fountain`),a=c(`crystal`);r.add(a);let s=o(r,i(7995391),0,3.176,0,2.49),l=o(r,i(3201023),0,1.984,0,3.26),u=r.children.find(e=>e.material===n[2]);return r.userData.animate=n=>{e.value=n,a.rotation.y=n*.613,s.material.opacity=.45+.105*n3(n*2)+.2*t.value,s.position.y=3.176+n3(n*1.99)*.088,l.material.opacity=.21+.051*r3(n*2)+.18*t.value,a.position.y=3.176+Math.sin(n*1.99)*.088,u.scale.y=1+Math.sin(n*3.59)*.005},r.userData.animate(0),r}}}var x3=`
float hashTree(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float grainTree(vec3 p){
  vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hashTree(i),hashTree(i+vec3(1,0,0)),f.x),
    mix(hashTree(i+vec3(0,1,0)),hashTree(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hashTree(i+vec3(0,0,1)),hashTree(i+vec3(1,0,1)),f.x),
    mix(hashTree(i+vec3(0,1,1)),hashTree(i+vec3(1,1,1)),f.x),f.y),f.z);
}`;function S3(e,t){let n=new bp({roughness:.94});return n.customProgramCacheKey=()=>e,n.onBeforeCompile=e=>{let n=`varying vec3 vNatural;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vNatural=position;`),e.fragmentShader=n+x3+`
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+t)},n}function C3(){return new bp({map:i4(`bark`),normalMap:i4(`bark-normal`,1,!0),color:0xe4eae3,roughness:.94})}function w3(){let e=new ap(1,3),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.93+.12*Math.cos(5*n-i)*Math.sin(4*i+2*r)+.04*Math.sin(13*r+3*i-2*n);t.setXYZ(e,(n-r*.15)*a,Math.tanh(r*1.38)*a,i*a)}e.computeVertexNormals();let n=S3(`rock`,`
    vec3 q=vNatural;
    float coarse=grainTree(q*3.);
    float veins=grainTree(q*vec3(5.,22.,5.)+coarse*3.);
    float speckle=grainTree(q*68.);
    diffuseColor.rgb*=(.48+.52*coarse+.43*veins+.35*speckle)*smoothstep(-.6,.4,q.y+.25);
    float moss=smoothstep(.5,.66,.25*q.y+.68*coarse+.13*speckle);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.066,.025)*(.65+speckle),moss);
  `);return n.map=i4(`stone`),n.color.setRGB(2.23,2.08,1.9),[e,n]}function T3(){let e=new xo,t=[],n=[];function r(e,r,i,a,o,s){t.push(...e,...r,...i);for(let e of[a,o,s])n.push(e,e,e)}for(let e=0;e<6;e++){let t=e*Math.PI/3,n=(e,n,r)=>[n*Math.cos(t+e),r,n*Math.sin(t+e)],i=n(-.56,.64,.25),a=n(.56,.64,.25),o=n(0,1.08,.68+.18*Math.sin(13*t)),s=n(-.32,.98,.58),c=n(.32,.98,.58);r(i,n(0,.06,.08),a,.73,.35,.87),r(i,a,o,.77,.88,1),r(i,o,s,.73,1,.91),r(o,a,c,1,.88,.95)}return e.setAttribute(`position`,new Y(t,3)),e.setAttribute(`color`,new Y(n,3)),e.computeVertexNormals(),e}function E3(e){let t=new pi;e.add(t);let n={value:0},r={value:new J(0xffffff)},i=new J(0xffaf76),a=new J(6520518),o=new sp(1,1,36,48),s=new vp({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:n,tint:r},vertexShader:`
      uniform float clock; varying vec2 fall;
      void main(){
        fall=uv;
        vec3 p=position;
        float t=sqrt(max(0.,1.-uv.y));
        p.x*=1.+.16*t;
        p.x+=.006*sin(clock*2.+t*19.+uv.x*31.);
        p.z=t*7.2+sin(uv.x*10.)*.22;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:x3+`
      uniform float clock;uniform vec3 tint;varying vec2 fall;
      void main(){
        float h=sqrt(max(0.,1.-fall.y));
        float drift=h*1.6-clock*.72;
        float sheet=grainTree(vec3(fall.x*8.,drift*.5,1.));
        float grain=grainTree(vec3(fall.x*26.+sheet,drift*4.,0.));
        float thread=grainTree(vec3(fall.x*119.+grain*3.,drift*18.,1.));
        float spray=grainTree(vec3(fall.x*42.,drift*36.,0.));
        float mask=smoothstep(.0,.15,min(fall.x,1.-fall.x)+.15*(grain-.5));
        float a=smoothstep(.11,.91,.17+sheet*.36+grain*.32+thread*.24+spray*.17);
        vec3 col=mix(vec3(.068,.17,.24),vec3(.67,.76,.82),a*(.77+spray*.32));
        gl_FragColor=vec4(tint*col,a*mask);
        #include <colorspace_fragment>
      }`});for(let[e,n,r,i,a]of[[0,6.2,4.4,13.5,-60.18],[-2.2,6.1,1.5,13.4,-60.52],[2.2,6.14,.84,13.44,-60.58]]){let c=new dc(o,s);c.position.set(e,n,a),c.scale.set(r,i,1),t.add(c)}let c=new dc(new sp(1,1),new vp({transparent:!0,depthWrite:!1,uniforms:{clock:n,tint:r},vertexShader:`varying vec2 mistUV;void main(){mistUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:x3+`varying vec2 mistUV;uniform float clock;uniform vec3 tint;
      void main(){
        float d=length((mistUV-vec2(.5,.21))*vec2(2.,1.4));
        float a=(1.-smoothstep(.1,1.,d))*(.47+.67*grainTree(vec3(mistUV*5.-vec2(clock*.25,clock*.42),clock*.24)));
        gl_FragColor=vec4(tint*vec3(.61,.73,.81),a*.89);
        #include <colorspace_fragment>
      }`}));return c.scale.set(16,6.7,1),c.position.set(0,2.45,-50),t.add(c),(e,t)=>{n.value=e,r.value.setHex(0xffffff).lerp(i,t.x).lerp(a,t.y)}}var{PI:e6,cos:t6,sin:n6,abs:r6,max:i6,min:a6,hypot:o6}=Math,s6=e6*2,c6=(...e)=>new q(...e),l6=(e,t,n)=>c6(56+e,t,n),u6=[-1,1],d6=[[-9.2,-3.8,.56,1.14],[9,-3.1,-.55,1.09],[-12.2,5.5,1.73,1.03],[12.9,5.8,-1.24,1.2],[-9.4,14.3,2.25,1.07],[8.8,14.4,-2.51,.95],[-3.4,20,e6,1.25],[4.7,20.5,-2.77,1.28]];function f6(e,t){return a6(o6(i6(0,-e,e-56),t+20-n6(.21*e)*1.6),o6(e-56+n6(.37*t)*.83,i6(-t-21,0)),o6((e-56)*.66,t-4.3)-2.36)}var p6=0xb03523,m6=0xd9ae85,h6=0xb89465,g6=0xe7cd99,_6=4670777;function v6({scene:e,batch:t,block:n,shadow:r,H:i,rocks:a,fir:o,lamps:s}){let c=510994,l=(e,t)=>e+(t-e)*((c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296),u=e=>e[Math.floor(l(0,e.length))],d=C3(),f=new bp({metalness:.49,roughness:.58}),p=new bp({roughness:.91}),m=t(new _u(.87,1,1,9),d),h=t(new vu(1,1,8),p),g=t(new _u(1,1,1,8),p),_=t(new lp(1,.115,5,10).rotateX(e6/2),p),v=t(new gu,d),y=t(new cp(1,10,7),p),b=t(new _u(1,1,1,24),f),x=t(new bu(1),new Sp({flatShading:!0}),!1),S=c6(0,1,0);function C(e,t,n,r=m6,i=m,a=n){let o=t.clone().sub(e),s=e.clone().lerp(t,.5),c=new gn().setFromUnitVectors(S,o.clone().normalize());i(s.x,s.y,s.z,n,o.length(),a,r,0,c)}function w(e,t,n=3){for(let r=0;r<n;r++)_(e.x,e.y+r*t*.22,e.z,t,t,t,r%2?0x9d734b:h6)}function T(e,t,n){let r=e.clone().lerp(t,.78);C(e,r,n,u([0xcbab8b,0xe3c098,0xa67a5b])),C(r,t,n*.87,u([9859144,0xb98551,0xaa8258]),h)}function E(e,t,n){let r=e.clone().add(c6(0,t,0));return T(e,r,n),w(e.clone().lerp(r,.68),n*.97),r}let D=[],O=[],k=[],A=[],j=(e,t,n,r)=>{D.push(e.x,e.y,e.z),O.push(n,r),k.push(t.r,t.g,t.b)};function M(e,t,n,r){let i=D.length/3;for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let s=o/e,c=a/t;if(j(n(s,c),r(s,c),s,c),!o||!a)continue;let l=i+a*(e+1)+o,u=l-e-2;A.push(u,l-1,l,u,l,u+1)}}function N(e,t,n,r){let i=new fd(e,t,n);M(10,16,(e,t)=>{let n=i.getTangent(t),a=c6(0,0,1).cross(n).normalize(),o=n.clone().cross(a),s=r*(1.012-t**1.28)*(1-.035*t6(t*12*e6));return i.getPoint(t).addScaledVector(a,s*t6(e*s6)).addScaledVector(o,s*n6(e*s6))},(e,t)=>new J(g6).multiplyScalar((.32+a6(.8,t*3))*(.96+.04*t6(e*18))))}function P(e,t){let n=(n,r,i)=>e.clone().add(c6(n*t,r*t,i*t));function r(e,r,i,a,o,s,c=g6,l=0){let u=n(e,r,i);y(u.x,u.y,u.z,a*t,o*t,s*t,c,0,new gn().setFromAxisAngle(c6(0,0,1),l))}r(0,0,0,.41,.37,.27),r(0,-.24,.055,.263,.41,.225,0xd8ba86),r(0,-.51,.128,.173,.18,.16);for(let e of u6){let i=e;N(n(.28*i,.07,0),n(1.11*i,.12,-.09),n(1.26*i,.95,.25),.187*t),r(.26*i,-.07,.186,.134,.11,.074,2826521,.27*i),r(.25*i,.045,.2,.222,.063,.076,g6,.35*i),r(.071*i,-.495,.277,.035,.097,.017,3548704,-.32*i);for(let e=0;e<2;e++)C(n((.043+e*.077)*i,-.589,.16),n((.045+e*.082)*i,-.742+.057*e,.17),t*.042,g6,h)}}function F(e,t,n){let r=(r,i)=>e.clone().add(c6((r-.5)*t+i*.16,-n*i+i**8*(.14*r6(n6(r*e6*4))+.36*(1-r6(r*2-1))+.04*n6(87*r)),i*.085*n6(8*r+4*i)+.06*i+.035*n6(27*r)));M(32,34,r,(e,t)=>{let n=r6(e-.5)*2;return new J(t>.14&&t<.6&&r6(t-.51+.44*n)<.059&&n<.68||t>.28&&t<.68&&r6(t-.655+.42*n)<.04&&n<.52||t>.085&&t<.32&&r6(n*.83)+r6(t-.186)<.1?g6:n>.9?4529950:p6).multiplyScalar(.87+.14*t6(28*e)+.12*n6(t*8))}),C(r(-.13,0),r(1.13,0),.048,h6,g);for(let e=0;e<5;e++){let t=r(.07+.215*e,0);_(t.x,t.y,t.z,.066,.066,.066,h6,0,new gn().setFromAxisAngle(c6(0,0,1),e6/2))}}function I(e,t,i,a){let o=(n,r,o)=>l6(e+a*(n*t6(i)+o*n6(i)),a*r,t+a*(o*t6(i)-n*n6(i))),s=(e,t,n)=>o(n6(e)*n,t,t6(e)*n),c=u([0x9b6849,9851192,8738355,8611151]);r(e+56,t,a*9),n(e+56,t,a*2.85,0,0,a*5.4);for(let e=0;e<14;e++){let t=(e-.5)*s6/14,n=(e+.5)*s6/14;if(e!==0){for(let e=0;e<10;e++)C(s(t,.145+e*.218,2.45),s(n,.145+e*.218,2.45),a*.138,u([m6,0xb18e70,0xe4bf92]));for(let e=0;e<3;e++){let r=s(t+(n-t)*e/3,.12,2.58);x(r.x,r.y,r.z,.36,.31,.33,8480850,t)}}let r=s(t,2.29,2.58);C(s(t,-.05,2.67),r,a*.142),w(s(t,1.9,2.595),.132*a);let i=(e,r)=>{let i=3.13-r*2.69-.26*n6(r*e6);return s(t+(n-t)*e,2.15+r*2.45-.12*n6(e6*e)-.2*n6(r*e6),i)},o=new J(e%5==1?p6:c).multiplyScalar(l(.8,1.09));M(6,7,i,(e,t)=>o.clone().multiplyScalar((.73+.34*t)*(e===0||e===1?.55:1))),C(i(0,-.08),i(0,.94),.074*a),C(i(0,0),i(1,0),.06*a,8149309,g),e%2==0&&C(s(t,4.18,.91),s(t,5.19,.31),.075*a),C(s(t,4.49,.46),s(n,4.49,.46),.125*a,7952442,g)}let d=o(0,1,2.12);v(d.x,d.y,d.z,1.68*a,2.16*a,.32*a,2694679,i);for(let e of u6){let t=o(e*.78,2.31,2.8);C(o(e*.96,0,2.93),t,.121*a),C(t,o(-e*.42,3.08,2.24),.114*a),w(t,.126*a),M(7,10,(t,n)=>o(e*(.07+.81*t+.92*n*(1-t)),2.27-n*2.13,2.72+.22*n+.06*n6(13*t)),(e,t)=>new J(e<.16?h6:9257257).multiplyScalar(.58+.28*n6(14*e)+.35*(1-t)))}P(o(0,2.86,2.64),a*.58)}for(let e of d6)I(...e);for(let e of u6){n(56+9.64*e,-8.86,6.65,.34,0,2.05);for(let t=0;t<35;t++){let n=(3.16+t*.379)*e,r=l(1.72,2.35)+.53*t6(.69*t);T(l6(n,-.11,-8.9),l6(n+l(-.15,.15),r,-8.9+l(-.22,.22)),l(.16,.264)),t%3==0&&C(l6(n,.02,-7.89),l6(n,1.21,-8.81),.109)}for(let t of[.45,1.14])C(l6(e*3,t,-8.68),l6(e*16,t,-8.68),.083);for(let t of[0,.6]){let n=l6(e*3,0,-8.89+t);E(n,5.6-t,.34),w(n.clone().add(c6(0,.53,0)),.35,5),w(n.clone().add(c6(0,3.9,0)),.32,5)}n(56+e*3,-8.65,.47,.68,0,5.4),r(56+e*3,-8.65,2.15),N(l6(e*3,3.9,-8.93),l6(e*2.99,6.31,-8.88),l6(+e,7.14,-8.11),.37),C(l6(e*3,5.21,-8.36),l6(e*1.64,3.83,-8.36),.141),E(l6(e*4.45,0,-8.11),5.68,.145),F(l6(e*4.45,4.75,-7.92),1.72,3.16)}for(let e of[3.8,4.12])C(l6(-3.6,e,-8.42),l6(3.6,e,-8.42),.218);P(l6(0,4.11,-8.1),1.36);let L=(e,t)=>l6(4.29+3.8*e-.4*t,2.59+1.13*t-.2*n6(e6*e)-.23*n6(e6*t)+.045*n6(33*e),5.96-3.2*t);M(25,12,L,(e,t)=>new J(e<.045||e>.955||t<.07?7356973:e>.68?0x9f6439:8861479).multiplyScalar(.78+.17*t6(e*33)+.1*n6(22*t)));for(let e of[0,1])for(let t of[0,1]){let r=L(e,t),i=c6(r.x,.01,r.z);E(i,r.y+.77,.112),C(r,L(1-e,t),.062),C(r,L(e,1-t),.062),w(r,.12),n(i.x,i.z,.115,0,0,r.y)}for(let e=0;e<16;e++){let t=L(e/16,0),n=L((e+1)/16,0);M(3,2,(r,i)=>t.clone().lerp(n,r).add(c6(0,-i*(.15+.155*n6(e6*r)+.076*t6(e*3)),.04*i)),()=>new J(e%3?0x9a4832:0xb48658))}for(let e=0;e<6;e++)v(62,1+e*.012,5.16+e*.15,3.34,.085,.14,0xc18a61);for(let e of u6)C(l6(6+e*1.42,0,5.45),l6(6+e*1.42,1.08,5.48),.14),C(l6(6+e*1.42,0,5.45),l6(6-e*1.42,1.08,5.48),.086);for(let e=0;e<8;e++){let t=5.9+e*.26,n=l6(t,l(1.89,2.6),3.51+.25*n6(e));C(l6(t+.38,0,3.17),n,.034,0xe6cc93),C(n,n.clone().add(c6(-.073,.39,.05)),.072,0x9c968b,h),C(l6(t-.21,1.32,3.1),l6(t+.82,1.32,3.1),.063)}for(let e of[5.77,7.88])C(l6(e,0,3.1),l6(e,1.49,3.1),.079);for(let e=0;e<7;e++){let t=l6(4.58+e*.455,1.087,5.58);y(t.x,t.y,t.z,.195,.083,.36,e%2?9994604:9920846,.13*e),C(t.clone().add(c6(0,.09,-.31)),t.clone().add(c6(0,.09,.31)),.029,h6,g)}n(62,4.46,1.83,1.46,0,1.3),r(62,4.52,7,5);for(let[e,t,i]of[[3.67,6.6,.86],[4.5,6.9,1.06],[4.53,7.74,.81],[-5.6,-1.9,1.05],[-3.9,8,.88],[-4.64,7.66,.74]]){for(let n=0;n<12;n++){let r=n*s6/12;v(56+e+.423*i*n6(r),.525*i,t+.423*i*t6(r),.218*i,1.05*i,.081*i,u([0xefd3af,0xdba577,0xf1be96]),r)}for(let n of[.13,.86]){b(56+e,n*i,t,.492*i,.09*i,.492*i,_6);for(let r=0;r<8;r++){let a=r*s6/8;y(56+e+.493*i*t6(a),n*i,t+.493*i*n6(a),.019,.019,.019,0x9d795a)}}g(56+e,i,t,.408*i,.048*i,.408*i,7423020),r(56+e,t,2*i),n(56+e,t,.46*i,0,0,1.05*i)}let R=[];function z(e,t,n,i){R.push({x:e,y:t,z:n,s:i}),s.push([e,n,t+.65*i]);for(let r=0;r<10;r++){let a=r*s6/10;C(c6(e+.69*i*t6(a),t,n+.69*i*n6(a)),c6(e+.08*i*n6(a),t+.47*i,n+.08*i*t6(a)),.103*i,5650473)}r(e,n,3.42*i)}let B=l6(-4.83,0,3.75);for(let e=0;e<14;e++){let t=e*s6/14;x(B.x+t6(t),.22,B.z+n6(t),.33,.32,.34,u([6310211,7429709,9992291]),t)}n(B.x,B.z,1.27,0,0,1.2),z(B.x,.27,B.z,1.28);for(let e of u6){let t=l6(-4.83+1.05*e,0,2.88);E(t,3.78,.2),w(t.clone().add(c6(0,2.28,0)),.205,5),N(t.clone().add(c6(0,2.56,0)),t.clone().add(c6(.58*e,3.23,0)),t.clone().add(c6(.52*e,4.42,.53)),.193),n(t.x,t.z,.19,0,0,3.7);let r=l6(e*3.19,0,-1.75);E(r,2.65,.132),b(r.x,2.04,r.z,.27,.22,.27,_6),w(r.clone().add(c6(0,1.64,0)),.146),z(r.x,2.13,r.z,.45),n(r.x,r.z,.166,0,0,2.48)}C(l6(-6.32,2.63,2.87),l6(-3.27,2.63,2.87),.179),P(l6(-4.83,2.81,3.09),.94);for(let e=0;e<6;e++){let t=e*e6/3;C(c6(28+.68*t6(t),0,-20+.68*n6(t)),c6(28-.53*t6(t),1.49,-20-.53*n6(t)),.092),T(c6(28+.51*t6(t),1.46,-20+.51*n6(t)),c6(28+.74*t6(t),2.03,-20+.74*n6(t)),.094)}w(c6(28,.67,-20),.255),b(28,1.45,-20,.613,.24,.613,_6),z(28,1.59,-20,.85),n(28,-20,.71,0,0,1.9);for(let[e,t,i]of[[-4.74,10.4,1.23],[6.64,11.47,.95],[-6.13,-7,.84],[5.25,-6.71,1.05],[16,4,1.3],[-17,14,1],[16,-21,1.1]]){let a=l6(e,0,t),o=l6(e+.18,2.4*i,t);C(a,o,.21*i);for(let e=0;e<6;e++){let t=e*2.39,n=o.clone().add(c6(i*t6(t),i*(.56+.2*e),i*n6(t)));C(a.clone().lerp(o,.67+.057*e),n,.122*i);for(let e=0;e<3;e++){let r=n.clone().add(c6(i*t6(t+e),l(.39,1.13)*i,i*n6(t+e)));C(n,r,.064*i),C(r,r.clone().add(c6(.57*t6(t),.54,.56*n6(t))),.043*i,m6,h)}}r(a.x,t,3),n(a.x,t,.24,0,0,3.4)}for(let e=0;e<530;e++){let t=l(16,74),n=l(-30,18);if(n>-9&&t<42||f6(t,n)<l(-1.87,1.68))continue;let r=l(.022,.144);x(t,i(t,n),n,r,r*.7,r*.74,u([0x997b62,7823171,5587766]),e)}for(let e=0;e<130;e++){let e=l(16,78),t=l(-31.6,-30.4),n=l(.36,1.34);a(e,i(e,t),t,n,n*.62,n*.81,0xb9a390,e)}for(let e=0;e<139;e++){let t=e%3,n=l(t===0?73:37,90),r=t===0?l(-53,38):t===1?l(23,45):l(-56,-42),s=l(1.82,7.5);a(n,i(n,r)-.21,r,s*.62,s,s*.64,0xb4a18c,e),e%3&&o(n+.32,i(n,r)+s*1.16,r-.87,s*.66,s*1.22,1,0xb09c77,e)}let ee=new sp(59,1,118,31),V=ee.attributes.position,te=ee.attributes.uv;for(let e=0;e<V.count;e++){let t=V.getX(e)+76,n=V.getY(e)+.5,r=(19+1.8*n6(.9*t)+n6(t*.56)*2.1+3*t6(.42*t)+1.15*n6(2.78*t))*n-2;V.setXYZ(e,t,r,-60+1.21*n6(t*1.26)+n6(.72*r+t*.08)+3.13*n6(t*.66)-5*n),te.setXY(e,t*.12,r*.15)}ee.computeVertexNormals(),e.add(new dc(ee,new bp({map:i4(`cliff`),normalMap:i4(`cliff-normal`,1,!0),color:0xe8b191})));let H=new xo;H.setAttribute(`position`,new Y(D,3)),H.setAttribute(`uv`,new Y(O,2)),H.setAttribute(`color`,new Y(k,3)),H.setIndex(A),H.computeVertexNormals();let ne=new bp({map:i4(`path`),vertexColors:!0,side:2,roughness:.97});ne.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 hide=texture2D(map,vMapUv).rgb;
      float grain=texture2D(map,8.*vMapUv).r;
      diffuseColor.rgb*=clamp(.43+1.6*hide.r+.73*grain,.54,1.27);`)};let re=new dc(H,ne);re.castShadow=re.receiveShadow=!0,e.add(re);for(let e of[m,h,g,_,v,y,b,x])e.bake();let ie=e3(),ae=[];for(let t of R){let n=new ys(new as({map:ie,color:0xff6017,blending:2,depthWrite:!1}));n.position.set(t.x,t.y+t.s*.65,t.z),n.scale.setScalar(t.s*3.65),e.add(n),ae.push(n)}let oe={value:0},se=new Es({map:i4(`path`),transparent:!0,side:2,blending:2,depthWrite:!1,fog:!1});se.forceSinglePass=!0,se.onBeforeCompile=e=>{e.uniforms.clock=oe,e.fragmentShader=`uniform float clock;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 p=vMapUv;
      float h=p.y;
      float wind=.052*h*(sin(11.*h-clock*7.)+sin(h*7.-clock*4.))+h*h*.14;
      float x=abs(p.x-.5-wind);
      vec2 flow=vec2(p.x,h*.53-clock*.49);
      float n=texture2D(map,flow).r+.46*texture2D(map,flow*2.5).g;
      float strength=(1.-h)*(.41+.86*n)-x*1.91;
      float base=smoothstep(.0,.19,h);
      diffuseColor.a=base*smoothstep(.095,.223,strength)*.64*(1.-.52*h);
      diffuseColor.rgb=mix(vec3(1.,.094,.009),vec3(1.,.81,.19),smoothstep(.1,.55,strength));
    `)};let ce=t(new sp,se,!1,!1);for(let{x:e,y:t,z:n,s:r}of R)for(let i=0;i<4;i++){let a=i*e6/2,o=r*(1.2+.46*n6(a+.7));ce(e+r*.132*t6(a),t+o*.5+r*.12,n+r*.13*n6(a),r,o,r,0xffffff,a*.71)}ce.bake();let le=new xo,ue=[];for(let e of R)for(let t=0;t<22;t++)ue.push({...e,phase:l(0,1),angle:l(0,s6),r:l(.15,.55)});let de=new Y(new Float32Array(ue.length*3),3),fe=new Y(new Float32Array(ue.length*3),3);le.setAttribute(`color`,fe),le.setAttribute(`position`,de);let pe=new lu(le,new iu({map:ie,size:.093,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));return pe.frustumCulled=!1,e.add(pe),(e,t)=>{oe.value=e;for(let t=0;t<ue.length;t++){let{x:n,y:r,z:i,s:a,r:o,angle:s,phase:c}=ue[t],l=(c+e*.81)%1,u=o*a*(1+l);de.setXYZ(t,n+t6(s+l*3)*u+l*.37,r+a*(.39+l*(2.57-o*1.6)),i+n6(s+l)*u);let d=n6(l*e6);fe.setXYZ(t,2*d,.51*d,.08*d)}fe.needsUpdate=!0,de.needsUpdate=!0,ae.forEach((n,r)=>n.material.opacity=.87+.13*n6(e*4+r)+t.y*.61)}}var{PI:y6,sin:b6,cos:x6,abs:S6,hypot:C6,max:w6,min:T6}=Math,E6=[[-9.6,-4.8,.39,0],[9.8,-4.6,-.38,1],[-13.5,3.5,1.29,1],[13.8,4.4,-1.47,2],[-11,13,1.85,2],[10,13,-1.87,0],[-5.4,21,2.94,1],[4.3,21,-2.92,2],[-21,-9,.12,2],[20,-2,-.3,0],[21,15,-1.91,1],[-22,13,1.2,0]],eb=[-4.6,3.7],tb=[[5.8,4.65,-.78,1],[8,.7,-.92,0],[-7.4,10.5,1.5,2]],nb=(e,t,n)=>w6(t,T6(n,e)),rb=e=>(e=nb(e,0,1))*e*(3-2*e),ib=(e,t)=>{let n=T6(e-15,41-e,t+9),r=w6(-e-19,e-74,t-20,n),i=(1.7+b6(.35*e+.2*t)+x6(.4*t-.25*e))*(.3+.018*w6(r,0)),a=rb((S6(e)-2.4)/5.5),o=rb((-t-42)/10)*((i*2+1.28)*a-.28);return rb(r/8)*i+5*rb(n/7)+o-1.8*rb((-t-30)/3)*rb((t+42)/3)},ab=(e,t)=>T6(11.7-C6(e*.99,t-4.8),3.05-S6(e)+T6(0,(t+7)*.9,18-t));function ob(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new fu(n);return r.colorSpace=lt,r}var sb=(...e)=>new q(...e),cb=e=>new J(e);function lb(e){let t=3788,i=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,a=(e,t)=>e+i()*(t-e),o=e=>e[Math.floor(i()*e.length)],s=b3(),c=[];function l(t,n=0,r=0,i=0,a=0){return t.position.set(n,r,i),t.rotation.y=a,e.add(t),t}function u(e,t,...n){return l(new dc(e,t),...n)}function d(e,t,n,r=0,i=0,a=3){c.push({x:e,z:t,w:n,d:r,s:b6(i),c:x6(i),h:a})}let f=i4(`skyline`);f.wrapS=r,f.wrapT=n;let p=u(new _u(110,110,70,216,1,!0,y6*.52),new Es({map:f,side:1,fog:!1,toneMapped:!1})),m=p.geometry.attributes.uv;for(let e=0;e<m.count;e++){let t=m.getX(e);m.setX(e,2-2*t)}e.background=cb(`#1474d9`),e.fog=new xi(0xbbdff9,.015);let h=new lh(0xc7dcff,0xf5d9c9,.81),g=new tg(0xffecd0,2.86),_=new tg(0xfff1d6,.82);_.position.set(10,6,-21),e.add(_),e.add(g,g.target,h),g.castShadow=!0,Object.assign(g.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:2,far:95}),g.shadow.mapSize.set(2048,2048),g.shadow.bias=-23e-5,g.shadow.normalBias=.026,g.shadow.radius=2;function v(t,n,r=!0,i=!0){let a=[];function o(e,t,n,r,i,o,s,c=0,l){let u=l||new gn().setFromAxisAngle(sb(0,1,0),c);a.push([new fr().compose(sb(e,t,n),u,sb(r,i,o)),cb(s)])}return o.bake=()=>{if(!a.length)return;let o=new ul(t,n,a.length);return a.forEach(([e,t],n)=>{o.setMatrixAt(n,e),o.setColorAt(n,t)}),o.castShadow=r,o.receiveShadow=i,e.add(o),a.length=0,o},o}let y=ob(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`#211027df`),n.addColorStop(.4,`#39243292`),n.addColorStop(1,`#59374400`),e.fillStyle=n,e.fillRect(0,0,t,t)}),b=new sp().rotateX(-y6/2),x=new Es({map:y,transparent:!0,opacity:.65,depthWrite:!1}),S=v(b,x,!1,!1);function C(e,t,n,r=n,i=0){S(e,ib(e,t)+.021,t,n,1,r,0xffffff,i)}let w=function(e){let t=e.onBeforeCompile;return e.onBeforeCompile=e=>{t(e),e.fragmentShader=e.fragmentShader.replace(`stone*=vec3`,`
      vec3 loam=mix(earth*vec3(1.76,1.12,.79),lawn*vec3(1.42,.89,.51),.25);
      vec3 ochre=mix(loam,earth*vec3(2.48,1.73,1.19),dry);
      wild=mix(wild,ochre,vColor.b);
      stone*=vec3`)},e}(a4());for(let[e,n]of[[132,0],[40,86]]){let r=t,i=new sp(e,132,e*2,264).rotateX(-y6/2).translate(n,0,0),o=i.attributes.position,s=[],c=[];for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e);i.attributes.uv.setX(e,(t+66)/132),o.setY(e,ib(t,n));let r=b6(t*1.15+b6(n*1.7))*b6(n*.89+b6(t*2)),l=ab(t,n)+.2*r+a(-.17,.17),u=S6(t-1.9*b6((n+7)*.23))-1.2+.52*r+a(-.18,.18),d=rb((t-17+2*r)/27),f=2.36-f6(t,n)+.5*r,p=rb(w6(1-u,l+1.3,1-S6(n+31),f)),m=a(.94,1.04)*(.99+r*.048+.07*b6((t+n)*.91));s.push(m,p,d),c.push(rb(l+.5))}i.setAttribute(`color`,new Y(s,3)),i.setAttribute(`paved`,new Y(c,1)),i.computeVertexNormals(),u(i,w).receiveShadow=!0,n&&(t=r)}let T=l4(e),E=e.children.find(e=>e.isReflector);E.scale.x=1.39,E.position.x=21;for(let[e,t,n,r]of E6)l(s.house(r),e,ib(e,t),t,n),d(e,t,3.6,3.32,n,9),C(e,t,12,11,n);let D=l(s.fountain(),eb[0],0,eb[1]);d(...eb,2.28),C(...eb,6.7);for(let[e,t,n,r]of tb)l(s.stall(r),e,0,t,n),C(e,t,6,4,n),d(e,t,1.83,1.07,n);let O=[[-3.5,-4],[3.5,-4],[-8,1],[4,7.2],[-4.4,13],[4.4,13],[-3.3,-9],[3.3,-9]];for(let[e,t]of O)l(s.lamp(),e,0,t,e<0?1:-1),C(e,t,1.38),d(e,t,.19,0,0,0);l(s.sign(),2.6,0,-6.7,-.42),d(2.6,-6.7,.25,0,0,0);for(let[e,t]of[[6.4,6],[6.2,7],[-7.3,-.12],[-6.4,-.5],[-6.1,9],[3.94,8.4],[4.87,8.1]])l(s.crate(),e,0,t,i()),d(e,t,.48,0,0,.84),C(e,t,2.1),i()>.4&&l(s.crate(),e,.835,t,i());let k=new Sp({map:i4(`bark`),color:0xeae7d9}),A=v(new _u(.72,1,1,12),C3()),j=v(new gu,k),M=v(...w3()),N=E3(e),P=new _d;P.moveTo(-4,-1),P.lineTo(-4,6.52),P.lineTo(4,6.52),P.lineTo(4,-1),P.lineTo(3.35,-1),P.lineTo(3.35,2.34),P.absarc(0,2.34,3.35,0,y6,!1),P.lineTo(-3.35,-1),P.closePath();let F=i4(`lane`,.17),I=v(new np(P,{depth:2,bevelEnabled:!1}),new bp({map:F}),!1,!1);for(let e=-5;e<=5;e++){let t=8*e;I(t,0,-45,1,1,1,0xc1b6a6);for(let e=0;e<21;e++){let n=(e+.5)*y6/21,r=new gn().setFromAxisAngle(sb(0,0,1),n);j(t+3.59*x6(n),2.34+3.59*b6(n),-42.95,e===10?.8:.48,.51,.22,e%2?0xe5d8c2:0xdac6a9,0,r)}j(t+4,2.37,-44,1.65,.32,2.75,0xc5b39b);for(let e=0;e<6;e++){let n=1.93-e*.055;j(t+4,-.37+e*.455,-44,n,.448,n+.8,e%2?0xaa9e86:0xbcac98)}for(let e of[.12,1.72])j(t+4,e,-44,2.02,.15,2.98,0xe8d6b4);j(t,6.47,-44,8,.36,2.77,0xeaddc2),j(t,7.35,-43.1,8,.12,.18,6440758);for(let e=0;e<8;e++)j(t-4+e,6.96,-43.1,.12,.84,.11,6574660);j(t-4,7.06,-43.1,.45,1.13,.45,0xeee0c3)}I.bake();function L(e,t,n,r,i=A){let a=t.clone().sub(e),o=t.clone().add(e).multiplyScalar(.5),s=new gn().setFromUnitVectors(sb(0,1,0),a.clone().normalize());i(o.x,o.y,o.z,n,e.distanceTo(t),n,r,0,s)}for(let e of[-1,1]){for(let t=0;t<=7;t++){let n=(3.1+t*1.95)*e,r=-9.28;if(j(n,.53,r,.17,1.17,.17,8996392),j(n,1.14,r,.21,.09,.21,0xd59255),t<7)for(let t of[.4,.84])j(n+.97*e,t,r,1.98,.132,.09,0xab6a3b)}if(e<0)for(let t=0;t<12;t++){let n=e*17,r=-9.3-1.94*t;if(j(n,.53,r,.16,1.16,.16,8996392),t<11)for(let e of[.4,.84])j(n,e,r-.97,.12,.12,1.94,0xab6a3b)}}function R(e,t,n,r,i,o,s){function c(a){return sb(e+a*(n-e),i-o*b6(a*y6),t+a*(r-t))}let l=[],d=[];function f(e,t,n,r){l.push(...e.toArray(),...t.toArray(),...n.toArray());let i=cb(r);for(let e=0;e<3;e++)d.push(...i.toArray())}for(let e=0;e<s;e++){L(c(e/s),c((e+1)/s),.018,4796194);let t=c((e+.12)/s),n=c((e+.88)/s),r=c((e+.5)/s),i=r.clone().add(sb(.09,-a(.52,.76),.16));f(t,n,i,[0x994633,0xcf9c61,3561048,0xd8c6a6][e%4]);let o=i.clone().sub(r);r.z+=.012,f(r.clone().addScaledVector(o,.13),r.clone().addScaledVector(o,.5),r.clone().add(sb(-.085,-.2,0)),0xffeab1)}let p=new xo;p.setAttribute(`position`,new Y(l,3)),p.setAttribute(`color`,new Y(d,3)),p.computeVertexNormals(),u(p,new Sp({vertexColors:!0,side:2})).castShadow=!0}R(-9,7,8.8,5.35,6.58,1.2,24),R(-7,15.4,8,14,5.82,1.1,22);let z={value:0},B=v4(v,a,z,L),{fir:ee,clump:V}=B;function te(e,t,n,r=0xffffff){let i=ib(e,t),o=sb(e+.12*n,i+2.9*n,t),s=sb(e-.11*n,i+1.62*n,t+.085*n);L(sb(e,i-.35,t),s.clone().add(sb(0,.16,0)),.37*n,0xffffff),L(s,o,.284*n,0xf7f4ee);for(let r=0;r<7;r++){let a=r*2.4+e;L(sb(e+x6(a)*.27*n,i+(.46+.24*b6(a))*n,t+b6(a)*.27*n),sb(e+.76*n*x6(a),i-.085,t+.76*n*b6(a)),.153*n,0xebe4d8)}C(e,t,n*3.4),S6(e)<18&&d(e,t,.32*n,0,0,2);for(let c=0;c<13;c++){let l=c*2.4,u=c/13,d=(1-u*.76)*n*a(1.63,2.28),f=sb(e+x6(l)*d,i+(3.6+2.3*u)*n,t+b6(l)*d),p=o.clone().lerp(f,.57);p.y-=.4*n,L(s.clone().lerp(o,.25+u*.63),p,.159*n,0xffffff),L(p,f,.093*n,0xffffff),L(p,f.clone().add(sb(.74*n*x6(l+1),.28*n,.78*n*b6(l+1))),.063*n,0xffffff);for(let e=0;e<4;e++){let t=e*2.4+l;L(f,f.clone().add(sb(n*x6(t)*.96,(e*.27-.22)*n,n*b6(t)*.96)),.029*n,0xada695)}V(f.x,f.y,f.z,3.35*n,2.68*n,cb(r).multiplyScalar(.67+u*.42))}}for(let[e,t,n,r]of[[-6.25,7.9,1.36],[7.83,8.6,1.29],[5.5,-.25,1.04],[-5.55,-.8,.87,0xfeba81],[-4.9,-8,.92],[5.1,-8.1,.8,0xfdb987],[-6.5,15,1.21],[5.1,14,1.05],[12.9,-16,1.28],[-13,-21,1.5],[7.9,-29,1],[-12,-30,1],[-16,5,1.2]])te(e,t,n,r);o4(e,a,ee);let H=[[-6.8,6.45],[-7.8,6],[-7.1,7.6],[-5.6,8.2],[4.8,8.94],[5.8,8.84],[6.7,8.37],[5,1],[-5,-1],[-4.6,-1.4],[-4.8,14],[4.94,13.3]];for(let e=0;e<210;e++){let e=a(-54,54),t=a(-59,45);if(S6(e)<18&&t>-41&&t<24)continue;e>15&&t>-41&&t<24&&(e=23+i()*13,t=w6(t,-4));let n=a(4.6,14.6)*(t<-40&&S6(e)<9?.42:1)*(t<-40&&S6(e)<3.9?0:1);ee(e,ib(e,t)+n*.485,t,n*.54,n,1,o([0xaadddd,9815729,0xc9e1c3]),e)}for(let e=0;e<132;e++){let e=a(-36,36),t=a(-60,-47),n=a(4.5,11.2)*(S6(e)<4?.065:1);ee(e,ib(e,t)+n*.45,t,n*.63,n,1,o([0xaadddd,8829067,9616826]),a(-.32,.32))}for(let e=0;e<200;e++){let e=o([-1,1])*a(14.2,40),t=a(-42,21);e>0&&t<-6&&t>-32&&(t=-6+.28*(t+32));let n=a(.37,2.5);M(e,ib(e,t)+.1,t,n,n*a(.65,1.2),n*.87,o([0x989991,0x9b9588,0xafb9b7]),i()*6),H.push([e-.9,t])}for(let e=0;e<49;e++){let e=a(-16,16),t=a(-31.2,-30),n=a(.34,1.34);M(e,ib(e,t)+.07,t,n,n*.51,n*.8,9804180,e)}for(let[e,t]of H){let n=a(1.2,2.34);S6(e)<21&&V(e,ib(e,t)+n*.172,t,n,n*.72,0xe3eace),C(e,t,n*1.7)}for(let e=0;e<95;e++){let t=a(-25,25),n=a(-42,-40.6),r=a(.26,1.3);M(t,ib(t,n)+.12,n,r,r*.66,r*.87,0xb2b4ad,e),e%3==0&&V(t,ib(t,n)+.33,n-.36,r*1.56,r*.91,0xe2ebca)}for(let e=0;e<64;e++){let t=a(-8,8),n=a(-54,-45),r=a(.29,1.74)*(.31+rb(S6(t)*.28));M(t,ib(t,n)+.04,n,r,r*.71,r*.83,0xa5a7a2,e*.91)}let ne=v6({scene:e,batch:v,block:d,shadow:C,H:ib,rocks:M,fir:ee,lamps:O});B.bake(),M.bake(),A.bake(),j.bake(),S.bake();function re(e){let t=new xo,n=[],r=[],i=[],o=[];function s(e,t,s,c,l,u,d,f){let p=n.length/3,m=x6(c),h=b6(c),g=t+l,_=h*d+.031,v=-m*d,y=a(.76,1.17),b=(e,t,r,a,s=1)=>{n.push(e,t,r),i.push(a*y*s,a*y,a*y*(f?1.42:1)),o.push(m*.34,1,h*.34)},x=e+.29*_,S=s+.29*v,C=t+l*.63;if(b(e-m*u,t,s,.27),b(e+m*u,t,s,.27),b(x+m*u*.62,C,S+h*u*.62,.88),b(x-m*u*.62,C,S-h*u*.62,.88),b(e+_,g,s+v,1.33,1.08),r.push(p,p+1,p+2,p,p+2,p+3,p+3,p+2,p+4),f){let t=p+5;b(e+_,g-.022,s+v,1.28,1.45),b(e+_+m*.008,g+.045,s+v+h*.008,1.46,1.59),b(e+_-m*.008,g+.045,s+v-h*.008,1.46,1.59),b(e+_*1.18,g+.11,s+v*1.18,1.65,1.55),r.push(t,t+1,t+2,t+2,t+1,t+3)}}for(let t=0;t<17;t++){let n=t*2.4,r=a(.004,.011),i=e&&t%5==0;s(a(-.17,.17),-.011,a(-.17,.17),n,i?a(.28,.56):a(.14,.36),i?.004:r,a(.045,.22),i)}return t.setAttribute(`position`,new Y(n,3)),t.setAttribute(`normal`,new Y(o,3)),t.setAttribute(`color`,new Y(i,3)),t.setIndex(r),t}let ie=new Sp({vertexColors:!0,side:2});ie.onBeforeCompile=e=>{e.uniforms.clock=z,e.vertexShader=`uniform float clock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      vec3 transformed=position;
      vec2 plot=instanceMatrix[3].xz;
      float wind=.65*sin(plot.x+plot.y-clock*1.83)+.30*sin(plot.y*.68+position.x*5.+clock*3.);
      transformed.x+=position.y*position.y*(.45*wind+.14);
      transformed.z+=position.y*position.y*(.26*wind);
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`)};let ae=v(re(!1),ie,!1,!0),oe=v(re(!0),ie,!1,!0),se=v(new _u(.0016,.0032,1,3),new Sp,!1,!0),ce=v(T3(),new Sp({vertexColors:!0,side:2}),!1,!0),le=v(new ap(1),new Sp,!1,!0),ue=E6.map(([e,t,n])=>({x:e,z:t,c:x6(n),s:b6(n)}));function de(e,t,n=0,r=!1){if(t>-32&&(_e(e,t,0,.25)||ue.some(n=>{let r=e-n.x,i=t-n.z,a=r*n.s+i*n.c;return a>3&&a<4.5&&S6(r*n.c-i*n.s)<1.5})))return;let s=b6(e*.62+t*.7)*b6(t*1.57+b6(e*2))*.5+.5,c=cb(6583361).lerp(cb(0x9c9c52),s).multiplyScalar(a(.79,1.08)),l=a(.42,.92)*(.86+.48*s);if((i()<.16?oe:ae)(e,n,t,a(.84,1.12),l,a(.86,1.16),c,i()*y6*2),r){let r=o([0xf0e8d4,0xd5ae50,0xdacead,0xcc7e76,0xf6e5b8,9016265]);for(let i=0;i<4;i++){let i=e+a(-.22,.22),o=t+a(-.22,.22),s=a(.16,.44);se(i,n+s*.5,o,1,s,1,c);let l=new gn().setFromEuler(new Sr(.39+.26*x6(i*17),o,.48*b6(o*13))),u=a(.028,.049);ce(i,n+s,o,u,.035,u,r,0,l),le(i,n+s+.014,o+.005,.014,.012,.013,0xd5a53a,o)}}}for(let e=0;e<14800;e++){let e=a(-17,17),t=a(-30,18);if(f6(e,t)<.92||ab(e,t)>-.25||S6(e-1.9*b6((t+7)*.23))<a(.83,1.85))continue;let n=b6(e*1.63+b6(t*2.73))*x6(t*1.03);de(e,t,0,i()<.025+.16*w6(0,n))}for(let[e,t]of H.slice(0,12))for(let n=0;n<44;n++)de(e+a(-1,1),t+a(-.9,.9),0,i()<.34);for(let e=0;e<1700;e++){let e=a(-21,21),t=a(-47,-40.8);de(e,t,ib(e,t))}ae.bake(),oe.bake(),ce.bake(),le.bake(),se.bake();let fe=v(re(!0),ie,!1,!0);for(let e=0;e<6400;e++){let e=a(16,73),t=a(-31,18);if(f6(e,t)<a(.8,1.85)||_e(e,t,0,0))continue;let n=b6(e*.95+t*.37)*b6(t*1.17+b6(e));if(n<-.2)continue;let r=cb(7831625).lerp(cb(0xc3a066),rb((e-15)/29)).multiplyScalar(a(.54,1.17));fe(e,ib(e,t),t,a(1.1,1.7),a(.27,.76)*(.8+.52*n),1.1,r,i()*y6*2)}fe.bake();let pe=new xo,me=Array.from({length:85},()=>[i()*6.28,a(.18,.36),i()]);pe.setAttribute(`position`,new Y(new Float32Array(me.length*3),3)),l(new lu(pe,new iu({map:ob(32,(e,t)=>{e.fillStyle=`#ddf7ff`,e.beginPath(),e.arc(t/2,t/2,t*.46,0,y6*2),e.fill()}),color:0xd9f9ff,size:.032,transparent:!0,opacity:.66,depthWrite:!1,blending:2})),eb[0],0,eb[1]);let he=new xo,ge=Array.from({length:304},()=>[a(-13,13),a(0,8),a(-20,17)]);he.setAttribute(`position`,new Y(ge.flat(),3)),l(new lu(he,new iu({map:ob(64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`#ffffff`),n.addColorStop(.18,`#fff9c7`),n.addColorStop(.35,`#ffcf5866`),n.addColorStop(1,`#ffb32700`),e.fillStyle=n,e.fillRect(0,0,t,t)}),size:.077,transparent:!0,opacity:.44,depthWrite:!1,blending:2})));for(let e of[-1,1])d(10*e,-9.27,6.88,.1,0,1.18);function _e(e,t,n=0,r=.32){return e>14&&e<42&&t>-9&&n<4||c.some(i=>{if(n>i.h)return!1;let a=e-i.x,o=t-i.z;return i.d?S6(a*i.c-o*i.s)<i.w+r&&S6(o*i.c+a*i.s)<i.d+r:a*a+o*o<(i.w+r)**2})}let ve=x4(e,p,g,h,_,O,s,[]);return{update:function(e,t,n){z.value=e;let r=pe.attributes.position;me.forEach(([t,n,i],a)=>{let o=(e*1.38+i)%1,s=1.59+n*o;r.setXYZ(a,x6(t)*s,.75+4*n*o*(1-o),b6(t)*s)}),r.needsUpdate=!0,p.position.copy(t.position),p.position.y+=17,D.userData.animate(e),ve.update(e,n),ne(e,ve.phase),N(e,ve.phase),T(e,ve.phase);let i=he.attributes.position;ge.forEach(([t,n,r],a)=>i.setXYZ(a,t+b6(e*.42+a)*1.1,n+x6(e*.8+a)*.61,r+.42*b6(e*.79+a))),i.needsUpdate=!0},move:function(e,t,n){let r=nb(e.x+t,-14,70),i=nb(e.z+n,-29.7,16.8);_e(r,e.z)||(e.x=r),_e(e.x,i)||(e.z=i)},blocked:_e,actorShadow:function(e){let t=new dc(b,x);t.scale.set(1.18,1,.85),t.position.y=.024,e.add(t)},block:d,light:ve}}function ub(){let e=document.createElement(`canvas`);e.width=1440,e.height=1200;let t=e.getContext(`2d`);t.translate(440,600),t.scale(10,10);let n=71363,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=(e,n,r,i)=>{t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()},a=t.createLinearGradient(14,0,45,0);a.addColorStop(0,`#a1b86a`),a.addColorStop(1,`#bf945c`),t.fillStyle=a,t.fillRect(-44,-60,144,120);for(let e=0;e<3100;e++)i(r()*144-44,r()*120-60,r()*5,r()<.5?`#dee78922`:`#44846f16`);for(let e=0;e<3600;e++){let e=r()*144-44,t=r()*120-60;if(e>-15&&e<71&&t>-32&&t<19&&(t<-9||e<15||e>41))continue;let n=r()*1.46+.6;e>27&&r()<.67?(i(e,t+.25,n,`#553b3090`),i(e,t,n,`#926747`),i(e-.27,t-.45,n*.66,`#ce9c6a`)):(i(e,t+.28,n,`#294e4677`),i(e,t,n,`#497e53`),i(e-.22,t-.21,n*.86,r()<.5?`#669255`:`#76a052`),i(e-.35,t-.38,n*.56,`#badd7259`))}function o(e,n,r){t.strokeStyle=n,t.lineWidth=r,t.lineJoin=t.lineCap=`round`,t.beginPath(),e.forEach(([e,n])=>t.lineTo(e,n)),t.stroke()}let s=[[-45,-31],[-27,-33],[-17,-35],[0,-36],[16,-37],[25,-36],[37,-35],[56,-36],[71,-35],[86,-33],[103,-35]];o(s,`#edd79b`,10),o(s,`#7cd1ce`,8.5),o(s,`#549fb5`,6),o([[0,21],[0,-7],[2,-15],[1,-24],[-2,-29]],`#dfc68c`,3.5),o([[-15,2],[16,2]],`#e0c38b`,5),i(0,5,11.6,`#c9af77`),i(0,5,11,`#ebd39b`);for(let[e,t]of[[-6,8],[7,9],[5,0],[-5,-1],[5,-8],[-5,-8],[-6,15],[5,14]])i(e,t,2.4,`#91a457`),i(e-.3,t-.5,1.79,`#b4c266`);i(...eb,2.5,`#ad925f`),i(...eb,2.13,`#fdf0c4`),i(...eb,1.7,`#5abcbc`),i(...eb,.63,`#e9efdd`),o(Array.from({length:29},(e,t)=>[2*t,-20+1.6*Math.sin(t*.42)]),`#e4c889`,2.85),o([[56,21],[56,7.6],[55,-7],[57,-14],[56,-20]],`#ebcb93`,3.7),i(56,4.65,10.8,`#a97445`),i(56,4.65,10.3,`#d9a968`),i(51.17,3.75,1.53,`#654133`),i(51.17,3.75,1.14,`#fa8f39`),o([[59,-8.85],[71,-8.85]],`#6e402a`,.85),o([[53,-8.85],[41,-8.85]],`#6e402a`,.85);for(let[e,t,n,r]of d6)i(56+e+.25,t+.3,3.25*r,`#6d463b`),i(56+e,t,2.99*r,`#995332`),i(56+e-.34,t-.48,2.46*r,`#c68c4d`),i(56+e,t,.47*r,`#65402e`),i(56+e+Math.sin(n)*2.5*r,t+Math.cos(n)*2.5*r,.71*r,`#793f2a`);i(28,-20,1.13,`#613925`),i(28,-20,.75,`#f99647`);for(let[e,n,r,i]of[...E6,...tb])t.save(),t.translate(e,n),t.rotate(-r),Math.abs(e)<8&&n<12&&t.scale(.57,.45),t.fillStyle=`#66463691`,t.fillRect(-2.9,-1.9,7.1,6.6),t.fillStyle=`#835539`,t.fillRect(-3.47,-2.9,6.94,5.8),t.fillStyle=[`#927462`,`#bb6042`,`#617378`][i],t.fillRect(-3.1,-2.5,6.2,5),t.fillStyle=`#ffce8d80`,t.fillRect(-3.1,-2.5,6.2,2.5),t.fillStyle=`#ffe4aa`,t.fillRect(-3.1,-.23,6.2,.4),t.restore();for(let e=0;e<46e3;e++)i(r()*144-44,r()*120-60,r()*.19,r()<.5?`#fff3cd34`:`#4a321a22`);return e}var db=new Path2D(`M0 -20 L14 15 L0 9 L-14 15Z`);function fb(){let e=ub();return(t,n,r,i=!1)=>{let a=t.getContext(`2d`),o=t.width,s=o/(i?103:37),c=o*.5-(i?28:n.x)*s,l=o*.5-(i?-6:n.z)*s;a.setTransform(1,0,0,1,c,l),a.shadowBlur=0,a.drawImage(e,-44*s,-60*s,144*s,120*s),a.shadowBlur=4,a.shadowColor=`#3b251f`,a.lineWidth=3,a.strokeStyle=`#fff9cd`,a.save(),a.setLineDash([6,7]),a.lineWidth=2,a.strokeStyle=`#fff3c5c9`;for(let e of[0,56])a.beginPath(),a.moveTo((e-14)*s,-9*s),a.lineTo((e+14)*s,-9*s),a.stroke();a.restore();function u(e,t,n,r,i=!1){a.fillStyle=n,a.beginPath(),i?(a.moveTo(e*s,t*s-r),a.lineTo(e*s+r,t*s),a.lineTo(e*s,t*s+r),a.lineTo(e*s-r,t*s),a.closePath()):a.arc(e*s,t*s,r,0,Math.PI*2),a.fill(),a.stroke()}if(i){a.save(),a.font=`bold 25px serif`,a.textAlign=`center`,a.fillStyle=`#fff2d4`,a.strokeStyle=`#44352c`,a.lineWidth=5,a.lineJoin=`round`;for(let[e,t,n]of[[`風鈴村`,0,28],[`灰牙寨`,56,28],[`烽火台`,28,-30]])a.strokeText(e,t*s,n*s),a.fillText(e,t*s,n*s);a.restore()}r.mobs.forEach(e=>e.hp&&u(e.x,e.z,`#c94840`,7,!0));for(let e of[0,56])u(e-2.56,1.42,`#ffc43b`,10,!0);if(r.marker){let e=r.marker.x-n.x,t=r.marker.z-n.z,o=i?1:Math.min(1,15.5/(Math.hypot(e,t)||1)),c=n.x+o*e,l=n.z+o*t;a.save(),a.strokeStyle=`#ffd456`,a.lineWidth=4,u(c,l,`#8b4c18`,13,!0),a.beginPath(),a.arc(c*s,l*s,19,0,Math.PI*2),a.lineWidth=3,a.strokeStyle=`#ffefa2cc`,a.stroke(),a.restore()}for(let e of r.players)e.id!==r.id&&e.hp&&(e.race===n.race?u(e.x,e.z,`#384acf`,9):(a.save(),a.translate(e.x*s,e.z*s),a.lineCap=`round`,a.beginPath(),a.moveTo(-7,-7),a.lineTo(7,7),a.moveTo(-7,7),a.lineTo(7,-7),a.lineWidth=10,a.stroke(),a.strokeStyle=`#a00e31`,a.lineWidth=6,a.stroke(),a.restore()));a.save(),a.translate(n.x*s,n.z*s),a.rotate(-n.yaw),i&&a.scale(1.3,1.3),a.fillStyle=`#1fb9de`,a.lineJoin=`round`,a.fill(db),a.stroke(db),a.restore()}}var pb={el:{title:`埃爾`,folk:`人類`,home:`風鈴村`,x:0,lead:`歐文`,badge:`風鈴徽章`},kas:{title:`卡斯`,folk:`獸人`,home:`灰牙寨`,x:56,lead:`古爾`,badge:`灰牙徽章`}},mb={mage:{title:`法師`,specs:[`ice`,`fire`,`storm`]},assassin:{title:`刺客`,specs:[`bow`,`dagger`]},warrior:{title:`戰士`,specs:[`tank`]},priest:{title:`祭司`,specs:[`heal`]}},hb={ice:{title:`冰霜`,weapon:`霜晶杖`,basic:`冰錐`,special:`凜冬禁錮`,hint:`遠距施法，凍結範圍內的敵人 1.6 秒。`,hp:90,range:10,damage:22,rate:.65,power:42,radius:3.6,cd:6},fire:{title:`火焰`,weapon:`烈焰杖`,basic:`火球`,special:`焚天之火`,hint:`從遠處引爆火球，重創聚集的敵人。`,hp:90,range:10,damage:24,rate:.68,power:66,radius:3.8,cd:6},storm:{title:`雷電`,weapon:`雷鳴杖`,basic:`電弧`,special:`連鎖雷暴`,hint:`召來雷暴，擊中大範圍敵人並短暫麻痺。`,hp:90,range:10,damage:19,rate:.51,power:44,radius:5.6,cd:5},bow:{title:`弓`,weapon:`獵鷹長弓`,basic:`射擊`,special:`穿雲箭雨`,hint:`保持距離快速射擊，以箭雨覆蓋目標四周。`,hp:95,range:12,damage:19,rate:.46,power:49,radius:3,cd:5},dagger:{title:`匕首`,weapon:`鴉羽短刃`,basic:`快刺`,special:`暗影迴刃`,hint:`近身連刺，旋身撕裂周圍敵人，短暫迴避傷害。`,hp:92,range:2.6,damage:23,rate:.34,power:61,radius:3.5,cd:4},tank:{title:`坦克`,weapon:`守誓長劍`,basic:`斬擊`,special:`鐵壁震擊`,hint:`震擊周圍敵人，吸引野怪，3 秒內受到的傷害減少 65%。`,hp:100,range:3,damage:25,rate:.46,power:55,radius:6,cd:6},heal:{title:`補師`,weapon:`晨光權杖`,basic:`聖光`,special:`聖域祈禱`,hint:`遠距聖光攻擊，為自己與附近友軍恢復 45 點生命。`,hp:92,range:9,damage:24,rate:.58,power:45,radius:7,cd:5}},gb={worm:{name:`食屍蟲`,hp:75,gold:9,damage:12,speed:1.85},slime:{name:`水晶史萊姆`,hp:65,gold:7,damage:10,speed:1.65},wolf:{name:`荒原狼`,hp:110,gold:16,damage:17,speed:3.2},spider:{name:`棘背蛛`,hp:92,gold:13,damage:14,speed:2.2}},_b=e=>e<=-9,vb=e=>({x:pb[e].x,z:10,yaw:0,speed:0,attack:0,dodge:0}),yb=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),bb=(e={})=>{let t=e.race===`kas`?`kas`:`el`,n=e.sex===`female`?`female`:`male`,r=typeof e.job==`string`&&Object.hasOwn(mb,e.job)?e.job:`warrior`,i=mb[r].specs;return{race:t,sex:n,job:r,spec:i.includes(e.spec)?e.spec:i[0]}},xb=(e,t=0,n=1e9)=>Number.isSafeInteger(e)&&e>=0?Math.min(e,n):t;function Sb(e={}){return{gold:xb(e.gold,100),kills:xb(e.kills),worms:xb(e.worms),wolves:xb(e.wolves),spiders:xb(e.spiders),scouted:!!e.scouted,claims:xb(e.claims,+!!e.claimed,15)}}var Cb=[{x:-2.56,z:1.42,el:`村長・歐文`,kas:`族長・古爾`},{x:3.66,z:4.48,el:`花商・莉亞`,kas:`採藥人・薩雅`},{x:-1.65,z:-3.71,el:`巡守員・凱`,kas:`獵手・沃克`},{x:-7.26,z:2.8,el:`麵包師・露娜`,kas:`斥候・塔拉`}],wb={x:28,z:-20};function Tb(e){let t=e.race===`kas`;return[[t?`灰牙的試煉`:`草原的騷動`,`擊敗任意野怪`,e.kills,3,30,t?`寨子缺糧，獵道上卻全是野獸。替族人奪回北方的道路，我就授你灰牙徽章。`:`北門外的獸群驚擾商隊。沿石路出村，擊敗三隻野怪再回來領取風鈴徽章。`],[t?`腐土之藥`:`花田蟲害`,`清除食屍蟲`,e.worms,2,25,t?`食屍蟲正在啃食最後一批藥草。到北門外殺掉兩隻，帶回牠們的硬殼。`:`北邊的花田引來一群食屍蟲。替我清掉兩隻，好讓村民安心採花。`],[t?`獵人的誓言`:`雙獸懸賞`,`獵狼與棘背蛛`,Number(e.wolves>0)+Number(e.spiders>0),2,45,`前往草原深處，分別獵殺荒原狼與棘背蛛各一隻。不要在蛛群面前耗盡體力。`],[t?`餘燼哨線`:`越界的烽煙`,`抵達邊境烽火`,+e.scouted,1,60,`從北門出發，沿荒野小徑往`+(t?`西`:`東`)+`，靠近兩地之間的烽火台。敵人也在巡邏，偵察完就回來。`]].map(([t,n,r,i,a,o],s)=>{let c=Cb[s];return{i:s,title:t,goal:n,n:Math.min(r,i),total:i,reward:a,story:o,done:!!(e.claims&1<<s),ready:r>=i,name:c[e.race],x:c.x+pb[e.race].x,z:c.z}})}function Eb(e,t,n,r){if(!_b(e.z))return null;let i=t=>t.filter(t=>t.hp&&yb(e,t)<=r).sort((t,n)=>yb(e,t)-yb(e,n))[0];return i(t.filter(t=>t.race!==e.race&&_b(t.z)))||i(n)||null}var e8=`maoge.characters.v2`;function t8(e){let t=e.getItem(e8);if(t!=null){let e=JSON.parse(t);if(!Array.isArray(e?.slots))throw Error(`Invalid character roster`);return e}let n=JSON.parse(e.getItem(`windbell.progress.v1`)??`null`);if(Number.isSafeInteger(n?.kills)&&n.kills>=0){let e={id:`legacy`,name:`艾洛`,...bb(),...Sb({...n,claimed:n.claimed&&n.kills>=3})};return{slots:[e],active:e.id}}}function n8(e){try{let t=t8(e??globalThis.localStorage);if(t){let e=t.slots.filter(e=>e&&typeof e.name==`string`&&typeof e.id==`string`).map(e=>({name:r8(e.name)||`艾洛`,id:e.id,...bb(e),...Sb(e)})),n=e.find(e=>e.id===t.active);return{slots:e,active:n,...n?.id===`legacy`&&!t.slots.find(e=>e?.id===`legacy`)?.raceChosen?{chooseRace:!0}:{}}}}catch{}return{slots:[]}}function r8(e){return Array.from(e.replace(/[^\p{L}\p{N} ·_-]/gu,``).trim()).slice(0,12).join(``)}function i8(e,t,n){try{t??=globalThis.localStorage;let r=t8(t)??{slots:[],active:e.id},i=r.slots.find(t=>t?.id===e.id);return i&&bb(i).race!==bb(e).race||!n(r,i)?!1:(t.setItem(e8,JSON.stringify(r)),!0)}catch{return!1}}function a8(e,t,n,r=!1){return i8(e,n,(n,i)=>{if(i)Object.assign(i,Sb(t));else if(r||n.active===e.id)n.slots.push({...e,...Sb(t)});else return!1;return r&&(n.active=e.id),!0})}function o8(e,t){let n=i8(e,t,(e,t)=>!t||e.active!==t.id?!1:(e.slots.splice(e.slots.indexOf(t),1),e.active=null,!0));if(n&&e.id===`legacy`)try{(t??globalThis.localStorage).removeItem(`windbell.progress.v1`)}catch{}return n}function s8(e,t,n){return i8(e,n,(e,n)=>!n||e.active!==n.id?!1:(Object.assign(n,Sb({...n,...t})),n.race=n.race===`kas`?`el`:`kas`,n.id===`legacy`&&(n.raceChosen=!0),!0))}function c8(e,t,n){return i8(e,n,(e,n)=>n?.id!==`legacy`||n.raceChosen||e.active!==n.id||![`el`,`kas`].includes(t)?!1:(n.race=t,n.raceChosen=!0,!0))}var $=e=>document.querySelector(e),l8=(e,t)=>{e.textContent!==String(t)&&(e.textContent=t)},u8=(e,t=``)=>{let n=document.createElement(`div`);return n.className=e,n.textContent=t,$(`#labels`).append(n),n};function d8({session:e,camera:t,p:n,audio:r,trigger:i,home:a,quality:o,profile:s,save:c,transfer:l,light:u}){let d=hb[s.spec],f=pb[s.race],p={tank:`warrior`,heal:`priest`,dagger:`assassin`}[s.spec]||s.spec,m={slash:[d.basic,`J`],nova:[d.special,`E`],dodge:[`閃避`,`Space`]},h=e=>{let[t,n]=m[e];return`<button id="${e}" class="action" title="${t}（${n}）" aria-label="${t}">${t4(e===`nova`?p:e===`slash`&&d.range>4?s.spec===`bow`?`bow`:s.job:e)}<span></span><kbd>${n}</kbd></button>`},g=fb(),_=()=>e.players.find(t=>t.id===e.id),v=()=>_().name,y,b,x=!0,S=-1,C=-1,w=[],T=``;function E(){let e=_(),t=[e.race,e.kills,e.worms,e.spiders,e.wolves,e.scouted,e.claims].join(`.`);return t!==T&&(T=t,w=Tb(e)),w}let D=()=>E().find(e=>e.i===C&&!e.done)||E().find(e=>e.ready&&!e.done)||E().find(e=>!e.done);function O(t){if(!t)return null;if(t.ready)return t;if(t.i===3)return wb;let r=_();return e.mobs.filter(e=>e.hp&&(t.i===0||t.i===1&&e.kind===`worm`||t.i===2&&(!r.wolves&&e.kind===`wolf`||!r.spiders&&e.kind===`spider`))).sort((e,t)=>yb(e,n)-yb(t,n))[0]||{x:f.x,z:-16}}let k=``,A=!0,j=new Map,M=[];document.body.insertAdjacentHTML(`beforeend`,`
    <div id="hud" hidden>
      <div id="labels"></div>
      <section id="profile">
        <div class="portrait ${s.race}" title="${f.title} · ${mb[s.job].title}">${t4(s.job)}</div>
        <div id="vitals">
          <div id="who"><strong id="name"></strong><small id="level">Lv. 1</small></div>
          <div class="hp bar"><i></i><span>100 / 100</span></div>
          <div class="stamina bar"><i></i></div>
          <div id="identity"><span>${f.title} · ${mb[s.job].title}</span>${t4(`coin`)}<b id="gold"></b></div>
        </div>
      </section>
      <button id="quest" aria-label="任務詳情">${t4(`quest`)}<div><b>草原的騷動</b><div id="goal">擊敗水晶史萊姆　<span>0 / 3</span></div></div></button>
      <div id="location"><i></i><b>風鈴村</b><i></i></div>
      <nav>
        <button id="mode" title="切換遊戲模式"><span></span>${t4(`swap`)}</button>
        <button class="round" id="bag" aria-label="背包" title="背包（B）">${t4(`bag`)}</button>
        <button class="round" id="settings" aria-label="設定" title="設定（Esc）">${t4(`gear`)}</button>
        <button id="minimap" aria-label="地圖" title="地圖（M）"><canvas width="320" height="320"></canvas><i>N</i></button>
      </nav>
      <div id="utilities">
        <button id="help">${t4(`book`)} 操作指南 <kbd>H</kbd></button>
        <button id="audio" title="音效" aria-label="切換音效">${t4(`mute`)}</button>
      </div>
      <div id="stick"><i></i></div>
      <div id="skills">${h(`nova`)}${h(`dodge`)}${h(`slash`)}</div>
      <button id="talk" hidden><kbd>F</kbd> <span></span> ${t4(`chat`)}</button>
      <div id="toast" role="status"></div>
      <div id="status"></div><div id="hurt"></div>
      <div id="down" hidden>失去意識<small>即將在村裡甦醒</small></div>
    </div>
    <dialog aria-labelledby="dialogTitle"><div class="paper"><button id="close" aria-label="關閉">${t4(`close`)}</button><h2 id="dialogTitle"></h2><div id="content"></div></div></dialog>
  `);let N=$(`dialog`),P=$(`#minimap canvas`);function F(e){l8($(`#toast`),e),$(`#toast`).classList.add(`show`),clearTimeout(y),y=setTimeout(()=>$(`#toast`).classList.remove(`show`),2400)}function I(){N.close(),k=``,document.activeElement?.blur()}let L=e=>`<button class="primary">${e}</button>`;function R(e,t,n){l8($(`h2`),e),$(`#content`).innerHTML=t,N.scrollTop=0,n&&$(`.primary`)&&($(`.primary`).onclick=n),N.open||N.showModal()}function z(){r.enabled?r.disable():r.enable(),$(`#audio`).innerHTML=t4(r.enabled?`sound`:`mute`),k===`settings`?V(`settings`):F(r.enabled?`已開啟音樂與音效`:`已靜音`)}let B=[[`跑步`,`W A S D　或　方向鍵`],[`轉動視角`,`按住滑鼠拖曳`],[`鏡頭遠近`,`滾輪　或　雙指縮放`],[`疾跑`,`按住 Shift`],[d.basic,`左鍵　或　J`],[d.special,`E`],[`閃避`,`空白鍵`],[`與村民交談`,`F`],[`切換光線`,`T`],[`隱藏或顯示介面`,`P`],[`地圖  /  背包`,`M　/　B`],[`設定  /  關閉`,`Esc`]];function ee(t){let n=s.race===`el`?`kas`:`el`,r=pb[n],i=_(),a=`<section class="item">${t4(s.job)}<div><strong>${s.name}　Lv. ${1+Math.floor(i.kills/3)}</strong>
      <small>${f.title} · ${d.title}${mb[s.job].title}　${i.gold} 金幣</small></div></section>`,o=t?`<p>將永久刪除此角色的等級、金幣與任務紀錄，無法復原。其他角色不受影響。</p><small>刪除後回到種族選擇畫面。</small>`:`<div class="destination"><span>${f.title}<small>${f.home}</small></span>${t4(`swap`)}<span>${r.title}<small>${r.home}</small></span></div>
      <p>轉為${r.title}${r.folk}，立即傳送至${r.home}。保留名稱、性別、職業、專精、等級、金幣和任務進度。</p>
      <small>不收費，已領取的任務獎勵不會重置。${e.online?`轉族後會自動重新連線。`:``}</small>`;R(t?`刪除角色`:`轉換種族`,a+o+`
      <div id="characterError" role="alert"></div>
      <div class="confirm-actions"><button id="cancelChange">取消</button>
      <button id="confirmChange" class="primary${t?` danger`:``}">${t?`永久刪除`:`轉為`+r.title}</button></div>`),$(`#cancelChange`).onclick=()=>V(`settings`),$(`#cancelChange`).focus({preventScroll:!0}),$(`#confirmChange`).onclick=()=>{let i=$(`#characterError`);if(e.connecting||!_().hp)return l8(i,`請等待連線或復活後再試。`);if(t)return o8(s)?($(`#confirmChange`).disabled=!0,e.disconnect(),history.replaceState(null,``,location.pathname+location.search),location.reload()):l8(i,`刪除失敗，請重新整理並確認存檔。`);if(!l(n))return l8(i,`無法更新存檔，請重新整理後再試。`);f=r;let a=$(`.portrait`);a.className=`portrait `+s.race,a.title=f.title+` · `+mb[s.job].title,l8($(`#identity span`),a.title),b=null,H=``,S=-1,I(),F(`已加入`+r.title+`　·　`+r.home)}}function V(t){if(_().hp<=0)return;k=t;let i=_().kills;switch(t){case`help`:R(`貓哥傳奇 · 操作指南`,`<div class="rows">${B.map(([e,t])=>`<div>`+e+`<b>`+t+`</b></div>`).join(``)}</div><p>${d.hint} 攻擊會優先選擇射程內最近的敵族，再選野怪。手機用左下搖桿移動、拖曳轉鏡，點右下技能出招。</p><p>兩座城鎮內安全。出北門後可能遭敵族偷襲，陣亡時交出持有金幣的 10%（取整數）給擊殺者。野怪擊殺不扣金幣。</p>`);break;case`settings`:R(`遊戲設定`,`<div class="rows">
        <div>音樂與音效<button id="sound">${r.enabled?`開啟`:`關閉`}</button></div>
        <div>畫面品質<button id="quality">${x?`高畫質`:`流暢`}</button></div>
        <div>場景光線<button id="lighting">${u.name}</button></div>
        <div>顯示模式<button id="screen">${document.fullscreenElement?`離開全螢幕`:`全螢幕`}</button></div>
        <div>移動與戰鬥<button id="guide">操作指南</button></div>
        <div>角色管理<button id="switchHero">切換或新建</button></div>
        <div class="character-actions"><button id="changeRace">${t4(`swap`)}轉換種族</button><button id="deleteHero">刪除角色</button></div>
        </div>`+(e.online&&_b(n.z)?`<small>交戰區無法直接回城，請沿小地圖返回村莊。</small>`:L(`回到`+f.home)),()=>{I(),a()}),$(`#switchHero`).onclick=()=>{c(),e.disconnect(),location.hash=`characters`,location.reload()},$(`#changeRace`).onclick=()=>ee(!1),$(`#deleteHero`).onclick=()=>ee(!0),$(`#sound`).onclick=z,$(`#quality`).onclick=()=>{x=!x,o(x),V(t)},$(`#lighting`).onclick=()=>l8($(`#lighting`),u.cycle()),$(`#screen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),V(t)}catch{l8($(`#screen`),`此裝置不支援`)}},$(`#guide`).onclick=()=>V(`help`);break;case`bag`:R(`旅人背包`,`<section class="item">${t4(s.job)}<div><strong>${f.title} · ${mb[s.job].title}　${d.title}</strong>
          <small>${f.home}　／　${s.sex===`female`?`女性`:`男性`}　／　生命 ${_().maxHp}</small></div></section>
          <section class="item">${t4(`slash`)}<div><strong>${d.weapon}</strong><small>${d.basic} · 傷害 ${d.damage} · 距離 ${d.range} 公尺</small></div></section>
          <section class="item">${t4(p)}<div><strong>${d.special}</strong><small>${d.hint}</small></div></section>
          <section class="item">${t4(`coin`)}<div><strong>金幣　× ${_().gold}</strong><small>兩族通用 · 被敵族擊敗將失去 ${Math.floor(_().gold/10)} 金幣</small></div></section>
          <section class="item">${t4(`nova`)}<div><strong>澄藍晶核　× ${i}</strong><small>每累積 3 枚，旅人等級提高一級。</small></div></section>
          ${_().claims&1?`<section class="item">`+t4(`quest`)+`<strong>`+f.badge+`</strong></section>`:``}
          <p>角色進度保存在目前的瀏覽器，可從設定切換或建立其他角色。</p>`);break;case`mode`:e.online?R(`共用世界`,`<p>同族可一起狩獵，野外可攻擊敵族。名字前的「敵」代表敵對玩家。</p><div class="roster"></div>`+L(`返回單機模式`),()=>{e.disconnect(),I()}):(R(`進入共用世界`,`<p>同族玩家可以合作狩獵。城內安全，野外可互相攻擊。被敵族擊敗，將轉交身上 10% 金幣給對方。</p><small>公開世界最多 12 人。建議使用暱稱。角色動作會經由 itty.ws 同步。</small><br><label for="nickname">旅人名稱</label><input id="nickname" maxlength="12" autocomplete="off" value="${s.name}">`+L(`開啟連線模式`),()=>{let t=$(`#nickname`).value.trim();!t||!/^[\p{L}\p{N} ·_-]+$/u.test(t)?($(`#nickname`).setCustomValidity(`請輸入中英文字或數字`),$(`#nickname`).reportValidity()):(e.connect(t),I())}),$(`#nickname`).oninput=e=>e.target.setCustomValidity(``),$(`#nickname`).onkeydown=e=>{e.key===`Enter`&&$(`.primary`).click()}),$(`#content`).insertAdjacentHTML(`beforeend`,`<button class="copy-link">複製遊戲網址給朋友</button>`),$(`.copy-link`).onclick=async e=>{let t=location.origin+location.pathname,n=e.currentTarget;try{await navigator.clipboard.writeText(t),l8(n,`已複製網址`)}catch{let e=document.createElement(`input`);e.value=t,e.readOnly=!0,n.replaceWith(e),e.select()}};break;case`map`:R(`邊境地圖`,`<canvas class="chart" width="640" height="640"></canvas><div class="legend"><span>▲ 你的位置</span><span>◆ 委託人</span><span>◆ 野怪</span><span>● 友方</span><span>✕ 敵族</span></div><p>金色菱形標記追蹤中的目標。出北門後，留意敵方偷襲。</p>`),S=-1;break;case`quest`:{let e=D();R(f.home+`委託`,`<div class="journal">${E().map(t=>`<button data-quest="${t.i}" aria-pressed="${e===t}" ${t.done?`disabled`:``}>
          <strong>${t.title}<small>${t.done?`已完成`:t.ready?`可交付`:t.n+` / `+t.total}</small></strong>
          <span>${t.name}　·　${t.reward} 金幣</span>
          ${t.done?``:`<p>`+t.story+`</p>`}
          ${t.i===2&&!t.done?`<span>荒原狼 `+(_().wolves?`✓`:`0/1`)+`　棘背蛛 `+(_().spiders?`✓`:`0/1`)+`</span>`:``}
          </button>`).join(``)}</div><small>點選委託以追蹤目標，金色菱形標示方向。</small>`+L(A?`收起追蹤`:`顯示追蹤`),()=>{A=!A,I()});for(let e of document.querySelectorAll(`[data-quest]`))e.onclick=()=>{C=Number(e.dataset.quest),A=!0,I(),F(`追蹤中　·　`+E()[C].title)};break}case`talk`:{if(!b){k=``;break}let t=E()[b.i],n=t.done?`告辭`:t.ready?`領取 `+t.reward+` 金幣`+(t.i?``:`與`+f.badge):`追蹤這項委託`;R(t.name,`<strong>${t.title}</strong><p>${t.done?`多虧有你，大家總算可以喘口氣。`:t.ready?`做得好，這是你應得的酬勞。`:t.story}</p>
          <div class="rows"><div>${t.goal}<b>${t.n} / ${t.total}</b></div><div>報酬<b>${t.reward} 金幣</b></div></div>`+L(n),()=>{I(),t.done||(t.ready?e.claim(t.i)||F(`請靠近委託人再試一次`):(C=t.i,A=!0,F(`已追蹤　·　`+t.title)))})}}r.play(`click`)}N.oncancel=e=>{e.preventDefault(),I()},N.onclick=e=>{e.target===N&&I()},$(`#close`).onclick=I,$(`#audio`).onclick=z;for(let e of[`help`,`settings`,`bag`,`quest`,`mode`,`talk`,`minimap`])$(`#`+e).onclick=()=>V(e===`minimap`?`map`:e);for(let e of Object.keys(m))$(`#`+e).onclick=()=>i(e);let te=``,H=``;function ne(e,t,n,r,i,a,o){let s=j.get(e);s||(s=u8(`label `+t),s.innerHTML=`<b></b><div><i></i></div>`,j.set(e,s)),s.hidden=!1,l8(s.firstChild,n),s.lastChild.style.display=o===void 0?`none`:``,o!==void 0&&(s.querySelector(`i`).style.width=100*o+`%`),ie(s,r,i,a)}let re=new q;function ie(e,n,r,i){re.set(n,r,i).project(t),e.hidden=re.z<0||re.z>1||Math.abs(re.x)>1||Math.abs(re.y)>1,e.hidden||(e.style.transform=`translate(`+Math.round((re.x+1)*innerWidth/2)+`px,`+Math.round((1-re.y)*innerHeight/2)+`px) translate(-50%,-100%)`)}return{open:V,close:I,update:function(t,r,i,a,o){let c=_(),l=c.kills;b=i,l8($(`#name`),v()),l8($(`#level`),`Lv. `+(1+Math.floor(l/3))),l8($(`.hp span`),c.hp+` / `+c.maxHp),l8($(`#gold`),c.gold),$(`.hp i`).style.width=c.hp/c.maxHp*100+`%`,$(`.stamina i`).style.width=o+`%`,$(`#down`).hidden=c.hp>0;let u=_b(n.z);l8($(`#location b`),u?n.x<14?`風鈴草原`:n.x>42?`灰牙荒地`:`烽火邊境`:n.x>28?`灰牙寨`:`風鈴村`);let f=e.players.some(e=>e.hp&&e.race!==c.race&&_b(e.z)&&yb(e,n)<12);l8($(`#status`),c.frozen?`行動受阻`:c.guard?`鐵壁守護`:u?f?`敵族接近`:`交戰區`:``),$(`#status`).classList.toggle(`alert`,f&&u),$(`#talk`).hidden=!i,i&&l8($(`#talk span`),i.name);let p=e.online?`共用世界 · `+e.players.length:e.connecting?`連線中…`:`單機模式`;p!==te&&(te=p,$(`#mode span`).innerHTML=t4(e.online?`party`:`solo`)+te,$(`#mode`).classList.toggle(`online`,e.online),$(`#mode`).disabled=e.connecting);let m=D(),h=m?m.ready?`回報`+m.name:m.goal+`　<span>`+m.n+` / `+m.total+`</span>`:`所有報酬皆已領取`;H!==h&&(H=h,$(`#goal`).innerHTML=h,l8($(`#quest b`),m?.title||`委託完成`)),$(`#goal`).hidden=!A,(t-S>.075||S<0)&&(e.marker=A?O(m):null,g(P,n,e),k===`map`&&g($(`.chart`),n,e,!0),k===`mode`&&$(`.roster`)&&l8($(`.roster`),`在線旅人（`+e.players.length+`）
`+e.players.map(e=>pb[e.race].title+` · `+e.name).join(`
`)),S=t);for(let e in a){let t=a[e]>0;$(`#`+e).classList.toggle(`cooldown`,t),l8($(`#`+e+` span`),t&&e!==`slash`?a[e].toFixed(1):``)}for(let e of j.values())e.hidden=!0;for(let t of e.mobs)!t.hp||Math.hypot(n.x-t.x,n.z-t.z)>Math.max(11,d.range)||ne(t.id,`monster`,gb[t.kind].name,t.x,{worm:1.17,wolf:1.48,spider:1.21,slime:1.48}[t.kind],t.z,t.hp/t.maxHp);for(let t of e.players){if(t.id===e.id||!t.hp||yb(n,t)>21)continue;let r=t.race!==s.race;ne(t.id,r?`enemy`:`peer`,(r?`敵 · `:``)+t.name,t.x,2.14,t.z,t.hp/t.maxHp)}m?.ready&&yb(n,m)<13&&ne(`objective`,`objective`,`◆ `+m.name,m.x,2.23,m.z);for(let[e,t]of j)t.hidden&&(t.remove(),j.delete(e));for(let e=M.length-1;e>=0;e--){let t=M[e];t.age+=r,ie(t.el,t.x,1.58+t.age*1.5,t.z),t.age>.79&&(t.el.remove(),M.splice(e,1))}},event:function(t){if(t.type===`damage`&&(t.id===e.id&&($(`#hurt`).animate([{opacity:.72},{opacity:0}],400),t.hp||I()),t.source===e.id||t.id===e.id)){let n=u8(`damage `+(t.source===e.id?`hit`:`ouch`),t.source===e.id?t.amount:`−`+t.amount);M.push({el:n,x:t.x,z:t.z,age:0})}t.type===`kill`&&t.contributors.includes(e.id)&&F(gb[t.kind].name+`　·　+`+t.gold+` 金幣`),t.type===`heal`&&(t.id===e.id||t.source===e.id)&&M.push({el:u8(`damage healing`,`+`+t.amount),x:t.x,z:t.z,age:0}),t.type===`duel`&&(t.id===e.id&&F(`遭敵族擊敗　−`+t.gold+` 金幣`),t.source===e.id&&F(`擊敗敵族　+`+t.gold+` 金幣`)),t.id===e.id&&t.type===`scout`&&F(`烽火台已偵察　·　返回`+f.home),t.id===e.id&&t.type===`reward`&&(C=-1,F(`委託完成　+`+t.amount+` 金幣`)),t.type===`connected`&&F(`已進入共用世界　·　野外可交戰`),t.type===`disconnected`&&F(`已返回單機模式`),t.type===`error`&&(I(),F(`連線中斷或世界已滿，已切回單機模式`))},toast:F,get active(){return N.open}}}function f8(e,t){let n=new q,r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new gn,d=new gn,f=new gn,p=new q(0,1,0),m=new q(0,0,1);function h(e,t,n){e.worldToLocal(c.copy(n)).normalize(),s.copy(t.position).normalize(),e.quaternion.multiply(f.setFromUnitVectors(s,c))}function g(t,s,c,m,g,_,v,y,b){c.getWorldQuaternion(u),u.premultiply(f.setFromAxisAngle(p,-b)),c.getWorldPosition(r),r.lerp(e.localToWorld(l.set(m,g,_)),y),t.getWorldPosition(n),i.subVectors(r,n);let x=s.position.length()*e.scale.y,S=c.position.length()*e.scale.y,C=Math.min(i.length(),x+S-.001);i.normalize();let w=(x*x-S*S+C*C)/(2*C),T=Math.sqrt(Math.max(0,x*x-w*w));a.set(v*.23,0,1).applyQuaternion(e.getWorldQuaternion(d)),a.addScaledVector(i,-i.dot(a)).normalize(),o.copy(n).addScaledVector(i,w).addScaledVector(a,T),h(t,s,o),h(s,c,r),c.quaternion.copy(s.getWorldQuaternion(d).invert().multiply(u))}let _=t.calf_l.position.length()/.418,v=_*.227;return function(n,r,i,a,o,l,u){if(t.Root.position.y+=.008*_,l&&(t.Root.position.x+=.012*u*l,t.thigh_l.quaternion.premultiply(f.setFromAxisAngle(m,-.055*l)),t.thigh_r.quaternion.premultiply(f.setFromAxisAngle(m,.055*l))),l>0&&l<.998){let n=Math.min(t.ball_l.getWorldPosition(s).y,t.ball_r.getWorldPosition(c).y);t.Root.position.y+=Math.max(0,.01-n)/e.scale.y}n<.001||(t.Root.position.x+=_*n*(-.037*r+.045*i),t.Root.position.y-=_*n*(.053+.026*r+.057*i),t.Root.position.z+=_*n*(.018-.088*r+.188*i),t.Root.quaternion.premultiply(f.setFromAxisAngle(p,n*o)),g(t.thigh_l,t.calf_l,t.foot_l,v,_*(.071+.057*r),_*(.18+.185*a),1,n,n*o),g(t.thigh_r,t.calf_r,t.foot_r,-v,_*(.071+.019*i),_*(-.185+.044*i),-1,n,n*o))}}var p8=e=>Math.max(0,Math.min(1,e)),m8=e=>p8(e)**2*(3-2*p8(e)),h8=e=>[`ice`,`fire`,`storm`,`heal`].includes(e);function g8(e,t,n,r){let{sword:i,grip:a,shield:o}=n,s=h8(r),c=r===`bow`,l=r===`tank`,u=f8(e,t),d=new fr,f=new q,{sin:p,cos:m,PI:h}=Math,g=t.hand_r,_=new q(0,1,0),v=new q,y=v.clone(),b=t.index_01_r.position.clone().sub(t.pinky_01_r.position).normalize(),x=new gn,S=x.clone(),C=x.clone(),w=Object.values(t).map(e=>[e,e.quaternion.clone()]),T=t.Root.position.clone(),E=[];for(let e of[`l`,`r`])for(let n of[`index`,`middle`,`ring`,`pinky`])for(let r of[`01`,`02`,`03`]){let i=t[n+`_`+r+`_`+e];E.push([i,e===`r`,r===`02`?1.04:.78])}function D(e,t,n,r,i){i<=0||(e.parent.getWorldQuaternion(S).invert().multiply(C),y.copy(_).applyQuaternion(e.quaternion),v.set(t,n,r).normalize().applyQuaternion(S),x.setFromUnitVectors(y,v).multiply(e.quaternion),e.quaternion.slerp(x,i))}let O=r===`dagger`||c,k=x.clone(),A=v.clone(),j=new gn(.27,.19,-.26,.9).normalize(),M=new gn(-.22,.18,-.85,.43).normalize(),N=()=>Math.min(t.foot_l.getWorldPosition(v).y,t.foot_r.getWorldPosition(v).y),P=0,F=+!!s,I=0,L=0,R=0,z=0,B=0,ee=0,V=0,te=0,H=0,ne=!1,re=0,ie=1;return{reset(){for(let[e,t]of w)e.quaternion.copy(t);t.Root.position.copy(T)},apply(n,r,ae,oe,se,ce,le=!1){for(let[e,t]of w)t.copy(e.quaternion);T.copy(t.Root.position),e.getWorldQuaternion(C),P=r||se||s?3:Math.max(0,P-n),F=p8(F+(P?n/(r?l?.17:.29:.42):-n/.52));let ue=m8(F),de=m8(F/.38)*m8((1-F)/.59),fe=m8((F-.29)/.22),pe=1-Math.exp(-42*n),me=p(h*ae)**2,he=(1-me)*m8(r/.3)*m8((1-r)/.36),ge=m8((r-.15)/.5);I+=(he*(1-ge)-I)*pe,L+=(he*ge-L)*pe,R+=(me-R)*pe,I<1e-4&&(I=0),L<1e-4&&(L=0),R<1e-4&&(R=0);let _e=ce?.run||0,ve=m(2*h*((ce?.phase||0)+.015)),ye=_e*(1-R);if(l){r>0&&(!re||r<re-.5)&&(ne=ie<.18&&!ne),re=r,ie=r?0:ie+n;let e=1-Math.exp(-68*n),t=m8(r/.28)*m8((1-r)/.32)*(1-me),i=m8((r-.161)/.365),a=m8((r-.455)/.27);z+=(t*(1-i)-z)*e,B+=(t*i*(1-a)-B)*e,ee+=(t*a-ee)*e,V+=(m8((r-.17)/.33)*m8((1-r)/.36)*(1-me)-V)*e,te+=(m8((r-.1)/.265)*m8((1-r)/.24)*(1-me)-te)*e,H+=(m8((r-.237)/.47)*t-H)*e}let be=l?z+B+ee:I+L,xe=be?(l?H:L)/be:0,Se=ye*oe*(1-be),Ce=Se*ve,we=l?ue*(1-oe)*(1-R):0,Te=ne?.57*z+.52*B-.44*ee:-.63*z+.58*B+.8*ee,Ee=-.11+.46*Te;u(we,z,V,te,Ee,ye,ve);let U=l?Te-we*Ee-.19*we*(1-be):c?.45*be:s?(L-I)*.27:.5*L-.39*I,et=R||be?Math.min(N(),.08*e.scale.y):0;t.Root.position.y-=.122*R+(l?0:.018*be);let tt=l&&le?B:0,nt=Se*(.087+.07*(ce?.sprint||0))+(l?.06*we-.07*z+.24*V+.105*tt:.05*I+.15*L);t.spine_01.rotateX(.34*R+nt),t.spine_01.rotateZ(.039*Ce),t.spine_02.rotateY(U*.68+.105*Ce),t.spine_03.rotateY(U*.54+.092*Ce),t.head.rotateY(-U*.73-we*Ee*.7-.17*Ce),t.neck_01.rotateX(-.19*R-nt*.65+.14*tt),D(t.thigh_l,.19,-.57,.79,R),D(t.calf_l,.06,-1,-.21,R),D(t.thigh_r,-.17,-.82,-.49,R),D(t.calf_r,-.14,-.71,-.56,R),(R||be&&!l)&&(t.Root.position.y+=Math.max(0,et-N())/e.scale.y);let W=.27+.22*oe+.34*Se;for(let[e,t,n]of E)e.rotateX(n*(W+(1-W)*(t?fe:+!!o)));let rt=o?ue*(1-be)*(1-R):0;if(o&&(D(t.upperarm_l,.64,-1,.19,ue),D(t.lowerarm_l,-.18,.01,1,ue)),l){let e=ne?ee:z;D(t.upperarm_l,.45,-.55-.38*B,1.3*e-.91*B-.55*(z+ee),be),D(t.lowerarm_l,-.22,.43*e-.48*B,.87,be)}else c?(D(t.upperarm_l,.57,-.58,-.08,be),D(t.lowerarm_l,-.78,.64,.73,be)):(D(t.upperarm_l,.54,-.52,-1,be*.78),D(t.lowerarm_l,.24,-.61,-1,be*.57));if(D(t.upperarm_l,.55,-.67,-.76,R),D(t.lowerarm_l,.24,-.81,-.56,R),Se){let e=Se*(o?1-.47*ue:1),n=o?.72:1;D(t.upperarm_l,o?.33:.2,-.85-.14*ve,-.15-.78*ve*n,e),D(t.lowerarm_l,-.2,-.6*ve*n,.85,e),D(t.upperarm_r,-.2,-.85+.14*ve,-.15+.78*ve,Se*(1-ue)),D(t.lowerarm_r,.2,.6*ve,.85,Se*(1-ue))}if(F){let n=1-be;s||c?(D(t.upperarm_r,-.48*n+(c?.23:-.06)*be,-.87*n+(c?.14*be:.37*I-.19*L),.2*n+be,ue),D(t.lowerarm_r,-.14*n+(c?.21:.05)*be,-.37*n+(c?.06*be:.92*I-.08*L),1,ue)):l&&ne?(D(t.upperarm_r,-.39*n+.46*z-.18*B-.98*ee,-.94*n-.82*z-.53*B+.06*ee-.17*tt,.08*n+.64*z+B+.33*ee+.41*Ce,ue),D(t.lowerarm_r,-.12*n+.83*z+.1*B-.49*ee,-.35*n-.47*z-.3*B+.48*ee+.27*Ce-.27*tt,.86*n+.6*z+B+.85*ee,ue)):l?(D(t.upperarm_r,-.39*n-1.03*z-.06*B+.6*ee,-.94*n+.18*z-.58*B-.77*ee-.13*tt,.08*n-.12*z+B+.69*ee+.41*Ce,ue),D(t.lowerarm_r,-.12*n-.31*z+.07*B+.83*ee,-.35*n+.89*z-.38*B-.52*ee+.27*Ce-.19*tt,.86*n+.28*z+B+.41*ee,ue)):(D(t.upperarm_r,-.49*n-.92*I+.43*L,-n-.15*I-.37*L,.13*n+.56*I+L,ue*(.67+.33*be)),D(t.lowerarm_r,-.26*n-.24*I+.66*L,-.67*n+.61*I-.48*L,.64*n+.68*I+.58*L+.47*p(h*xe)*be,ue*(.8+.2*be))),O&&de?(D(t.upperarm_r,-1.35,-.5,-1.15,de),D(t.lowerarm_r,.67,c?-.42:-.7,c?-.18:.02,de*de)):de&&(t.upperarm_r.quaternion.slerp(j,de),t.lowerarm_r.quaternion.slerp(M,de)),D(t.upperarm_r,-.63,-.56,-1,R*ue),D(t.lowerarm_r,-.32,-.43,-1,R*ue);let r=-1.32+2.58*xe;if(v.set(-.53,-.43,.88),y.set(p(r),.56-1.03*xe,m(r)),l){let e=(-1.66+3.46*xe)*(ne?-1:1);v.set(-.43,-.41+.16*Ce,.91),y.set(.88*p(e),-.19-(ne?.41:.58)*p(e)-.18*tt,m(e))}(s||c)&&(v.set(-.16,1,-.115),y.set(-.04,1,c?.03:xe*1.56)),v.lerp(y,be),s||c?y.set(-.54,.87,-.49):y.set(-.81,-.45,.22),v.lerp(y,R),g.parent.getWorldQuaternion(S).invert().multiply(C),y.copy(b).applyQuaternion(g.quaternion),x.setFromUnitVectors(y,v.normalize().applyQuaternion(S)),x.multiply(g.quaternion),g.quaternion.rotateTowards(x,.93*fe),t.thumb_02_r.rotateX(.42*fe),t.thumb_03_r.rotateX(.36*fe),g.localToWorld(i.position.set(-.023,.096,.006)),e.worldToLocal(i.position),v.applyQuaternion(S.invert()),v.negate().normalize(),s||c?(y.set(1,0,c?-.33-be*3:0),f.crossVectors(y,v).normalize(),y.crossVectors(v,f),i.quaternion.setFromRotationMatrix(d.makeBasis(y,v,f))):i.quaternion.setFromUnitVectors(_,v)}if(F<1&&(a.getWorldPosition(A),e.worldToLocal(A),a.getWorldQuaternion(k),k.premultiply(C.invert()),i.position.lerp(A,1-fe),i.quaternion.slerp(k,1-m8((F-.45)/.54))),c){let e=m8((r-.1)/.25)*m8((.55-r)/.09)*fe;t.index_01_l.getWorldPosition(v),i.userData.draw(i.worldToLocal(v),e)}if(o){t.hand_l.localToWorld(o.position.set(.022,.067,.008)),e.worldToLocal(o.position);let n=1.19-.83*rt;o.rotation.set(0,n,0),o.position.add(v.set(p(n)*.115,.051,m(n)*.115))}}}}var _8=e=>Math.min(1,Math.max(0,e)),v8=e=>_8(e)**2*(3-2*_8(e));function y8(e,t,n,r=!1,i=1.047){let a=t.getClip().duration,o=n.getClip().duration,s=(r?1.211:1.386)*i,c=(r?1.944:2.219)*i;t.timeScale=n.timeScale=0;let l=.11,u=0,d=0,f=1,p={motion:0,step:!1,phase:0,run:0,sprint:0,update:function(r,i,m=0,h=i){let g=Math.sin(Math.PI*m)**2,_=Math.min(7.4,i)*(1-g),v=v8(_/.97);if(v>.05&&h>.3){let e=v8((Math.max(_,h)-1.65)/1.58);d=u<.01?e:d+(e-d)*(1-Math.exp(-r*14))}(u+=(v-u)*(1-Math.exp(-r*(v>u?17:15))))<.001&&(u=0,l=.11),e.weight=1-u,t.weight=u*(1-d),n.weight=u*d;let y=v8((_-3.7)/2.55);f+=(1+v8((_/c-1.13)/1.68)*.34-f)*(1-Math.exp(-r*10));let b=s*(1-d)+c*f*d,x=l+r*_/b;p.step=u>.44&&!m&&Math.floor(l*2)!==Math.floor(x*2),l=x%1;let S=l%.5,C=.265/f,w=S*f-.5*(f-1)*v8((S-C)/(.5-C));return p.phase=l-S+w,t.time=l*a,n.time=p.phase*o,p.motion=u,p.run=u*d,p.sprint=y,u}};return p}function b8(){let e=0,t=0,n={x:0,z:0,update:function(r,i,a){let o=-Math.sin(i)*a,s=-Math.cos(i)*a,c=a?e*o+t*s<0?26:18:30,l=1-Math.exp(-c*r);n.x=o*r+(e-o)*l/c,n.z=s*r+(t-s)*l/c,e+=(o-e)*l,t+=(s-t)*l,!a&&Math.abs(e)+Math.abs(t)<.01&&(e=t=0)},reset:function(){e=t=n.x=n.z=0}};return n}function x8(e,t,n,r=!1){let i=Math.atan2(Math.sin(t-e),Math.cos(t-e)),a=n*(r?24:16),o=i*(1-Math.exp(-(r?30:19)*n));return e+Math.max(-a,Math.min(a,o))}function S8(e){let t=0,n=0;return(r,i)=>{if(r>0&&(!t||t-r>.45))n=Math.min(.16,r);else if(n>0){let t=i/e;(n+=t*(1+Math.min(.7,Math.max(-.35,(r-n)*3))))>=1&&(n=0)}return t=r,n}}function C8(e,t){let n=[.3,.82,.975,1.01],r=new ao(new Float32Array(12*n.length*3),3),i=new ao(new Float32Array(12*n.length*4),4),a=[],o=[6672329,0xffc877,0xfff7df,0xffdd8c].map(e=>new J(e)),s=[0,.18,.82,0],c=Array.from({length:12},()=>({age:1,hand:new q,tip:new q}));for(let e=0;e<12;e++)for(let t=0;t<n.length;t++){let r=e*n.length+t,s=o[t];if(i.setXYZW(r,s.r,s.g,s.b,0),!e||!t)continue;let c=r-n.length;a.push(c-1,r-1,r,r,c,c-1)}let l=new xo;l.setAttribute(`position`,r.setUsage(ht)),l.setAttribute(`color`,i.setUsage(ht)),l.setIndex(a);let u=new Es({side:2,vertexColors:!0,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1}),d=new dc(l,u);d.visible=d.frustumCulled=!1,e.add(d);let f=new q;return{update:function(e,a){if(!e)return;let o=a>.26&&a<.7;if(!o&&!d.visible)return;for(let t of c)t.age+=e;if(o){let e=c.pop();e.age=0,e.hand.copy(t.position),e.tip.set(0,-1,0).applyQuaternion(t.quaternion).add(t.position),c.unshift(e)}if(d.visible=c[0].age<.095,!d.visible)return;let l=c[0];for(let e=0;e<12;e++){let t=c[e],a=Math.max(0,1-t.age/.095);a&&(l=t);for(let t=0;t<n.length;t++){let o=e*n.length+t;f.copy(l.hand).lerp(l.tip,n[t]),r.setXYZ(o,f.x,f.y,f.z),i.setW(o,s[t]*a**1.6)}}r.needsUpdate=i.needsUpdate=!0},dispose(){l.dispose(),u.dispose()}}}var{sin:w8,cos:T8,PI:E8,max:ex,min:tx,pow:nx}=Math,rx=2*E8;function ix(e,t,n){let r=e[ex(0,t-1)],i=e[t],a=e[t+1],o=e[tx(e.length-1,t+2)];return i.map((e,t)=>e+.5*n*(a[t]-r[t]+n*(2*r[t]-5*e+4*a[t]-o[t]+n*(3*(e-a[t])+o[t]-r[t]))))}function ax(e,t,n,r=1,i=!1){let a=i?6:e.remote?8:12,o=e.remote?2:i?3:4,s=new q(n[0],n[1],-n[2]),c=[];for(let e=0;e<t.length-1;e++)for(let n=0;n<o;n++)c.push(ix(t,e,n/o));c.push(t.at(-1));let l=w8(t[0][0]*1.07+t[0][1]),u=new q,d=new q,f=new q;for(let t=0;t<c.length;t++){let[n,i,o,p,m]=c[t],h=c[ex(0,t-1)],g=c[tx(t+1,c.length-1)];u.set(g[0]-h[0],g[1]-h[1],h[2]-g[2]).normalize(),d.crossVectors(u,s).normalize(),f.crossVectors(d,u);let _=t/(c.length-1),v=.51+.42*w8(E8*nx(_,.74))+.23*_+.054*l;for(let t=0;t<a;t++){let s=T8(t*rx/a),c=w8(t*rx/a),u=c*ex(p,.03),h=s*ex(m,.025)*(1+.08*T8(6*t*rx/a)),g=r*v*(.63+.36*s+.055*T8(4*t*rx/a+l));e.vertex((n+d.x*u+f.x*h)*.001,(i+d.y*u+f.y*h)*.001,(-o+d.z*u+f.z*h)*.001,0xe5e7ec,g);let y=e.uv.length;e.uv[y-2]=c*.5+.5+l*2,e.uv[y-1]=_}}e.grid(a,c.length,!0)}function ox(e){for(let t=0;t<=10;t++)for(let n=0;n<40;n++){let r=n*rx/40,i=T8(r),a=w8(r),o=t/10,s=o*(2.75-1.89*nx(ex(i,0),.94)-.56*nx(Math.abs(a),3)+.05*w8(9*r));e.vertex(.119*a*w8(s),.159+.137*T8(s),-.124*i*w8(s)+.004,9669793,.63+.24*o)}e.grid(40,11,!0,!0);for(let t=-8;t<=8;t++){let n=t*.183,r=w8(n),i=-T8(n),a=2+24*w8(t*4.2)+24*Math.abs(r),o=165+14*w8(t*1.9),s=(e,t,r,i,a)=>[e*w8(n+r),t,-e*T8(n+r),i,a];ax(e,[s(87,222,-.34,13,5),s(119,165,-.23,26,16),s(124,101+a*.43,-.13,23,16),s(132,54+a*.64,0,16,11),s(o-21,a+13,.11,8,6),s(o,a,.19,0,0)],[r,.04,i],.66+.075*T8(t*2))}for(let t=-9;t<=9;t++){let n=t*.174,r=82+34*w8(4.6*t)+13*w8(t*2.1),i=t<0?-1:1,a=(e,t,r,a,o)=>[w8(n+r*i)*e,t,-T8(n+r*i)*e,a,o];ax(e,[[13,279,-8,8,5],a(66,282,-.36,26,14),a(118,238+9*w8(t*3.7),-.31,33,17),a(135,181,-.15,30,16),a(140,134+r*.18,.006,22,12),a(149,r+14,.112,12,8),a(169+11*w8(t*1.6),r,.26,0,0)],[w8(n),.27,-T8(n)],.87+.065*w8(t*4.1))}for(let t=-5;t<=5;t++){let n=t*.259,r=t<0?-1:1,i=23*w8(4.26*t),a=.037*T8(t*2.7),o=(e,t,i,a,o)=>[w8(n+i*r)*e,t,-T8(n+i*r)*e,a,o];ax(e,[[9,287,31,6,4],o(46,297,-.65,22,12),o(104,268+i*.38,-.38,25,13),o(148,209+i,-.18,21,13),o(163,178+i,a,13,8),o(167,170+i,.31,0,0)],[w8(n),.47,-T8(n)],.94+.06*T8(t)),ax(e,[o(95,253,-.2,5,4),o(143,207,-.12,9,5),o(159,144+i,.07,6,4),o(176,132+i,.31,0,0)],[w8(n),.2,-T8(n)],1.04,!0)}let t=(t,n=1,r=!1)=>ax(e,t,[0,.18,1],n,r);t([[10,262,51,8,6],[31,267,76,21,12],[59,234,105,31,14],[78,194,94,24,13],[104,160,76,16,10],[127,149,62,0,0]],.76),t([[19,263,60,9,5],[-5,267,81,22,12],[-49,235,103,31,13],[-80,194,86,23,14],[-102,151,64,15,9],[-99,125,67,0,0]],.74);for(let t of[-1,1]){let n=(n,r=1,i=!1)=>ax(e,n.map(([e,n,r,i,a])=>[e*t,n,r,i,a]),[t*.8,.1,.72],r,i);n([[55,238,75,12,8],[88,202,72,22,13],[100,153,58,15,10],[94,115,64,12,7],[81,96,84,0,0]],.69),n([[82,212,68,8,5],[99,177,61,14,9],[104,144,56,11,7],[99,103,56,7,5],[109,76,56,0,0]],.81),n([[69,253,48,8,6],[107,222,44,22,14],[117,182,31,22,10],[116,149,31,14,10],[123,115,37,7,5],[140,102,42,0,0]],.87),n([[84,210,85,3,2],[101,170,77,5,4],[93,135,80,3,2],[76,118,93,0,0]],1.14,!0),n([[91,236,58,8,3],[120,191,54,9,5],[125,170,50,6,3],[139,145,32,0,0]],1.08);for(let e=0;e<3;e++){let r=22*e+t*7;n([[32,265+r*.46,19,12,8],[79,246+r*.58,48-e*14,26,14],[116,210+r,42-e*14,32,16],[132,165+r,7-e*15,23,12],[146,147+r,-25-e*16,13,8],[162-e*3,151+r,-70-e*14,0,0]],.79+.077*e)}n([[51,288,24,6,4],[91,266,34,10,6],[126,220,52,12,6],[146,203,33,7,4],[162,207,13,0,0]],1.04),n([[10,284,23,7,4],[60,293,12,21,8],[105,263,-4,20,11],[132,242,-37,13,8],[155,242,-54,0,0]],.97)}t([[9,268,70,10,6],[47,277,78,24,14],[74,247,100,31,17],[88,212,95,23,14],[116,178,82,13,9],[147,174,59,0,0]],.91),t([[13,277,65,12,6],[-32,286,63,28,13],[-74,250,88,29,16],[-107,203,76,27,14],[-134,186,55,15,9],[-160,187,36,0,0]],.88),t([[10,246,91,5,4],[-1,278,105,19,12],[-29,271,117,27,14],[-57,231,125,25,13],[-89,206,104,17,9],[-125,199,82,0,0]],.95),t([[18,243,92,8,4],[28,277,104,17,11],[57,264,117,22,12],[80,226,117,18,10],[105,202,100,10,6],[133,196,84,0,0]],.98),t([[9,235,103,7,4],[2,269,119,10,8],[-12,245,136,14,8],[-24,202,138,12,8],[-45,183,133,7,5],[-67,174,115,0,0]],.83),t([[21,259,87,8,5],[31,280,106,17,10],[32,252,135,19,11],[23,207,148,15,9],[8,169,151,10,6],[-17,129,151,0,0]],1),t([[10,254,116,2,1],[12,227,142,4,3],[6,193,149,3,1.8],[-11,164,148,0,0]],1.1,!0),t([[26,247,129,2,1],[32,218,145,5,2.5],[23,180,145,2,1.6],[11,159,141,0,0]],1.04,!0),t([[-8,262,96,8,6],[-23,277,122,14,9],[-37,252,136,17,11],[-53,217,136,16,8],[-84,184,122,10,6],[-120,173,91,0,0]],1),t([[-28,271,124,1,1],[-43,243,146,4,2],[-71,196,123,4,2],[-114,186,105,0,0]],1.12,!0),t([[48,265,110,8,5],[75,256,121,15,7],[101,225,103,12,6],[127,218,86,7,4],[153,223,54,0,0]],1.02),t([[41,252,122,3,1],[55,222,131,4,3],[82,196,124,2,1],[108,184,96,0,0]],1.08,!0),t([[-21,262,104,2,1],[-42,251,137,7,4],[-77,219,131,5,3],[-113,211,103,3,2],[-146,217,87,0,0]],1.17),t([[-37,267,100,3,2],[-84,245,104,7,4],[-99,211,111,4,2],[-122,190,85,0,0]],1.11),t([[36,272,112,5,2],[44,259,138,6,4],[59,232,142,4,2],[92,205,126,0,0]],1.17),t([[28,279,92,6,4],[42,275,124,9,6],[47,243,129,6,4],[39,210,143,3,2],[24,176,155,0,0]],.93),t([[9,265,99,2,1],[14,266,137,5,4],[10,247,151,4,2],[10,197,152,0,0]],1.12,!0);for(let t of[-1,1])for(let n=0;n<4;n++){let r=n*35-50;ax(e,[[12,268,r*.55,7,4],[15+t*36,297-n*3,r*.72,26,14],[t*66,281+n*2,r,25,15],[t*99,262+n*3,r-15,15,10],[t*(119+9*w8(n*4)),266+n*4,r-49,0,0]],[t*.65,1,.2],.88+.05*n)}ax(e,[[18,252,82,7,4],[29,287,76,17,9],[46,308,55,19,9],[78,302,32,13,6],[98,290,17,0,0]],[.3,1,1],.99),ax(e,[[9,245,83,7,5],[-2,291,66,18,10],[-29,307,37,22,11],[-68,296,17,17,8],[-103,279,5,0,0]],[-.3,1,1]),ax(e,[[19,277,72,2,1],[22,307,62,5,3],[42,323,50,5,2],[68,319,25,3,2],[83,314,10,0,0]],[0,.47,1],1.05,!0),ax(e,[[23,264,65,3,2],[42,296,46,6,3],[68,308,3,5,3],[92,326,-44,0,0]],[0,1,.6],1.05,!0)}function sx(e,t,n){for(let t=0;t<3;t++){let n=[];for(let e=0;e<=36;e++){let r=e/36,i=2*E8*t/3+3*rx*r,a=1-.35*r;n.push([-105-32*w8(r*E8)+14*a*w8(i),187-180*r,-55-91*r-6*a*w8(i*2),10*a,9*a])}ax(e,n,[-.46,0,-.94],.91+.06*t,!0)}e.shape(t,[[-.015,.013,.015,-.104,.152,0xa26435],[-.012,.016,.017,-.104,.152,0xffdf84],[-.009,.017,.017,-.104,.151],[.006,.018,.018,-.106,.145],[.009,.019,.019,-.106,.144,0xffdf84],[.012,.018,.018,-.106,.143,0xebac4c]],14),e.jewel(-.105,0,.166,.009,.015,n);for(let t=-1;t<=1;t++)ax(e,[[-105+t*5,-10,-153,7,4],[-103+t*10,-29,-163,10,7],[-110+t*8,-53,-180,9,5],[-131+t*14,-81+t*7,-189,0,0]],[-.38,0,-1],1+t*.08)}function cx(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=1536,e.height=768;let t=e.getContext(`2d`),n=(e,n)=>{t.fillStyle=e,t.fill(new Path2D(n))},r=(e,n,r,i,a)=>{t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fillStyle=a,t.fill()},i=(e,n,i,a,o)=>{t.save(),t.translate(e,n),t.scale(i,a);let s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,o),s.addColorStop(1,o.slice(0,7)+`00`),r(0,0,1,1,s),t.restore()},a=(e,n,...r)=>{let i=t.createLinearGradient(0,e,0,n);return r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),i};function o(e,o){if(t.save(),t.scale(e,1),i(64,18,38,18,`#fb788038`),i(45,-9,43,22,`#aa514766`),i(24,-4,15,28,`#b4615352`),i(54,-18,27,9,`#fff0df70`),n(`#c7806a5e`,`M14 -22 Q29 -24 53 -32 Q71 -37 88 -26 Q66 -31 58 -28 Q22 -16 14 -22`),n(a(-35,-20,`#62515a`,`#4b3031`,`#835348`),`M14 -25 C29 -26 48 -34 62 -35 Q73 -35 88 -25 C71 -31 66 -30 59 -29 Q36 -23 23 -20 Q16 -20 14 -25`),n(`#382538`,`M20 -20 Q43 -27 59 -29 Q47 -26 38 -23 L24 -20 L17 -21 Z`),n(`#ae8780`,`M27 -26 Q56 -36 65 -34 L49 -31 Z`),n(`#bf705a`,`M19 -9 C34 -18 60 -19 74 -15 Q46 -19 19 -9`),n(`#ad634f9c`,`M28 10 Q39 19 55 14 Q41 16 28 10`),n(`#fff4df9c`,`M44 18 L61 14 L57 17 Z`),o){n(`#cd8268`,`M18 6 Q45 -4 78 3 Q50 5 18 6`),n(`#321f2d`,`M17 6 C39 8 65 5 82 0 L75 5 L80 4 C70 10 36 13 17 6`),t.restore();return}let s=`M18 5 C28 -5 39 -9 55 -9 Q69 -9 75 -6 Q67 9 53 11 C38 13 26 10 18 5 Z`;n(`#ad6258`,`M16 6 Q36 -17 79 -9 Q67 12 54 12 Q28 14 16 6`),n(a(-10,11,`#918591`,`#dad7e2`,`#fffaff`,`#fff8ed`),s),t.save(),t.clip(new Path2D(s)),t.translate(45,0),r(0,-2,13.2,14.3,`#161827`),r(0,-1.8,11.7,13.2,a(-11,12,`#11203b`,`#0e4054`,`#128b97`,`#69e5d7`,`#d6ffc2`));for(let e=0;e<30;e++)t.rotate(Math.PI/15),n(e%3?`#a7fff438`:`#0c42595b`,`M0 6 L.6 11 L-.45 10 Z`);r(0,-2,5.7,8.3,`#0c2134`),r(0,-3,3.8,6.2,`#071326`),n(`#76fce9`,`M-9 4 Q0 11 9 4 Q2 13 -6 8 Z`),n(`#1510256b`,`M-23 -13 H22 L18 0 Q0 -6 -21 3 Z`),i(-5*e,-5,7,6,`#f1ffffd0`),r(-5.7*e,-4.2,2.85,2.6,`#ffffff`),r(-9*e,-1,1,.9,`#d5fcff`),r(7*e,5.4,1.7,1.35,`#efffff`),r(5*e,7,.85,.8,`#f8ffc3`),t.restore(),n(`#44202a`,`M16 6 C31 -10 49 -14 72 -12 L78 -13 L75 -9 L78 -10 Q76 -4 68 -2 C57 -10 32 -5 16 6`),n(`#1e1925`,`M16 6 C29 -7 47 -12 70 -10 L80 -13 L73 -7 L78 -9 L69 0 L69 -5 Q39 -10 16 6`),n(`#281726`,`M64 7 L74 -5 L73 -1 Z`),n(`#663e40`,`M55 11 Q63 10 69 4 Q65 11 55 11`),n(`#ffd7bd`,`M22 8 Q32 13 42 13 Q29 15 22 8`),t.restore()}for(let e=0;e<2;e++){t.save(),t.scale(3,3),t.translate(128+e*256,128),t.fillStyle=a(-128,128,`#9a5b52`,`#cd8364`,`#f9be9b`,`#ffcfac`,`#ffcfad`,`#ffc5a3`,`#e09c7d`),t.fillRect(-128,-128,256,256),i(0,24,102,103,`#fff0db82`);for(let t of[-1,1])i(t*105,10,33,128,`#cc654c81`),i(t*82,70,31,58,`#e385685e`),i(t*10,27,8,23,`#df7f6459`),o(t,e===1);i(0,18,6,24,`#fff9e4ac`),i(0,43,15,8,`#e48e71a6`),n(`#bf6a5480`,`M-10 42 Q-5 41 0 44 L10 42 Q4 46 1 48 Z`),n(`#a55648`,`M-10 42 Q-9 39 -5 42 L-3 43 Z M5 43 Q10 39 10 42 Z`),i(-1,35,5,4,`#fff4dec9`),n(`#fff2d5`,`M-4 35 L-1 33 L2 35 L-2 36 Z`),i(0,69,31,7,`#dd7a6c6f`),i(0,79,19,4,`#b8554048`),n(`#cf7963`,`M-27 66 Q-17 67 -6 65 L0 66 L7 65 Q17 66 26 64 Q2 71 -27 66`),n(`#6a3231`,`M-29 65 Q-20 67 -5 66 L2 67 L16 66 L28 63 Q19 68 6 68 Q-20 69 -29 65`),n(`#9a5047`,`M-27 67 L-29 64 L-23 67 Z M21 66 Q28 61 30 64 Z`),n(`#fff1dc`,`M-11 72 Q0 74 9 71 Q-4 76 -11 72`),t.restore()}let s=new fu(e);return s.colorSpace=lt,s.anisotropy=4,s}var lx=[[22,0,-90,-90,-90],[25,19,-80,-99,-60],[32,33,-64,-104,-29],[48,56,-38,-106,13],[64,75,-18,-109,42],[79,88,-7,-111,61],[98,94,-3,-110,81],[116,101,0,-109,98],[133,104,0,-106,106],[146,105,0,-105,112],[162,106,0,-110,116],[188,106,0,-111,114],[213,102,0,-104,106],[239,87,0,-89,91],[261,61,0,-63,69],[277,32,0,-31,33],[281,0,0,0,0]];function ux(e,t){let n=lx[Math.max(0,e-1)],r=lx[e],i=lx[e+1],a=lx[Math.min(e+2,lx.length-1)];return r.map((e,r)=>e+.5*t*(i[r]-n[r]+t*(2*n[r]-5*e+4*i[r]-a[r]+t*(3*(e-i[r])+a[r]-n[r]))))}var dx=(e,t,n,r)=>Math.exp(-e*e/(n*n)-t*t/(r*r));function fx(){let e=[],t=[],n=[],r=4*(lx.length-1);for(let i=0;i<=r;i++){let r=Math.min(lx.length-2,Math.floor(i/4)),[a,o,s,c,l]=ux(r,i/4-r);for(let r=0;r<80;r++){let u=2*Math.PI*(r/80-.5),d=o*Math.sin(u),f=Math.cos(u),p=Math.abs(d),m=s+(f>0?(c-s)*f**.67:(s-l)*f);if(f>0&&(m-=12*dx(d,a-118,9,32)+14*dx(d,a-104,9,11)+4*dx(d,a-100,18,7),m-=3.5*dx(d,a-72,23,5)+2.2*dx(d,a-65,16,4),m+=2*dx(d,a-57,18,5),m-=3.2*dx(p-58,a-117,25,12)+2*dx(p-45,a-140,22,10)),e.push(d*.001,a*.001,m*.001),t.push(f>0?.25-d/512:.25-Math.sign(d)*.23,Math.min(.99,.5+(a-140)/256)),i){let e=(i-1)*80+r,t=(i-1)*80+(r+1)%80;n.push(e,e+80,t,t,e+80,t+80)}}}let i=new xo;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`uv`,new Y(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var px,mx,hx=new Map;function gx(e){if(px??=fx(),mx??=cx(),!hx.has(e)){let t={value:0},n=new bp({map:mx,roughness:.88});n.onBeforeCompile=e=>{e.uniforms.lids=t,e.fragmentShader=`uniform float lids;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 gaze=vMapUv;
        float v=gaze.y-.476;
        float outer=1.-smoothstep(.043,.099,abs(v));
        gaze.y+=v*lids*2.*outer;
        vec3 openEye=texture2D(map,gaze).rgb;
        vec3 closedEye=texture2D(map,vMapUv+vec2(.5,0.)).rgb;
        diffuseColor.rgb*=mix(openEye,closedEye,smoothstep(.12,.8,lids));
      `).replace(`#include <opaque_fragment>`,`
        // A soft fill preserves the eyes and warm skin in shadow, including against a sunset.
        vec3 key=outgoingLight;
        outgoingLight=mix(key,diffuseColor.rgb*vec3(1.10,.986,.96),.39);
        #include <opaque_fragment>
      `)},hx.set(e,{mat:n,blink:t})}let{mat:t,blink:n}=hx.get(e),r=new dc(px,t);return r.castShadow=!0,{mesh:r,animate(t){let r=(t+e*1.41)%8.29,i=Math.min(Math.abs(r-3.44),Math.abs(r-8.1));n.value=Math.max(0,Math.min(1,1.43-i*13))}}}var{sin:_x,cos:vx,PI:yx,abs:bx,max:xx,min:Sx,pow:Cx}=Math,wx=yx*2,Tx=e=>xx(0,Sx(1,e)),Ex=e=>Tx(e)**2*(3-2*Tx(e)),e5=(e,t,n)=>new q(e,t,n),t5=1516346,n5=923176,r5=2703198,i5=0xfff6dc,a5=0xdbc9b0,o5=0xffe6aa,s5=5846831,c5=8474167,l5=3745841,u5=0xebac4c,d5=0xa26435,f5=0xffdf84,p5=new Set([0xf1a886,0xd78b74,0xffc6a1,0xffba96,0xffbe9c,0xf4ab90]),m5=[-1,1],h5=[[1205622,1810338,6881267],[8464183,0xd94c48,0xffb494],[4669063,9333965,0xe9beff],[1593928,4298311,0xb7ff91]],g5=new Set([u5,d5,f5,o5,0xeffdfa,0x9ebad2,6322835,0xf5bc51,9720614,0xd4f7ff,8899807,3895438]),_5=new Set(h5.map(e=>e[2])),v5=new Set([s5,c5,l5,7684652,3745579]),y5=class{positions=[];colors=[];indices=[];finish=[];uv=[];tint=new J;vertex(e,t,n,r,i=1){this.positions.push(e,t,n);let a=this.tint.setHex(r);this.colors.push(a.r*i,a.g*i,a.b*i),this.finish.push(g5.has(r)?255:0,_5.has(r)?255:0,r===0xe5e7ec?255:p5.has(r)?90:0,v5.has(r)?255:0),this.uv.push((e+.61*n)*2.3,(t-.25*n)*2.3)}grid(e,t,n=!1,r=!1){let i=this.positions.length/3-e*t;for(let a=1;a<t;a++)for(let t=0;t<(n?e:e-1);t++){let n=i+(a-1)*e+t,o=n-t+(t+1)%e;r?this.indices.push(n,n+e,o,o,n+e,o+e):this.indices.push(n,o,n+e,o,o+e,n+e)}}shape(e,t,n=12,r=0){for(let[i,a,o=a,s=0,c=0,l=e]of t)for(let e=0;e<n;e++){let t=e*wx/n;this.vertex(s+_x(t)*a,i+_x(t)*a*r,c+vx(t)*o,l)}this.grid(n,t.length,!0,t[0][0]>t.at(-1)[0])}egg(e,t,n,r,i,a,o,s=10,c=0){let l=[],u=xx(4,Math.ceil(s*.55));for(let e=0;e<=u;e++){let s=yx*e/u;l.push([n-a*vx(s),i*_x(s),o*_x(s),t,r])}this.shape(e,l,s,c)}lock(e,t,n=[0,0,1],r=7,i=0){let a=e5(...n);for(let n=0;n<t.length;n++){let[o,s,c,l,u=l,d=e]=t[n],f=e5(...t[Sx(n+1,t.length-1)]).sub(e5(...t[xx(n-1,0)])).normalize(),p=f.clone().cross(a).normalize(),m=p.clone().cross(f);for(let e=0;e<r;e++){let t=_x(wx*e/r)*l,n=vx(wx*e/r)*u,a=i*(.22*vx(wx*e/r)-.27+.102*vx(wx*e*4/r));this.vertex(o+p.x*t+m.x*n,s+p.y*t+m.y*n,c+p.z*t+m.z*n,d,1+a)}}this.grid(r,t.length,!0)}cord(e,t,n){this.lock(e,n.map(e=>[...e,t]),[.16,.17,1],6)}jewel(e,t,n,r,i,a,o=1){this.shape(u5,[[t-i,0,0,e,n,d5],[t,r,.011,e,n],[t+i,0,0,e,n,f5]],4),this.shape(a,[[t-i*.73,0,0,e,n+.004*o],[t,r*.7,.014,e,n+.004*o],[t+i*.73,0,0,e,n+.004*o,i5]],4)}build(){let e=new xo;return e.setAttribute(`position`,new Y(this.positions,3)),e.setAttribute(`color`,new Y(this.colors,3)),e.setAttribute(`finishType`,new oo(this.finish,4,!0)),e.setAttribute(`uv`,new Y(this.uv,2)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function b5(e,t,n,r){for(let t of m5)e.egg(0xf1a886,t*.105,.113,-.003,.022,.035,.017,14,t*.38),e.egg(0xd78b74,t*.11,.115,-.011,.014,.023,.011,12,t*.38),e.egg(u5,t*.114,.089,-.013,.006,.007,.007,8),t<0&&(e.cord(u5,.002,[[-.114,.09,-.013],[-.119,.064,-.018]]),e.jewel(-.119,.057,-.019,.008,.018,r,-1));ox(e),sx(e,t,r)}function x5(e,t,n,r){for(let[i,a,o,s=2,c=0]of r){for(let[r,l,u,d,f,p=0]of n)for(let n=0;n<=s;n++){let m=i+(a-i)*n/s,h=d+(f-d)*m,g=_x(m*yx),_=c+.002*g;e.vertex(t*(l+_)*_x(h),r+p*m,-(u+_)*vx(h),o,.89+.15*g)}e.grid(s+1,n.length,!1,t>0)}}function S5(e,t,n,r){e.shape(0xffc6a1,[[.453,.084,.072],[.517,.054,.053,0,.008,0xffba96],[.55,.046,.049,0,.009,0xffbe9c],[.577,.046,.049,0,.007,0xf4ab90],[.634,.05,.056]],20),e.shape(n5,[[-.077,.068,.066],[-.052,.149,.108],[.045,.163,.113],[.132,.133,.093],[.204,.131,.093],[.264,.149,.103,0,0,t5],[.339,.179,.114],[.402,.188,.108],[.444,.186,.096],[.478,.128,.077],[.497,.076,.065]],24);for(let n of m5){x5(e,n,[[.017,.168,.118,.1,yx,.014],[.048,.164,.116,.07,yx],[.128,.144,.107,.03,yx],[.205,.14,.105,.14,yx],[.265,.155,.114,.25,yx],[.338,.184,.128,.39,yx],[.414,.194,.119,.5,yx],[.458,.176,.098,.44,yx],[.488,.105,.086,.15,yx]],[[0,.017,f5,1],[.017,.14,r5,3],[.14,1,t5,15]]),x5(e,n,[[.134,.147,.113,.03,.08],[.195,.146,.113,.071,.32],[.297,.172,.128,.23,.66],[.349,.19,.138,.34,.91],[.363,.192,.139,.37,.76],[.367,.192,.14,.38,.96],[.438,.196,.126,.48,1.07],[.493,.116,.101,.24,1.17]],[[0,.083,f5,1],[.083,.87,t,6],[.87,.94,u5,1],[.94,1,r5,1]]),e.cord(d5,.0027,[[n*.125,.33,-.097],[n*.102,.259,-.091],[n*.094,.2,-.08],[n*.101,.118,-.082]]),e.lock(u5,[[n*.09,.194,-.088,0],[n*.103,.247,-.088,.004],[n*.139,.283,-.067,0]]);for(let t=0;t<2;t++)e.egg(f5,n*(.063+.008*t),.181+.048*t,-.1-.008*t,.007,.007,.005)}for(let t of m5)e.lock(i5,[[t*.053,.452,-.06,.032,.019,a5],[t*.034,.424,-.101,.036,.017],[t*.008,.391,-.126,.038,.019,a5],[t*.013,.326,-.137,.03,.017],[t*.012,.266+t*.018,-.136,.019,.011],[t*.004,.224+t*.02,-.123,0]]),e.lock(0xc7ad91,[[t*.036,.44,-.12,0],[t*.006,.394,-.142,.006],[t*.022,.344,-.153,0]]),e.lock(o5,[[t*.015,.36,-.149,0],[t*.027,.318,-.15,.003],[t*.006,.246,-.132,0]]);e.shape(t5,[[.445,.095,.096],[.503,.081,.074],[.529,.084,.074],[.534,.066,.061]],20,-.09);let i=[[.44,.196,.139,.049,t5],[.448,.204,.154,.049,u5],[.455,.205,.155,.049,f5],[.455,.206,.155,.049,t],[.475,.192,.148,.044,n],[.494,.161,.123,.04,t],[.482,.162,.122,.036,t5],[.48,.169,.133,.035,t],[.493,.163,.128,.033,n],[.511,.135,.106,.022,t],[.511,.121,.103,.019,t5],[.526,.117,.098,.014,t],[.534,.106,.094,.014,n],[.537,.08,.081,.014,t],[.5,.058,.061,0,n5]];for(let[t,n,r,a,o]of i)for(let i=0;i<40;i++){let s=wx*i/40,c=xx(0,vx(s)),l=_x(s),u=c**2,d=a/.05,f=xx(0,1-1.08*bx(l-.35*(1-d)))*c;e.vertex(l*n,t+(.023*l-.091*f)*d-.018*xx(0,-vx(s)),-vx(s)*r-.014*u*d,o,1-.19*u)}e.grid(40,i.length,!0,!0);for(let t of m5)for(let n=0;n<2;n++)e.lock(n?u5:f5,[[0,.395-n*.012,-.168,.008],[t*.034,.408-n*.014,-.17,.008,.004],[t*(.071-n*.012),.445-n*.019,-.158,0]]);e.jewel(0,.39,-.17,.033,.048,r,-1),e.jewel(0,.326,-.157,.009,.021,n,-1),e.shape(t,[[.022,.174,.136],[.055,.165,.13,0,0,n],[.067,.155,.121],[.07,.159,.123,0,0,t5],[.077,.16,.125],[.084,.16,.125,0,0,n],[.097,.155,.12],[.105,.151,.117,0,0,t5]],26,-.135),e.shape(l5,[[.036,.185,.147],[.042,.187,.149,0,0,c5],[.047,.186,.148],[.083,.176,.136],[.088,.176,.136,0,0,c5],[.093,.175,.134],[.094,.162,.128]],28,.136);for(let t of m5){e.cord(u5,.005,[[t*.012,.037+t*.002,-.151],[t*.052,.046+t*.007,-.146],[t*.052,.083+t*.008,-.137],[t*.012,.088+t*.002,-.142]]),e.cord(c5,.01,[[t*.115,.093+t*.016,-.1],[t*.12,.058+t*.018,-.115],[t*.123,.032+t*.021,-.113]]);for(let n=0;n<2;n++)e.egg(d5,t*(.074+.02*n),.06+t*.015,-.135+.01*n,.006,.006,.005,7)}for(let t=0;t<2;t++)e.cord(t?f5:u5,.0027,[[.047,.05,-.152],[.111,-.002+t*.016,-.145],[.155,-.019+t*.027,-.105],[.187,-.004+t*.017,-.056],[.182,.065,-.017]]);e.jewel(0,.063,-.151,.032,.029,t,-1),e.lock(s5,[[-.119,.085,-.103,.016,.006],[-.127,.052,-.109,.017,.01],[-.128,.012,-.117,.017,.007],[-.125,-.014,-.125,0]]),e.jewel(-.127,.02,-.126,.018,.028,n,-1),e.cord(u5,.003,[[-.127,.006,-.133],[-.135,-.015,-.141],[-.133,-.032,-.149]]),e.shape(t,[[-.114,.015,.008,-.143,-.15,n],[-.055,.009,.008,-.134,-.149],[-.043,.008,.007,-.132,-.149,t5],[-.039,.011,.01,-.132,-.149,u5],[-.03,.011,.009,-.133,-.149,f5],[-.027,.005,.004,-.133,-.149]],10,.37),e.shape(t,[[.267,.028,.014,0,.207,t5],[.302,.093,.049,0,.16],[.345,.135,.064,0,.141],[.38,.174,.091,0,.107,n],[.398,.18,.091,0,.104],[.424,.195,.114,0,.078],[.461,.168,.092,0,.076,n],[.49,.126,.082,0,.064],[.513,.096,.057,0,.06,t5]],20);for(let t of m5)e.cord(u5,.005,[[t*.183,.45,.072],[t*.149,.406,.164],[t*.087,.337,.208],[0,.303,.216]]),e.cord(o5,.003,[[t*.174,.461,.08],[t*.116,.436,.179],[0,.413,.196]]),e.lock(n,[[t*.151,.407,.156,0],[t*.096,.394,.188,.007],[t*.024,.383,.2,0]]);e.jewel(0,.324,.212,.036,.055,r)}function C5(e,t,n,r){e.shape(i5,[[-.319,.027,.034],[-.292,.049,.054,0,0,a5],[-.261,.056,.06],[-.242,.053,.056,0,0,0xb69a85],[-.228,.06,.062],[-.216,.059,.061,0,0,a5],[-.185,.06,.066,0,-.007],[-.137,.061,.071,0,-.005],[-.1,.064,.071,0,0,a5],[-.052,.068,.073],[.002,.046,.049],[.016,.027,.026],[.02,0]],16,t*.12);for(let n of m5)e.lock(a5,[[t*.053,-.193,n*.026,0],[t*.027,-.212,n*.053,.004],[t*-.019,-.222,n*.056,0]]);let i=t>0,a=[[-.098,.074,.08,d5],[-.092,.077,.084,u5],[-.086,.078,.085,f5],[-.082,.078,.085,n5],[-.069,.077,.084,n],[-.043,.08,.084,t5],[-.017,.084,.082,r5],[.022,.08,.071,r5],[.043,.068,.054,t5],[.057,.042,.036,r5],[.059,0,0,t5]];for(let[n,r,o,s]of a)for(let a=0;a<24;a++){let c=wx*a/24,l=_x(c),u=xx(0,l)**4,d=Tx((.04-n)*8),f=i?1:.69;e.vertex(t*(r*l+.014*u*d),n*f-d*(.063*u-.023*(1-bx(l)))*f,-vx(c)*o,s)}e.grid(24,a.length,!0,t>0);for(let n of m5){let a=i?1:.69;e.lock(f5,[[-t*.036,.028,n*.052,0],[t*.01,.01,n*.079,.006,.003],[t*.055,-.001,n*.066,.008,.004],[t*.087,-.041*a,n*.019,0]]),e.lock(u5,[[0,-.066*a,n*.084,0],[t*.038,-.038*a,n*.078,.011,.004],[t*.047,-.022*a,n*.075,0]]),e.lock(r,[[t*.042,-.072*a,n*.074,0],[t*.07,-.05*a,n*.049,.006,.004],[t*.089,-.061*a,n*.014,0]])}}function w5(e,t,n,r,i){e.shape(a5,[[-.091,.047,.049],[-.061,.056,.055,0,0,i5],[-.039,.059,.057],[-.006,.052,.055,0,0,a5],[.024,.047,.046],[.052,.026,.03]],14,t*.17),e.shape(l5,[[-.272,.032,.037],[-.224,.035,.041],[-.185,.038,.045,0,0,s5],[-.122,.05,.053],[-.085,.058,.059,0,0,c5],[-.064,.064,.064],[-.059,.064,.064,0,0,d5],[-.057,.055,.056]],14),x5(e,t,[[-.258,.038,.043,1.55,1.58],[-.21,.042,.048,.35,2.81],[-.161,.051,.054,-.12,3.25],[-.112,.058,.061,-.24,3.38],[-.071,.068,.068,-.24,3.38],[-.037,.068,.066,.54,2.59],[-.019,.067,.065,1.54,1.58]],[[0,.042,u5,1],[.042,.27,r5,3],[.27,.73,t5,6],[.73,.958,r5,3],[.958,1,u5,1]]),e.lock(n,[[t*.042,-.227,0,0],[t*.06,-.128,0,.023,.005],[t*.073,-.079,0,.02,.006],[t*.07,-.034,0,0]],[t,0,0]),e.shape(u5,[[-.242,.038,.044],[-.237,.04,.046,0,0,f5],[-.23,.038,.045]],14,-t*.35);for(let n of m5)e.cord(f5,.0035,[[t*.038,-.214,n*.023],[t*.05,-.169,n*.028],[t*.052,-.131,n*.044],[t*.024,-.097,n*.062],[t*.007,-.077,n*.069]]),e.lock(r,[[t*.027,-.169,n*.042,0],[t*.013,-.146,n*.056,.005,.004],[t*.008,-.108,n*.062,0]]);e.jewel(0,-.11,-.061,.012,.027,i,-1),e.shape(l5,[[-.327,.018,.039,0,0,s5],[-.307,.031,.052,0,-.003],[-.286,.033,.049,0,-.003],[-.261,.032,.039],[-.24,.033,.039]],12);for(let n=0;n<4;n++){let r=-.04+n*.025,i=[.061,.071,.068,.052][n],a=-.307+.002*n,o=t>0?[[t*.013,a,r,.013],[t*.022,a-.018,r,.014],[-t*.001,a-.04,r,.012,.011,s5],[-t*.023,a-.035,r,.011],[-t*.031,a-.014,r,.009],[-t*.03,a-.009,r,0]]:[[t*.01,a,r,.013],[t*.011,a-i*.4,r,.012],[-t*.001,a-i*.81,r,.011],[-t*.014,a-i,r,.008,.009,s5],[-t*.018,a-i,r,0]];e.lock(l5,o,[0,0,1],8)}e.lock(s5,[[-t*.007,-.266,-.024,.016],[-t*.023,-.285,-.042,.018],[-t*.035,-.31,-.048,.014],[-t*.036,-.327,-.035,.012],[-t*.032,-.332,-.03,0]],[0,0,1],8)}function T5(e,t,n,r){e.shape(n5,[[-.47,.038,.053],[-.428,.056,.06],[-.389,.058,.066],[-.358,.063,.067],[-.325,.061,.066,0,0,1054502],[-.299,.068,.075,0,0,t5],[-.21,.073,.082],[-.131,.083,.092,0,0,t5],[-.051,.09,.101],[.024,.088,.085],[.074,.064,.055]],16),e.hemStart=e.positions.length/3;let i=t>0?.034:0;x5(e,t,[[-.316-i,.178,.145,1.87,1.88],[-.262-i,.154,.142,1.16,2.41],[-.182-i,.122,.136,.42,2.95],[-.116,.111,.135,-.09,3.29],[-.066,.107,.131,-.42,3.56],[-.012,.097,.123,-.8,3.86],[.016,.084,.109,-.84,3.89],[.041,.06,.088,-.88,3.9]],[[0,.02,d5,1],[.02,.046,f5,1],[.046,.15,n,2],[.15,.167,u5,1],[.167,.41,r5,4],[.41,.84,t5,7],[.84,.96,n,2],[.96,1,u5,1]]),e.lock(r,[[t*.161,-.293-i,.036,0],[t*.144,-.232-i,.028,.008,.004],[t*.119,-.157,0,.007,.004],[t*.101,-.094,-.051,0]],[t,0,0]),e.lock(u5,[[t*.145,-.262-i,-.04,0],[t*.13,-.196-i,-.059,.008,.004],[t*.084,-.131,-.098,0]],[t,0,-.6])}function E5(e,t){e.shape(l5,[[-.444,.048,.061],[-.37,.05,.064],[-.336,.053,.061,0,0,s5],[-.316,.048,.056],[-.298,.051,.06],[-.277,.048,.056],[-.26,.05,.059],[-.202,.058,.066,0,.007],[-.149,.067,.073,0,.012,s5],[-.105,.068,.074,0,.009],[-.055,.064,.07,0,.004],[-.02,.061,.068],[.011,.057,.066],[.035,.033,.031]],16);let n=[[-.091,.067,.076,s5],[-.08,.072,.081,c5],[-.036,.073,.081,l5],[-.03,.075,.082,u5],[-.022,.074,.08,f5],[-.02,.063,.069,s5]];for(let[t,r,i,a]of n)for(let n=0;n<20;n++){let o=wx*n/20;e.vertex(r*_x(o),t+.065*xx(0,vx(o))**3-.014*xx(0,-vx(o)),-i*vx(o),a)}e.grid(20,n.length,!0,!0),e.lock(t5,[[0,.047,-.08,0],[0,.006,-.082,.037,.009],[0,-.041,-.084,.034,.008],[0,-.1,-.073,.025,.007],[0,-.215,-.062,0]],[0,0,-1],8),e.jewel(0,-.026,-.092,.016,.034,t,-1);for(let t of m5)e.cord(u5,.0029,[[0,-.151,-.068],[t*.032,-.081,-.073],[t*.052,-.052,-.058]]),e.cord(0xb28355,.002,[[t*.066,-.122,-.011],[t*.057,-.19,-.015],[t*.049,-.268,-.016],[t*.049,-.335,-.023]]),e.cord(0xb28355,.002,[[t*.025,-.102,.085],[t*.021,-.187,.076],[t*.017,-.26,.059],[t*.013,-.345,.066]]);e.shape(s5,[[-.373,.056,.068],[-.342,.058,.071,0,0,c5],[-.338,.057,.071,0,0,u5]],16,.34),e.jewel(0,-.075,.083,.019,.036,c5)}function e7(e){e.shape(l5,[[-.092,.061,.127,0,-.051,n5],[-.066,.065,.133,0,-.051],[-.05,.063,.138,0,-.056,s5],[-.033,.06,.131,0,-.055],[-.009,.056,.102,0,-.032],[.012,.054,.081,0,-.012],[.033,.053,.067],[.063,.051,.064]],18),e.shape(d5,[[-.068,.065,.134,0,-.05],[-.062,.066,.135,0,-.051]],18),e.shape(l5,[[-.095,0,0,0,.023,n5],[-.095,.055,.052,0,.023,n5],[-.071,.059,.054,0,.025,s5],[-.053,.059,.055,0,.025]]),e.shape(n5,[[-.094,0,0,0,-.101],[-.094,.041,.067,0,-.101],[-.086,.057,.078,0,-.104],[-.072,.062,.081,0,-.101]]);for(let t of m5)e.cord(d5,.0035,[[t*.051,-.034,-.133],[t*.031,-.02,-.132],[t*.014,-.012,-.132],[0,-.009,-.134]]),e.cord(c5,.0035,[[t*.05,.008,-.051],[t*.026,.023,-.072],[0,.036,-.071]])}function t7(e,t,n,r){function i(t,n,r,i){let a=bx(t),o=Cx(n,3.4),s=t*(.236+.045*n+.052*n*n)+Math.sign(t)*.064*Cx(xx(0,(n-.48)/.52),1.5),c=-n*1.01+o*(.29*bx(a-.36)+.046*bx(_x(yx*(a-.36)*1.6))),l=vx(a*yx*3.72+.65*n),u=.002+.206*n+.044*n*n-a*a*(.099-.108*n)+(.012+n*.025)*l+.005*vx(7.2*yx*a-2*n)+r,d=g5.has(i)||_5.has(i)?1:(.69+.26*l+.1*vx(7.2*yx*a-2*n))*(.74+.49*Ex(n*4));e.vertex(s,c,u,i,d)}for(let r of m5){function a(t,n,a,o=0,s=1,c=4,l=0){let u=xx(1,Math.ceil(24*(s-o)));for(let e=0;e<=u;e++){let d=o+(s-o)*e/u;for(let e=0;e<=c;e++){let o=t+(n-t)*e/c,s=typeof a==`function`?a(o,d):a;i(r*xx(1e-5,o),d,l,s)}}e.grid(c+1,u+1,!1,r===1)}function o(t,n,a=.006){for(let o=0;o<n.length-1;o++){let[s,c,l]=n[o],[u,d,f]=n[o+1],p=xx(1,Math.ceil(bx(s-u)*28),Math.ceil(bx(c-d)*32)),m=(u-s)*.3,h=d-c,g=Math.hypot(m,h)||1;for(let e=0;e<=p;e++){let n=e/p,o=s*(1-n)+u*n,_=c*(1-n)+d*n,v=(l*(1-n)+f*n)*.5/g;i(r*(o-h*v/.3),_+m*v,a,t),i(r*(o+h*v/.3),_-m*v,a,t)}e.grid(2,p+1,!1,r===1)}}a(0,.81,(e,t)=>t<.11?n5:e<.45&&t<.8?t5:t>.93?2445412:2571872,0,1,22),a(.81,.84,u5,0,1,1),a(.84,.96,t),a(.96,.99,f5,0,1,1),a(.99,1,d5,0,1,1),a(0,.2,t,.49,1,6,.004),a(.057,.093,n,.517,.97,1,.006),a(0,.031,u5,.475,1,2,.004),a(.19,.213,u5,.51,1,2,.004),a(0,1,u5,.973,1,28,.005),a(0,1,o5,.988,.995,28,.006),a(0,1,u5,.944,.952,28,.005),a(.86,.89,n,0,1,1,.002);for(let e=0;e<6;e++){let t=.146+.137*e;o(o5,[[.909,t,0],[.929,t+.014,.011],[.909,t+.031,0]]),o(u5,[[.91,t,0],[.873,t+.014,.01],[.91,t+.031,0]]),o(6341309,[[.915,t+.032,0],[.911,t+.047,.008],[.91,t+.095,0]])}for(let e=0;e<3;e++){let t=.618+.093*e;o(2125958,[[.71,t-.04,0],[.646,t+.009,.018],[.61,t+.066,0]]),o(2454666,[[.77,t+.002,0],[.733,t+.045,.014],[.605,t+.086,0]])}o(u5,[[0,.286,.014],[.35,.351,.019],[.78,.223,.003]]),o(f5,[[.15,.281,.003],[.5,.223,.023],[.79,.136,0]]),o(o5,[[.29,.279,0],[.54,.249,.009],[.76,.181,0]]),o(n,[[.38,.367,.003],[.677,.305,.032],[.77,.258,0]]),o(u5,[[.27,.359,0],[.69,.469,.022],[.73,.638,0]]),o(u5,[[.272,.381,0],[.48,.467,.017],[.52,.534,0]]),o(t,[[.28,.406,0],[.442,.499,.016],[.48,.713,0]]),o(u5,[[0,.535,.004],[.36,.628,.012],[.63,.596,0]],.012),o(u5,[[.36,.62,0],[.37,.732,.009],[.36,.79,0]]),o(u5,[[.36,.96,.01],[.36,.9,.022],[.365,.789,0]]),o(o5,[[.04,.91,0],[.36,.846,.008],[.82,.925,0]],.012),o(0xbf833e,[[.52,.633,0],[.625,.714,.007],[.6,.88,0]]),o(u5,[[.14,.9,0],[.36,.873,.006],[.725,.915,0]],.009),o(u5,[[.36,.73,0],[.49,.776,.013],[.36,.835,0]]),o(u5,[[.36,.73,0],[.24,.776,.013],[.36,.835,0]]),o(n,[[.36,.748,0],[.36,.776,.019],[.36,.807,0]]),o(f5,[[.91,.4,0],[.91,.61,.009],[.91,.934,0]])}function a(t,n,r,a,o){let s=[[0,-r],[n*a,-r*a],[n,0],[n*a,r*a],[0,r],[-n*a,r*a],[-n,0],[-n*a,-r*a],[0,-r]];for(let n=0;n<8;n++){let r=e.positions.length/3;i(0,.286,o+.008,t),i(s[n][0],.286+s[n][1],o,t),i(s[n+1][0],.286+s[n+1][1],o,t),e.indices.push(r,r+2,r+1)}}a(u5,.505,.199,.215,.024),a(f5,.386,.173,.19,.035),a(t,.226,.094,.31,.045),a(r,.113,.056,.49,.055),a(i5,.046,.034,.2,.068)}function n7(e,t,n,r){let i=[[.124,.038,.013],[.214,.063,.017],[.305,.049,.016],[.68,.037,.013],[.837,.036,.012],[1.028,0,0]];for(let t of m5)for(let r of m5){for(let[n,a,o,s]of[[0,.32,3895438,8899807],[.32,.69,0x9ebad2,0xd4f7ff],[.69,1,0xeffdfa,0xeffdfa]]){for(let[c,l,u]of i){let i=t===r?s:o;for(let o of[n,a])e.vertex(t*l*o,c,r*u*(1-o*o),i)}e.grid(2,i.length,!1,t!==r)}e.lock(u5,[[t*.015,.194,r*.017,0],[t*.029,.28,r*.015,.005,.003],[t*.011,.395,r*.016,0]]),e.lock(n,[[t*.022,.272,r*.017,0],[t*.014,.304,r*.018,.005,.002],[t*.009,.367,r*.018,0]])}for(let n of m5)e.lock(u5,[[n*.028,.143,0,.025,.013],[n*.061,.209,0,.011,.009],[n*.044,.265,0,0]]),e.lock(6322835,[[0,.182,n*.014,.012,.006],[0,.309,n*.014,.009,.005],[0,.948,n*.008,0]]),e.lock(r,[[0,.21,n*.021,.007,.003],[0,.31,n*.02,.005,.003],[0,.877,n*.012,0]]),e.jewel(0,.254,n*.023,.014,.034,r,n),e.lock(d5,[[0,.129,0,.028,.022],[n*.077,.117,0,.024,.019],[n*.154,.167,0,.019,.011],[n*.184,.223,0,0]]),e.lock(u5,[[0,.147,0,.027,.026],[n*.076,.142,0,.026,.025],[n*.145,.173,0,.016,.016,f5],[n*.185,.223,0,0]]),e.lock(t,[[n*.045,.133,0,.013,.028],[n*.088,.151,0,.014,.026],[n*.16,.196,0,0]]),e.lock(u5,[[n*.072,.124,0,.02,.013],[n*.096,.108,0,.014,.011],[n*.128,.085,0,0]]),e.lock(f5,[[n*.078,.16,0,.012,.011],[n*.121,.198,0,.011,.009],[n*.129,.259,0,0]]),e.jewel(0,.146,n*.024,.048,.088,r,n);e.shape(t5,[[-.156,.017],[-.127,.022],[.073,.023],[.106,.028,.028,0,0,u5]],10);for(let t=0;t<5;t++)e.shape(u5,[[-.127+t*.044,.023],[-.119+t*.044,.023]],10,.3);e.shape(u5,[[-.225,0],[-.171,.046,.033,0,0,f5],[-.138,.026],[-.125,.021]],8);for(let t of m5)e.jewel(0,-.171,.023*t,.024,.037,n,t)}var r7=new Map,i7=function(){let e=new Uint8Array(65536),n=9243,r=()=>(n=Math.imul(1664525,n)+0x3c6ef35f>>>0)/4294967296,i=new Float32Array(16384);for(let e=4;e<=128;e*=2){let t=Float32Array.from({length:e*e},()=>r()-.5),n=(n,r)=>t[r%e*e+n%e];for(let t=0;t<128;t++)for(let r=0;r<128;r++){let a=r/128*e,o=t/128*e,s=a|0,c=o|0,l=Ex(a-s),u=Ex(o-c);i[t*128+r]+=((1-l)*((1-u)*n(s,c)+u*n(s,c+1))+l*((1-u)*n(s+1,c)+u*n(s+1,c+1)))*(e===128?.5:.24)}}for(let t=0;t<16384;t++){let n=t%128,a=t/128|0;e[4*t]=255*Tx(.5+i[t]),e[4*t+1]=128+56*_x((n+a)*yx*.5)+48*_x((n-a)*yx*.5),e[4*t+2]=128+94*_x(n*yx*.5+_x(a*yx*.0625))*(.5+r()*.68),e[4*t+3]=255}let a=new Tc(e,128,128);return a.wrapS=a.wrapT=t,a.generateMipmaps=!0,a.minFilter=l,a.magFilter=s,a.needsUpdate=!0,a}(),a7={value:0},o7=new bp({vertexColors:!0,side:2,roughness:.78,metalness:.02});o7.onBeforeCompile=e=>{e.uniforms.threads={value:i7},e.uniforms.breeze=a7;let t=`varying vec4 vFinishType; varying vec2 vThreadUv;
`;e.vertexShader=t+`uniform float breeze; attribute vec4 finishType;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vFinishType=finishType;
      vThreadUv=uv;
      if(finishType.b>.8){
        float weight=smoothstep(.56,1.,uv.y);
        float drift=sin(breeze*2.3+position.x*20.)+.32*sin(breeze*4.7+position.y*28.);
        transformed.x+=.004*drift*weight;
        transformed.z+=.002*weight*sin(breeze*3.1+position.z*33.);
      }`),e.fragmentShader=t+`uniform sampler2D threads;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float gilding=vFinishType.r, crystal=vFinishType.g, silk=step(.8,vFinishType.b), leather=vFinishType.a;
      float skin=step(.15,vFinishType.b)-silk;
      vec3 fiber=texture2D(threads,vThreadUv).rgb-.5;
      float weave=fiber.g*.13;
      float curl=vThreadUv.x+.019*sin(vThreadUv.y*7.+vThreadUv.x*4.);
      float strand=sin(curl*42.)*.068+sin(curl*105.)*.031;
      float shine=1.-smoothstep(.02,.16,abs(vThreadUv.y-.40+sin(21.*curl)*.02));
      diffuseColor.rgb*=1.+silk*(strand+shine*.15);
      diffuseColor.rgb*=1.+(weave+fiber.r*(.20+leather*.24))*(1.-max(gilding,crystal))*(1.-skin-silk);
    `).replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      metalnessFactor+=.41*gilding;
      roughnessFactor=clamp(.78-.47*gilding-.49*crystal-.22*leather-.19*silk+fiber.r*.09,.26,.9);
    `).replace(`#include <opaque_fragment>`,`
      vec3 viewDir=normalize(vViewPosition);
      float grazing=1.-clamp(dot(viewDir,normal),0.,1.);
      float edge=grazing*grazing;
      vec3 reflected=reflect(-viewDir,normal);
      float halo=smoothstep(.28,.4,reflected.y)-smoothstep(.4,.62,reflected.y);
      float fresnel=clamp(normal.y+.48,0.,1.)*edge;
      outgoingLight+=diffuseColor.rgb*gilding*(.18+.26*fresnel+halo*.74);
      outgoingLight+=crystal*(diffuseColor.rgb*.48+fresnel*.65);
      outgoingLight+=vec3(1.,.88,.62)*fresnel*(.042+.32*silk+.27*gilding);
      outgoingLight+=vec3(.24,.33,.45)*edge*(.054+.21*leather);
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.87,.74,.74),.44*skin);
      outgoingLight+=silk*diffuseColor.rgb*(.086+vec3(.09,.12,.19)*shine);
      #include <opaque_fragment>
    `)};var s7=e5(0,1,0);function c7(e,t){let n=e.geometry,{position:r,normal:i}=n.attributes,a=[];for(let e=n.userData.hemStart;e<r.count;e++){let t=Ex((r.getY(e)+.144)/.161);t>0&&a.push({i:e,w:t,p:new q().fromBufferAttribute(r,e),n:new q().fromBufferAttribute(i,e)})}r.setUsage(ht),i.setUsage(ht);let o=new gn,s=new gn,c=new q;return()=>{o.copy(e.quaternion).invert(),s.copy(o).multiply(t.quaternion);for(let{i:n,w:l,p:u,n:d}of a)c.copy(u).add(e.position).applyQuaternion(t.quaternion).sub(e.position).applyQuaternion(o).lerp(u,1-l),r.setXYZ(n,c.x,c.y,c.z),c.copy(d).applyQuaternion(s).lerp(d,1-l).normalize(),i.setXYZ(n,c.x,c.y,c.z);r.needsUpdate=i.needsUpdate=!0}}function l7(e=0){let t=h5[Math.abs(e|0)%h5.length],n=new pi;function r(e,n,r=0,i=0,a=0,o=0){let s=[n.name,o,t[0]].join(`:`),c=r7.get(s);if(!c){let e=new y5;e.remote=t!==h5[0],o?n(e,o,...t):n(e,...t),c=e.build(),e.hemStart!==void 0&&(c.userData.hemStart=e.hemStart),r7.set(s,c)}let l=new dc(n===t7||n===T5?c.clone():c,o7);return l.position.set(r,i,a),l.castShadow=!0,e.add(l),l}let i=((e,t,n,r)=>{let i=new pi;return e.add(i),i.position.set(t,n,r),i})(n,0,.941,0),a=r(i,S5),o=r(a,b5,0,.555,-.014);o.scale.set(.946,.962,.955);let s=gx(e%4);o.add(s.mesh);let c=r(a,t7,0,.431,.16),l=c.geometry.attributes.position,u=l.array.slice();l.setUsage(ht);let d=m5.map(e=>{let t=r(a,C5,e*.202,.425,0,e),n=r(t,w5,0,-.284,0,e),o=r(i,T5,e*.087,0,0,e),s=r(o,E5,0,-.422,0);return{s:e,upper:t,lower:n,hip:o,knee:s,ankle:r(s,e7,0,-.422,0),coat:c7(o,a)}}),f=d[1].lower,p=r(f,n7,0,-.309,-.015),m=e5(0,0,0),h=new gn,g=0,_=0;function v(e,t,n,r=0,v=0){a7.value=e,s.animate(e),_+=(Tx(n*.25)-_)*(1-Math.exp(-t*15));let y=Tx(n*.125);g+=t*Sx(15,4.4+1.32*n);let b=_x(g),x=_x(e*2.8),S=_x(e*1.9)+.34*_x(e*3.1+.4),C=Math.sin(yx*v),w=Ex(r/.22),T=Ex((r-.2)/.41),E=w-Ex((r-.615)/.385),D=(T-.5)*E*2;i.position.y=.938+_*(-.022-.008*vx(2*g))-.086*E-.21*C,i.position.x=b*.026*_-.015+.039*E,i.rotation.y=.121*b*_,a.rotation.order=`YXZ`,a.rotation.x=-.036-.015*x-.22*y-.47*C-.12*E,a.rotation.y=-.168-.36*b*_+1.28*D,a.rotation.z=.027-.04*_*b-.17*D,o.rotation.x=.06+.012*x+.15*y-.02*b*_,o.rotation.y=.183+.105*_x(e*.79)+.19*b*_-.76*D-.029*S,o.rotation.z=-a.rotation.z*.62+.032*_x(.95*e);for(let{s:e,upper:t,lower:n,hip:r,knee:i,ankle:a,coat:o}of d){let s=g+(e<0?0:yx),c=_x(s),l=_*(.42+.25*y),u=_*xx(0,vx(s+.44))*(.64+y*.89),d=_*xx(0,-vx(s))**3*.45;r.rotation.x=.068+.091*e*(1-_)+c*l+.635*u+.5*d+.42*E+.76*C,r.rotation.z=e*(.094-.09*_+.22*E+.24*C),o(),i.rotation.x=-.135-u-d-.54*E-.99*C,a.rotation.x=-r.rotation.x-i.rotation.x-.44*u,a.rotation.y=-e*(.19-.157*_),a.rotation.z=-r.rotation.z,t.rotation.order=`YXZ`,t.rotation.x=-.162-.067*e-.034*x-c*l-.21*y,t.rotation.z=e*(.172+.028*x+.162*_+.32*C),t.rotation.y=-e*.21,n.rotation.x=.29+.093*e+.76*y-.13*c*_+.63*C,e>0?(t.rotation.x+=E*(.78+.65*T),t.rotation.z+=E*(1.11-1.48*T),n.rotation.x+=E*(.49-.68*T)):(t.rotation.x-=D*.51,t.rotation.z-=E*.51,n.rotation.x+=.4*E)}let O=2.477+.053*x+.13*b*_-.32*y-(.57+3.39*T)*E,k=-.64+.05*b*_+(.99-.61*T)*E+.38*C+.18*y;m.set(_x(O)*vx(k),_x(k),-vx(O)*vx(k)),h.copy(a.quaternion).multiply(d[1].upper.quaternion).multiply(f.quaternion).invert(),p.quaternion.setFromUnitVectors(s7,m).premultiply(h),c.rotation.x=-.06*y-.09*C-.061*E+.022*x,c.rotation.y=.05*S-.17*D-.035*_*vx(g-.42);let A=e*3+g*.22;for(let e=0;e<u.length;e+=3){let t=u[e],n=xx(0,-u[e+1]),r=n*n,i=_x(3*n-A*.67+.58*t),a=_x(9*t-6*n+A);l.array[e]=t+r*(.085*i+.086*y+.048*b*_-.28*D+.016*a),l.array[e+1]=u[e+1]+r*(.043+.025*i+.245*y+.18*C+.13*E+.022*a),l.array[e+2]=u[e+2]+r*((.045+.044*y)*a+.32*y+.16*E+.13*C+.11*t*S)+1.06*r*(1-n)*y*bx(t)}l.needsUpdate=!0}return v(0,0,0),{root:n,update:v}}var u7=[[[-34,1718,92],[-37,1722,121],[-22,1700,151],[15,1669,170],[38,1650,154],[59,1646,133]],[[-52,1713,110],[-40,1715,126],[-32,1691,164],[-11,1665,168],[17,1643,160],[34,1641,152]],[[-48,1708,112],[-37,1694,148],[-29,1669,161],[-13,1654,164],[0,1638,163],[2,1627,162]],[[-43,1711,115],[-19,1730,102],[12,1728,116],[39,1699,138],[60,1677,129],[79,1674,102]],[[-35,1726,91],[3,1738,85],[31,1724,117],[52,1702,113],[70,1695,114],[84,1676,86]],[[-34,1723,112],[-53,1704,119],[-58,1686,137],[-64,1661,129],[-61,1638,124],[-52,1628,126]],[[-42,1712,116],[-55,1700,121],[-74,1686,116],[-88,1661,92],[-88,1640,89]],[[-54,1713,103],[-65,1704,106],[-86,1695,96],[-91,1679,55],[-95,1663,42]],[[-46,1715,90],[-32,1732,95],[-5,1740,71],[28,1732,47],[43,1720,14]]],d7=[2365713,3615007,5060133,2825751,3812388,5324335,2890773],f7=new bp({vertexColors:!0,roughness:.64,side:2}),p7;function m7(){let e=208,t=()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296-.5,n=new y5,r=new q,i=new q,a=i.clone();function o(e,o,s,c=1){let l=new rd(e.map(e=>new q(...e))),u=new q(...o);for(let e=0;e<s;e++){let o=e===0?4.8:e<5?1.85:.37+t()*.41,s=d7[Math.floor((.5+t())*d7.length)],d=e===0?0:t(),f=e?t()*8:-3,p=e===0?.77:.94+t()*.12,m=t()*5;for(let e=0;e<=12;e++){let t=e/12;l.getPoint(t*p,r),l.getTangent(t*p,a),i.crossVectors(a,u).normalize(),r.addScaledVector(i,c*d*(13+6*Math.sin(5*t+m))),r.addScaledVector(u,c*(f+1.7*Math.cos(t*6+m)));let h=o*(1-t*t)*c;for(let e of[-1,0,1]){let t=r.clone().addScaledVector(i,e*h).addScaledVector(u,e===0?.38*h:0);n.vertex(t.x*.001,t.y*.001,t.z*.001,s,e===0?1.08:.81)}}n.grid(3,13)}}for(let e of u7)o(e,[0,.4,1],24);for(let e of[-1,1]){let t=(t,n)=>o(t.map(([t,n,r])=>[t*e,n,r]),n,17,.77);t([[61,1683,101],[76,1667,103],[72,1647,104],[67,1623,104],[66,1600,101]],[e,0,.4]),t([[61,1696,84],[80,1680,92],[81,1649,71],[85,1635,55],[89,1624,47]],[e,0,0]),t([[54,1696,28],[78,1667,9],[76,1624,8],[67,1581,7],[78,1564,-4]],[e,0,-.26]),t([[48,1675,-13],[65,1635,-19],[55,1586,-28],[60,1559,-23],[56,1542,-5]],[e,0,-.6]),t([[10,1700,0],[13,1665,-47],[31,1622,-51],[34,1583,-35],[28,1535,-18]],[e*.31,0,-1])}return n.build()}var{cos:h7,sin:g7,PI:_7}=Math,v7=[-1,1],y7=0xa37238,b7=0xe3bd7c,x7=0xe8d8ae,S7=5730430,C7=5122843,w7=new bp({vertexColors:!0,metalness:.68,roughness:.33,side:2}),T7=new bp({vertexColors:!0,roughness:.78,side:2}),E7=Object.fromEntries([[`ice`,2444400,7780046,8776703],[`fire`,7745057,0xc67435,0xff873a],[`storm`,4535398,8945862,0xc2a2ff],[`heal`,0xa39470,3497047,0xffe18c],[`bow`,2637613,9007164,8765841],[`dagger`,2630711,8465726,0xe4534b],[`tank`,2509143,0xa23b20,4568513]].map(([e,...t])=>[e,t]));function e9(e,t=w7){let n=new dc(e.build(),t);return n.castShadow=n.receiveShadow=!0,n}function t9(e,t,n,r,i,a,o,s=o){let c=[];for(let e=0;e<=36;e++){let t=e*_7/18;c.push([r+o*h7(t),i+s*g7(t),a])}e.cord(t,n,c)}function n9(e){let t=e===`heal`,n=E7[e][2],r=new y5,i=new y5,a=new y5;i.shape(t?6307373:4137241,[[-.675,.016],[-.53,.023],[-.12,.014],[.095,.016],[.56,.013],[.627,.017]],14);for(let[e,t]of[[-.6,.022],[-.54,.024],[-.19,.019],[-.16,.019],[-.103,.019],[.11,.02],[.13,.017],[.548,.017],[.607,.02]])r.shape(y7,[[e-.009,t],[e-.005,t+.002,void 0,0,0,b7],[e+.005,t+.002],[e+.008,t]],14);for(let e=0;e<12;e++)i.shape(8409911,[[-.09+e*.015,.017],[-.079+e*.015,.0175]],12,.24);r.shape(b7,[[.604,.018],[.635,.025],[.67,.001]],10),r.shape(y7,[[-.7,.031],[-.66,.039],[-.615,.023],[-.58,.03],[-.56,.018]],12);let o=-.776;if(t9(r,b7,.006,0,o,0,.103),t){t9(r,y7,.013,0,o,0,.082);for(let e=0;e<12;e++){let t=e*_7/6,n=(e,n)=>[g7(t)*e,o+h7(t)*e,0,n,n*.74];r.lock(b7,[n(.039,.003),n(.083,.012),n(.105,.013),n(e%3==0?.177:.136,2e-4)])}}else for(let e of v7)r.lock(y7,[[.012*e,-.503,0,.005],[.023*e,-.59,0,.015],[.077*e,-.667,0,.024],[.109*e,-.743,0,.019],[.092*e,-.8,0,.011],[.074*e,-.872,0,.001]]),r.cord(b7,.004,[[.02*e,-.59,.013],[.079*e,-.667,.023],[.11*e,-.743,.018],[.092*e,-.8,.011]]),r.egg(b7,.084*e,-.665,0,.016,.02,.02);a.shape(n,[[-.879,0,0,0,0,x7],[-.794,.043],[-.767,.043],[-.675,0,0,0,0,2363440]],6);for(let e=0;e<3;e++){let t=e*Math.PI*2/3,n=(e,n,r)=>[e*g7(t),o+n,e*h7(t),r];r.lock(b7,[n(.026,.055,.007),n(.044,.03,.006),n(.052,-.003,.001)],[h7(t),0,-g7(t)])}let s=e9(a,new bp({vertexColors:!0,emissive:n,emissiveIntensity:.24,roughness:.11,metalness:.21,flatShading:!0}));s.userData.uniqueMaterial=!0;let c=new pi;return c.add(e9(r),e9(i,T7),s),c}function r9(){let e=new y5,t=new y5;for(let n of v7){let r=[[0,0,.015],[0,.103,.021],[.045,.193,.023],[.113,.359,.02],[.168,.487,.017],[.193,.561,.013],[.182,.64,.009],[.156,.697,.004]];t.lock(8079408,r.map(([e,t,r])=>[e,n*t,0,r,r*.6]),[0,0,1],10);for(let t of v7)e.cord(b7,.0028,r.map(([e,r,i])=>[e+.005,n*r,t*i*.58]));e.lock(y7,[[0,.092*n,0,.023],[.01,.14*n,0,.028],[.044,.196*n,0,.024],[.035,.243*n,0,0]]),e.egg(b7,.157,.692*n,0,.012,.015,.012),e.cord(x7,.002,[[.156,.699*n,0],[.209,.548*n,0]])}let n=new pi;n.add(e9(e),e9(t,T7));let r=v7.map(e=>{let t=new y5;t.shape(x7,[[0,.0017],[1,.0017]],5);let r=e9(t,T7);return r.position.set(.209,.548*e,0),r.castShadow=!1,n.add(r),r}),i=new y5;i.shape(9921342,[[0,.005],[.67,.005]],7),i.shape(S7,[[.65,.005],[.672,.022],[.727,0]],4);for(let e of v7)i.lock(x7,[[0,.025,0,.004],[.013*e,.037,0,.012,.003],[0,.123,0,.002]]);let a=e9(i,T7);n.add(a);let o=new q(0,1,0),s=new q;return n.userData.draw=(e,t)=>{let n=a.position.set(.216,0,0).lerp(e,t);a.visible=t>.55,a.quaternion.setFromUnitVectors(o,s.set(0,-.034,0).sub(n).normalize());for(let e of r)s.subVectors(n,e.position),e.scale.y=s.length(),e.quaternion.setFromUnitVectors(o,s.normalize())},n.userData.draw(s,0),n}function i9(e){let t=new y5,n=new y5;n.shape(C7,[[-.43,.047],[-.389,.055],[.019,.071],[.03,.067]],16);for(let e of[-.404,-.12,-.02,.025]){let n=.073+e*.038;t.shape(y7,[[e-.007,n],[e,n+.001,void 0,0,0,b7],[e+.007,n]],16)}for(let e=0;e<8;e++){let r=.046*h7(e*.785),i=.046*g7(e*.785),a=.245+.049*g7(e*2);n.cord(0xaa7647,.005,[[r,0,i],[r*1.7,a,i*1.7]]);for(let t of v7)n.lock(e%2?x7:0x9c4434,[[1.44*r,a-.103,1.44*i,.004,.002],[1.6*r+.009*t,a-.065,1.6*i,.012,.003],[1.68*r+.013*t,a-.022,1.68*i,.016,.003]]);t.egg(b7,1.7*r,a,1.7*i,.005,.014,.005)}let r=new pi;return r.add(e9(n,T7),e9(t)),r.rotation.z=-.44,r.position.set(.147,e?1.255:1.368,e?-.127:-.192),r}function a9(e,t){let n=new y5,r=new y5,i=t?7613984:1591644;for(let e=0;e<=9;e++){let t=e/9;for(let e=0;e<48;e++){let r=e*Math.PI/24;n.vertex(.262*h7(r)*t,.262*g7(r)*t,.058*(1-t*t),i,.94+.07*g7(e*2))}}n.grid(48,10,!0,!0);for(let[e,t,n]of[[.254,.013,.005],[.226,.004,.018],[.096,.008,.049],[.058,.005,.053]])t9(r,e>.23?S7:b7,t,0,0,n,e);r.egg(S7,0,0,.056,.068,.068,.058,24),r.egg(b7,0,0,.105,.03,.03,.014),n.lock(C7,[[0,-.077,.039,.011],[0,-.073,-.076,.014],[0,-.055,-.103,.018],[0,.055,-.103,.018],[0,.073,-.076,.014],[0,.077,.039,.011]],[1,0,0],10);for(let e=0;e<16;e++){let t=e*_7/8;if(r.egg(y7,.239*h7(t),.239*g7(t),.014,.007,.007,.008,8),e%2==0){let n=(e,n,r)=>[e*h7(t),e*g7(t),n,r,.005];r.lock(b7,[n(.087,.051,.012),n(.121,.047,.028),n(e%4?.176:.219,.026,.001)])}}let a=new pi;return a.add(e9(n,T7),e9(r)),a.scale.setScalar(e?.8:.92),a}function o9(e,t,n){let r=new y5,i=new y5,[a,o,s]=E7[t],c=t===`tank`,l=t===`bow`||t===`dagger`,u=.264,d=c?1.315:l?1.36:1.31,f=1.481,p=n?0x9b6436:y7;if(c||l)for(let e of v7){let t=e*.201,a=c?i:r,o=c?n?6049351:S7:4467489;for(let n=0;n<(c?3:2);n++){let r=c?.117:.095,s=.135+n*.003,l=d+.044*n,u=t+e*(.038-n*.019);a.shape(o,[[l,r,s,u,.026,p],[l+.006,r+.002,s+.004,u,.026,b7],[l+.013,r+.002,s+.003,u,.026],[l+.057,r*.92,s*.9,u,.031],[l+.081,r*.64,s*.67,u,.037],[l+.091,0,0,u,.039]],28,-e*.19);for(let e of v7)i.egg(b7,u,l+.026,.027+e*s,.009,.009,.004)}if(c&&n)for(let t=0;t<3;t++){let n=-.05+t*.078;i.lock(0xa8a9a0,[[e*.253,1.445,n,.031],[e*.269,1.478,n,.02],[e*.298,1.511+(t===1?.045:0),n-.009,5e-4]])}}else{let e=[[d,u,.186,o],[d+.004,u,.187,b7],[d+.011,.261,.186,o],[d+.019,.261,.185,o],[d+.023,.261,.184,b7],[d+.031,.262,.184,a],[1.396,.255,.17,a],[1.456,.208,.139,a],[f,.124,.104,o],[1.49,.09,.08,b7]];for(let[t,n,i,a]of e)for(let e=0;e<68;e++){let o=e*2*_7/68,s=g7(14*o+t*7);r.vertex((n+.004*s)*g7(o),t-(.09*Math.abs(h7(o))**6+.022*Math.abs(g7(o)))*(f-t)/(f-d),.04+(i+.004*s)*h7(o),a,.88+.1*s)}r.grid(68,e.length,!0),i.egg(p,0,1.349,.222,.031,.038,.009,16),i.jewel(0,1.349,.227,.023,.033,s);for(let e of v7)for(let t=0;t<6;t++){let n=t*.19+.21;i.egg(b7,e*.245*g7(n),1.36-.042*h7(n)**6,.04+.177*h7(n),.004,.004,.005)}}let m=new pi;return r.positions.length&&m.add(e9(r,T7)),m.add(e9(i)),e&&m.scale.set(.85,.912,c||l?.82:.913),m}function s9(e,t){for(let n of v7){let r=t===`tank`,i=n===1?`l`:`r`,a=new y5,o=new y5,s=r?3754070:4270113,c=(e,t,r,i)=>[e,t,r,n*(.186-e*.098),.017+Math.max(0,e-.328)*.118,i];a.shape(s,[c(.147,.036,.036,s),c(.19,.049,.052,s),c(.202,.055,.055,b7),c(.209,.056,.055,y7),c(.216,.055,.054,s),c(.3,.065,.066,s),c(.329,.065,.067,s),c(.369,.061,.066,s),c(.375,.064,.068,y7),c(.38,.064,.068,b7),c(.393,.064,.068,s),c(.396,.063,.066,b7),c(.4,.04,.041,s)],24);for(let e=0;e<4;e++)a.egg(y7,n*(.162-e*.005),.233+e*.036,.073+e*.004,.006,.006,.004);let l=(e,t,r)=>[n*(.311+.109*e),1.092-.12*e,.024+.135*e,t,t,r];o.lock(s,[l(.075,.045,s),l(.103,.059,y7),l(.133,.059,b7),l(.16,.057,s),l(.27,.056,s),l(.325,.054,y7),l(.35,.053,s),l(.78,.041,s),l(.83,.043,y7),l(.864,.042,b7),l(.89,.036,s)],[0,0,1],20);let u=r?w7:T7;e.push([`lowerarm_`+i,e9(o,u)],[`calf_`+i,e9(a,u)])}}function c9(e,t){let n=t===`tank`?5853262:4795168,r=3940632,i=7030836;for(let t of v7){let a=t===1?`l`:`r`,o=new y5,s=new y5,c=(e,n,r,i)=>[e,n,r,t*(.206-e*.1),.013-e*.019,i];o.shape(n,[c(.094,.055,.065,r),c(.108,.072,.088,i),c(.114,.074,.087,y7),c(.125,.071,.086,r),c(.139,.073,.085,i),c(.152,.071,.086,r),c(.275,.078,.085,n),c(.311,.08,.084,n),c(.348,.079,.087,n),c(.361,.08,.089,y7),c(.376,.081,.09,r),c(.401,.082,.09,i),c(.407,.084,.092,y7),c(.412,.084,.092,b7),c(.42,.081,.089,r),c(.425,.067,.078,r)],24);for(let e=0;e<3;e++){let n=.165+e*.061;o.shape(i,[c(n,.081,.09,r),c(n+.005,.082,.091,i),c(n+.025,.082,.092,i),c(n+.03,.079,.088,r)],24,(e%2-.5)*t*.68),o.egg(b7,t*(.206-n*.1),n+.014,.099,.006,.006,.005)}let l=(e,n,r)=>[t*(.351+.135*e),1.189-.128*e,.016+.191*e,n,n*.97,r];s.lock(n,[l(.129,.056,r),l(.147,.079,i),l(.165,.078,b7),l(.19,.077,r),l(.233,.077,n),l(.44,.07,n),l(.61,.065,n),l(.655,.065,i),l(.72,.065,r),l(.764,.066,y7),l(.795,.066,i),l(.842,.066,r),l(.974,.065,y7),l(.985,.066,b7),l(1.036,.062,i),l(1.044,.05,r)],[0,0,1],20);for(let e of[.285,.48,.63]){let t=.087-.021*e;s.lock(n,[l(e,t,r),l(e+.014,t,y7),l(e+.087,t-.002,i),l(e+.09,t-.005,r)],[0,0,1],20)}e.push([`lowerarm_`+a,e9(s,w7)],[`calf_`+a,e9(o,w7)])}}function l9(e,t){let n=new y5,r=new y5,i=t===`tank`||t===`bow`||t===`dagger`,a=5309,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=i?[4797997,7032635,9598042,0xbda289,0xd9c3a3]:[3155490,5194556,7956310,0x9f907d,0xc5ae8d],c=(e,t)=>{let n=Math.max(0,h7(e)),r=1.467+.038*g7(t*_7)-.058*t-.116*n**3*t-.017*h7(e*3)*t;return[(.094+.134*t)*g7(e),r,.034+(.08+.088*t)*h7(e)+.034*n*t]};for(let e=0;e<=5;e++)for(let t=0;t<=42;t++){let r=.42+t*(_7*2-.84)/42;n.vertex(...c(r,e/5),s[+(e<2)])}n.grid(43,6);for(let e=0;e<3;e++)for(let t=0;t<104;t++){let r=.38+(t+o())*(_7*2-.76)/104,i=e*.24,a=Math.round(o()*1.8),l=.009+o()*.009,u=(o()-.5)*.21,d=.008+.018*o(),f=.46+o()*.355,p=(e,t,n,a)=>{let o=c(r+e*u,i+e*f);return[o[0],o[1]+t,o[2],l*n,l*n*.43,s[a]]};if(n.lock(s[0],[p(0,0,.69,0),p(.35,d,1,a+1),p(.76,d*.74,.45,a+1),p(1,-.007-o()*.019,0,a+2)],[0,1,0],5,.44),t%2==0){let e=p(.15,d*.82,.28,a),t=p(.86,d*.79,.07,a+2);n.lock(s[2],[e,p(.48,d*1.42,.31,a+1),t],[0,1,0],4)}}for(let e of v7){let[t,n,i]=c(.48,.91);r.egg(y7,t*e,n,i+.012,.021,.022,.009,16),r.egg(b7,t*e,n,i+.018,.017,.018,.007,16),r.egg(5912100,t*e,n,i+.022,.013,.014,.007,12),r.egg(b7,t*e,n,i+.027,.006,.007,.006,8),r.lock(x7,[[t*e,n-.015,i+.019,.007],[(t-.001)*e,n-.032,i+.025,.008],[(t-.009)*e,n-.059,i+.032,4e-4]])}let l=new pi;return l.add(e9(n,T7),e9(r)),e&&l.scale.set(.858,.917,.938),l}function u9(e){let t=new y5,n=new y5,[r,i,a]=E7[e];for(let[e,n,a,o,s]of[[0,.163,.132,.04,r],[.004,.163,.133,.04,b7],[.009,.16,.13,.04,r],[.031,.155,.12,.05,i],[.038,.15,.112,.05,r],[.085,.138,.099,.056,r],[.096,.137,.102,.056,i],[.107,.133,.102,.056,b7],[.112,.131,.096,.056,r]])for(let r=0;r<56;r++){let i=r*_7/28,c=.0015*h7(5*i+e*20);t.vertex((n+c)*g7(i),.93+e+.007*g7(3*i),o+(a+c)*h7(i),s,.76+.08*g7(2*i+e*113))}t.grid(56,9,!0);for(let e of[-1,0,1]){let t=e*.046,r=.184-.008*Math.abs(e);e===0?n.jewel(0,.977,r,.019,.032,a):n.egg(b7,t,.976,r,.0045,.005,.003)}let o=new pi;return o.add(e9(t,T7),e9(n)),o}function d9(e){let{race:t,sex:n,spec:r}=e,i=n===`female`,a=[[`spine_03`,o9(i,r,t===`kas`)]];return r===`bow`&&a.push([`spine_03`,i9(i)]),i?s9(a,r):t===`kas`&&c9(a,r),t===`kas`&&a.push([`spine_03`,l9(i,r)]),i&&[`ice`,`fire`,`storm`,`heal`].includes(r)&&a.push([`spine_01`,u9(r)]),a}function f9(e,t){let n=new pi,r=new fi;return n.position.set(-.093,t?1.062:1.163,t?-.146:-.203),n.rotation.z=.51,n.add(r),{holster:n,grip:r,sword:e===`bow`?r9():n9(e)}}var{sin:p9,cos:m9,PI:h9}=Math,g9=new q(0,1,0),_9=0xc6924b,v9=0xe7c485,y9=0xb7c3c5,b9=5462368,x9=7092001,S9=3284760,C9=0xbd8654,w9=[-1,1];function T9(e,n){let r=new sh().load(`./art/people/leather-`+e+`.webp`);return r.wrapS=r.wrapT=t,r.anisotropy=4,r.colorSpace=n,r}var E9=T9(`nor_gl`,``),eS=T9(`diff`,lt),tS=new bp({vertexColors:!0,metalness:.77,roughness:.32,side:2}),nS=new bp({vertexColors:!0,roughness:.59,normalMap:E9,normalScale:new K(.39,.39),side:2});nS.onBeforeCompile=e=>{e.uniforms.cowhide={value:eS},e.fragmentShader=`uniform sampler2D cowhide;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float worn=texture2D(cowhide,vNormalMapUv).g;
    diffuseColor.rgb*=.77+1.5*worn;
  `)};function rS(e,t){let n=new dc(e.build(),t);return n.castShadow=n.receiveShadow=!0,n}function iS(e,t,n,r,i,a,o=.004){let s=[];for(let e=0;e<4;e++)for(let c=0;c<5;c++){let l=(2*e+c*.5)*h9/4;s.push([t+(e===0||e===3?1:-1)*(i-o*2)+2*o*m9(l),n+(e<2?1:-1)*(a-o*2)+2*o*p9(l),r])}e.cord(_9,o,[...s,s[0]]),e.cord(v9,o*.64,[[t-i,n,r],[t+i,n,r+.002]])}function aS(){let e=new y5,t=new y5,n=[[.176,1.015,.105],[.156,1.077,.149],[.119,1.137,.171],[.056,1.206,.186],[-.005,1.269,.193],[-.064,1.326,.19],[-.105,1.384,.163],[-.141,1.438,.114],[-.147,1.458,.07],[-.15,1.462,.017],[-.153,1.449,-.056],[-.128,1.388,-.104],[-.069,1.322,-.136],[-.022,1.273,-.143],[.05,1.194,-.143],[.128,1.1,-.11],[.17,1.045,-.073]];for(let t=0;t<n.length;t++){let[r,i,a]=n[t],o=Math.min(1,Math.max(0,(t-6)/5))*h9,s=new q(...n[Math.min(n.length-1,t+1)]).sub(new q(...n[Math.max(0,t-1)])).normalize(),c=s.clone().cross(new q(0,p9(o),m9(o))).normalize(),l=c.clone().cross(s).normalize();for(let[t,n,o]of[[-.034,-.004,S9],[-.034,.004,S9],[-.03,.008,x9],[-.027,.009,x9],[-.026,.009,C9],[-.025,.009,x9],[0,.011,x9],[.025,.009,x9],[.026,.009,C9],[.027,.009,x9],[.03,.008,x9],[.034,.004,S9],[.034,-.004,S9]])e.vertex(r+t*c.x+n*l.x,i+t*c.y+n*l.y,a+t*c.z+n*l.z,o)}e.grid(13,n.length,!0);for(let[e,n,r]of[[.146,1.09,.163],[.114,1.14,.186],[.088,1.17,.193],[-.094,1.366,.19]])t.egg(_9,e,n,r,.006,.006,.007);for(let e of[-.019,.019])t.cord(_9,.004,[[-.059+e,1.3-e,.205],[-.003+e,1.348-e,.201]]);for(let e of[-.027,.027])t.cord(v9,.003,[[-.05+e,1.344+e,.2],[-.012+e,1.305+e,.204]]);for(let e of w9)for(let[n,r,i]of[[.091,1.153,.153],[.139,1.326,.147],[.146,1.399,.115]])t.egg(_9,n*e,r,i,.009,.009,.006,12);return[rS(e,nS),rS(t,tS)]}function oS(){let e=new y5,t=new y5,n=(e,t)=>[e,.209+t,.173+t,0,.026];e.shape(x9,[n(1.007,-.004),n(1.01,.002),n(1.068,.002),n(1.071,-.004)],48,-.03);for(let t of[1.011,1.064])e.shape(C9,[n(t,.003),n(t+.002,.003)],48,-.03);for(let t=0;t<e.positions.length;t+=3){let n=e.positions[t],r=e.positions[t+2];e.positions[t+2]+=Math.max(0,r-.085)*Math.sin(n*13)**2*.28}iS(t,0,1.038,.207,.05,.031,.005);for(let e of w9)for(let n of[.071,.097,.119])t.egg(_9,e*n,1.035,.035+.177*Math.sqrt(1-(n/.211)**2)+.012,.005,.005,.0035);for(let n of w9)for(let r of[.091,.157]){let i=.026-.171*Math.sqrt(1-(r/.21)**2);e.shape(S9,[[1.003,.018,.018,n*r,i],[1.081,.018,.018,n*r,i]],8),t.egg(_9,r*n,1.064,i-.018,.005,.005,.0035)}let r=.13,i=-.145;e.shape(7487014,[[.815,0,0,r,i],[.819,.081,.038,r,i],[.833,.096,.057,r,i],[.949,.096,.057,r,i],[.98,.091,.045,r,i],[.992,0,0,r,i]],20),e.shape(9589810,[[.897,.052,.064,r,i],[.916,.096,.064,r,i],[.958,.099,.061,r,i],[.986,.098,.052,r,i],[1.004,.09,.022,r,i],[1.007,0,0,r,i]],24);for(let n of w9){let i=r+n*.047;e.lock(S9,[[i,.848,-.196,.003],[i,.853,-.196,.013],[i,.935,-.206,.013],[i,.98,-.195,.013],[i,1.003,-.165,.013],[i,1.043,-.085,.013]]),iS(t,i,.906,-.21,.015,.018,.0027),t.egg(v9,i,.864,-.2,.003,.003,.003)}return[rS(e,nS),rS(t,tS)]}function sS(e,t){let n=new y5,r=E7[t]?.[1]??[0xa23b20,0xc6a573,5466244,5931633][e],i=E7[t]?.[0]??[6627606,8543030,2769498,2769974][e];for(let[e,t,a,o]of[[1.383,.138,.122,i],[1.416,.137,.126,r],[1.45,.119,.108,r],[1.46,.107,.099,i],[1.48,.108,.102,r],[1.493,.103,.095,r],[1.506,.092,.09,i],[1.504,.059,.066,r],[1.485,.054,.051,i]])for(let r=0;r<40;r++){let i=r*h9/20,s=Math.max(0,m9(i)),c=.62+.38*m9(i*3+e*54),l=s**3*Math.max(0,1.49-e);n.vertex(t*p9(i),e-.72*l+.011*c-.012*p9(i),.053+a*m9(i)+.24*l+.011*(1-s),o,.76+.27*c)}return n.grid(40,9,!0),rS(n,nS)}function cS(){let e=new y5,t=new y5;e.shape(y9,[[-1,0,0],[-.91,.017,.004],[-.19,.03,.007],[-.123,.033,.007],[-.1,.032,.009]],4);for(let t of w9)e.lock(b9,[[0,-.131,.008*t,.005,.001],[0,-.188,.008*t,.005,.001],[0,-.826,.005*t,.001,.001]]);e.lock(_9,[[-.15,-.115,0,.002],[-.144,-.115,0,.012],[-.114,-.094,0,.009],[-.043,-.084,0,.014],[0,-.096,0,.026],[.043,-.084,0,.014],[.114,-.094,0,.009],[.144,-.115,0,.012],[.15,-.115,0,.002]]),e.shape(S9,[[-.1,.024,.018],[-.068,.021,.016],[.116,.016,.014],[.121,.024,.02]],16);for(let t=0;t<21;t++){let n=-.068+t*.009,r=.022-t*22e-5;e.shape(t%10==0?_9:5714466,[[n,r,.017],[n+.004,r+7e-4,.0177],[n+.007,r-.001,.016]],12,.08)}e.shape(_9,[[.113,.018,.015],[.122,.026,.021],[.139,.034,.023],[.156,.031,.022],[.174,.012,.01],[.177,0,0]],12);for(let t of w9)e.egg(b9,0,.145,.021*t,.017,.017,.005,12),e.egg(v9,0,.145,.026*t,.01,.01,.004,8),e.egg(v9,0,-.094,.023*t,.018,.018,.005,10);t.shape(S9,[[-1.04,.006,.006],[-.95,.03,.02],[-.134,.043,.021],[-.124,.043,.021]],14);for(let e of[-.995,-.933,-.857,-.588,-.56,-.343,-.316,-.154,-.139]){let n=e<-.97?.022:.047+e*.014;t.shape(e<-.98||e>-.156?_9:0x9c7141,[[e-.012,n,.022],[e,n+.001,.022],[e+.003,n,.022]],16)}for(let e of w9)t.cord(C9,.0017,[[-.026*e,-.154,-.017],[-.019*e,-.929,-.016]]);let n=new pi;n.position.set(-.273,1.522,-.131),n.quaternion.setFromUnitVectors(g9,new q(-.57,.82,.157).normalize()),n.add(rS(t,nS));let r=rS(e,tS),i=new fi;return n.add(i),{holster:n,grip:i,sword:r}}function lS(e,t,n,r={}){let{spec:i}=r,a=r.sex===`female`,o=!!E7[i]&&i!==`tank`&&i!==`dagger`,{holster:s,grip:c,sword:l}=o?f9(i,a):cS(),u=i===`tank`?a9(a,r.race===`kas`):null,d=o&&i!==`bow`,f=d?[]:aS(),p=oS(),m=sS(n,i);if(a){for(let e of f)e.scale.set(.78,.827,.722),e.position.set(0,.132,.025);for(let e of p)e.scale.set(.745,.908,.62),e.position.set(0,.036,.05);m.scale.set(.9,.918,.81),o||s.position.set(-.214,1.405,-.123)}d&&(l.scale.setScalar(.91),m.scale.multiplyScalar(.96),m.position.y=.069),i===`dagger`&&(l.scale.set(.69,.52,.89),s.scale.set(.69,.52,.89),s.position.set(a?-.131:-.162,a?1.03:1.081,a?-.073:-.12),s.rotation.z=1.15);let h=[...f.map(e=>[`spine_03`,e]),[`spine_03`,m],[`spine_03`,s],...p.map(e=>[`spine_01`,e]),...E7[i]?d9(r):[]];for(let[n,r]of h)e.add(r),t[n].attach(r);return e.add(l),u&&e.add(u),{sword:l,grip:c,shield:u,dispose(){for(let[,e]of h)e.traverse(e=>e.geometry?.dispose());u?.traverse(e=>e.geometry?.dispose()),l.traverse(e=>{e.geometry?.dispose(),e.userData.uniqueMaterial&&e.material.dispose()})}}}var uS;function dS(e){if(!uS){uS=e.geometry.clone();let t=uS.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r>.933)continue;let a=Math.atan2(n,i-.027),o=15*a+.53*p9(5*a)+1.31*r,s=(p9(o)-.27*m9(2*o))*.012*Math.min(1,(.933-r)/.35);t.setXYZ(e,n+s*p9(a),r+.0025*p9(o),i+s*m9(a))}uS.computeVertexNormals()}e.geometry=uS}function fS(e,t,n){e.color.setHex(E7[n]?.[0]??[2509143,6565419,3622453,3420228][t]).multiplyScalar(n===`heal`?1.38:2.1),e.roughness=.69,e.onBeforeCompile=t=>{t.uniforms.hideGrain={value:eS},t.uniforms.skirt={value:e.name===`Cloth_dress`},t.uniforms.silk={value:new J(E7[n]?.[1]??7491642)},t.vertexShader=`varying vec3 garmentBind;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
garmentBind=position;`),t.fragmentShader=`varying vec3 garmentBind; uniform bool skirt; uniform vec3 silk; uniform sampler2D hideGrain;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 coord=vMapUv*4.;
      vec3 leather=texture2D(hideGrain,coord).rgb;
      float dust=texture2D(hideGrain,coord*.25).r;
      diffuseColor.rgb*=(.64+leather.g*2.1+dust*.36);
      // Embroider in rest coordinates. The braid follows the skinned
      // garment through the run cycle, unaffected by UV panel seams.
      vec3 fold=garmentBind;
      float h=skirt?fold.y-.552-.008*sin(fold.x*21.):fold.y-.623-.047*fold.z;
      float aa=max(.0008,fwidth(h));
      vec3 gilt=vec3(.78,.48,.173)*(.37+leather.g);
      if(skirt){
        float a=atan(fold.x,fold.z-.027);
        float pleat=15.*a+.53*sin(5.*a)+1.31*fold.y;
        float gather=(1.-smoothstep(.86,.96,fold.y));
        float pucker=.5-.5*sin(pleat);
        float height=fold.y;
        float braid=abs(sin(a));
        float ripple=.025*sin(height*85.+sin(a*6.));
        diffuseColor.rgb*=1.-.27*gather*pucker*pucker;
        diffuseColor.rgb*=.93+leather.r*.57+.12*sin(58.*height+3.*sin(3.*a))*smoothstep(.94,1.13,height);
        // A tapered, brocaded centre panel on both sides of the robe.
        float taper=abs(braid*height)+ripple*.21;
        float visiblePanel=smoothstep(.565,.658,height-.19*taper)*(1.-smoothstep(.94,.97,height));
        float pip=abs(taper-.182);
        float outline=1.-smoothstep(.004,.006+aa,pip);
        outline+=.74*(1.-smoothstep(.002,.003+aa,abs(pip-.026)));
        float cloth=1.-smoothstep(.178,.19,taper);
        diffuseColor.rgb=mix(diffuseColor.rgb,silk*(.32+.28*leather.g),cloth*visiblePanel*.68);
        float bars=abs(fract((height-.624)*8.3)-.5)*.136;
        float knot=abs(taper*.39+bars-.039);
        float stitch=(1.-smoothstep(.001,.002+aa,knot))*(1.-smoothstep(.08,.116,taper));
        float core=1.-smoothstep(.008,.012,abs(taper)*.4+bars);
        diffuseColor.rgb=mix(diffuseColor.rgb,gilt,visiblePanel*min(1.,outline+.81*stitch+core)*clamp(.004/aa,0.,1.));
      }
      if(abs(h)<.05){
        float thread=1.-smoothstep(.0012,.0012+aa,abs(abs(h)-.026));
        float band=1.-smoothstep(.021,.021+aa,abs(h));
        float angle=atan(fold.x,fold.z);
        float diamond=abs(abs(fract(angle*4.45634)-.5)*.042+abs(h)-.014);
        float brocade=1.-smoothstep(.001,.001+aa,diamond);
        diffuseColor.rgb*=1.-.56*band;
        diffuseColor.rgb=mix(diffuseColor.rgb,gilt,max(thread,brocade*.84)*clamp(.003/aa,0.,1.));
      }
    `)}}function pS(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function mS(e){let t=new Map,n=new Map,r=e.clone();return hS(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function hS(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)hS(e.children[r],t.children[r],n)}var gS=class extends eh{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new CS(e)}),this.register(function(e){return new wS(e)}),this.register(function(e){return new TS(e)}),this.register(function(e){return new sC(e)}),this.register(function(e){return new cC(e)}),this.register(function(e){return new lC(e)}),this.register(function(e){return new eC(e)}),this.register(function(e){return new tC(e)}),this.register(function(e){return new nC(e)}),this.register(function(e){return new rC(e)}),this.register(function(e){return new SS(e)}),this.register(function(e){return new iC(e)}),this.register(function(e){return new ES(e)}),this.register(function(e){return new oC(e)}),this.register(function(e){return new aC(e)}),this.register(function(e){return new bS(e)}),this.register(function(e){return new uC(e,yS.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new uC(e,yS.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new dC(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ng.extractUrlBase(e);a=ng.resolveURL(t,this.path)}else a=ng.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new rh(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===fC){try{a[yS.KHR_BINARY_GLTF]=new hC(e)}catch(e){r&&r(e);return}i=JSON.parse(a[yS.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new mw(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case yS.KHR_MATERIALS_UNLIT:a[t]=new xS;break;case yS.KHR_DRACO_MESH_COMPRESSION:a[t]=new gC(i,this.dracoLoader);break;case yS.KHR_TEXTURE_TRANSFORM:a[t]=new _C;break;case yS.KHR_MESH_QUANTIZATION:a[t]=new vC;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function _S(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function vS(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var yS={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},bS=class{constructor(e){this.parser=e,this.name=yS.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ut);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new tg(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Th(s),o.distance=c;break;case`spot`:o=new Ch(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ow(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},xS=class{constructor(){this.name=yS.KHR_MATERIALS_UNLIT}getMaterialType(){return Es}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ut),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,lt))}return Promise.all(r)}},SS=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},CS=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},wS=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},TS=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},ES=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},eC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_SHEEN}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ut)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,lt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},tC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},nC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_VOLUME}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],ut),Promise.all(r)}},rC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_IOR}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},iC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],ut),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,lt)),Promise.all(r)}},aC=class{constructor(e){this.parser=e,this.name=yS.EXT_MATERIALS_BUMP}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},oC=class{constructor(e){this.parser=e,this.name=yS.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vS(this.parser,e,this.name)===null?null:xp}extendMaterialParams(e,t){let n=vS(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},sC=class{constructor(e){this.parser=e,this.name=yS.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},cC=class{constructor(e){this.parser=e,this.name=yS.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},lC=class{constructor(e){this.parser=e,this.name=yS.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},uC=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},dC=class{constructor(e){this.name=yS.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==SC.TRIANGLES&&e.mode!==SC.TRIANGLE_STRIP&&e.mode!==SC.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new fr,n=new q,a=new gn,s=new q(1,1,1),c=new ul(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new nl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new xo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new nl(t.array,t.itemSize,t.normalized))}fi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},fC=`glTF`,pC=12,mC={JSON:0x4e4f534a,BIN:5130562},hC=class{constructor(e){this.name=yS.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pC),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fC)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-pC,i=new DataView(e,pC),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===mC.JSON){let r=new Uint8Array(e,pC+a,t);this.content=n.decode(r)}else if(r===mC.BIN){let n=pC+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},gC=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=yS.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ew[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ew[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=CC[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ut,n)})})}},_C=class{constructor(){this.name=yS.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vC=class{constructor(){this.name=yS.KHR_MESH_QUANTIZATION}},yC=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},bC=new gn,xC=class extends yC{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return bC.fromArray(i).normalize().toArray(i),i}},SC={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},CC={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wC={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},TC={33071:n,33648:r,10497:t},EC={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ew={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},tw={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},nw={CUBICSPLINE:void 0,LINEAR:tt,STEP:et},rw={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function iw(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new bp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function aw(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ow(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function sw(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function cw(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function lw(e){let t,n=e.extensions&&e.extensions[yS.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+uw(n.attributes):e.indices+`:`+uw(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+uw(e.targets[n]);return t}function uw(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function dw(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function fw(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var pw=new fr,mw=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _S,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new sh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ig(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return aw(i,a,r),ow(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yS.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ng.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=EC[r.type],t=CC[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=EC[r.type],o=CC[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new So(f,u/s),t.cache.add(n,c)),p=new To(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=EC.SCALAR,n=CC[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=wC[n.magFilter]||1006,t.minFilter=wC[n.minFilter]||1008,t.wrapS=TC[n.wrapS]||1e3,t.wrapT=TC[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new or(e);t.needsUpdate=!0,n(t)}),t.load(ng.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),ow(e,a),e.userData.mimeType=a.mimeType||fw(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[yS.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[yS.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[yS.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new iu,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _l,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return bp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[yS.KHR_MATERIALS_UNLIT]){let e=r[yS.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ut),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,lt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||rw.OPAQUE;if(l===rw.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===rw.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Es&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Es&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Es){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],ut)}return i.emissiveTexture!==void 0&&a!==Es&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,lt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ow(n,i),t.associations.set(n,{materials:e}),i.extensions&&aw(r,n,i),n})}createUniqueName(e){let t=vg.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[yS.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return gw(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=lw(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[yS.KHR_DRACO_MESH_COMPRESSION]?i(o):gw(new xo,o,t),o.mode===SC.TRIANGLE_STRIP?e=e.then(e=>pS(e,1)):o.mode===SC.TRIANGLE_FAN&&(e=e.then(e=>pS(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?iw(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===SC.TRIANGLES||u.mode===SC.TRIANGLE_STRIP||u.mode===SC.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Cc(l,f):new dc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===SC.LINES)d=new nu(l,f);else if(u.mode===SC.LINE_STRIP)d=new Tl(l,f);else if(u.mode===SC.LINE_LOOP)d=new ru(l,f);else if(u.mode===SC.POINTS)d=new lu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&cw(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ow(d,i),u.extensions&&aw(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&aw(r,c[0],i),c[0];let l=new pi;i.extensions&&aw(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new xh(hn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Eh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ow(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new fr;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new tl(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new xm(i,void 0,l);return ow(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,pw)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new wc:t.length>1?new pi:t.length===1?t[0]:new fi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ow(o,i),i.extensions&&aw(n,o,i),i.matrix!==void 0){let e=new fr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new pi;n.name&&(i.name=r.createUniqueName(n.name)),ow(i,n),n.extensions&&aw(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(mS(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof is||e instanceof or)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(tw[i.path]===tw.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),tw[i.path]){case tw.weights:c=gm;break;case tw.rotation:c=vm;break;case tw.translation:case tw.scale:c=bm;break;default:c=n.itemSize===1?gm:bm}let u=r.interpolation===void 0?tt:nw[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+tw[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=dw(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof vm?xC:yC)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hw(e,t,n){let r=t.attributes,i=new ua;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=dw(CC[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=dw(CC[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new po;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function gw(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ew[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Cn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Cn.workingColorSpace}" not supported.`),ow(e,t),hw(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:sw(e,t.targets,n)})}var _w=new Map,vw=new gS;function yw(e){return _w.has(e)||_w.set(e,vw.loadAsync(`./art/people/`+e+`.glb`)),_w.get(e)}async function bw(e,t){let[n,...r]=await Promise.all(e.map(yw)),i=mS(n.scene),a;function o(e){e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e.material=e.material.clone(),e.material.name=e.material.name.split(`.`)[0],xw(e),e.material.alphaTest>0&&(e.material.alphaToCoverage=!0)}i.traverse(e=>{e.isSkinnedMesh&&(a??=e.skeleton,e.bind(a,e.bindMatrix),o(e))});for(let e of r)e.scene.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.clone(!1);t.bind(a,e.bindMatrix),o(t),i.add(t)});return i.updateMatrixWorld(!0),t(i,n.animations),i}function xw(e){let t=e.material;if(t.name===`Cornea`&&(e.visible=!1),(t.name===`Eyelash`||t.name===`Eyebrow`)&&(t.alphaTest=.31,t.color.setHex(4600614)),t.name===`Iris`){let n=e.geometry.attributes.position,r=new ua,i=new q;for(let e=0;e<n.count;e++)n.getX(e)>0&&r.expandByPoint(i.fromBufferAttribute(n,e));let a=r.getCenter(i),o=new q(a.x,a.y+34e-5,(r.max.x-r.min.x)*.5);t.roughness=.47,t.onBeforeCompile=e=>{e.uniforms.pupil={value:o},e.uniforms.irisColor={value:t.userData.kas?new q(.46,.19,.033):new q(.043,.078,.064)},e.vertexShader=`uniform vec3 pupil;varying vec2 irisPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
irisPoint=(position.xy-vec2(sign(position.x)*pupil.x,pupil.y))/pupil.z;`),e.fragmentShader=`varying vec2 irisPoint; uniform vec3 irisColor;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec2 eye=irisPoint;
        float r = length(eye);
        float fibers=sin(atan(eye.y,eye.x)*66.)*.05+.96;
        vec3 iris=mix(irisColor*fibers,vec3(.006,.015,.018),smoothstep(.58,.96,r));
        iris=mix(vec3(.003,.004,.005),iris,smoothstep(.34,.42,r));
        outgoingLight=iris+outgoingLight*.064;
        outgoingLight+=vec3(.46,.54,.61)*(1.-smoothstep(.065,.145,distance(eye,vec2(-.28,.25))));
        #include <opaque_fragment>
      `)}}t.name===`Skin`&&(t.roughness=.62,t.onBeforeCompile=e=>{e.uniforms.beard={value:t.userData.beard??0},e.uniforms.kas={value:!!t.userData.kas},e.uniforms.mouthY={value:t.userData.mouthY??1.55},e.vertexShader=`varying vec3 facePosition;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
facePosition=position;`),e.fragmentShader=`varying vec3 facePosition; uniform float beard; uniform bool kas; uniform float mouthY;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          vec3 f=vec3(abs(facePosition.x), facePosition.y-mouthY,facePosition.z);
          float follicle=fract(sin(dot(floor(facePosition*vec3(1020.,820.,940.)),vec3(24.231,16.331,41.374)))*4074.011);
          float cheek=smoothstep(.011,.066,f.x)*.033 + .034*smoothstep(.058,.078,f.x);
          float moustache=1.-smoothstep(.006,.013,length(vec2(f.x*.28,f.y-.016+f.x*.13)));
          float lips=1.-smoothstep(.006,.011,length(vec2(f.x*.32,f.y-.003)));
          if(kas){
            float luminance=dot(diffuseColor.rgb,vec3(.38,.49,.13));
            vec3 pigment=vec3(.33,.48,.21)*luminance;
            float front=smoothstep(.06,.114,f.z);
            float sunburn=1.-smoothstep(.0,.043,length(vec2(f.x-.047,f.y-.032)));
            sunburn+=.7*(1.-smoothstep(.0,.02,length(vec2(f.x,f.y-.028))));
            pigment=mix(pigment,luminance*vec3(.59,.24,.114),sunburn*front*.58);
            float freckles=fract(sin(dot(floor(facePosition*443.),vec3(14.347,56.971,25.357)))*3594.89);
            pigment*=1.-.37*smoothstep(.90,.99,freckles)*sunburn*front;
            float glower=length(vec2((f.x-.032)*.55,f.y-.057-.23*f.x));
            pigment*=1.-.64*front*(1.-smoothstep(.005,.019,glower));
            pigment*=1.-.67*front*(1.-smoothstep(.002,.007,length(vec2(f.x-.013,f.y-.021))));
            pigment=mix(pigment,luminance*vec3(.4,.19,.135),lips*front);
            // Two matte woad stripes, with a thin red-ochre accent.
            float stripe=f.x+.38*f.y+(follicle-.5)*.002;
            float paint=(1.-smoothstep(.005,.007,abs(stripe-.061)))+.81*(1.-smoothstep(.002,.0035,abs(stripe-.076)));
            float edge=smoothstep(.0,.02,f.y)*(1.-smoothstep(.046,.058,f.y))*front;
            pigment=mix(pigment,pigment*vec3(.07,.13,.24),edge*paint);
            float scar=abs(stripe-.09);
            pigment=mix(pigment,vec3(.17,.044,.025)*luminance,edge*(1.-smoothstep(.001,.004,scar)));
            diffuseColor.rgb=pigment;
          }
          float jaw=1.-smoothstep(-.018,.009,f.y-cheek+(follicle-.6)*.006);
          float outline=smoothstep(-.075,-.019,f.y)*smoothstep(.042,.087,f.z);
          float growth=outline*beard*max(jaw,moustache*.79)*(1.-lips);
          float underNose=1.-smoothstep(.001,.004,length(vec2((f.x-.009)*.72, f.y-.024)));
          diffuseColor.rgb*=1.-beard*underNose*smoothstep(.131,.15,f.z)*.64;
          diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.128,.125)*(.35+follicle*1.3),growth);
          float orbit=length(vec2((f.x-.03)*.56,f.y-.069));
          float socket=1.-smoothstep(.009,.024,orbit);
          float crease=smoothstep(.094,.115,f.z)*smoothstep(.0,.15,f.y+.045);
          diffuseColor.rgb*=(.96+.075*follicle)*(1.-socket*crease*.42);
        `).replace(`#include <opaque_fragment>`,`
          outgoingLight+=diffuseColor.rgb*vec3(.113,.079,.068);
          #include <opaque_fragment>
        `)})}var Sw=new bp({vertexColors:!0,roughness:.48,side:2}),Cw=new bp({vertexColors:!0,roughness:.34,metalness:.73,side:2}),ww=e=>Math.max(0,Math.min(1,e)),Tw=e=>Math.exp(-e*e),Ew=new WeakMap;function eT(e,t){if(Ew.has(e))return Ew.get(e);let n=e.clone(),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getY(e),a=r.getZ(e),o=Math.abs(n),s=i-(t?1.425:1.55);if(s<-.06||s>.135)continue;let c=Tw((s+.014)/.041)*ww((a-.035)/.052),l=Tw((s-.026)/.015)*Tw(o/.021)*ww((a-.103)/.026),u=Tw((s-.056)/.035)*Tw(o/.012)*ww((a-.105)/.023),d=Tw((s-.074-o*.27)/.009)*Tw((o-.028)/.032)*ww((a-.09)/.029),f=Tw((o-.047)/.022)*Tw((s-.042)/.017)*ww((a-.079)/.03),p=ww((o-(t?.07:.074))/.01)*ww((s-.013)/.045)*ww((.065-a)/.019)*ww((a-.011)/.014);r.setXYZ(e,n*(1+c*(t?.16:.33)+l*(t?.47:.72)+.095*f)+Math.sign(n)*p*.05,i-c*.003-d*.001+p*.029,a+c*(t?.006:.014)-l*.006+d*(t?.007:.013)+f*.006+u*.006-p*.029)}return n.computeVertexNormals(),Ew.set(e,n),n}var tT=[];function nT(e){let t=new y5,n=new y5,r=e?1.425:1.55,i=e?.14:.164,a=e?.84:1.13;for(let o of[-1,1]){t.shape(0xffedc7,[[-.023,.023,-.014,.009,8939586],[-.015,.024,-.001,.0097,0xb69a6c],[-.009,.025,.005,.0084,0xcbb38d],[.001,.027,.008,.0069,0xf4e0b8],[.008,.029,.009,.0052,0xffedc7],[.018,.032,.008,.0026,0xffffe1],[.025,.035,.005,2e-4,0xfff3d8]].map(([e,t,n,s,c])=>[r+e*a,s*a,s*a,o*t*a,i+n*a,c]),16),n.shape(0xe2aa55,[[-.0088,.0087],[-.0075,.0094],[-.0055,.0093],[-.0049,.0085]].map(([e,t])=>[r+e*a,t*a,t*a,o*.0255*a,i+.006*a]),16);let s=o*(e?.074:.078),c=r+.017,l=e?.045:.05,u=[];for(let e=0;e<=24;e++){let t=e*Math.PI/12;u.push([s+o*.006*Math.sin(t),c+.011*Math.cos(t),l+.008*Math.sin(t)])}if(n.cord(0xe4b566,.0019,u),n.egg(0xe3a750,s,c-.012,l,.003,.004,.003),!e){let e=[];for(let t=0;t<9;t++){let n=t/8;e.push([o*(.01+.048*n),1.626+.011*n+.003*Math.sin(n*Math.PI),.163-.012*n-.016*n**4,.001+.0041*Math.sin(Math.PI*n)**.5,.003])}t.lock(2300952,e,[0,0,1],8,.73);for(let n=0;n<7;n++){let[r,i,a]=e[n+1];t.lock(n%2?3090725:4404008,[[r-o*.004,i-.001,a+.002,.002],[r+o*.003,i+.002,a+.003,.0027],[r+o*.009,i+.006,a,1e-4]])}}}if(!e){let e=[];for(let t=0;t<=26;t++){let n=Math.PI*t/13;e.push([.008*Math.sin(n),1.569+.008*Math.cos(n),.165-.005*Math.cos(n)])}n.cord(0xcb9b51,.0021,e)}return[t.build(),n.build()]}function rT(e,t,n){e.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.material;t.name===`Skin`&&(e.geometry=eT(e.geometry,n),t.userData.kas=!0,t.userData.beard=n?0:.61,t.userData.mouthY=n?1.425:1.55,t.color.setHex(0xffffff)),t.name===`Iris`&&(t.userData.kas=!0),t.name===`Eyebrow`&&t.color.setHex(2169876),t.name.startsWith(`Hair_`)&&t.color.setHex(n?4795683:2301727)});let[r,i]=tT[Number(n)]??=nT(n);for(let[n,a]of[[r,Sw],[i,Cw]]){let r=new dc(n,a);r.castShadow=r.receiveShadow=!0,e.add(r),t.attach(r)}}var iT=[`male`,`boots`,`jeans`,`undershirt`,`trenchcoat`,`short02`],aT=[`female`,`boots-f`,`dress`,`braid01`],oT=e=>Math.max(0,Math.min(1,e)),sT;function cT(e){if(!sT){sT=e.geometry.clone();let t=sT.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),r=oT((1.434-n)/.139)*oT((n-.967)/.099);t.setZ(e,t.getZ(e)-.094*r)}sT.computeVertexNormals()}e.geometry=sT}var lT;function uT(e){if(!lT){lT=e.geometry.clone();let t=lT.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r>.22)continue;let a=Math.sign(n)*(.206-r*.1),o=.45+.48*oT((r-.116)/.104);t.setXYZ(e,a+o*(n-a),Math.max(.096,r),.018+o*(i-.018))}lT.computeVertexNormals()}e.geometry=lT}function dT(e=0,t={}){let n=t.sex===`female`,r=t.race===`kas`,i=n?aT:r?[...iT.slice(0,-1),`short04`]:iT,a=new pi,o=()=>{},s=!1,c;return{root:a,ready:bw(i,function(i,l){if(s){fT(i);return}let u=new xg(i),d=e=>u.clipAction(xm.findByName(l,e)).play(),f=d(`idle`),p=d(`walk`),m=d(`run`),h={},g=[];i.traverse(i=>{i.material?.name===`Skin`&&(i.material.userData.beard=n?0:.92,i.material.userData.mouthY=n?1.425:1.55,i.material.color.multiply(new J(0xf1dbce))),i.isBone&&(h[i.name]=i),i.morphTargetInfluences?.length&&g.push(i),i.isMesh&&i.material.name===`Cloth_dress`&&dS(i),i.isMesh&&[`Cloth_trenchcoat`,`Cloth_dress`].includes(i.material.name)&&(fS(i.material,e,t.spec),r&&t.spec===`tank`&&i.material.color.setHex(5712164).multiplyScalar(1.58)),i.isMesh&&i.material.name===`Hair_braid01`&&(i.material.color.setHex(7618088),h8(t.spec)&&cT(i)),i.isMesh&&i.material.name===`Cloth_jeans`&&(i.material.color.setHex(4539200),r&&t.spec&&uT(i)),i.isMesh&&i.material.name===`Cloth_shirt`&&i.material.color.setHex(0xdfcdaa)}),r?rT(i,h.head,n):n||function(e,t){p7??=m7();let n=new dc(p7,f7);n.receiveShadow=!0,e.add(n),t.attach(n)}(i,h.head);let _=lS(i,h,e,t);i.rotation.y=Math.PI;let{width:v,height:y,depth:b}=function(e,t){let n=e?t?1.125:1.071:t?1.078:1.047;return{width:n*(t?e?1.057:1.145:1),height:n,depth:n*(t?e?1.04:1.12:1)}}(n,r);i.scale.setScalar(y),a.add(i);let x=g8(i,h,_,t.spec),S=t.spec===`tank`?C8(i,_.sword):null,C=y8(f,p,m,n,b);o=(t,n,o,s=0,c=0,l=!1,d=o,f=!1)=>{let p=C.update(n,o,c,d);x.reset(),u.update(n),r&&i.scale.setScalar(y),x.apply(n,s,c,p,a.position.z<-6||l,C,f),S?.update(n,s),r&&i.scale.set(v,y,b);let m=oT(1.5-16*Math.abs((t+e)%4.43-2.1));for(let e of g)e.morphTargetInfluences[0]=m;return C.step},o(0,0,0),c=()=>{u.stopAllAction(),u.uncacheRoot(i),S?.dispose(),_.dispose(),fT(i)}}).catch(t=>{if(console.warn(`Character failed to load`,t),s)return;let n=l7(e);a.clear(),a.add(n.root),o=n.update,c=()=>n.root.traverse(e=>{e.geometry?.attributes.position.usage===35048&&e.geometry.dispose()})}),update(...e){return o(...e)},dispose(){s||(s=!0,c?.(),a.clear(),o=()=>{})}}}function fT(e){let t=new Set;e.traverse(e=>{e.isSkinnedMesh&&(t.add(e.skeleton),e.material.dispose())});for(let e of t)e.dispose()}var{sin:pT,cos:mT,PI:hT,max:gT}=Math,_T=[-1,1],vT=0xe7c18a,yT=4666154,bT=1511192,xT=0xffad30,ST=0xff3416;function CT(e){let t=new y5,n=[],r=[];e(t,function(e,i,a=-1){let o=n.length;return n.push({origin:e,parent:a,start:t.positions.length/3}),i&&r.push({index:o,animate:i}),o});let i=t.build(),a=i.attributes.position.count,o=new Uint16Array(a*4),s=new Float32Array(a*4);for(let e=0;e<n.length;e++){let t=n[e+1]?.start??a;for(let r=n[e].start;r<t;r++)o[r*4]=e,s[r*4]=1}return i.setAttribute(`skinIndex`,new so(o,4)),i.setAttribute(`skinWeight`,new ao(s,4)),i.deleteAttribute(`finishType`),{geo:i,joints:n,motion:r}}var wT=new Map,TT={worm:function(e,t){let n=0xb39c61,r=9667154,i=7496505,a=9978904,o=5908506;for(let s=0;s<8;s++){let c=-.41+s*.19,l=[1,1.06,1.08,1.02,.93,.79,.64,.46][s],u=.25*l+.178*gT(0,1-s/2),d=gT(0,1-s/5),f=t([0,u,c],(e,t)=>{let{time:n,phase:r,pace:i,wind:a,bite:o}=t,l=pT(r-.79*s);e.position.x=(.012+.062*i)*pT(r*.48-.7*s),e.position.y=u+d*(.03*pT(n*2.7)+.28*a-.063*o)+(.023+.04*i)*gT(0,l),e.position.z=c+l*(.018+.042*i)+d*(.12*a-.17*o),e.rotation.x=.12*l+.27*a*d-.24*o*d,e.rotation.y=.14*mT(r*.48-.7*s)}),p=.293*l,m=.231*l,h=.233*l;e.egg(i,0,u,c,p,m,h,14);for(let[t,a,o]of[[-.89,.35,yT],[-.6,.92,i],[-.29,1.05,n],[.45,1.03,r],[.76,.92,n],[.84,.84,i]])for(let n=0;n<17;n++){let l=(n/16-.5)*3.82,d=Math.abs(l),f=a*(1+.049*mT(l*7));e.vertex(p*f*pT(l),u+m*f*mT(l),c+h*(t+.19*mT(l*3)),d>1.23?i:d<.32?r:o,.91+.13*mT(15*l+s))}e.grid(17,6);for(let t of _T)e.egg(yT,t*p,u,c,.015*l,.042*l,.061*l,8),e.egg(bT,t*(p+.01*l),u,c,.009*l,.024*l,.037*l,8),e.lock(yT,[[t*p*.76,u-.04,c,.047*l],[t*p*1.29,u*.48,c-.06,.044*l,.04,a],[t*p*1.47,.05,c-.02,.021*l],[t*p*1.71,.015,c-.11,.001,.001,vT]],[0,0,1],6),e.lock(i,[[t*p*.74,u+.09*l,c,.078*l],[t*p*.98,u+m*.73,c+.03,.042*l,.04,n],[t*p*1.22,u+m*1.12,c+.1,.001,.001,vT]],[0,0,1],6);if(s===0){e.egg(o,0,u+.012,c-.126,.307,.256,.253,16),e.lock(a,[[0,u+.246,c-.042,.19,.044],[0,u+.222,c-.228,.23,.049],[0,u+.143,c-.349,.159,.049,o],[0,u+.04,c-.397,.03,.021,yT]],[0,1,0],14,.91),e.egg(bT,0,u-.067,c-.316,.188,.133,.106,12);for(let t of _T){for(let n=0;n<3;n++){let r=t*(.14+.055*n),i=u+.046+.029*n,a=c-.341+.048*n;e.egg(bT,r,i,a,.068,.052,.052,9),e.egg(xT,r+t*.019,i,a-.027,.041,.032,.035,9)}e.lock(a,[[t*.18,u+.091,c-.26,.047],[t*.314,u+.17,c-.096,.066],[t*.34,u+.263,c+.09,.034],[t*.303,u+.325,c+.164,.001,.001,vT]],[1,0,0],7);for(let n=0;n<3;n++)e.lock(vT,[[t*(.028+n*.043),u-.003,c-.396,.021],[t*(.03+n*.042),u-.08,c-.428,.001]],[1,0,0],6)}for(let n of _T)t([n*.21,u-.055,c-.24],(e,{time:t,wind:r,bite:i})=>{e.rotation.y=n*(.13+.07*pT(t*5)-r*.67+i*.34)},f),e.lock(yT,[[n*.17,u-.038,c-.197,.053],[n*.239,u-.094,c-.292,.084,.067,o],[n*.244,u-.11,c-.444,.061,.056,a],[n*.184,u-.089,c-.548,.037,.035,vT],[n*.076,u-.047,c-.614,.001]],[0,1,0],10),e.lock(vT,[[n*.24,u-.1,c-.41,.03],[n*.145,u-.073,c-.44,.001]],[0,1,0],6)}}},spider:function(e,t){let n=2103850,r=4469322,i=7493738,a=0xcc4726,o=8661281,s=t([0,.43,0],(e,{time:t,pace:n,phase:r,wind:i,bite:a})=>{e.position.y=.43+.014*pT(t*3)+.032*n*pT(2*r)+.074*i+.071*a,e.rotation.x=.21*i-.17*a,e.rotation.z=.043*n*pT(r)});e.egg(r,0,.43,-.204,.338,.235,.354,16),e.egg(n,0,.392,-.456,.272,.184,.196,14),e.egg(o,0,.571,-.36,.151,.082,.196,12);for(let t of _T)for(let n=0;n<3;n++){let a=t*(.078+.068*n),o=.447+.03*n,s=-.622+.048*n;e.egg(bT,a,o,s,.084,.078,.073,9),e.egg(ST,a,o,s-.043,.053,.054,.052,10),e.egg(0xffdea3,a+.01,o+.02,s-.091,.012,.011,.009,6),e.lock(r,[[t*.14,.51,-.389+n*.143,.085],[t*.295,.656,-.305+n*.143,.058,.06,i],[t*.371,.691,-.241+n*.143,.001,.001,vT]],[0,0,1],6)}for(let i of _T)t([i*.117,.36,-.5],(e,{time:t,wind:n,bite:r})=>{e.rotation.y=i*(-.48*n+.19*r+.12*pT(t*4)),e.rotation.x=-.37*r+.18*n},s),e.lock(n,[[i*.119,.35,-.498,.072],[i*.15,.337,-.656,.088,.077,r],[i*.139,.243,-.707,.041,.045,o],[i*.062,.15,-.72,.001,.001,vT]],[1,0,0],10),e.lock(r,[[i*.21,.368,-.47,.066],[i*.325,.288,-.647,.044],[i*.272,.228,-.802,.001,.001,a]],[1,0,0],7);t([0,.43,.102],(e,{time:t,phase:n,pace:r})=>{e.rotation.x=.036*mT(t*2.4),e.rotation.y=.064*pT(n)*r},s),e.egg(n,0,.525,.373,.386,.326,.471,20);for(let t=0;t<4;t++){let n=.126+t*.145,s=.525+.32*Math.sqrt(1-((n-.373)/.48)**2);for(let c of _T)e.lock(t%2?o:a,[[0,s,n,.04,.025],[c*.2,s-.022,n-.071,.038,.024],[c*.32,s-.112,n-.11,.023,.017,o],[c*.346,s-.242,n-.066,.001]],[0,0,1],7),e.lock(r,[[c*.151,s-.1,n,.115],[c*.244,s+.022,n+.051,.076,.066,i],[c*.346,s+.19-t*.017,n+.123,.001,.001,vT]],[0,0,1],7)}for(let c of _T)for(let l=0;l<4;l++){let u=-.37+.17*l,d=l-1.6,f=c*(.74-.071*Math.abs(d)),p=u+.271*d,m=.756-.076*Math.abs(d),h=c===1?0:hT,g=t([c*.21,.392,u],(e,{phase:t,pace:n,wind:r,bite:i,time:a})=>{let o=t+h+l*hT;e.rotation.y=c*(.23*mT(o)*n+.012*pT(a*3+l)+(l===0?.52*i-.32*r:0)),e.rotation.z=c*(.32*n*gT(0,pT(o))+(l===0?.34*r-.14*i:0))},s);e.lock(n,[[c*.161,.385,u,.066],[c*.31,.411,u,.073,.077,o],[f*.81,m-.071,p,.043,.047,r],[f,m,p,.071,.062,i],[f*1.13,m+.036,p+.04*d,.004]],[0,1,0],9),t([f,m,p],(e,{phase:t,pace:n,wind:r,bite:i})=>{let a=t+h+l*hT;e.rotation.z=c*(.19*n*gT(0,pT(a-.2))+(l===0?.29*r+.17*i:0))},g),e.lock(r,[[f,m,p,.063],[f*1.13,m-.128,p+.099*d,.066,.069,o],[f*1.31,.427,p+.22*d,.049,.055,a],[f*1.36,.381,p+.24*d,.051,.046,bT],[f*1.43,.211,p+.293*d,.039],[f*1.49,.126,p+.305*d,.029,.032,i],[f*1.46,.01,p+.319*d,.004,.004,bT]],[0,0,1],8)}},wolf:function(e,t){let n=2696752,r=5066329,i=8486521,a=0xaa9880,o=0xddd0af,s=t([0,.687,.27],(e,{phase:t,pace:n,time:r,wind:i,bite:a})=>{e.position.y=.687+.032*n*mT(2*t)+.009*pT(r*3.1)-.057*i+.076*a,e.rotation.x=.078*a-.11*i+.024*n*pT(2*t)});e.lock(i,[[0,.71,-.62,.033],[0,.741,-.466,.209,.298],[0,.734,-.235,.24,.277],[0,.727,.029,.209,.226],[0,.732,.227,.168,.186],[0,.723,.405,.201,.233],[0,.725,.592,.096,.12],[0,.74,.638,.015]],[0,1,0],18,.38),e.lock(r,[[0,.758,-.489,.24,.21],[0,.856,-.17,.202,.163],[0,.876,.16,.136,.076],[0,.792,.579,.084,.052]],[0,1,0],14,.7),e.lock(i,[[0,.654,-.311,.242],[0,.871,-.415,.266],[0,1.006,-.546,.223],[0,1.014,-.681,.097]],[0,1,0],18,.52);for(let t of _T)for(let s=0;s<6;s++){let c=-.63+.072*s,l=.944-.045*s;e.lock(s<3?a:i,[[t*.157,l,c,.094],[t*.214,l-.058,c+.07,.092,.067],[t*.241,l-.199,c+.154,.002,.002,o]],[1,0,0],7,.6),e.lock(r,[[t*.05,l+.113,c+.063,.073],[t*.095,l+.14,c+.124,.077],[t*.142,l+.106,c+.262,.001,.001,n]],[0,1,0],7,.62)}e.lock(o,[[0,.928,-.647,.139],[0,.756,-.594,.159,.119],[0,.54,-.517,.113,.083],[0,.411,-.416,.002]],[0,0,1],10,.47);let c=t([0,.991,-.577],(e,{phase:t,pace:n,time:r,wind:i,bite:a})=>{e.rotation.x=.044*n*pT(2*t)+.05*pT(r*2)+.32*i-.41*a,e.rotation.y=.156*pT(r*1.29)*(1-n)*(1-a)},s);e.egg(i,0,1.009,-.695,.195,.199,.189,16),e.lock(r,[[0,1.152,-.637,.092],[0,1.122,-.77,.112,.078],[0,1.027,-.879,.073,.079],[0,.994,-.988,.067,.064]],[0,1,0],12),e.lock(o,[[0,.938,-.741,.155,.106],[0,.938,-.875,.121,.088],[0,.952,-1.017,.084,.057],[0,.967,-1.054,.046]],[0,1,0],14),e.egg(bT,0,.985,-1.036,.079,.052,.047,12);for(let t of _T){e.shape(r,[[1.089,.096,.098,t*.116,-.637],[1.186,.081,.072,t*.131,-.658],[1.249,.045,.045,t*.16,-.643],[1.341,.001,.001,t*.189,-.593]],10),e.shape(n,[[1.143,.048,.014,t*.135,-.721],[1.203,.056,.013,t*.146,-.716],[1.304,.001,.001,t*.182,-.632,a]],7),e.egg(n,t*.111,1.039,-.827,.065,.046,.053,12,t*.21),e.egg(xT,t*.113,1.041,-.857,.037,.025,.031,10,t*.22),e.egg(bT,t*.117,1.038,-.888,.008,.015,.006,7),e.lock(a,[[t*.047,1.056,-.877,.016],[t*.124,1.087,-.843,.032,.047],[t*.208,1.113,-.711,.001]],[0,1,0],8);for(let n=0;n<4;n++){let i=1.017-.034*n;e.lock(n>0?o:r,[[t*.081,i,-.868,.048],[t*.17,i-.011,-.755,.055],[t*(.253-.014*n),i-.022*n,-.641+.025*n,.002]],[1,0,0],7,.64)}e.lock(0xffefcc,[[t*.073,.938,-.987,.019],[t*.071,.866,-.972,.002]],[1,0,0],7)}t([0,.876,-.753],(e,{time:t,bite:n,wind:r})=>{e.rotation.x=-.11-.29*r-.057*pT(t*7)+.08*n},c),e.lock(o,[[0,.862,-.718,.119,.089],[0,.846,-.864,.098,.056],[0,.873,-.974,.072,.046],[0,.89,-1.02,.004]],[0,1,0],11),e.egg(5711667,0,.902,-.91,.083,.027,.096,10),t([0,.797,.444],(e,{phase:t,pace:n,time:r})=>{e.rotation.x=.18*pT(r*2)-.47*n,e.rotation.y=.25*pT(r*1.51)+.19*pT(t)},s),e.lock(r,[[0,.81,.412,.069],[0,.741,.62,.104],[0,.562,.78,.116,.128],[0,.411,.927,.094,.11,i],[0,.368,1.02,.066,.075,o],[0,.377,1.126,.001,.001,o]],[1,0,0],11,.93);for(let n of _T)for(let c of[!1,!0]){let l=n*.152,u=c?-.338:.36,d=u+(c?.096:-.154),f=c===(n===1)?0:hT,p=t([l,.741,u],(e,{phase:t,pace:n,bite:r,wind:i})=>{e.rotation.x=.438*pT(t+f)*n+(c?.51*r-.29*i:-.19*r)},s);e.lock(i,[[l,.896,u,.031],[l,.723,u,.112,.14,r],[l,.59,(u+d)/2,.105,.127],[l,.41,d,.068,.076,a],[l,.36,d,.032]],[1,0,0],11,.4),t([l,.404,d],(e,{phase:t,pace:n,bite:r})=>{e.rotation.x=(c?-.97:.66)*n*gT(0,mT(t+f))+(c?.23:-.31)*r},p);let m=u+(c?.015:.079);e.lock(a,[[l,.45,d,.072],[l,.365,d,.062],[l,.233,m+.037,.046],[l,.104,m,.038,.047,o],[l,.064,m-.022,.046,.062,o]],[1,0,0],10),e.egg(o,l,.062,m-.052,.068,.052,.108,9);for(let t=-1;t<=1;t++)e.egg(yT,l+t*.035,.038,m-.124,.019,.026,.043,7)}}};function ET(e){let t=`varying vec3 vHide;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vHide=position;
  `),e.fragmentShader=t+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    vec3 p=vHide*vec3(83.,95.,61.);
    float rings=sin(p.z+.48*p.y+sin(.41*p.x+sin(.23*p.y)));
    float grit=sin(p.x*1.91-p.y+cos(p.z*1.75))*sin(p.y*1.07+p.z+sin(p.x*1.83));
    float speckle=smoothstep(.64,.95,rings*grit);
    diffuseColor.rgb*=.96+.16*rings+.19*grit-.51*speckle;
  `).replace(`#include <opaque_fragment>`,`
    float eye=smoothstep(.73,.93,vColor.r)*smoothstep(.18,.43,vColor.r-vColor.g);
    outgoingLight+=eye*vec3(1.6,.32,.018);
    #include <opaque_fragment>
  `)}function eE(e){wT.has(e)||wT.set(e,CT(TT[e]));let{geo:t,joints:n,motion:r}=wT.get(e),i=new bp({vertexColors:!0,side:2,roughness:e===`wolf`?.88:.46,metalness:e===`spider`?.16:0});i.onBeforeCompile=ET;let a=new Cc(t,i);a.name=e,a.castShadow=a.receiveShadow=!0;let o=n.map(()=>new wc);n.forEach(({origin:e,parent:t},r)=>{let i=o[r];i.position.fromArray(e),t>=0&&i.position.sub(new q(...n[t].origin)),(t===-1?a:o[t]).add(i)}),a.bind(new tl(o)),a.boundingSphere=new po(new q(0,.55,0),1.85);let s={};return{body:a,pose:function(e,t,n,i){s.time=e,s.phase=t,s.pace=n,s.wind=pT(hT*Math.min(1,i/.46)),s.bite=pT(hT*Math.min(1,gT(0,(i-.315)/.41)));for(let{index:e,animate:t}of r)t(o[e],s)}}}var{sin:tE,cos:nE,min:rE,max:iE,PI:aE,random:oE}=Math,sE=aE*2,cE=e=>rE(1,iE(0,e)),lE=e=>1-(1-cE(e))**3,uE=6619132,dE=0xd4ffff,fE=1164506,pE=0xffc64c,mE=0xfff4ad,hE=0xffffff,gE=0xff3724,_E={fire:[0xff6422,0xffeb99],ice:[6021119,0xe7fffe],storm:[0x9f83ff,0xf8e8ff],bow:[0xf6c276,0xfffbd4],dagger:[0xd34398,0xffddfc],heal:[4255129,0xe4ffaf],tank:[0xffb947,0xfffdc4]},vE=e=>new Es({vertexColors:!0,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1,...e});function yE(){let e=new y5,t=new y5,n=661026,r=3499373,i=[[.018,0,0,n],[.063,.388,.386,1455421],[.11,.508,.453,2315865],[.173,.56,.496,1853526],[.24,.541,.51,2848375],[.319,.53,.527,1259329],[.417,.505,.505,1585216],[.5,.472,.469,1058097],[.617,.434,.421,2380383],[.701,.383,.36,1723989],[.75,.307,.323,1723220],[.788,.196,.195,3175548],[.808,0,0,1521984]];for(let[t,n,r,a]of i)for(let i=0;i<52;i++){let o=i*sE/52,s=(.011+.032*(1-t))*(tE(7*o+t*5)+.61*nE(12*o-9*t)+.47*tE(19*o+t*7));e.vertex(n*tE(o)*(1+s),t+.47*n*s,r*nE(o)*(1+s),a,1+s*6)}e.grid(52,i.length,!0);let a=[];for(let i of[-1,1]){let o=[i*.4,0,-1],s=[[i*.043,-.041,-.491,.008],[i*.107,-.014,-.514,.051],[i*.194,.022,-.486,.058],[i*.274,.06,-.434,.042],[i*.377,.123,-.355,.002]];e.lock(n,s.map(([e,t,n,r])=>[e,t+.442,n,r*1.34,r*.91]),o,12),t.lock(5630170,s.map(([e,t,n,r],i)=>[e,t,n-r*.87,.39*r,.29*r,i===2?0xf7fffc:2938052]),o,10),e.lock(r,[[0,.393,-.497,.007],[i*.112,.488,-.512,.032,.066],[i*.23,.552,-.454,.046,.061],[i*.351,.612,-.36,.064,.073],[i*.492,.71,-.194,.004]],o,7);for(let t=0;t<4;t++){let n=.184+t*.066,a=-.456+t*.054,s=.363+t*.038;e.lock(1651258,[[i*n,s+.017,a,.011],[i*(n+.062),s,a-.034,.049,.045,r],[i*(n+.131),s-.121,a-.045,.065,.075],[i*(n+.114),s-.19,a-.108,.037,.048,4557704],[i*(n+.062),s-.232,a-.163,.001,.001,0xb8dcd3]],o,6)}let c=e.positions.length/3;for(let t=0;t<4;t++){let n=.217+.038*t;e.lock(2711916,[[0,n,-.5,.004],[i*.114,n-.023,-.521,.015],[i*.204,n+.027,-.46,.009],[i*.224,n+.05,-.409,.002]],o,6)}a.push([c,e.positions.length/3])}let o=e.positions.length/3,s=51899,c=()=>(s=Math.imul(s,1664525)+0x3c6ef35f>>>0)/4294967296;function l(t,r,i,a,o,s,l,u=!1){let d=new q(o,s,l).normalize(),f=new q(0,0,1).cross(d).normalize(),p=new q().crossVectors(d,f),m=c()*sE,h=c()*.23,g=5+Math.floor(2*c()),_=u?[1123378,3034193,2110521,1518904]:[0xf4760,2326405,1790824,1531735,3766133,2385037],v=[[0,.62,n],[.29,1,null],[.7,.85,null],[.74,.81,null],[1,0,u?6656395:0xb0f5e4]];for(let n=0;n<g;n++){let u=_[Math.floor(_.length*c())],d=.66+.67*c();for(let[c,_,y]of v)for(let v of[n,n+1]){let n=v*sE/g+m+c*h,b=c+(c>.6?.1:0)*_*nE(n),x=a*_*(1+.171*nE(3*n)),S=x*tE(n),C=x*nE(n);e.vertex(t+o*b+f.x*S+p.x*C,r+s*b+f.y*S+p.y*C,i+l*b+f.z*S+p.z*C,y||u,d*(c===.7?1.76:c===.29?.56:1))}e.grid(2,v.length,!1,!0)}}l(.025,.64,.09,.168,.085,.647,.171),l(-.105,.65,.067,.124,-.242,.49,.138),l(.179,.61,.047,.104,.23,.37,.038),l(0,.449,-.486,.086,-.014,.326,.07,!0);for(let e of[-1,1])for(let t=1;t<5;t++){let n=.35*t;l(e*.31*tE(n),.561,-.413*nE(n),.049,e*.137*tE(n),.156+.118*c(),.011-.058*nE(n),!0)}for(let e=0;e<15;e++){let t=(e/14-.5)*4.63,n=tE(t),r=nE(t),i=.243+.158*(r+1);l(.386*n,.394,.398*r,.093+.061*c(),n*(.159+.17*c()),.82*i*c()+.132,r*.376),l(.414*n,.291,.413*r,.113,n*.248,.108+.154*c(),r*.233,!0);for(let e=0;e<3;e++){let e=t+c()*.23;l(.485*tE(e),.141+.196*c(),.46*nE(e),.052+.071*c(),tE(e)*(.12+.102*c()),.013+.186*c(),.17*nE(e),c()>.23)}}let u=e.build(),d=new Float32Array(u.attributes.position.count);d.fill(1,o);for(let[e,t]of a)d.fill(-1,e,t);return u.setAttribute(`prism`,new ao(d,1)),[u,t.build()]}var bE=class{positions=[];rgba=[];index=[];point(e,t,n,r,i){this.positions.push(e,t,n);let a=new J(r);this.rgba.push(a.r,a.g,a.b,i)}arc(e,t=0,n=sE,r=72,i=!1){let a=e.length;for(let o=0;o<=r;o++){let s=o/r,c=t+s*(n-t),l=i?tE(s*aE)**.67:1,u=e.at(-1)[0];for(let t=0;t<a;t++){let[n,r,i,s]=e[t],d=u+(n-u)*l;if(this.point(tE(c)*d,r*l,-nE(c)*d,i,s*l),o&&t){let e=this.positions.length/3-1;this.index.push(e-a-1,e-a,e,e,e-1,e-a-1)}}}return this}diamond(e,t,n,r,i,a=1){let o=this.positions.length/3;for(let[o,s]of[[0,-r],[n,0],[0,r],[-n,0],[0,0]])this.point(tE(e)*(t+s)+nE(e)*o,.017,-nE(e)*(t+s)+tE(e)*o,s||o?i:hE,a);for(let e=0;e<4;e++)this.index.push(o+e,o+(e+1)%4,o+4);return this}build(){let e=new xo;return e.setAttribute(`position`,new Y(this.positions,3)),e.setAttribute(`color`,new Y(this.rgba,4)),e.setIndex(this.index),e}};function xE(){let e=new bE;e.arc([[.72,.01,hE,0],[.956,.026,hE,.27],[.981,.047,hE,1],[1,.051,hE,.03]]),e.arc([[.928,.045,hE,.42],[.963,.52,hE,0]]);let t=new bE,n=new bE;for(let r=0;r<6;r++){let i=r*aE/3;e.diamond(i,.897,.028,.088,hE),t.arc([[.93,.061,hE,0],[.978,.095,hE,.96],[1,.144,hE,.26],[1.02,.68,hE,0]],i,i+.99,24),t.arc([[.985,.091,hE,.22],[.982,.113,hE,.84],[.95,.15,hE,0]],i+.05,i+.94,24),t.diamond(i,.67,.071,.321,hE,.75),r%2==0&&n.arc([[.29,-.29,hE,0],[.794,-.16,hE,.16],[.97,.07,hE,.93],[1,.14,hE,.22]],i,i+1.98,28,!0)}let r=new y5;r.shape(0xffdda2,[[-.65,.006],[-.49,.017],[.22,.017],[.261,.021]],7),r.shape(7756898,[[.19,.007],[.177,.081],[.48,0,0,0,0,hE]],4);for(let e of[-1,1])r.lock(0xffffdd,[[e*.035,-.352,0,.014],[e*.027,-.533,0,.066],[e*.087,-.626,0,.001]],[0,0,1],4);let i=new y5;i.shape(0xd0efff,[[-.72,0],[-.38,.039],[.07,.096],[.138,.071],[.311,0]],6);let a=new bE;for(let e=0;e<25;e++){let t=e*2.39996,n=.22+e%11*.63/11,r=n*tE(t),i=n*nE(t),o=.77+.59*nE(e*1.52);for(let e=0;e<5;e++){let n=a.positions.length/3;for(let n of[e,e+1]){let e=t+sE*n/5;a.point(r+.051*tE(e),0,i+.051*nE(e),3376589,.81)}a.point(r*1.15,o,i*1.15,e%2?hE:0xb7fcff,.9),a.index.push(n,n+1,n+2)}}let o=new bE;for(let e=0;e<6;e++){let t=e*2.39996;for(let n of[0,aE*.5])for(let r=0;r<15;r++){let i=r/14,a=(e?1-i:.11)*(.68+.18*tE(4.13*r+e)),s=a*tE(t)+.094*tE(r*3.8+e),c=a*nE(t)+.063*nE(r*4.4+e),l=.08+i*(e?2.61:4.18),u=o.positions.length/3;for(let e of[-.011,.011])o.point(s+e*tE(n),l,c+e*nE(n),hE,1-.53*i);r&&o.index.push(u-2,u-1,u,u-1,u,u+1)}}return{halo:t.build(),edge:e.build(),blades:n.build(),arrow:r.build(),lance:i.build(),shards:a.build(),lightning:o.build()}}function SE(){let e=new bE().arc([[0,0,1053996,.63],[.36,0,1513011,.52],[.52,0,725039,.31],[.74,0,1056830,0]],0,sE,32).build(),t=new bE().arc([[0,0,gE,.11],[1.68,0,gE,.23],[2.02,0,gE,.54],[2.04,0,0xff4540,.99],[2.1,0,0xff5d32,.93]]);for(let e=0;e<16;e++)t.diamond(sE*e/16,1.903,.047,.107,mE,.94);let n=new bE().arc([[.78,0,gE,0],[.977,0,gE,.55],[.985,0,0xffac50,1],[1,0,0xfff6bd,1]]).build(),r=new bE;r.arc([[1.27,0,fE,0],[1.91,.03,fE,.3],[2.27,.05,uE,.66],[2.44,.07,dE,.96],[2.51,.082,hE,1],[2.555,.085,mE,1],[2.64,.09,pE,0]],1.85,-2.13,70,!0),r.arc([[2.68,.04,pE,.02],[2.72,.055,mE,1],[2.754,.065,pE,.16]],1.66,-1.76,64,!0),r.arc([[1.75,-.011,fE,0],[1.91,.001,uE,.91],[1.95,.003,hE,.8]],2.12,-1.55,54,!0);let i=new bE().arc([[.28,0,uE,0],[.78,0,uE,.16],[.8,0,dE,.83],[.808,0,uE,0]]);i.arc([[.906,0,pE,.04],[.91,0,mE,.88],[.917,0,pE,.05]]),i.arc([[.96,0,fE,.1],[.983,0,uE,.58],[.99,0,hE,1],[1,0,uE,.1]]);for(let e=0;e<12;e++){let t=e*aE/6;i.diamond(t,.862,.023,.096,mE),i.diamond(t,.578,.036,e%3==0?.351:.22,uE,.54);for(let e=1;e<5;e++)i.diamond(t+e*aE/30,.86,.005,.018,dE)}let a=new bE().arc([[.47,.02,fE,0],[.82,.04,fE,.16],[.91,.08,uE,.74],[.959,.12,dE,.99],[.971,.13,hE,.96],[.979,.14,pE,.96],[1,.145,fE,0]]);a.arc([[.93,.07,uE,.9],[.97,1.4,uE,0]]);let o=new bE().arc([[.4,.03,pE,0],[.89,.05,mE,.6],[.95,.08,hE,.96],[1,.1,pE,.04]]).build(),s=new bE;for(let e=0;e<3;e++){let t=e*sE/3;s.arc([[.74,.2,uE,0],[.97,.04,uE,.83],[1,.02,dE,1],[1.07,0,uE,0]],t,t+1.94,24,!0)}return{...xE(),shadow:e,charge:n,danger:t.build(),blade:r.build(),emblem:i.build(),wave:a.build(),burst:o,dash:s.build()}}function CE(e){let t=new ul(new op(1),new Es({toneMapped:!1}),512);t.frustumCulled=!1,t.instanceMatrix.setUsage(ht),t.count=0,e.add(t);let n=[],r=new fi,i=new q(0,1,0),a=new q;function o(e,t,r,i,a,o,s,c,l,u,d,f=0){n.length>=512&&n.shift(),n.push({x:e,y:t,z:r,vx:i,vy:a,vz:o,size:s,length:c,tint:new J(l),life:u,gravity:d,age:-f})}return{add:o,spray:function(e,t,n,r,i,a,s,c,l){for(let u=0;u<r;u++){let r=oE()*sE,d=(.23+.77*oE())*a;o(e,t,n,d*tE(r),a*(oE()-.12),d*nE(r),s*(.25+oE()*.8),l,i[u%i.length],c*(.52+oE()*.69),a*1.44)}},update:function(e){let o=0;for(let s=n.length-1;s>=0;s--){let c=n[s];if(c.age+=e,c.age>c.life){n[s]=n[n.length-1],n.pop();continue}if(c.age<0)continue;let{age:l,vx:u,vy:d,vz:f,gravity:p}=c,m=c.size*(1-(c.age/c.life)**2);r.position.set(c.x+l*u,c.y+l*(d-.5*p*l),c.z+l*f),r.quaternion.setFromUnitVectors(i,a.set(u,d-p*l,f).normalize()),r.scale.set(m,m*c.length,m),r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o++,c.tint)}t.count=o,o&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}}}function wE(e){let t=SE(),[n,r]=yE(),i={value:0},a=CE(e),o=new Map,s=[],c=[];function l(e,{x:t,z:n,hp:r},i){let o=t===i.x&&n===i.z?i.yaw??0:Math.atan2(i.x-t,i.z-n),s=-tE(o),c=-nE(o),l=e===`wolf`?.92:e===`slime`?.7:.54;for(let e=0;e<10;e++){let r=(e%2?1:-1)*(1+oE()*3),i=oE()*2.4;a.add(t-s*.55,l,n-c*.55,s*i+c*r,oE()*3.6-.95,c*i-s*r,.014+oE()*.011,5.2,e%3?mE:hE,.13+oE()*.09,10)}for(let e=0;e<5;e++){let r=oE()-.5;a.add(t+c*r,.045,n-s*r,s*1.3+c*r,1+oE()*.45,c*1.3-s*r,.028,1.5,e%2?9859662:0xb8a27b,.23,10,.04)}return{dx:s,dz:c,age:0,lethal:r===0}}function u(e,t,n=vE()){let r=new dc(t,n);return e.add(r),r}function d(o){let s=new pi,c=o.kind||`slime`;e.add(s);let l,d,f;if(c===`worm`||c===`wolf`||c===`spider`){let e=eE(c);l=e.body,f=e.pose,s.add(l)}else l=u(s,n,new bp({vertexColors:!0,roughness:.225,metalness:.24,side:2})),l.material.onBeforeCompile=e=>function(e,t){e.uniforms.tide=t;let n=`varying vec3 vShell; varying float vPrism; uniform float tide;
`;e.vertexShader=n+`attribute float prism;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vShell=position;
      vPrism=max(0.,prism);
      if(prism<-.5){
        float spread=max(.0,.421-position.y)*sin(tide*3.8+14.*position.z);
        transformed.x+=sign(position.x)*.067*spread;
        transformed.y+=.042*spread;
      }
    `),e.fragmentShader=n+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Cellular fractures and sediment strata in object space.
      vec3 q=vShell;
      vec2 p=(q.xy+q.z*vec2(.67,-.34))*11.;
      p+=.14*sin(p.yx*2.3)+.047*cos(p.xy*7.)+.027*sin(p.yx*19.);
      vec2 cell=floor(p);
      vec2 d=vec2(3.);
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
        vec2 id=vec2(float(x),float(y));
        vec3 h=fract((cell+id).xyx*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        vec2 jitter=fract((h.xx+h.yz)*h.zy);
        vec2 dp=id+.12+.76*jitter-fract(p);
        float d2=dot(dp,dp);
        d=vec2(min(d.x,d2),min(d.y,max(d.x,d2)));
      }
      float line=d.y-d.x;
      float fissure=1.-smoothstep(.0,.027+min(.19,fwidth(line)),line);
      float band=sin(15.*q.y+3.*sin(8.*q.x+6.*q.z)+.62*sin(21.*q.z));
      float grit=sin(116.*q.x+31.*q.z+1.9*band+2.9*sin(33.*q.y+57.*q.z))*sin(139.*q.y+29.*q.z+3.1*band);
      float strata=sin(226.*q.y+52.*q.x+27.*q.z+1.51*grit);
      float pulse=.62+.28*sin(1.63*tide+11.*q.y+band);
      diffuseColor.rgb*=.88+.26*band+.13*grit+.41*d.x-.57*fissure+.08*strata;
    `).replace(`#include <normal_fragment_maps>`,`
      vec3 relief=vec3(.24*grit,sin(band*4.1)*.35,.5-d.x);
      normal=normalize(normal+mat3(viewMatrix)*relief*(.21-.16*vPrism));
    `).replace(`#include <opaque_fragment>`,`
      float edge=pow(max(.0,1.-abs(dot(normal,normalize(vViewPosition)))),2.6);
      vec3 sheen=mix(vec3(.018,.26,.21),vec3(.115,.131,.36),.5+.5*band);
      outgoingLight+=sheen*(.29+.98*vPrism)*(.19+1.24*edge);
      vec3 vein=mix(vec3(.023,.42,.47),vec3(1.16,.196,.039),smoothstep(.02,.12,emissive.r));
      outgoingLight+=vein*pulse*fissure*(.19+.81*vPrism)*(.54+.46*band);
      outgoingLight+=vec3(.11,.29,.27)*vPrism*pow(max(.0,grit),11.)*max(.0,strata)*(.59+.41*band);
      #include <opaque_fragment>
    `)}(e,i),l.castShadow=!0,d=u(l,r,new Es({vertexColors:!0,toneMapped:!1})),d.position.y=.442;let m=u(s,t.shadow);m.position.y=.033;let h=u(s,t.danger);h.position.y=.044;let g=u(s,t.charge);g.position.y=.052;let _=oE()*sE,v=0,y=0,b=0,x=0,S=_,C;return s.position.set(o.x,0,o.z),{kind:c,update:function(e,n,r){let{x:i,z:o,yaw:u,hp:w,attack:T}=r;if(C&&(C.age+=n,C.age>=.29||C.lethal!==(w===0))&&(C=null),s.visible=w>0||!!C,!s.visible){s.position.set(i,0,o),y=x=0,v=0;return}let E=cE(Math.hypot(i-s.position.x,o-s.position.z)/(n*1.7+1e-4));v+=(E-v)*(1-Math.exp(-17*n)),r.frozen||(b+=n*(f?1.8+8*v:4.4+6*v),S+=n);let D=T/.52,O=tE(aE*cE((T-.31)/.42));y=iE(0,y-n),s.position.set(i,0,o);let k=C?.lethal?lE(C.age/.2):C?tE(aE*lE(C.age/.29)):0,A=C?.lethal?cE((C.age-.07)/.22)**2:0,j=.125*k+.4*A;if(C?l.rotation.set(j*C.dz,u,-j*C.dx,`XZY`):l.rotation.set(0,u,0),l.material.emissive.setHex(y?0xffe4b0:T?0xff5729:f?0:14963),l.material.emissiveIntensity=y?y*6:T?.136:.18,r.frozen&&!y&&(l.material.emissive.setHex(2137087),l.material.emissiveIntensity=.53),f){let e=O*(c===`wolf`?.15:c===`spider`?.139:0),t=O*(c===`worm`?.21:.35)-(C?0:y*.32);l.position.set(-tE(u)*t,e,-nE(u)*t),f(S,b+_,v,T),m.rotation.y=u,m.scale.set(c===`spider`?1.36:.85,1,1.62),m.material.opacity=.92-e}else{let t=.5+.5*tE(_+b),n=1-.057*nE(_+b)+.08*v*(t-.5)-.33*cE(D*3)*(1-cE((D-.59)*2.8))+.13*O-y*.57,r=(.025+.266*v)*t**2+.415*O;l.position.set(-tE(u)*O*.42,r,-nE(u)*O*.42),l.scale.set(1.43-n*.43,n,1.43-n*.43),d.scale.y=.09+.91*cE(138*(1+tE(e*1.87+_))),d.material.color.setRGB(T?4:1,T?.15:1.14,T?.057:1.16),m.scale.setScalar(1+r*.25),m.material.opacity=1-.88*r}C&&(l.position.x+=C.dx*(.11*k+.22*A),l.position.z+=C.dz*(.11*k+.22*A),l.position.y-=A*1.25,m.material.opacity*=1-A),h.visible=g.visible=w>0&&T>0&&T<.64,h.rotation.y=-T*1.6,h.material.opacity=rE(1,.62+D*.61)*cE((.64-T)*8.4),g.scale.setScalar(2.1*cE(D)),x<.52&&T>=.52&&(p(t.burst,i,o,.27,2.1,0xff4a27),a.spray(i,.32,o,8,[gE,pE],3.2,.044,.34,3.2)),x=T},hit(e){C=e,y=e?.12:.19},dispose(){s.removeFromParent(),l.skeleton?.dispose(),s.traverse(e=>e.material?.dispose())}}}function f(t,n,r,i,a,o,l=hE){s.length>=96&&c.push(s.shift().mesh);let d=c.pop()||u(e,t);return d.geometry=t,d.visible=!0,d.position.set(n,r,i),d.rotation.set(0,0,0,`YXZ`),d.scale.setScalar(1),d.material.opacity=1,d.material.color.setHex(l),s.push({mesh:d,duration:a,animate:o,time:0}),d}function p(e,t,n,r,i,a){f(e,t,.066,n,r,(e,t)=>{let n=i*(.08+.92*lE(t));e.scale.set(n,1-t,n),e.material.opacity=1-t*t},a)}function m(e,n){f(t.emblem,e,.072,n,.89,(e,t)=>{let n=.85+.15*lE(t*3);e.scale.set(6*n,1,6*n),e.rotation.y=.48*t,e.material.opacity=cE(t*8)*(1-cE((t-.45)*1.82))}),p(t.wave,e,n,.58,6),p(t.burst,e,n,.75,5.32),a.spray(e,.66,n,45,[dE,uE,mE],7,.052,.61,5);for(let t=0;t<72;t++){let r=t*sE/72,i=2.1+oE()*3.82;a.add(e+i*tE(r),.09,n+i*nE(r),tE(r)*.29,2+oE()*2,nE(r)*.29,oE()*.061+.023,2+t%4,t%3?uE:mE,.45+oE()*.35,4,i*.045)}}let h=new q,g=new q(0,1,0);function _(e,n,r,i,o,s=1.28,c=0){let[l,u]=_E[e],d=e===`bow`,p=i-n,m=o-r,_=.75-s,v=rE(.265,.094+Math.hypot(p,m)*.019),y=s>2?0:d?.49:.24;f(d?t.arrow:t.lance,n,s,r,v+c,(e,t)=>{let i=cE((t*(v+c)-c)/v);e.visible=i>0,e.visible&&(e.position.set(n+p*i,s+_*i+4*i*(1-i)*y,r+m*i),e.quaternion.setFromUnitVectors(g,h.set(p,_+4*(1-2*i)*y,m).normalize()),e.material.opacity=cE((1-i)*7))},d?hE:l);for(let e=0;e<12;e++){let t=e/12;a.add(n+p*t,s+_*t+4*t*(1-t)*y,r+m*t,.2*(oE()-.5),.14,.2*(oE()-.5),d?.018:.046,1.4,e%3?l:u,.15,2,c+v*t)}}function v({spec:e,kind:n,x:r,z:i,tx:o=r,tz:s=i,radius:c}){if(!Object.hasOwn(_E,e))return;if(n===`slash`){e!==`dagger`&&e!==`tank`&&_(e,r,i,o,s);return}let[l,u]=_E[e],d=c||hb[e].radius;if(p(t.edge,o,s,.66,d,l),p(t.edge,o,s,.49,d*.9,u),e===`heal`)f(t.halo,o,.101,s,1.22,(e,t)=>{let n=1.65+lE(t);e.rotation.y=t*3,e.scale.set(n,2.23+tE(t*aE*6)*.37,n),e.material.opacity=cE((1-t)*5)},l);else if(e===`ice`)f(t.shards,o,.032,s,1.23,(e,t)=>{e.scale.set(d,lE(t*3.4)*(1-t**6),d),e.material.opacity=cE(3-3*t)});else if(e===`storm`)f(t.lightning,o,.07,s,.42,(e,t)=>{e.rotation.y=Math.floor(t*4)*.72,e.scale.set(d,1,d),e.material.opacity=(.8+.2*nE(t*aE*6))*(1-t**3)},u);else if(e===`bow`)for(let t=0;t<10;t++){let n=t*2.39996,r=d*(.1+.8*t/10),i=o+r*tE(n),a=s+r*nE(n);_(e,i+.96,a+.94,i,a,4.45,.029*t)}else if(e===`dagger`)for(let e of[-1,1])f(t.blades,o,.84,s,.425,(t,n)=>{t.rotation.set(.11*e,e*n*3,.23*e);let r=d*(.4+.6*lE(n*2));t.scale.set(r,1,r),t.material.opacity=1-n*n},e>0?u:l);let m=e===`fire`,h=m?95:40;for(let e=0;e<h;e++){let t=e*2.39996,n=d*(.14+.8*oE()),r=tE(t),i=nE(t);a.add(o+r*n,.071,s+i*n,m?1.49*i:.07*r,(m?3.68:2.21)*(.57+.8*oE()),m?-1.49*r:.07*i,(m?.131:.054)*(.4+oE()),m?4.4:2.65,e%3?l:u,.46+oE()*.22,m?4.7:3,.24*n/d)}}let y=[],b=0;function x(n,r){if(!n.hp||!n.guard&&!n.frozen)return;let i=n.frozen,a=y[b]??(y[b]=u(e,t.halo));b++,a.visible=!0,a.geometry=i?t.shards:t.halo,a.position.set(n.x,.085,n.z),a.material.color.setHex(i?hE:_E.tank[0]),a.rotation.y=i?0:r*2,a.scale.set(.84,i?.66:2.3+.31*tE(r*5),.84)}return{update:function(e,t,n,r=[]){i.value=e,b=0;for(let t of r)x(t,e);for(let r of n){x(r,e);let n=o.get(r.id);n?.kind!==(r.kind||`slime`)&&(n?.dispose(),o.set(r.id,n=d(r))),n.update(e,t,r)}for(let e=b;e<y.length;e++)y[e].visible=!1;if(o.size>n.length)for(let[e,t]of o)n.some(t=>t.id===e)||(t.dispose(),o.delete(e));for(let e=s.length-1;e>=0;e--){let n=s[e];n.time+=t,n.time>=n.duration?(n.mesh.visible=!1,c.push(n.mesh),s.splice(e,1)):n.animate(n.mesh,n.time/n.duration)}a.update(t)},event:function(e,n=[]){let{type:r,x:i,z:s,id:c,target:u}=e;if(r===`cast`&&v(e),r===`heal`&&(p(t.halo,i,s,.63,.81,_E.heal[0]),a.spray(i,.64,s,17,_E.heal,1.94,.047,.67,2.1)),(r===`nova`||r===`revive`)&&m(i,s),r===`damage`){let t=u===`mob`;if(t){let t=o.get(c),r=n.find(t=>t.id===e.source);if(r?.spec===`tank`){let n=l(t?.kind,e,r);t?.hit(n);return}t?.hit()}a.spray(i,t?.62:1,s,17,t?[hE,mE,pE]:[gE,pE],4.4,.046,.29,4.1)}r===`kill`&&(p(t.burst,i,s,.43,1.48,dE),a.spray(i,.56,s,32,[uE,dE,fE,6002687],3.4,.117,.67,1.72),a.spray(i,.63,s,14,[pE,mE],2.46,.041,.78,2.61))},slash:function(e,n,r=0){f(t.blade,e,.96,n,.37,(e,t)=>{e.rotation.set(.066,r,.27,`YXZ`),e.rotateY(-.14-.83*lE(t));let n=.54+.51*lE(t);e.scale.set(n,1,n),e.material.opacity=rE(1,t*8)*(1-cE((t-.43)*1.75))});for(let t=0;t<16;t++){let i=1.7-r-3.73*t/16;a.add(e+2*tE(i),.75+oE()*.42,n-2*nE(i),-2.4*nE(i),oE()*1.6,-2.4*tE(i),.014+oE()*.024,3,t%3?mE:uE,.18+.14*oE(),3,t*.01)}},dodge:function(e,n,r=0){for(let i=0;i<2;i++)f(t.dash,e,.88,n,.32,(t,a)=>{let o=2.5*a+i*.56;t.position.set(e-tE(r)*o,.87,n-nE(r)*o),t.rotation.set(aE*.5,r,a*1.62+i*1.8),t.scale.setScalar(.53+.42*a+i*.13),t.material.opacity=1-a});for(let t=0;t<22;t++){let i=3*oE(),o=oE()-.5;a.add(e-i*tE(r)+o*nE(r),oE()*1.37+.09,n-i*nE(r)-o*tE(r),4*tE(r),.65,4*nE(r),.023,11,t%5?uE:mE,.27,1.2,i*.061)}}}}var{sin:TE,cos:EE,abs:eD,PI:tD,max:nD}=Math,rD=0xc19556,iD=8806460,aD=5255977,oD=3416859,sD=0xd6c5a1,cD=3428441,lD=function(){let e=19,n=()=>(e=1664525*e+0x3c6ef35f>>>0)/4294967296-.5,r=new Uint8Array(262144),i=Array.from({length:256},()=>n());for(let e=0;e<65536;e++){let t=e%256,a=e/256|0,o=196+34*n()+21*i[t]+16*i[a]+9*TE(t*.123+a*.049)+25*TE(t*tD*.5)*EE(a*tD*.5)+8*TE(.074*t)*EE(.025*a);r.set([o,o,o,255],e*4)}let a=new Tc(r,256,256);return a.generateMipmaps=!0,a.wrapS=a.wrapT=t,a.magFilter=s,a.minFilter=l,a.needsUpdate=!0,a}(),uD=new bp({vertexColors:!0,roughness:.81,map:lD,bumpMap:lD,bumpScale:.045,side:2}),dD=class{pos=[];colors=[];uv=[];index=[];tone=new J;fabric(e,t,n){let r=this.pos.length/3;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){let[o,s,c,l,u=1]=n(a/e,i/t,a,i);if(this.pos.push(o,s,c),this.uv.push((o+.56*c)*4.3,(s-.47*c)*4.3),this.colors.push(...this.tone.setHex(l).multiplyScalar(u).toArray()),!a||!i)continue;let d=r+i*(e+1)+a;this.index.push(d-e-2,d-e-1,d,d-e-2,d,d-1)}}gather(e,t=()=>0,n=-tD,r=tD,i=0,a=36){this.fabric(a,e.length-1,(a,o,s,c)=>{let[l,u,d,f,p,m=0]=e[c],h=n+(r-n)*a,g=TE(h*18+o*.55)+.36*EE(h*36-o),_=i*g;return[m+TE(h)*(u+_),l+t(h,o),f+EE(h)*(d+_),p,1+.13*g*(i>0?1:.13)]})}stud(e,t,n,r,i,a,o){this.fabric(10,7,(s,c)=>{let l=s*2*tD,u=(c-.5)*tD;return[e+r*TE(l)*EE(u),t+i*TE(u),n+a*EE(l)*EE(u),o,.8+.5*c]})}bind(e,t){let n=new xo;n.setAttribute(`position`,new Y(this.pos,3)),n.setAttribute(`color`,new Y(this.colors,3)),n.setAttribute(`uv`,new Y(this.uv,2)),n.setIndex(this.index),n.computeVertexNormals();let r=new dc(n,uD);r.castShadow=r.receiveShadow=!0,e.add(r),e.getObjectByName(t).attach(r)}};function fD(e,t){let n=new dD,r=t===3;if(r||t===0){let e=r?sD:0xbca17f,t=r?9064771:7424054,i=r?.52:.606,a=r?.89:.82;n.gather([[i,.25,.203,.048,e],[i+.008,.25,.203,.048,t],[i+.013,.25,.203,.048,e],[i+.026,.25,.203,.048,e],[i+.029,.25,.203,.048,t],[i+.034,.25,.203,.048,e],[.71,.223,.191,.044,e],[.81,.205,.175,.045,e],[.88,.19,.149,.035,e],[.932,.168,.119,.049,e],[.964,.145,.103,.05,e],[1.003,.128,.089,.05,e]],(e,t)=>(1-t)*(.018*TE(2*e)+.026*e*e),-a,a,.0042,40),n.gather([[.946,.167,.122,.053,oD],[.958,.166,.122,.053,aD],[.966,.16,.12,.052,iD],[.973,.15,.116,.054,aD],[1.009,.135,.108,.06,aD],[1.015,.135,.108,.06,iD],[1.019,.135,.108,.06,aD],[1.026,.128,.104,.06,oD]],e=>.005*EE(3*e)),n.stud(.027,.994,.166,.027,.021,.008,iD),n.stud(.027,.994,.172,.021,.016,.005,rD),n.stud(.027,.994,.176,.015,.011,.004,aD)}else{n.gather([[.975,.179,.144,.025,oD],[.984,.185,.148,.024,iD],[.989,.185,.148,.024,oD],[1.004,.184,.148,.025,aD],[1.031,.18,.146,.026,aD],[1.035,.179,.146,.026,iD],[1.042,.177,.144,.027,aD],[1.046,.165,.125,.025,oD]],e=>.019*TE(e));for(let e=-4;e<=4;e++){let t=e*.25;n.stud(.185*TE(t),1.012+.019*TE(t),.026+.148*EE(t),.005,.005,.005,rD)}for(let e of[-1,1])n.stud(.039*e,1.013,.175,.005,.029,.007,rD),n.stud(0,1.013+.026*e,.177,.04,.005,.006,rD);n.stud(.019,1.014,.18,.025,.005,.006,iD),n.gather([[.797,.058,.021,.126,oD,-.136],[.811,.078,.047,.126,aD,-.132],[.895,.084,.045,.127,aD,-.131],[.898,.086,.049,.127,iD,-.131],[.904,.087,.049,.127,oD,-.131],[.953,.079,.048,.128,6702130,-.127],[.968,.075,.025,.129,aD,-.123],[.979,.059,.017,.129,oD,-.122],[1.01,.04,.015,.114,aD,-.119]],(e,t)=>-.027*EE(e)*(1-t)+.013*TE(e),-tD,tD,4e-4,20),n.stud(-.126,.893,.177,.011,.011,.005,rD)}n.bind(e,`spine_01`)}function pD(e,t){let n=new dD;if(t===0||t===3){let e=t===0?3689800:6501418;n.gather([[1.233,.218,.156,.013,e],[1.238,.221,.159,.013,sD],[1.244,.221,.159,.013,e],[1.254,.22,.156,.013,e],[1.26,.219,.154,.013,sD],[1.264,.219,.154,.013,e],[1.293,.21,.143,.012,e],[1.333,.18,.116,.004,e],[1.353,.124,.092,.008,e],[1.358,.086,.085,.011,sD],[1.358,.074,.082,.012,e],[1.332,.06,.066,.012,e]],(e,t)=>-.094*(1-t)*nD(EE(e),0)**4+.007*TE(e*2),-tD,tD,.0036,64),n.stud(0,1.207,.168,.022,.025,.009,rD),n.stud(0,1.207,.176,.014,.017,.006,t===0?9650998:cD)}else{let e=t===2,r=e?4147520:5322803,i=e?6772804:7359031;n.gather([[1.253,.282,.168,.018,oD],[1.255,.286,.174,.018,iD],[1.261,.286,.174,.018,rD],[1.265,.286,.174,.018,i],[1.285,.285,.173,.018,r],[1.293,.284,.172,.018,iD],[1.298,.284,.172,.018,rD],[1.304,.284,.172,.018,r],[1.371,.272,.162,.013,r],[1.432,.24,.143,.009,r],[1.471,.18,.119,.009,r],[1.485,.135,.105,.013,i],[1.483,.136,.1,.013,r],[1.502,.122,.096,.014,i],[1.511,.103,.093,.016,r],[1.512,.087,.082,.018,r],[1.479,.068,.072,.02,oD]],(e,t)=>-(1-t)*(.036*EE(2*e)+.015*TE(e)+.02*nD(EE(e),0)**8),-tD,tD,.005,72),n.stud(-.057,1.365,.178,.031,.031,.012,iD),n.stud(-.057,1.365,.184,.026,.026,.011,rD),n.stud(-.057,1.365,.19,.021,.021,.008,e?cD:7480867),n.stud(-.057,1.365,.196,.009,.009,.005,rD)}n.bind(e,`spine_03`)}function mD(e,t){let n=new dD;if(t===0){n.gather([[1.524,.092,.11,.041,6506799],[1.532,.093,.11,.041,4545067]],e=>.011*TE(e*2)-.01*EE(e));for(let e=0;e<20;e++){let t=2*tD*e/20,r=.092*TE(t),i=.041+.109*EE(t),a=1.534+.011*TE(t*2)-.01*EE(t);if(n.stud(r*.955,a-.003,.041+(i-.041)*.946,.014,.007,.013,5465143),e%2&&eD(t-tD)<2.1)continue;let o=[0xd19278,0xffebcf,0xbca9b6][e%3];for(let e=0;e<5;e++){let s=e*2*tD/5+t,c=TE(t),l=EE(t);n.fabric(4,3,(e,t)=>{let n=s+(e-.5)*1.36,u=.001+.014*t,d=u*EE(n),f=u*TE(n),p=.003+.004*t+.002*EE(e*tD*2);return[r+c*p+l*d,a+f,i+l*p-c*d,o,.45+t*.73]})}n.stud(r+.007*TE(t),a,i+.007*EE(t),.005,.005,.005,0xbf8525)}}else if(t===1){let e=3681832;n.gather([[1.66,.078,.099,.048,e],[1.658,.163,.175,.05,oD],[1.66,.165,.18,.05,6508610],[1.662,.165,.178,.05,e],[1.659,.107,.123,.05,e],[1.66,.102,.121,.05,aD],[1.68,.099,.119,.05,6637111],[1.682,.099,.119,.05,iD],[1.684,.098,.116,.05,e],[1.743,.089,.109,.05,e],[1.758,.082,.098,.05,5587512],[1.762,.072,.093,.05,e],[1.749,.044,.064,.05,e],[1.749,0,0,.05,e]],(e,t)=>(1-t)*(.008*TE(e)-.011*EE(2*e)),-tD,tD,8e-4,48),n.stud(-.085,1.668,.126,.018,.014,.012,rD)}else if(t===3)n.gather([[1.532,.09,.109,.042,0xb9a88c],[1.542,.096,.114,.043,sD],[1.558,.096,.112,.043,0xc9b69a],[1.56,.098,.113,.043,0xf3e5c6],[1.58,.104,.111,.038,sD],[1.596,.094,.102,.032,sD],[1.608,.069,.081,.03,sD],[1.616,.032,.044,.028,sD],[1.617,0,0,.028,sD]],(e,t)=>(1-t)*(.012*TE(2*e)+.018*EE(e)),-tD,tD,.002);else return;n.bind(e,`head`)}var hD=[`female`,`dress`,`boots-f`,`braid01`],gD=[{outfit:hD,height:1.02,garment:8270140,hair:6565404,idle:`idle_look`,smile:.006,cheek:-.04,skin:1},{outfit:[`male`,`shirt`,`jeans`,`boots`,`short04`],height:1.02,garment:4347509,hair:0xb3ac9d,idle:`idle`,smile:.004,cheek:.125,skin:.95,beard:.48},{outfit:[`male`,`shirt`,`jeans`,`boots`,`short02`],height:1.06,garment:3294785,hair:3678998,idle:`idle_look`,smile:.001,cheek:-.015,skin:.82,beard:.53},{outfit:hD,height:.993,garment:4349032,hair:3875615,idle:`idle`,smile:.005,cheek:.06,skin:.9}];function _D(e,t){let n=t.outfit[0]===`female`?1.425:1.548,r=(e.geometry=e.geometry.clone()).attributes.position;for(let e=0;e<r.count;e++){let i=r.getX(e),a=r.getY(e),o=r.getZ(e),s=a-n;if(o<.05||Math.abs(s)>.06||Math.abs(i)>.09)continue;let c=Math.exp(-(((s+.007)/.033)**2+((o-.093)/.055)**2)),l=Math.exp(-(((Math.abs(i)-.024)/.014)**2+(s/.017)**2+((o-.14)/.032)**2));r.setXYZ(e,i*(1+c*t.cheek+l*.075),a+t.smile*l,o-l*.0017)}}function vD(e,t){let n=gD[t],r=[];return e.traverse(e=>{if(!e.isSkinnedMesh)return;let i=e.material;(i.name===`Cloth_shirt`||i.name===`Cloth_dress`)&&i.color.setHex(n.garment).multiplyScalar(1.84),i.name===`Cloth_jeans`&&i.color.setHex(t===1?2696746:4470058).multiplyScalar(1.78),i.name.startsWith(`Hair_`)&&i.color.setHex(n.hair).multiplyScalar(2.1),i.name===`Eyebrow`&&i.color.setHex(t===1?9865079:7622456),i.name===`Skin`&&(i.color.multiplyScalar(n.skin),i.userData.beard=n.beard??0,_D(e,n)),e.morphTargetDictionary?.blink!==void 0&&r.push(e)}),function(e,t){mD(e,t),fD(e,t),pD(e,t)}(e,t),r}function yD(e=0){let t=new pi,n=gD[e],r,i=[];return{root:t,update:function(t,n=0){if(!r)return;r.update(n*(.91+e*.037));let a=(t+e*2.2)%(3.55+e*.53),o=Math.max(0,1-Math.abs(a-2.92)*11);for(let e of i)e.morphTargetInfluences[e.morphTargetDictionary.blink]=o},ready:bw(n.outfit,(a,o)=>{i=vD(a,e),a.rotation.y=Math.PI,a.scale.setScalar(n.height),t.add(a),r=new xg(a);let s=o.find(e=>e.name===n.idle)??o[0],c=r.clipAction(s);c.time=s.duration*.23*e,c.play(),r.update(0)})}}var bD=[[0,-14,`worm`],[5,-18,`slime`],[-6,-21,`worm`],[10,-24,`wolf`],[-9,-27,`spider`]],xD=[...bD,...bD.map(([e,t,n])=>[56-e,t,n]),[16,-14,`worm`],[22,-26,`wolf`],[29,-14,`spider`],[35,-24,`wolf`],[41,-15,`worm`]],SD=(e,t,n,r=0)=>Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,CD={worm:`worms`,wolf:`wolves`,spider:`spiders`};function wD(e=()=>{}){let t=[],n=xD.map(([e,t,n],r)=>({id:`m`+r,x:e,z:t,kind:n,yaw:Math.PI,hp:gb[n].hp,maxHp:gb[n].hp,attack:0})),r=new Map,i=n.map(({x:e,z:t})=>({home:{x:e,z:t},contributors:new Set,target:null,ready:0,respawn:0,frozen:0})),a=0;function o(t,n){if(!t.hp||t.frozen)return;let i=SD(n.x,-14,70,t.x),o=SD(n.z,-29.7,16.8,t.z);(_b(o)||i<=14||i>=42)&&(t.x=i,t.z=o),!t.scouted&&yb(t,wb)<4&&(t.scouted=!0,e({type:`scout`,id:t.id})),t.yaw=Number.isFinite(n.yaw)?n.yaw%(2*Math.PI):t.yaw,t.speed=SD(n.speed,0,20),t.attack=SD(n.attack,0,1);let s=SD(n.dodge,0,1),c=r.get(t);s>0&&!t.dodge&&a>=c.roll&&(c.invulnerable=a+.35,c.roll=a+.8),t.dodge=s}function s(t,n,i,o=0){let s=r.get(t);if(!t.hp||!_b(t.z)||!_b(n.z)||a<s.invulnerable||n.race===t.race)return;let c=Math.min(t.hp,Math.round(i*(t.guard?.35:1)));if(t.hp-=c,s.heal=a+5,t.hp)o&&!t.guard&&(t.frozen=!0,t.speed=0,s.frozen=a+o);else if(s.revive=a+3,t.speed=t.dodge=t.attack=0,t.guard=t.frozen=!1,s.guard=s.frozen=0,n.race){let r=Math.floor(t.gold/10);t.gold-=r,n.gold+=r,e({type:`duel`,id:t.id,source:n.id,gold:r})}e({type:`damage`,target:`player`,id:t.id,source:n.id,amount:c,x:t.x,z:t.z,hp:t.hp})}function c(n,r,i,o,s){i.contributors.add(n.id),s&&(i.frozen=a+s);let c=Math.min(r.hp,o);r.hp-=c;let{id:l,x:u,z:d,hp:f,kind:p}=r;if(e({type:`damage`,target:`mob`,id:l,source:n.id,amount:c,x:u,z:d,hp:f}),f)return;i.respawn=a+13,r.attack=0,i.target=null,i.taunt=null;let m=gb[p].gold;for(let e of t)i.contributors.has(e.id)&&(e.kills++,e.gold+=m,CD[p]&&e[CD[p]]++);e({type:`kill`,id:l,x:u,z:d,kind:p,gold:m,contributors:[...i.contributors]}),i.contributors.clear()}function l(e,r,o){let c=i[r],l=gb[e.kind];if(!e.hp){a>=c.respawn&&Object.assign(e,c.home,{hp:e.maxHp,yaw:Math.PI});return}if(e.frozen=a<c.frozen,e.frozen)return;if(e.attack>0){let t=e.attack;e.attack+=o/.85,c.target&&t<.52&&e.attack>=.52&&yb(e,c.target)<=2.1&&s(c.target,e,l.damage),e.attack>=1&&(e.attack=0,c.target=null);return}let u=null,d=6.5;for(let n of t){if(!n.hp||!_b(n.z)||yb(c.home,n)>=12)continue;let t=yb(e,n);if(n.id===c.taunt&&a<c.until){u=n;break}t<d&&(u=n,d=t)}let f=u||c.home,p=yb(e,f);if(p>.01&&(e.yaw=Math.atan2(e.x-f.x,e.z-f.z)),u&&p<1.55&&a>=c.ready){c.target=u,c.ready=a+1.9,e.attack=.001;return}let m=Math.min(o*l.speed,Math.max(0,p-(u?1.15:0)));p>0&&(e.x+=(f.x-e.x)*m/p,e.z+=(f.z-e.z)*m/p);for(let t of n){let n=yb(e,t);if(!t.hp||n>=1.15||!n)continue;let r=(1.15-n)*Math.min(o*5,.5)/n;e.x+=(e.x-t.x)*r,e.z+=(e.z-t.z)*r}e.x=SD(e.x,-13.5,69.5),e.z=SD(e.z,-29.5,-10)}return{players:t,mobs:n,add:function(e,n,i={}){let a=bb(i),s=vb(a.race),c=hb[a.spec].hp,l={id:e,name:n,...a,...s,maxHp:c,hp:c,...Sb(i.save||{}),frozen:!1,guard:!1};if(r.set(l,{slash:0,nova:0,invulnerable:0,roll:0,heal:0,revive:0,frozen:0,guard:0}),o(l,i),yb(l,s)<.5){for(let e of[0,1.5,-1.5,3,-3])if(t.every(t=>yb(t,{x:e+s.x,z:l.z})>1)){l.x=e+s.x;break}}return t.push(l),l},remove:function(e){if(r.delete(e)){t.splice(t.indexOf(e),1);for(let t of i)t.contributors.delete(e.id),t.target===e&&(t.target=null)}},move:o,hit:function(o,l){if(!o.hp||o.frozen||l!==`slash`&&l!==`nova`)return!1;let u=r.get(o),d=hb[o.spec],f=l===`nova`;if(a+1e-6<u[l])return!1;let p=d.range>4,m=Eb(o,t,n,d.range);if(p&&!m&&!(f&&o.spec===`heal`))return!1;let h=f&&(!p||o.spec===`heal`)?o:m||o,g=f?d.radius:d.range;if(u[l]=a+(f?d.cd:d.rate),(f||p)&&e({type:`cast`,id:o.id,spec:o.spec,kind:l,x:o.x,z:o.z,tx:h.x,tz:h.z,radius:g}),f&&o.spec===`heal`){for(let r of t){if(!r.hp||r.race!==o.race||yb(o,r)>g||r.hp===r.maxHp)continue;let t=Math.min(d.power,r.maxHp-r.hp);r.hp+=t,e({type:`heal`,id:r.id,source:o.id,amount:t,x:r.x,z:r.z}),i.forEach((e,t)=>{e.contributors.has(r.id)&&yb(o,n[t])<=15&&e.contributors.add(o.id)})}return!0}if(f&&o.spec===`tank`&&(u.guard=a+3,o.guard=!0),f&&o.spec===`dagger`&&(u.invulnerable=a+.55),!_b(o.z))return!0;let _=f?o.spec===`ice`?1.6:o.spec===`storm`?.65:0:0,v=f?d.power:d.damage,y=e=>e.hp&&(f?yb(e,h)<=g:e===m);for(let e of t)e.race!==o.race&&y(e)&&s(e,o,v,_);return n.forEach((e,t)=>{if(!y(e))return;let n=i[t];f&&o.spec===`tank`&&(n.taunt=o.id,n.until=a+3),c(o,e,n,v,_)}),!0},claim:function(t,n){if(!Number.isInteger(n)||n<0||n>=4||!t.hp)return!1;let r=Tb(t)[n];return r.done||!r.ready||yb(t,r)>2.65?!1:(t.claims|=1<<n,t.gold+=r.reward,e({type:`reward`,id:t.id,i:n,amount:r.reward}),!0)},tick:function(i){a+=i;for(let n of t){let t=r.get(n);!n.hp&&a>=t.revive?(Object.assign(n,vb(n.race),{hp:n.maxHp}),Object.assign(t,{slash:0,nova:0,roll:0,invulnerable:0}),e({type:`revive`,id:n.id,x:n.x,z:n.z})):n.hp&&n.hp<n.maxHp&&a>=t.heal&&(n.hp=Math.min(n.maxHp,n.hp+4),t.heal=a+.5),n.guard=a<t.guard,n.frozen=a<t.frozen}n.forEach((e,t)=>l(e,t,i))},checkpoint:function(){return{now:a,players:t,mobs:n,timers:t.map(e=>r.get(e)),ai:i.map(e=>({...e,contributors:[...e.contributors],target:e.target?.id}))}},restore:function(e){a=e.now,t.splice(0,t.length,...e.players),n.splice(0,n.length,...e.mobs),r.clear(),t.forEach((t,n)=>r.set(t,e.timers[n])),e.ai.forEach((e,n)=>Object.assign(i[n],e,{contributors:new Set(e.contributors),target:t.find(t=>t.id===e.target)??null}))}}}var TD=`https://windbell-world-cs1086.turfyalpaca256.chatgpt.site/world`;function ED(e,t,n,r){let i=!1,a,o,s=0,c=0,l=0,u=!1,d,f,p,m=new Map,h=new Map,g=[],_=0,v=0,y=``,b=new AbortController,x={...e};delete x.name,delete x.type;let S=e=>fetch(TD,{method:`POST`,body:JSON.stringify({type:`leave`,token:e}),credentials:`omit`,keepalive:!0}).catch(()=>{});function C(e){try{p=new WebSocket(`wss://itty.ws/c/windbell-`+e+`?announce=true`),p.onmessage=e=>{if(i||typeof e.data!=`string`||e.data.length>600)return;let t;try{t=JSON.parse(e.data)}catch{return}if(t?.type===`join`&&t.self){o=t.uid;return}let r=m.get(t?.uid),a=t?.message;if(!r||!Array.isArray(a)||a.length!==6||!a.every(Number.isFinite))return;let[s,c,l,u,d,f]=a;if(s<-14||s>70||c<-29.7||c>16.8||Math.abs(l)>6.29||u<0||u>20||d<0||d>1||f<0||f>1)return;let p={x:s,z:c,yaw:l,speed:u,attack:d,dodge:f};h.set(r,{time:performance.now(),pose:p}),n(r,p)},p.onclose=()=>{o=void 0,h.clear()}}catch{}}function w(e){if(!o||p?.readyState!==1||p.bufferedAmount>2048||m.size<2)return;let t=performance.now();if(t-v<60)return;let n=JSON.stringify([e.x,e.z,e.yaw%(Math.PI*2),e.speed,e.attack,e.dodge].map(e=>Math.round(e*1e3)/1e3));y===n&&t-v<650||(p.send(n),y=n,v=t)}function T(e){i||u||(clearTimeout(f),f=setTimeout(E,e))}async function E(){if(u||i)return;u=!0;let n=performance.now();d??=a?{...x,type:`step`,uid:o,token:a,ack:s,seq:++c,actions:g.slice(0,3)}:e;let l=120;try{let e=await fetch(TD,{method:`POST`,credentials:`omit`,body:JSON.stringify(d),signal:b.signal});if(!e.ok){if([400,401,403,429].includes(e.status))return r();throw Error(`Retry world sync`)}let o=await e.json();if(i){o.token&&S(o.token);return}o.token&&(a=o.token,C(o.channel)),_=0,s=o.serial,d.actions&&g.splice(0,d.actions.length),d=null,m=new Map(o.roster.filter(([e])=>e));for(let[e,t]of h){let n=o.players.find(t=>t.id===e);!n?.hp||performance.now()-t.time>850?h.delete(e):Object.assign(n,t.pose)}t(o);let c=x.z>-5&&!x.speed&&!g.length?o.players.length===1?850:390:155;l=Math.max(12,c-(performance.now()-n))}catch{if(!i&&++_>5)return r();l=80+Math.random()*130}finally{u=!1,T(l)}}function D(){i||(i=!0,clearTimeout(f),b.abort(),p?.close(),a&&S(a),window.removeEventListener(`pagehide`,D))}return window.addEventListener(`pagehide`,D),E(),{close:D,position(e){i||(e.speed&&!x.speed&&T(10),x=e,w(e))},hit(e){return i||g.length>=3?!1:(g.push({kind:e,n:++l}),T(0),!0)}}}var eO=({x:e,z:t,yaw:n,attack:r,dodge:i,speed:a})=>({x:e,z:t,yaw:n,attack:r,dodge:i,speed:a});function tO(e=0){let t={online:!1,connecting:!1,tick:function(e,r){if(t.connecting)return;if(!t.online){n.move(i,r),e>0&&a?.(e),n.tick(e);return}if(performance.now()-u>1e4)return _(!0);o.hp&&!o.frozen&&Object.assign(o,eO(r)),d-=e,c?c.position(eO(o)):d<=0&&s.readyState===WebSocket.OPEN&&(s.send(JSON.stringify({type:`move`,...eO(o)})),d=.05);let l=1-Math.exp(-(c?10:22)*e);for(let[e,t]of f){e.x+=(t.x-e.x)*l,e.z+=(t.z-e.z)*l;let n=t.yaw-e.yaw;e.yaw+=Math.atan2(Math.sin(n),Math.cos(n))*l}},hit:p,claim:function(e){return p(`quest`+e)},connect:g,disconnect:_,changeRace:function(e){if(t.connecting||!o.hp||e===o.race||e!==`el`&&e!==`kas`)return!1;let{online:r}=t,s=o.name;r&&_(!1,!0);let{id:c,name:l,hp:u}=i,d={...bb(i),race:e,save:Sb(i)};return n.remove(i),i=n.add(c,l,d),i.hp=u,o=i,a&&=(n.remove(n.players.find(e=>e.bot)),nO(n,i)),r&&g(s),!0},onEvent(){}},n=wD(e=>t.onEvent(e)),r=typeof e==`number`?{kills:e}:e,i=n.add(`solo`,r.name||`旅人`,{...bb(r),save:Sb(r)}),a=typeof e==`object`?nO(n,i):null,o=i,s,c,l,u,d=0,f=new Map;Object.assign(t,{id:i.id,players:n.players,mobs:n.mobs});function p(e){return t.connecting||!o.hp?!1:t.online?c?c.hit(e):s.readyState===WebSocket.OPEN&&(s.send(JSON.stringify({type:`hit`,kind:e,...eO(o)})),!0):e.startsWith(`quest`)?n.claim(i,Number(e.slice(5))):n.hit(i,e)}function m(e,n){return n.map(n=>{let r=e.find(e=>e.id===n.id);if(!n.hp||!r?.hp||n.id===t.id||Math.hypot(n.x-r.x,n.z-r.z)>4)return n;let i={...n,x:r.x,z:r.z,yaw:r.yaw};return f.set(i,n),i})}function h(e){u=performance.now();let n=t.connecting;if(n){if(clearTimeout(l),!e.players.some(t=>t.id===e.id&&t.race===i.race))return _(!0);t.id=e.id,t.connecting=!1,t.online=!0}f.clear(),t.mobs=n?e.mobs:m(t.mobs,e.mobs),t.players=m(t.players,e.players);let r=t.players.find(e=>e.id===t.id),a=e.events.some(e=>e.type===`revive`&&e.id===t.id);!n&&r.hp&&o.hp&&!r.frozen&&!o.frozen&&!a&&Object.assign(r,eO(o)),o=r,n&&t.onEvent({type:`connected`,x:o.x,z:o.z});for(let n of e.events)t.onEvent(n)}function g(e){if(s||c||!i.hp)return;let n={type:`join`,name:e,...eO(i),...bb(i),save:Sb(i)};t.connecting=!0;try{{let e=ED(n,t=>{c===e&&h(t)},(n,r)=>{if(c!==e)return;let i=t.players.find(e=>e.id===n&&e.id!==t.id);if(!i?.hp)return;let{speed:a,attack:o,dodge:s}=r;Object.assign(i,{speed:a,attack:o,dodge:s}),f.set(i,r)},()=>{c===e&&_(!0)});c=e,l=setTimeout(()=>_(!0),12e3)}}catch{_(!0)}}function _(e=!1,r=!1){if(!t.online&&!t.connecting)return;clearTimeout(l);let a=s;s=null,c?.close(),c=null,a?.close(),f.clear();let u=t.online&&!o.hp;t.online&&(Object.assign(i,Sb(o),u?vb(i.race):eO(o),{hp:o.hp||i.maxHp}),o=i),Object.assign(t,{id:i.id,players:n.players,mobs:n.mobs,online:!1,connecting:!1}),u&&t.onEvent({type:`revive`,id:i.id,x:i.x,z:i.z}),r||t.onEvent({type:e===!0?`error`:`disconnected`})}return t}function nO(e,t){let n=t.race===`el`,r=e.add(`scout`,n?`斥候・札克`:`斥候・里昂`,{x:n?31:25,z:-19,race:n?`kas`:`el`,job:`warrior`,spec:`tank`});r.bot=!0;let i=0,a=0,o=0;return s=>{if(i+=s,!r.hp||r.frozen)return;let c=!_b(r.z),l=!c&&t.hp&&_b(t.z)&&yb(t,r)<8&&Math.abs(t.x-28)<17,u=c?{x:n?56:0,z:-15}:l?t:{x:28+Math.sin(i*.24)*7,z:-20},d=yb(u,r),f=d>(l?2:1)?l?3.6:2.6:0,p=Math.atan2(r.x-u.x,r.z-u.z),m=l&&d<2.4;o-=s,m?o<=0&&(a+=s):a=0,e.move(r,{x:r.x-Math.sin(p)*f*s,z:r.z-Math.cos(p)*f*s,yaw:p,speed:f,attack:a/.5}),a>.37&&(e.hit(r,`slash`),a=0,o=1.6)}}var rO=[[50,57,62,66,69,76],[47,54,59,62,69,74],[43,50,59,62,69,71],[45,52,57,62,64,73],[42,49,57,62,66,69],[43,50,55,59,62,74],[45,52,57,61,64,71],[38,50,57,62,66,69]],iO=[[1,2,3,4,5,-1,3,2],[1,-1,4,3,5,4,-1,2],[1,3,4,-1,5,4,2,-1],[1,2,3,4,5,-1,-1,-1]],aO=e=>440*2**((e-69)/12),oO=(e,t)=>e+Math.random()*(t-e);function sO(){let e,t,n,r,i,a=!1,o=0,s=0,c=0,l=new Map;function u(){e=new AudioContext,t=e.createGain(),t.gain.value=0,t.connect(e.destination),n=e.createGain(),n.connect(t);let i=e.createConvolver(),a=e.createBuffer(2,Math.floor(e.sampleRate*1.65),e.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=oO(-1,1)*(1-e/t.length)**3}i.buffer=a;let o=e.createGain();o.gain.value=.21,n.connect(i).connect(o).connect(t),r=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let s=r.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=oO(-1,1);let c=e.createBufferSource();c.buffer=r,c.loop=!0;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=510,l.Q.value=.65;let u=e.createGain();u.gain.value=.075;let d=e.createOscillator();d.frequency.value=.086;let f=e.createGain();f.gain.value=230,d.connect(f).connect(l.frequency),c.connect(l).connect(u).connect(t),c.start(),d.start()}function d(t,r,i,a){let o=e.createGain();return o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+a),o.gain.exponentialRampToValueAtTime(1e-5,t+r),o.connect(n),o}function f(t,n,r,i,a=n,o=.012,s=`sine`){let c=e.createOscillator();c.type=s,c.frequency.setValueAtTime(n,t),a!==n&&c.frequency.exponentialRampToValueAtTime(a,t+r),c.connect(d(t,r,i,o)),c.start(t),c.stop(t+r)}function p(t,n,i,a,o,s=.008){let c=e.createBufferSource();c.buffer=r;let l=e.createBiquadFilter();l.type=`bandpass`,l.Q.value=1.15,l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(i,t+a),c.connect(l).connect(d(t,a,o,s)),c.start(t,oO(0,1.5),a)}function m(e,t,n){let r=aO(t);f(e,r,2.65,n),f(e,r*2.002,1.05,n*.32,r*2,.006),f(e,r*3.01,.32,n*.09)}function h(e){for(s<e&&(s=e+.02);s<e+.18;){let e=Math.floor(o/8),t=rO[e%rO.length],n=o%8,r=iO[e%iO.length][n];n===0&&(f(s,aO(t[0]),4.8,.072,aO(t[0]),.45,`triangle`),f(s,aO(t[2])*.999,4.3,.026,aO(t[2]),.7)),r>=0&&m(s,t[r],r===5?.046:.032),s+=60/144,o++}if(e>=c){let t=oO(1490,2270);f(e,t,.17,.011,t*1.55,.045),f(e+.16,t*1.34,.18,.009,t*.91,.035),Math.random()<.45&&f(e+.39,t,.15,.006,t*1.4,.035),c=e+oO(6,15)}}return{enable:function(){return a||typeof AudioContext>`u`||(e||u(),clearTimeout(i),a=!0,e.resume().catch(()=>{a=!1}),t.gain.setTargetAtTime(.6,e.currentTime,.075),c=e.currentTime+oO(2,5),h(e.currentTime)),a},disable:function(){a&&(a=!1,t.gain.setTargetAtTime(0,e.currentTime,.02),i=setTimeout(()=>e.suspend(),140))},play:function(t){if(!a)return;let n=e.currentTime;if(!(n-(l.get(t)??-1)<.08))switch(l.set(t,n),t){case`sword`:p(n,380,3700,.17,.42,.074),f(n+.036,167,.13,.12,53,.04);break;case`slash`:p(n,700,6700,.25,.34,.055),f(n+.035,1200,.22,.043,340);break;case`hit`:p(n,1600,180,.145,.46),f(n,165,.19,.22,45,.005),f(n,520,.15,.085,140);break;case`nova`:p(n,380,3800,.94,.35,.18),f(n,225,.85,.19,42,.095);for(let[e,t]of[62,69,74,78,81,86].entries())m(n+e*.047,t,.087);break;case`dodge`:p(n,1700,210,.38,.32,.075);break;case`kill`:case`quest`:(t===`kill`?[74,81]:[62,69,74,78,76,81]).forEach((e,t)=>m(n+t*.135,e,.085));break;case`hurt`:f(n,140,.42,.21,38,.014,`triangle`),p(n,670,110,.25,.43);break;case`click`:f(n,730,.12,.062,935,.004)}},update:function(t,n){if(!a||e.state!==`running`)return;let r=e.currentTime;if(h(r),t){let e=n<-8,t=oO(.87,1.12);f(r,(e?105:155)*t,.1,e?.047:.071,54,.003),p(r,(e?2150:930)*t,e?1e3:240,e?.19:.09,.092)}},get enabled(){return a}}}var cO=class extends oh{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=to.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=to.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=to.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=to.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:ut,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},lO=`
varying vec2 screenUV;
void main(){
  screenUV=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,uO=`
uniform sampler2D depths;
uniform sampler2D radiance;
uniform vec2 clip;
uniform vec2 tangent;
uniform vec2 pixel;
varying vec2 screenUV;
vec3 pointAt(vec2 uv){
  float z=texture2D(depths,uv).r;
  float d=clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
  return vec3((uv*2.-1.)*tangent,-1.)*d;
}
void main(){
  vec2 uv=screenUV;
  vec3 center=pointAt(uv);
  vec3 normal=normalize(cross(dFdx(center),dFdy(center)));
  float sum=0.;
  vec3 glare=vec3(0.);
  float radius=min(.068,.23/max(.2,-center.z));
  vec2 stepDir=vec2(1.,0.);
  mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
  for(int i=0;i<12;i++){
    float k=(float(i)+.7)/12.;
    stepDir=spin*stepDir;
    vec2 ray=stepDir*vec2(tangent.y/tangent.x,1.);
    vec3 delta=pointAt(uv+ray*(radius*k*k+pixel.y*2.))-center;
    float d=length(delta);
    sum+=max(0.,dot(normal,delta)/max(.001,d)-.12)*(1.-smoothstep(.032,.53,d));
    vec3 light=texture2D(radiance,uv+ray*(.029*k*k)).rgb;
    glare+=light*smoothstep(.57,1.22,dot(light,vec3(.27,.62,.11)));
  }
  float ao=clamp(sum*.146,0.,.58)*(1.-smoothstep(14.,45.,-center.z));
  gl_FragColor=vec4(glare/12.,ao);
}`,dO=`
uniform sampler2D radiance;
uniform sampler2D lightBuffer;
uniform sampler2D depths;
uniform vec2 clip;
uniform float focus;
float depthAt(vec2 p){
  float z=texture2D(depths,p).r;
  return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
}
uniform vec2 pixel;
varying vec2 screenUV;
void main(){
  vec2 uv=screenUV;
  vec4 h=texture2D(lightBuffer,uv)*4.;
  vec3 glow=vec3(0.);
  for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 ray=vec2(cos(a),sin(a));
    h+=texture2D(lightBuffer,uv+ray*pixel*2.7);
    glow+=texture2D(lightBuffer,uv+ray*pixel*12.).rgb;
  }
  h/=12.;
  vec3 c=texture2D(radiance,uv).rgb;
  // Gentle luminance sharpening after MSAA resolve, clamped near silhouettes.
  vec3 nearC=texture2D(radiance,uv+vec2(pixel.x,0.)).rgb+texture2D(radiance,uv-vec2(pixel.x,0.)).rgb
            +texture2D(radiance,uv+vec2(0.,pixel.y)).rgb+texture2D(radiance,uv-vec2(0.,pixel.y)).rgb;
  c+=clamp(c-.25*nearC,-.09*c,.12*c)*.64;
  // Only use a shallow depth of field for portraits. Reject samples
  // in front of the focus plane to preserve the silhouette and fine hair.
  if(focus<3.35){
    float z=depthAt(uv);
    float openness=1.-smoothstep(1.05,3.35,focus);
    float blur=smoothstep(.18,.87,1.-focus/z)*openness;
    if(blur>.01){
      vec2 dir=vec2(1.,0.);
      mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
      vec3 sum=c;
      float w=1.;
      for(int i=0;i<24;i++){
        dir=spin*dir;
        vec2 tap=uv+dir*vec2(pixel.x/pixel.y,1.)*.008*blur*sqrt((float(i)+.5)/24.);
        float k=smoothstep(focus+.15,focus+.92,depthAt(tap));
        sum+=texture2D(radiance,tap).rgb*k;
        w+=k;
      }
      c=mix(c,sum/w,min(1.,blur*2.));
      h.a*=1.-blur*.7;
    }
  }
  c*=1.-vec3(.98,.93,.86)*h.a;
  c+=min(vec3(2.),.065*h.rgb+.012*glow);
  // Filmic contrast and luminance-preserving highlight rolloff.
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(l),c,mix(.82,.93,smoothstep(.03,.6,l)));
  c*=mix(vec3(.89,.989,1.11),vec3(1.07,1.,.917),smoothstep(.01,.51,l));
  c=max(vec3(0.),c);
  c=(c*(1.94*c+.212))/(c*(1.72*c+.78)+.265);
  vec2 d=uv-.5;
  c*=1.-.41*dot(d,d);
  c+=vec3(.001,.0025,.004);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function fO(e,t){if(!e.extensions.has(`EXT_color_buffer_float`))return null;let n=new lr(1,1,{type:_,samples:Math.min(4,e.capabilities.maxSamples),depthTexture:new pu(1,1,h)}),r=new lr(1,1,{depthBuffer:!1,type:_}),i=new K,a=new K,o=new K,s={depths:{value:n.depthTexture},radiance:{value:n.texture},focus:{value:5},clip:{value:new K(t.near,t.far)},tangent:{value:a},pixel:{value:i}},c=new vp({uniforms:s,vertexShader:lO,fragmentShader:uO,depthTest:!1,depthWrite:!1}),l=new vp({uniforms:{...s,lightBuffer:{value:r.texture}},vertexShader:lO,fragmentShader:dO,depthTest:!1,depthWrite:!1}),u=new dc(new sp(2,2),c);u.frustumCulled=!1;let d=new Eh(-1,1,1,-1,0,1);return(f,p=5)=>{if(s.focus.value=p,e.getDrawingBufferSize(o),n.width!==o.x||n.height!==o.y){n.setSize(o.x,o.y),r.setSize(Math.ceil(o.x/2),Math.ceil(o.y/2)),i.set(1/o.x,1/o.y);let e=Math.tan(t.fov*Math.PI/360);a.set(e*t.aspect,e)}e.setRenderTarget(n),e.render(f,t),u.material=c,e.setRenderTarget(r),e.render(u,d),u.material=l,e.setRenderTarget(null),e.render(u,d)}}var pO=e=>`<svg viewBox="0 0 90 86" aria-hidden="true" class="seal" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linejoin="round">
  <path d="M45 3 68 15l-1 28Q64 59 45 72 26 59 23 43L22 15Z" fill="#10191e" fill-opacity=".8"/>
  <path d="M45 8 64 18l-1 24Q60 56 45 67 30 56 27 42L26 18Z" opacity=".7"/>
  <g id="wing-${e}"><path d="M22 24Q10 20 3 12q3 17 20 22M22 37Q12 33 7 28q5 13 17 17M24 49l-11-5q7 11 17 14M16 55l17 10"/></g>
  <use href="#wing-${e}" transform="translate(90 0) scale(-1 1)"/>
  ${e===`el`?`<path d="M45 15 50 29 45 39 40 29Z M36 34l9 9 9-9 2 13-7-1-4 14-4-14-7 1Z" fill="currentColor"/><path d="M30 23l5 7 3-8M60 23l-5 7-3-8"/>`:`<path d="M32 30l7 12 6-9 6 9 7-12-2 17-6 6-5 6-5-6-6-6Z" fill="currentColor"/><path d="M31 18q3 20 13 11L39 17l6 6 6-6-5 12q10 9 13-11"/><path d="m40 45 4 2m6-2-4 2" stroke="#13151a" stroke-width="3"/>`}
  <path d="m45 74 3 4-3 4-3-4Z" fill="currentColor"/>
</svg>`;function mO({renderer:e,scene:t,camera:n,world:r,lens:i,resize:a}){let{active:o,slots:s,chooseRace:c}=n8(),l=location.hash===`#characters`,u=c&&!l;if(o&&!l&&!u)return Promise.resolve(o);let d=document.createElement(`main`);d.id=`creation`;let f=e=>d.querySelector(e),p=document.querySelector(`#arrival`);p.hidden=!0,document.body.append(d);let m=[`el`,`kas`].map(e=>{let t=pb[e];return`<button class="banner ${e}" data-race="${e}" aria-label="選擇${t.title}${t.folk}"><span class="oath">
      ${pO(e)}<strong>${t.title}</strong><span class="origin">${t.folk}　·　${t.home}</span>
      <span class="swear"><i></i>選擇${t.title}<i></i></span></span></button>`}).join(``);d.innerHTML=`<section class="sides">
    <header class="brand"><h1>貓哥傳奇</h1><div class="filigree">選擇種族</div>
      ${u?`<p id="legacyChoice">沿用「`+o.name+`」的等級、金幣與任務進度</p>`:``}</header>
    ${m}<div class="boundary"></div>
    ${s.length&&!u?`<button id="archives">已建立的角色</button>`:``}
  </section>
  <section id="forge" hidden>
    <button class="back">${t4(`back`)} 重選種族</button>
    <div class="spin" aria-label="拖曳旋轉角色"><small>${t4(`turn`)} 拖曳旋轉</small></div>
    <div class="choices"><form>
      <div class="filigree" id="ancestry"></div><h2>建立角色</h2>
      <div class="entry"><label for="heroName">角色名稱</label><input id="heroName" required maxlength="12" autocomplete="off"></div>
      <fieldset><legend>性別</legend><div class="pair"><button type="button" data-sex="male">男性</button><button type="button" data-sex="female">女性</button></div></fieldset>
      <fieldset><legend>職業</legend><div class="jobs">${Object.entries(mb).map(([e,t])=>`<button type="button" data-job="${e}">${t4(e)}${t.title}</button>`).join(``)}</div></fieldset>
      <fieldset><legend>專精</legend><div class="pair" id="specs"></div></fieldset>
      <div class="discipline"><strong></strong><p></p></div>
      <button class="enter" type="submit">進入遊戲</button>
    </form></div>
  </section>
  <section id="archivesList" hidden>
    <div><h2>選擇角色</h2>${s.map((e,t)=>`<button data-slot="${t}">${t4(e.job)}<span>${e.name}<small>${pb[e.race].title}　·　${hb[e.spec].title}${mb[e.job].title}</small></span>Lv. ${1+Math.floor(e.kills/3)}</button>`).join(``)}<button class="enter" id="fresh">建立新角色</button></div>
  </section>`;let h,g=0,_=.16,v,y=performance.now(),b=0,x=new tg(0xffe0be,1.32);x.position.set(-3,4,6),t.add(x);let S=bb(),C=f(`#heroName`),w=r=>{for(let e of d.children)e.hidden=e!==f(r);r!==`#forge`&&(g++,h&&=(t.remove(h.root),h.dispose(),null),e.setAnimationLoop(null),n.clearViewOffset(),a())},T=(e,n=!1)=>{v&&=(w(`.sides`),history.replaceState(null,``,location.pathname+location.search),e.stored=n||a8(e,e,void 0,!0),p.hidden=!1,d.remove(),t.remove(x),v(e),null)};f(`#archives`)?.addEventListener(`click`,()=>w(`#archivesList`)),f(`#fresh`).onclick=()=>w(`.sides`);for(let e of d.querySelectorAll(`[data-slot]`))e.onclick=()=>{let t=s[Number(e.dataset.slot)].id,n=n8().slots.find(e=>e.id===t);if(!n)return location.reload();T(n)};s.length&&l&&w(`#archivesList`);function E(a){let o=Math.min((a-y)/1e3,.08);b+=o,y=a;let s=pb[S.race].x,c=f(`.spin`).getBoundingClientRect(),l=innerWidth,u=innerHeight,d=c.left+c.width*.5,p=c.top+c.height*.5;n.fov=35,n.setViewOffset(l,u,l*.5-d,u*.5-p,l,u);let m=1.27/Math.tan(35*Math.PI/360)*Math.max(u/c.height,(S.spec===`bow`?.91:.8)*u/c.width);n.position.set(s+(S.race===`kas`?-.18:0)*m,1.57,10+m),n.lookAt(s,1.015,10),n.updateMatrixWorld(),h&&(h.root.position.set(s,0,10),h.root.rotation.y=Math.PI+_,h.update(b,o,0,0,0,!0)),r.update(b,n,{x:s,z:10}),i?i(t,m):e.render(t,n)}async function D(){let e=++g,{sex:n,job:r,spec:i,race:a}=S,o=hb[i];f(`#ancestry`).textContent=pb[a].title+`　·　`+pb[a].home;for(let[e,t]of Object.entries({sex:n,job:r,spec:i}))for(let n of d.querySelectorAll(`[data-`+e+`]`))n.setAttribute(`aria-pressed`,n.dataset[e]===t);f(`.discipline strong`).textContent=o.special+`　·　`+o.cd+` 秒`,f(`.discipline p`).textContent=o.hint;let s=dT(0,{...S});await s.ready,e===g?(h&&(t.remove(h.root),h.dispose()),h=s,t.add(h.root)):s.dispose()}function O(e){S.job=e;let t=mb[e].specs;S.spec=t[0],f(`#specs`).innerHTML=t.map(e=>`<button type="button" data-spec="${e}">${hb[e].title}</button>`).join(``);for(let e of d.querySelectorAll(`[data-spec]`))e.onclick=()=>{S.spec=e.dataset.spec,D()};D()}for(let e of d.querySelectorAll(`[data-job]`))e.onclick=()=>O(e.dataset.job);for(let e of d.querySelectorAll(`[data-sex]`))e.onclick=()=>{S.sex=e.dataset.sex,D()};for(let t of d.querySelectorAll(`[data-race]`))t.onclick=()=>{if(S.race=t.dataset.race,u){if(!c8(o,S.race)){f(`#legacyChoice`).textContent=`無法更新舊存檔，請重新整理後再試。`;return}return T({...o,race:S.race},!0)}d.dataset.race=S.race,C.value=S.race===`kas`?`卡洛`:`艾洛`,C.setCustomValidity(``),w(`#forge`),O(S.job),e.setAnimationLoop(E)};f(`.back`).onclick=()=>w(`.sides`),C.oninput=()=>C.setCustomValidity(``),C.onfocus=()=>C.select(),f(`form`).onsubmit=e=>{e.preventDefault();let t=r8(C.value);if(!t||t!==C.value.trim())return C.setCustomValidity(`請使用文字、數字、空格、·、- 或底線`),C.reportValidity();let n=Array.from(crypto.getRandomValues(new Uint32Array(4))).join(`-`);T({id:n,name:t,...S,...Sb()})};let k=f(`.spin`),A;return k.onpointerdown=e=>{k.setPointerCapture(e.pointerId),A=e.clientX},k.onpointermove=e=>{k.hasPointerCapture(e.pointerId)&&(_+=(e.clientX-A)*.012,A=e.clientX)},new Promise(e=>{v=e})}(async function(){let e=document.querySelector(`#game`),t=!0,n=new E2({canvas:e,antialias:!0,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new Si,i=new xh(52,1,.065,180),a=fO(n,i);{let e=r;new cO().load(`./art/meadow.hdr`,t=>{t.mapping=303,e.environment=t}),e.environmentRotation.y=.72,e.environmentIntensity=.38}function o(){i.aspect=innerWidth/innerHeight,i.fov=i.aspect<1?65:52,i.updateProjectionMatrix();let e=matchMedia(`(pointer: coarse)`).matches?12e5:245e4;n.setPixelRatio(t?Math.min(devicePixelRatio,1.65,Math.sqrt(e/(innerWidth*innerHeight))):Math.min(1,1280/innerWidth)),n.setSize(innerWidth,innerHeight)}window.addEventListener(`resize`,o),o();let s=lb(r),c=document.querySelector(`#arrival progress`);Em.onProgress=(e,t,n)=>{c.value=Math.max(c.value,.94*t/n)};let l=await mO({renderer:n,scene:r,camera:i,world:s,lens:a,resize:o}),u=hb[l.spec],d=sO(),f=tO(l),p=wE(r),m={...vb(l.race),race:l.race},h=dT(0,l);r.add(h.root),s.actorShadow(h.root);let g=[`el`,`kas`].flatMap(e=>Cb.map((t,n)=>{let i=[1,0,2,3][n],a=t.x+pb[e].x,o=t.z,c=[3.62,1.92,-2.43,2.8][n],l=t[e],u=e===`el`?yD(i):dT(i,{race:e,sex:n%2?`female`:`male`,job:[`warrior`,`priest`,`assassin`,`mage`][n],spec:[`tank`,`heal`,`bow`,`fire`][n]});return u.root.position.set(a,0,o),u.root.rotation.y=c,s.block(a,o,.18,0,0,1.8),s.actorShadow(u.root),r.add(u.root),u.ready.catch(e=>console.warn(`Unable to load resident`,l,e)),{npc:u,x:a,z:o,name:l,race:e,i:n,yaw:c}})),_=0,v=.087,y=4.45,b=0;function x(){let e=nb((-m.z-5)/7,0,1),t=v+.32*e,n=e*Math.min(1.05,i.aspect*.69)+(1-e)*nb((y-3)/1.45,0,1)*.26,r=y+e*(1.08+I(0,3.55-y)),a=new q(m.x+P(_)*n,1.64-.34*e,m.z-N(_)*n),o=new q(N(_)*P(t),N(t),P(_)*P(t));for(let e=.5;e<=r;e+=.16)if(s.blocked(a.x+o.x*e,a.z+o.z*e,a.y+o.y*e,.19)){o.multiplyScalar(Math.max(.44,e-.2)/r);break}return i.position.copy(a).addScaledVector(o,r),i.lookAt(a),i.updateMatrixWorld(),o.length()*r}let S=new Set,C=new Map,w={slash:0,nova:0,dodge:0},T=b8(),E=100,D=!1,O=null,k=null,A=0,j=0,M=performance.now(),{sin:N,cos:P,hypot:F,max:I,atan2:L}=Math,R=()=>f.players.find(e=>e.id===f.id);function z(){a8(l,R())||B.toast(`瀏覽器無法儲存進度`)}let B=d8({session:f,camera:i,p:m,audio:d,trigger:V,home:ee,profile:l,save:z,transfer:function(e){if(f.connecting||!R().hp||e===l.race||!pb[e]||!s8(l,R()))return!1;if(l.race=e,!f.changeRace(e))return location.reload(),!1;ee(),S.clear(),ce(),ie.clear();for(let e of C.values())r.remove(e.root),e.dispose();C.clear(),r.remove(h.root),h.dispose();let t=h=dT(0,l);return s.actorShadow(t.root),document.querySelector(`.portrait`).replaceChildren(),t.ready.then(()=>{h===t&&(t.root.position.set(0,0,0),t.root.rotation.y=0,r.add(t.root),ge())}),!0},light:s.light,quality(e){t=e,n.shadowMap.enabled=e,r.traverse(e=>{e.material&&(e.material.needsUpdate=!0)}),o()}});function ee(){Object.assign(m,vb(l.race),{race:l.race}),_=0,v=.087,y=4.45,A=0,T.reset(),O=k=null}function V(e){if(!(B.active||f.connecting||!R().hp||R().frozen||w[e]>0||A>0)){if(e===`dodge`){if(E<15)return B.toast(`體力不足`);T.reset(),O=k=null,A=.32,w.dodge=.84,E-=15,j=de()??m.yaw,p.dodge(m.x,m.z,j),d.play(e)}else{if(O){(e===`nova`||m.attack>.7)&&(k=e);return}let t=Eb(R(),f.players,f.mobs,u.range);if(u.range>4&&!t&&(e!==`nova`||l.spec!==`heal`)){S.has(`KeyJ`)||B.toast(`射程內沒有目標`);return}let n=e===`slash`?Math.min(.56,u.rate):.64;m.lowTarget=!!t?.kind,O={kind:e,duration:n,elapsed:0,released:!1,aim:t?L(m.x-t.x,m.z-t.z):null}}}}function te(e){if(O){O.elapsed+=e;let{kind:t,elapsed:n,duration:r}=O,i=n/r;!O.whoosh&&l.spec===`tank`&&t===`slash`&&i>=.27&&(O.whoosh=!0,d.play(`sword`)),!O.released&&i>=(l.spec===`bow`?.5:l.spec===`tank`?.47:.44)&&(O.released=!0,f.hit(t)?(w[t]=I(0,(t===`slash`?u.rate:u.cd)-n),t===`slash`&&l.spec===`dagger`&&p.slash(m.x,m.z,m.yaw),O.whoosh||d.play(t)):S.has(`KeyJ`)||B.toast(`未能命中目標`)),i>=1&&(O=null)}if(!O){let e=k;k=null,e&&V(e),!O&&S.has(`KeyJ`)&&V(`slash`)}m.attack=O?O.elapsed/O.duration:0}f.onEvent=e=>{if(e.type===`connected`||e.type===`revive`&&e.id===f.id){if(e.type===`revive`){ee();for(let e in w)w[e]=0;E=100}m.x=e.x,m.z=e.z}e.type===`damage`&&(e.source===f.id&&d.play(`hit`),e.id===f.id&&d.play(`hurt`)),e.type===`kill`&&e.contributors.includes(f.id)&&(d.play(R().kills===3?`quest`:`kill`),z()),e.type===`reward`&&e.id===f.id&&d.play(`quest`),(e.type===`duel`&&(e.source===f.id||e.id===f.id)||[`reward`,`scout`].includes(e.type)&&e.id===f.id)&&z(),p.event(e,f.players),B.event(e)};let H=null,ne=0,re=0,ie=new Map,ae=e=>{y=nb(e,.78,8)},oe=document.querySelector(`#stick`),se=e=>{let t=oe.getBoundingClientRect(),n=e.clientX-t.x-t.width/2,r=e.clientY-t.y-t.height/2,i=I(t.width*.32,F(n,r));ne=n/i,re=r/i,oe.firstChild.style.transform=`translate(`+ne*t.width*.32+`px,`+re*t.height*.32+`px)`};function ce(){H=null,ne=re=0,oe.firstChild.style.transform=``}oe.onpointerdown=e=>{H=e.pointerId,oe.setPointerCapture(H),se(e)},oe.onpointermove=e=>{e.pointerId===H&&se(e)},oe.onlostpointercapture=ce,e.onpointerdown=t=>{if(!(ie.size>=2||B.active)){if(ie.set(t.pointerId,{button:t.button,x:t.clientX,y:t.clientY,d:0}),ie.size===2)for(let e of ie.values())e.d=5;e.setPointerCapture(t.pointerId)}},e.onpointermove=e=>{let t=ie.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(ie.size===2){let n=[...ie.values()].find(e=>e!==t),r=I(12,F(t.x-n.x,t.y-n.y)),i=I(12,F(e.clientX-n.x,e.clientY-n.y));ae(y*r/i),t.x=e.clientX,t.y=e.clientY}else t.x=e.clientX,t.y=e.clientY,t.d+=F(n,r),_-=n*.0055,v=nb(v+r*.004,-.11,1.08)},e.onpointerup=e=>{let t=ie.get(e.pointerId);t?.button===0&&t.d<5&&V(`slash`),ie.delete(e.pointerId)},e.onpointercancel=e.onlostpointercapture=e=>ie.delete(e.pointerId),e.oncontextmenu=e=>e.preventDefault(),e.onwheel=e=>{ae(y+e.deltaY*.004)};let le={KeyH:`help`,KeyF:`talk`,KeyM:`map`,KeyB:`bag`,Escape:`settings`};window.addEventListener(`keydown`,e=>{if(!(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)){if(B.active)e.target.tagName!==`INPUT`&&le[e.code]&&!e.repeat&&(e.preventDefault(),B.close());else if((e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat){if(S.add(e.code),le[e.code]&&(e.preventDefault(),B.open(le[e.code])),e.code===`Space`&&V(`dodge`),e.code===`KeyE`&&V(`nova`),e.code===`KeyT`&&B.toast(s.light.cycle()),e.code===`KeyP`){let e=document.getElementById(`hud`);e.hidden=!e.hidden}e.code===`KeyJ`&&V(`slash`)}}}),window.addEventListener(`keyup`,e=>S.delete(e.code)),window.addEventListener(`blur`,()=>{S.clear(),ie.clear(),ce()});let ue=(e,t)=>S.has(e)||S.has(t)?1:0;function de(){let e=ue(`KeyD`,`ArrowRight`)-ue(`KeyA`,`ArrowLeft`)+ne,t=ue(`KeyS`,`ArrowDown`)-ue(`KeyW`,`ArrowUp`)+re;return F(e,t)<.1?null:_+L(-e,-t)}function fe(e){for(let t in w)w[t]=I(0,w[t]-e);if(B.active&&(S.clear(),ce(),T.reset(),k=null),f.connecting||R().frozen||!R().hp){R().frozen&&(m.x=R().x,m.z=R().z),T.reset(),O=k=null,A=m.attack=m.dodge=m.speed=0;return}if(e<=0)return;te(e);let t=de(),n=O?.aim!=null&&m.attack<.75,r=A?j:n?O.aim:t;r!==null&&(m.yaw=x8(m.yaw,r,e,n)),E>25&&(D=!1);let i=!D&&t!==null&&(S.has(`ShiftLeft`)||S.has(`ShiftRight`)||F(ne,re)>.95);(E=nb(E+e*(i?-16:A?0:17),0,100))||(D=!0);let a=H===null?1:nb(F(ne,re)*1.25,0,1);m.intent=t===null?0:a*(O?2.45:i?6.15:4.1);let o=n?m.intent:function(e,t,n){return e*(.08+.92*Math.max(0,Math.cos(t-n)))}(m.intent,t??m.yaw,m.yaw),c=m.x,l=m.z;if(A){let t=10*Math.min(e,A);T.x=-N(j)*t,T.z=-P(j)*t,A=I(0,A-e)}else T.update(e,t??0,o);m.dodge=A?1-A/.32:0;let u=Math.ceil(F(T.x,T.z)/.15);for(let e=0;e<u;e++)s.move(m,T.x/u,T.z/u);m.speed=F(m.x-c,m.z-l)/I(.001,e)}function pe(e,t,n){return e.root.position.set(t.x,0,t.z),e.root.rotation.y=t.yaw,e.root.visible=t.hp!==0,e.update(b,n,t.speed,t.attack,t.dodge,!1,t.intent,t.lowTarget)}function me(e){for(let[e,t]of C)f.players.some(t=>t.id===e)||(r.remove(t.root),t.dispose(),t.root.traverse(e=>{e.geometry?.attributes.position.usage===35048&&e.geometry.dispose()}),C.delete(e));for(let t of f.players){if(t.id===f.id)continue;if(!C.has(t.id)){let e=dT(0,t);e.attackPhase=S8(Math.min(.56,hb[t.spec].rate)),e.dodgePhase=S8(.32),C.set(t.id,e),s.actorShadow(e.root),r.add(e.root)}let n=C.get(t.id);if(F(m.x-t.x,m.z-t.z)>38){n.root.visible=!1;continue}let i=n.attackPhase(t.attack,e),a=n.dodgePhase(t.dodge,e);t.spec===`tank`&&i>0&&(!n.lastAttack||i<n.lastAttack)&&(n.lowTarget=!!Eb(t,f.players,f.mobs,hb.tank.range)?.kind),n.lastAttack=i,i>=.44&&!n.striking&&t.spec===`dagger`&&p.slash(t.x,t.z,t.yaw),a>0&&!n.dodging&&p.dodge(t.x,t.z,t.yaw),n.striking=i>=.44,n.dodging=a>0,pe(n,{...t,attack:i,dodge:a,lowTarget:n.lowTarget},e)}}function he(e){let o=nb((e-M)/1e3,0,.1);M=e,b+=o;let c=B.active&&!f.online?0:o;fe(c),f.tick(c,m);let u=pe(h,{...m,hp:R().hp},c);me(o);let _,v=2.45;for(let[e,t]of g.entries()){let n=F(m.x-t.x,m.z-t.z);if(n<v&&t.race===l.race&&(_=t,v=n),t.npc.root.visible=n<35,!t.npc.root.visible)continue;let r=(n<2.6?L(t.x-m.x,t.z-m.z):t.yaw)-t.npc.root.rotation.y;t.npc.root.rotation.y+=L(N(r),P(r))*(1-Math.exp(-o*5)),t.npc.update(b+e*1.7,o,0)}p.update(b,o,f.mobs,f.players);let y=x();s.update(b,i,m),d.update(u,m.z),B.update(b,o,_,w,E),t&&a?a(r,y):n.render(r,i)}await Promise.allSettled([h.ready,...g.map(e=>e.npc.ready)]),Em.onProgress=void 0,c.value=1,M=performance.now(),ge(),he(M),document.querySelector(`#hud`).hidden=!1,n.setAnimationLoop(he);function ge(){let t=h.root.getObjectByName(`head`);if(!t)return;h.update(1,.01,0);let i=t.getWorldPosition(new q);i.y-=.046;let a=new Si;a.background=new J(l.race===`kas`?7946023:3432817);let o=new tg(0xffedda,2.3);o.position.set(3,4,-5);let s=new tg(0xffdfa0,3.1);s.position.set(-3,4,3),a.add(h.root,o,s,new lh(0xc7e6ff,0xfac4b0,1.06));let c=new xh(21,1,.01,5);c.position.copy(i).add(new q(.46,.11,-1.24)),c.lookAt(i);let u=document.createElement(`canvas`);u.width=u.height=144;let d=n.getViewport(new sr);n.setViewport(0,0,144/n.getPixelRatio(),144/n.getPixelRatio()),n.render(a,c),u.getContext(`2d`).drawImage(e,0,e.height-144,144,144,0,0,144,144),n.setViewport(d),r.add(h.root),document.querySelector(`.portrait`).replaceChildren(u)}document.getElementById(`arrival`).remove(),!l.stored&&l.stored!==void 0&&B.toast(`瀏覽器無法儲存角色，本次進度僅限這次遊玩`)})().catch(e=>{console.error(e);let t=document.querySelector(`#arrival`);t&&(t.hidden=!1,t.textContent=`未能載入遊戲，請重新整理頁面`)});
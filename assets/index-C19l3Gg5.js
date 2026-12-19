(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=-100,t=-160,n={x:0,z:e},r=e=>e>=-160&&e<=-40,i=e=>e<=-9&&e>=-191,a=(e,t,n)=>e===`kas`?{x:-t||0,z:-200-n}:{x:t,z:n},o=e=>({...a(e,0,10),yaw:e===`kas`?Math.PI:0,speed:0,attack:0,dodge:0}),s=(e,t)=>r(t)?e<-24?`desert`:e>24?`jungle`:`ice`:t>-100?`el`:`kas`,c=t=>Math.abs(t-e)-100;function l(e){let t=-c(e);return t<=26?16:Math.min(78,16+(t-26)*62/14)}function u(e,n){let r=n===`kas`;e.z=Math.min(r?-40:16.8,Math.max(r?-216.8:t,e.z));let i=l(e.z);return e.x=Math.max(-i,Math.min(i,e.x)),e}var d=`attached`,f=1e3,p=1001,m=1002,h=1003,g=1004,_=1005,v=1006,y=1007,b=1008,x=1009,S=1010,C=1011,w=1012,T=1013,E=1014,D=1015,O=1016,k=1017,A=1018,ee=1020,j=35902,M=35899,N=1021,P=1022,F=1023,I=1026,te=1027,L=1028,R=1029,z=1030,B=1031,ne=1033,V=33776,re=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,H=37819,tt=37820,nt=37821,rt=36492,U=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2201,ut=2202,dt=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=2500,yt=2501,bt=3200,xt=`srgb`,St=`srgb-linear`,Ct=`linear`,wt=`srgb`,Tt=7680,Et=35044,en=35048,tn=2e3;function nn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function an(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function on(){let e=an(`canvas`);return e.style.display=`block`,e}var sn={};function cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function un(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dn(...e){let t=e.join(` `);t in sn||(sn[t]=!0,W(...e))}function fn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=1234567,_n=Math.PI/180,vn=180/Math.PI;function yn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function bn(e,t,n){return Math.max(t,Math.min(n,e))}function xn(e,t){return(e%t+t)%t}function Sn(e,t,n){return(1-n)*e+n*t}function Cn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Tn(e,t){if(t.constructor===Float32Array)return e;let n=wn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function En(e,t){if(t.constructor===Float32Array)return e;let n=wn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var er={DEG2RAD:_n,RAD2DEG:vn,generateUUID:yn,clamp:bn,euclideanModulo:xn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Sn,damp:function(e,t,n,r){return Sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(xn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(gn=e);let t=gn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_n},radToDeg:function(e){return e*vn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:En,denormalize:Tn},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this.z=bn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this.z=bn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nr=new K,rr=new tr,ir=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ar.makeScale(e,t)),this}rotate(e){return dn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ar.makeRotation(-e)),this}translate(e,t){return dn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ar=new ir,or=new ir().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sr=new ir().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),cr=function(){let e={enabled:!0,workingColorSpace:St,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=lr(e.r),e.g=lr(e.g),e.b=lr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ur(e.r),e.g=ur(e.g),e.b=ur(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[St]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:t,whitePoint:r,transfer:wt,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),e}();function lr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ur(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var dr,fr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=an(`canvas`)),dr.width=e.width,dr.height=e.height;let t=dr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=an(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lr(t[e]/255)*255):t[e]=lr(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pr=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hr(r[t].image)):e.push(hr(r[t]))}else e=hr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var gr=0,_r=new K,vr=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=p,i=p,a=v,o=b,s=F,c=x,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=yn(),this.name=``,this.source=new mr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ir,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case f:e.x-=Math.floor(e.x);break;case p:e.x=e.x<0?0:1;break;case m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case f:e.y-=Math.floor(e.y);break;case p:e.y=e.y<0?0:1;break;case m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vr.DEFAULT_IMAGE=null,vr.DEFAULT_MAPPING=300,vr.DEFAULT_ANISOTROPY=1;var yr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this.z=bn(this.z,e.z,t.z),this.w=bn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this.z=bn(this.z,e,t),this.w=bn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yr(0,0,e,t),this.scissorTest=!1,this.viewport=new yr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=class extends br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends vr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cr=class extends vr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),i=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Er,e,ei)}lookAt(e,t,n){let r=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ti.crossVectors(n,ri),ti.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ti.crossVectors(n,ri)),ti.normalize(),ni.crossVectors(ri,ti),r[0]=ti.x,r[4]=ni.x,r[8]=ri.x,r[1]=ti.y,r[5]=ni.y,r[9]=ri.y,r[2]=ti.z,r[6]=ni.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wr.set(r[0],r[1],r[2]).length(),o=wr.set(r[4],r[5],r[6]).length(),s=wr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Tr.copy(this);let c=1/a,l=1/o,u=1/s;return Tr.elements[0]*=c,Tr.elements[1]*=c,Tr.elements[2]*=c,Tr.elements[4]*=l,Tr.elements[5]*=l,Tr.elements[6]*=l,Tr.elements[8]*=u,Tr.elements[9]*=u,Tr.elements[10]*=u,t.setFromRotationMatrix(Tr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new K,Tr=new q,Er=new K(0,0,0),ei=new K(1,1,1),ti=new K,ni=new K,ri=new K,ii=new q,ai=new tr,oi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-bn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(bn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ii.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ii,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ai.setFromEuler(this),this.setFromQuaternion(ai,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER=`XYZ`;var si=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ci=0,li=new K,ui=new tr,di=new q,fi=new K,pi=new K,mi=new K,hi=new tr,gi=new K(1,0,0),_i=new K(0,1,0),vi=new K(0,0,1),yi={type:`added`},bi={type:`removed`},xi={type:`childadded`,child:null},Si={type:`childremoved`,child:null},Ci=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=yn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new oi,r=new tr,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new ir}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(gi,e)}rotateY(e){return this.rotateOnAxis(_i,e)}rotateZ(e){return this.rotateOnAxis(vi,e)}translateOnAxis(e,t){return li.copy(e).applyQuaternion(this.quaternion),this.position.add(li.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gi,e)}translateY(e){return this.translateOnAxis(_i,e)}translateZ(e){return this.translateOnAxis(vi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fi.copy(e):fi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(pi,fi,this.up):di.lookAt(fi,pi,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),ui.setFromRotationMatrix(di),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(un(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null):un(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bi),Si.child=e,this.dispatchEvent(Si),Si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,e,mi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,hi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ci.DEFAULT_UP=new K(0,1,0),Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=class extends Ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,cr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=cr.workingColorSpace){return this.r=e,this.g=t,this.b=n,cr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=cr.workingColorSpace){if(e=xn(e,1),t=bn(t,0,1),n=bn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return cr.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=ea[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return cr.workingToColorSpace(ia.copy(this),e),Math.round(bn(ia.r*255,0,255))*65536+Math.round(bn(ia.g*255,0,255))*256+Math.round(bn(ia.b*255,0,255))}getHexString(e=xt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=cr.workingColorSpace){cr.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=cr.workingColorSpace){return cr.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=xt){cr.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na);let n=Sn(ta.h,na.h,t),r=Sn(ta.s,na.s,t),i=Sn(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new J;J.NAMES=ea;var aa=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},oa=class extends Ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=new K,ca=new K,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new yr,va=new yr,ya=new yr,ba=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ca):Ca.fromBufferAttribute(r,t),Ca.applyMatrix4(e.matrixWorld),this.expandByPoint(Ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ca),Ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),ao.subVectors(this.max,io),Ta.subVectors(e.a,io),Ea.subVectors(e.b,io),eo.subVectors(e.c,io),to.subVectors(Ea,Ta),no.subVectors(eo,Ea),ro.subVectors(Ta,eo);let t=[0,-to.z,to.y,0,-no.z,no.y,0,-ro.z,ro.y,to.z,0,-to.x,no.z,0,-no.x,ro.z,0,-ro.x,-to.y,to.x,0,-no.y,no.x,0,-ro.y,ro.x,0];return!co(t,Ta,Ea,eo,ao)||(t=[1,0,0,0,1,0,0,0,1],!co(t,Ta,Ea,eo,ao))?!1:(oo.crossVectors(to,no),t=[oo.x,oo.y,oo.z],co(t,Ta,Ea,eo,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sa=[new K,new K,new K,new K,new K,new K,new K,new K],Ca=new K,wa=new xa,Ta=new K,Ea=new K,eo=new K,to=new K,no=new K,ro=new K,io=new K,ao=new K,oo=new K,so=new K;function co(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){so.fromArray(e,a);let o=i.x*Math.abs(so.x)+i.y*Math.abs(so.y)+i.z*Math.abs(so.z),s=t.dot(so),c=n.dot(so),l=r.dot(so);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lo=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function uo(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=bn(e,-65504,65504),lo.floatView[0]=e;let t=lo.uint32View[0],n=t>>23&511;return lo.baseTable[n]+((t&8388607)>>lo.shiftTable[n])}function fo(e){let t=e>>10;return lo.uint32View[0]=lo.mantissaTable[lo.offsetTable[t]+(e&1023)]+lo.exponentTable[t],lo.floatView[0]}var po=class{static toHalfFloat(e){return uo(e)}static fromHalfFloat(e){return fo(e)}},mo=new K,ho=new G,go=0,_o=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Et,this.updateRanges=[],this.gpuType=D,this.version=0,this._normalizationScale=e===void 0?void 0:wn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix4(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyNormalMatrix(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.transformDirection(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.array):Math.round(e*t)}},vo=class extends _o{constructor(e,t,n){super(new Uint8Array(e),t,n)}},yo=class extends _o{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bo=class extends _o{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends _o{constructor(e,t,n){super(new Float32Array(e),t,n)}},xo=new xa,So=new K,Co=new K,wo=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(So,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Co)),this.expandByPoint(So.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},To=0,Eo=new q,es=new Ci,ts=new K,ns=new xa,rs=new xa,is=new K,as=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=yn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nn(e)?bo:yo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ir().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Eo.makeRotationFromQuaternion(e),this.applyMatrix4(Eo),this}rotateX(e){return Eo.makeRotationX(e),this.applyMatrix4(Eo),this}rotateY(e){return Eo.makeRotationY(e),this.applyMatrix4(Eo),this}rotateZ(e){return Eo.makeRotationZ(e),this.applyMatrix4(Eo),this}translate(e,t,n){return Eo.makeTranslation(e,t,n),this.applyMatrix4(Eo),this}scale(e,t,n){return Eo.makeScale(e,t,n),this.applyMatrix4(Eo),this}lookAt(e){return es.lookAt(e),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)un(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(is.addVectors(this.boundingBox.min,ns.min),this.boundingBox.expandByPoint(is),is.addVectors(this.boundingBox.max,ns.max),this.boundingBox.expandByPoint(is)):(this.boundingBox.expandByPoint(ns.min),this.boundingBox.expandByPoint(ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)un(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ns.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rs.setFromBufferAttribute(n),this.morphTargetsRelative?(is.addVectors(ns.min,rs.min),ns.expandByPoint(is),is.addVectors(ns.max,rs.max),ns.expandByPoint(is)):(ns.expandByPoint(rs.min),ns.expandByPoint(rs.max))}ns.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)is.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(is));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)is.fromBufferAttribute(a,t),o&&(ts.fromBufferAttribute(e,t),is.add(ts)),r=Math.max(r,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&un(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){un(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _o(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _o(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)is.fromBufferAttribute(e,t),is.normalize(),e.setXYZ(t,is.x,is.y,is.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _o(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Et,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ss(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=yn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var cs=new K,ls=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix4(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyNormalMatrix(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.transformDirection(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){cn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _o(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.data.array):Math.round(e*t)}},us=new K,ds=new K,fs=new ir,ps=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=us.subVectors(n,t).cross(ds.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(us),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fs.getNormalMatrix(e),r=this.coplanarPoint(us).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ms=0,hs=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=yn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tt,this.stencilZFail=Tt,this.stencilZPass=Tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ps().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gs=class extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_s,vs=new K,ys=new K,bs=new K,xs=new G,Ss=new G,Cs=new q,ws=new K,Ts=new K,Es=new K,ec=new G,tc=new G,nc=new G,rc=class extends Ci{constructor(e=new gs){if(super(),this.isSprite=!0,this.type=`Sprite`,_s===void 0){_s=new as;let e=new os(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute(`position`,new ls(e,3,0,!1)),_s.setAttribute(`uv`,new ls(e,2,3,!1))}this.geometry=_s,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&un(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ys.setFromMatrixScale(this.matrixWorld),Cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-bs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ic(ws.set(-.5,-.5,0),bs,a,ys,r,i),ic(Ts.set(.5,-.5,0),bs,a,ys,r,i),ic(Es.set(.5,.5,0),bs,a,ys,r,i),ec.set(0,0),tc.set(1,0),nc.set(1,1);let o=e.ray.intersectTriangle(ws,Ts,Es,!1,vs);if(o===null&&(ic(Ts.set(-.5,.5,0),bs,a,ys,r,i),tc.set(0,1),(o=e.ray.intersectTriangle(ws,Es,Ts,!1,vs))===null))return;let s=e.ray.origin.distanceTo(vs);s<e.near||s>e.far||t.push({distance:s,point:vs.clone(),uv:ba.getInterpolation(vs,ws,Ts,Es,ec,tc,nc,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ic(e,t,n,r,i,a){xs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ss.copy(xs):(Ss.x=a*xs.x-i*xs.y,Ss.y=i*xs.x+a*xs.y),e.copy(t),e.x+=Ss.x,e.y+=Ss.y,e.applyMatrix4(Cs)}var ac=new K,oc=new K,sc=new K,cc=new K,lc=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ac)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ac.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ac.copy(this.origin).addScaledVector(this.direction,t),ac.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oc.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(oc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=cc.dot(this.direction),s=-cc.dot(sc),c=cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oc).addScaledVector(sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ac.subVectors(e.center,this.origin);let n=ac.dot(this.direction),r=ac.dot(ac)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ac)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,te=E-P*D,L=O-N*A,R=k-P*A,z=ee-N*M,B=j-P*M,ne=z*R-B*L,V=I*B-te*z,re=L*te-R*I;if(r){if(ne<0||V<0||re<0)return null}else if((ne<0||V<0||re<0)&&(ne>0||V>0||re>0))return null;let ie=ne+V+re;if(ie===0)return null;let ae=F*(ne*D+V*A+re*M);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uc=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dc=new q,fc=new lc,pc=new wo,mc=new K,hc=new K,gc=new K,_c=new K,vc=new K,yc=new K,bc=new K,xc=new K,Sc=class extends Ci{constructor(e=new as,t=new uc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){yc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(vc.fromBufferAttribute(s,e),a?yc.addScaledVector(vc,r):yc.addScaledVector(vc.sub(t),r))}t.add(yc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),fc.copy(e.ray).recast(e.near),pc.containsPoint(fc.origin)===!1&&(fc.intersectSphere(pc,mc)===null||fc.origin.distanceToSquared(mc)>(e.far-e.near)**2)||(dc.copy(i).invert(),fc.copy(e.ray).applyMatrix4(dc),(n.boundingBox===null||fc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xc.copy(s),xc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xc);return c<n.near||c>n.far?null:{distance:c,point:xc.clone(),object:e}}function wc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,hc),e.getVertexPosition(c,gc),e.getVertexPosition(l,_c);let u=Cc(e,t,n,r,hc,gc,_c,bc);if(u){let e=new K;ba.getBarycoord(bc,hc,gc,_c,e),i&&(u.uv=ba.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=ba.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=ba.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};ba.getNormal(hc,gc,_c,t.normal),u.face=t,u.barycoord=e}return u}var Tc=new yr,Ec=new yr,el=new yr,tl=new yr,nl=new q,rl=new K,il=new wo,al=new q,ol=new lc,sl=class extends Sc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=d,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(r),e.ray.intersectsSphere(il)!==!1&&(al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al),this.boundingBox===null||ol.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ol))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ec.fromBufferAttribute(r.attributes.skinIndex,e),el.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Tc.copy(t),t.set(0,0,0,0)):(Tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=el.getComponent(e);if(r!==0){let i=Ec.getComponent(e);nl.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(tl.copy(Tc).applyMatrix4(nl),r)}}return t.isVector4&&(t.w=Tc.w),t.applyMatrix4(this.bindMatrixInverse)}},cl=class extends Ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ll=class extends vr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=h,l=h,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ul=new q,dl=new q,fl=class e{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:dl;ul.multiplyMatrices(i,t[r]),ul.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ll(t,e,e,F,D);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new cl),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pl=class extends _o{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ml=new q,hl=new q,gl=[],_l=new xa,vl=new q,yl=new Sc,bl=new wo,xl=class extends Sc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),_l.copy(e.boundingBox).applyMatrix4(ml),this.boundingBox.union(_l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),bl.copy(e.boundingSphere).applyMatrix4(ml),this.boundingSphere.union(bl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),e.ray.intersectsSphere(bl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ml),hl.multiplyMatrices(n,ml),yl.matrixWorld=hl,yl.raycast(e,gl);for(let e=0,n=gl.length;e<n;e++){let n=gl[e];n.instanceId=i,n.object=this,t.push(n)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(r*this.count),r,this.count,L,D));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new wo,Cl=new G(.5,.5),wl=new K,Tl=class{constructor(e=new ps,t=new ps,n=new ps,r=new ps,i=new ps,a=new ps){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sl)}intersectsSprite(e){return Sl.center.set(0,0,0),Sl.radius=.7071067811865476+Cl.distanceTo(e.center),Sl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},El=new q,eu=class e{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];El.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tl),n[e].setFromProjectionMatrix(El,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tu=class extends hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new K,ru=new K,iu=new q,au=new lc,ou=new wo,su=new K,cu=new K,lu=class extends Ci{constructor(e=new as,t=new tu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nu.fromBufferAttribute(t,e-1),ru.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nu.distanceTo(ru);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),ou.radius+=i,e.ray.intersectsSphere(ou)===!1)return;iu.copy(r).invert(),au.copy(e.ray).applyMatrix4(iu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uu(this,e,au,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uu(this,e,au,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uu(this,e,au,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uu(this,e,au,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nu.fromBufferAttribute(s,i),ru.fromBufferAttribute(s,a),n.distanceSqToSegment(nu,ru,su,cu)>r)return;su.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var du=new K,fu=new K,pu=class extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)du.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+du.distanceTo(fu);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mu=class extends lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},hu=class extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new q,_u=new lc,vu=new wo,yu=new K,bu=class extends Ci{constructor(e=new as,t=new hu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),vu.radius+=i,e.ray.intersectsSphere(vu)===!1)return;gu.copy(r).invert(),_u.copy(e.ray).applyMatrix4(gu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yu.fromBufferAttribute(l,n),xu(yu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yu.fromBufferAttribute(l,a),xu(yu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xu(e,t,n,r,i,a,o){let s=_u.distanceSqToPoint(e);if(s<n){let n=new K;_u.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Su=class extends vr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends vr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wu=class extends vr{constructor(e,t,n=E,r,i,a,o=h,s=h,c,l=I,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tu=class extends wu{constructor(e,t=E,n=301,r,i,a=h,o=h,s,c=I){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eu=class extends vr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ed=class e extends as{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},td=class e extends as{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class e extends td{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends as{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},id=class e extends rd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ad=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(bn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(bn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},od=class extends ad{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sd=class extends od{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function cd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ld=new K,ud=new K,dd=new cd,fd=new cd,pd=new cd,md=class extends ad{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ud.subVectors(r[0],r[1]).add(r[0]),c=ud);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ld.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ld),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(dd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(dd.calc(s),fd.calc(s),pd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function _d(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var vd=class extends ad{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_d(e,r.x,i.x,a.x,o.x),_d(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends ad{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_d(e,r.x,i.x,a.x,o.x),_d(e,r.y,i.y,a.y,o.y),_d(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bd=class extends ad{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends ad{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends ad{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gd(e,r.x,i.x,a.x),gd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends ad{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gd(e,r.x,i.x,a.x),gd(e,r.y,i.y,a.y),gd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wd=class extends ad{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(hd(o,s.x,c.x,l.x,u.x),hd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:md,CubicBezierCurve:vd,CubicBezierCurve3:yd,EllipseCurve:od,LineCurve:bd,LineCurve3:xd,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:Cd,SplineCurve:wd}),Ed=class extends ad{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ef=class extends Ed{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bd(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sd(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vd(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new od(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tf=class extends ef{constructor(e){super(e),this.uuid=yn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ef().fromJSON(n))}return this}};function nf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=df(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return of(a,o,n,s,c,l,0),o}function rf(e,t,n,r,i){let a;if(i===cp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ap(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ap(i/r|0,e[i],e[i+1],a);return a&&wf(a,a.next)&&(op(a),a=a.next),a}function af(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wf(n,n.next)||Cf(n.prev,n,n.next)===0)){if(op(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function of(e,t,n,r,i,a,o){if(!e)return;!o&&a&&gf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cf(e,r,i,a):sf(e))t.push(c.i,e.i,l.i),op(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lf(af(e),t),of(e,t,n,r,i,a,2)):o===2&&uf(e,t,n,r,i,a):of(af(e),t,n,r,i,a,1);break}}}function sf(e){let t=e.prev,n=e,r=e.next;if(Cf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&xf(i,s,a,c,o,l,m.x,m.y)&&Cf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Cf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=vf(p,m,t,n,r),v=vf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xf(s,u,c,d,l,f,y.x,y.y)&&Cf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xf(s,u,c,d,l,f,b.x,b.y)&&Cf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xf(s,u,c,d,l,f,y.x,y.y)&&Cf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xf(s,u,c,d,l,f,b.x,b.y)&&Cf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wf(r,i)&&Tf(r,n,n.next,i)&&np(r,i)&&np(i,r)&&(t.push(r.i,n.i,i.i),op(n),op(n.next),n=e=i),n=n.next}while(n!==e);return af(n)}function uf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Sf(o,e)){let s=ip(o,e);o=af(o,o.next),s=af(s,s.next),of(o,t,n,r,i,a,0),of(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function df(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yf(o))}i.sort(ff);for(let e=0;e<i.length;e++)n=pf(i[e],n);return n}function ff(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pf(e,t){let n=mf(e,t);if(!n)return t;let r=ip(n,e);return af(r,r.next),af(n,n.next)}function mf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wf(e,n))return n;do{if(wf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);np(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function hf(e,t){return Cf(e.prev,e,t.prev)<0&&Cf(t.next,e,e.next)<0}function gf(e,t,n,r){let i=e;do i.z===0&&(i.z=vf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,_f(i)}function _f(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function vf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bf(e,t,n,r,i,a,o,s)}function Sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!tp(e,t)&&(np(e,t)&&np(t,e)&&rp(e,t)&&(Cf(e.prev,e,t.prev)||Cf(e,t.prev,t))||wf(e,t)&&Cf(e.prev,e,e.next)>0&&Cf(t.prev,t,t.next)>0)}function Cf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wf(e,t){return e.x===t.x&&e.y===t.y}function Tf(e,t,n,r){let i=ep(Cf(e,t,n)),a=ep(Cf(e,t,r)),o=ep(Cf(n,r,e)),s=ep(Cf(n,r,t));return!!(i!==a&&o!==s||i===0&&Ef(e,n,t)||a===0&&Ef(e,r,t)||o===0&&Ef(n,e,r)||s===0&&Ef(n,t,r))}function Ef(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ep(e){return e>0?1:e<0?-1:0}function tp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function np(e,t){return Cf(e.prev,e,e.next)<0?Cf(e,t,e.next)>=0&&Cf(e,e.prev,t)>=0:Cf(e,t,e.prev)<0||Cf(e,e.next,t)<0}function rp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ip(e,t){let n=sp(e.i,e.x,e.y),r=sp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ap(e,t,n,r){let i=sp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function op(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var lp=class{static triangulate(e,t,n=2){return nf(e,t,n)}},up=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dp(e),fp(n,e);let a=e.length;t.forEach(dp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fp(n,t[e]);let o=lp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pp=class e extends as{constructor(e=new tf([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!up.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];up.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||un(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=up.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);L(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);L(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=up.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];R(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);z(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ne(o[0]),ne(o[1]),ne(o[2])}function z(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ne(s[0]),ne(s[1]),ne(s[3]),ne(s[1]),ne(s[2]),ne(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ne(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return hp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Td[i.type]().fromJSON(i)),new e(r,t.options)}},mp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function hp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var gp=class e extends rd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_p=class e extends rd{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vp=class e extends as{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=class e extends as{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bp=class e extends as{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cp(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Sp(e){let t={};for(let n=0;n<e.length;n++){let r=xp(e[n]);for(let e in r)t[e]=r[e]}return t}function Cp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Tp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:cr.workingColorSpace}var Ep={clone:xp,merge:Sp},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nm=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xp(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rm=class extends nm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},im=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},am=class extends im{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},om=class extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sm=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cm=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function um(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function dm(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function fm(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function pm(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var mm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hm=class extends mm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_m=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vm=class extends mm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xm(n,t,g,y,r);i[p]=ym(x,o,_,b,m)}return i}};function ym(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ym(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lm(t,this.TimeBufferType),this.values=lm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lm(e.times,Array),values:lm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),um(e.settings)&&(n.settings={inTangents:lm(e.settings.inTangents,Array),outTangents:lm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;um(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;um(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(un(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(un(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){un(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){un(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){un(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,um(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sm.prototype.ValueTypeName=``,Sm.prototype.TimeBufferType=Float32Array,Sm.prototype.ValueBufferType=Float32Array,Sm.prototype.DefaultInterpolation=ft;var Tm=class extends Sm{constructor(e,t,n){super(e,t,n)}};Tm.prototype.ValueTypeName=`bool`,Tm.prototype.ValueBufferType=Array,Tm.prototype.DefaultInterpolation=dt,Tm.prototype.InterpolantFactoryMethodLinear=void 0,Tm.prototype.InterpolantFactoryMethodSmooth=void 0;var Em=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};Em.prototype.ValueTypeName=`color`;var eh=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};eh.prototype.ValueTypeName=`number`;var th=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tr.slerpFlat(i,0,a,c-o,a,c,s);return i}},nh=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};nh.prototype.ValueTypeName=`quaternion`,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Sm{constructor(e,t,n){super(e,t,n)}};rh.prototype.ValueTypeName=`string`,rh.prototype.ValueBufferType=Array,rh.prototype.DefaultInterpolation=dt,rh.prototype.InterpolantFactoryMethodLinear=void 0,rh.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`vector`;var ah=class{constructor(e=``,t=-1,n=[],r=vt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(sh(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Sm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=dm(o);o=fm(o,1,c),s=fm(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new eh(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function oh(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return eh;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ih;case`color`:return Em;case`quaternion`:return nh;case`bool`:case`boolean`:return Tm;case`string`:return rh}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function sh(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=oh(e.type),n;if(e.times===void 0){let t=[],n=[];pm(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),um(e.settings)&&(n.settings={inTangents:lm(e.settings.inTangents,Float32Array),outTangents:lm(e.settings.outTangents,Float32Array)}),n}var ch={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lh(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var uh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dh=class{constructor(e){this.manager=e===void 0?uh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fh={},ph=class extends Error{constructor(e,t){super(e),this.response=t}},mh=class extends dh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ch.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(fh[e]!==void 0){fh[e].push({onLoad:t,onProgress:n,onError:r});return}fh[e]=[],fh[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=fh[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ph(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ch.add(`file:${e}`,t);let n=fh[e];delete fh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=fh[e];if(n===void 0)throw this.manager.itemError(e),t;delete fh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hh=new WeakMap,gh=class extends dh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ch.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hh.get(a);e===void 0&&(e=[],hh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=an(`img`);function s(){l(),t&&t(this);let n=hh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ch.remove(`image:${e}`);let n=hh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ch.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_h=class extends dh{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new ll,o=new mh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?un(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new ll;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?p:t.wrapS,e.wrapT=t.wrapT===void 0?p:t.wrapT,e.magFilter=t.magFilter===void 0?v:t.magFilter,e.minFilter=t.minFilter===void 0?v:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=b),t.mipmapCount===1&&(e.minFilter=v),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},vh=class extends dh{constructor(e){super(e)}load(e,t,n,r){let i=new vr,a=new gh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yh=class extends Ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bh=class extends yh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xh=new q,Sh=new K,Ch=new K,wh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=x,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new yr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Th=new K,Eh=new tr,eg=new K,tg=class extends Ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Th,Eh,eg),eg.x===1&&eg.y===1&&eg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Th,Eh,eg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Th,Eh,eg),eg.x===1&&eg.y===1&&eg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Th,Eh,eg.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ng=new K,rg=new G,ig=new G,ag=class extends tg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vn*2*Math.atan(Math.tan(_n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ng.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ng.x,ng.y).multiplyScalar(-e/ng.z),ng.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ng.x,ng.y).multiplyScalar(-e/ng.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ig),t.subVectors(ig,rg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_n*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},og=class extends wh{constructor(){super(new ag(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sg=class extends yh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new og}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cg=class extends wh{constructor(){super(new ag(90,1,.5,500)),this.isPointLightShadow=!0}},lg=class extends yh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ug=class extends tg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dg=class extends wh{constructor(){super(new ug(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fg=class extends yh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new dg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pg=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},mg=new WeakMap,hg=class extends dh{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ch.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{mg.has(a)===!0?(r&&r(mg.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ch.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),mg.set(s,t),ch.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ch.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gg=-90,_g=1,vg=class extends Ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ag(gg,_g,e,t);r.layers=this.layers,this.add(r);let i=new ag(gg,_g,e,t);i.layers=this.layers,this.add(i);let a=new ag(gg,_g,e,t);a.layers=this.layers,this.add(a);let o=new ag(gg,_g,e,t);o.layers=this.layers,this.add(o);let s=new ag(gg,_g,e,t);s.layers=this.layers,this.add(s);let c=new ag(gg,_g,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yg=class extends ag{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bg=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){tr.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;tr.multiplyQuaternionsFlat(e,a,e,t,e,n),tr.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},xg=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sg=`[^\\[\\]\\.:\\/]`,Cg=`((?:WC+[\\/:])*)`.replace(`WC`,Sg),wg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sg),Tg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sg),Eg=RegExp(`^`+Cg+`([^\\[\\]:\\/]+)?`+wg+Tg+`$`),e_=[`material`,`materials`,`bones`,`map`],t_=class{constructor(e,t,n){let r=n||n_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},n_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xg,``)}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);e_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){un(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){un(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){un(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){un(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){un(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){un(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){un(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){un(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){un(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){un(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};n_.Composite=t_,n_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},n_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},n_.prototype.GetterByBindingType=[n_.prototype._getValue_direct,n_.prototype._getValue_array,n_.prototype._getValue_arrayElement,n_.prototype._getValue_toArray],n_.prototype.SetterByBindingTypeAndVersioning=[[n_.prototype._setValue_direct,n_.prototype._setValue_direct_setNeedsUpdate,n_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_array,n_.prototype._setValue_array_setNeedsUpdate,n_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_arrayElement,n_.prototype._setValue_arrayElement_setNeedsUpdate,n_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_fromArray,n_.prototype._setValue_fromArray_setNeedsUpdate,n_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ht,endingEnd:ht};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=lt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case yt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case vt:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ut;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=gt,r.endingEnd=gt):(r.endingStart=e?this.zeroSlopeAtStart?gt:ht:_t,r.endingEnd=t?this.zeroSlopeAtEnd?gt:ht:_t)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},i_=new Float32Array(1),a_=class extends mn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new bg(n_.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new gm(new Float32Array(2),new Float32Array(2),1,i_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?ah.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?vt:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new r_(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?ah.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function o_(e,t,n,r){let i=s_(r);switch(n){case N:return e*t;case L:case R:return e*t/i.components*i.byteLength;case z:case B:return e*t*2/i.components*i.byteLength;case P:return e*t*3/i.components*i.byteLength;case F:case ne:return e*t*4/i.components*i.byteLength;case V:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case H:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case U:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function s_(e){switch(e){case x:case S:return{byteLength:1,components:1};case w:case C:case O:return{byteLength:2,components:1};case k:case A:return{byteLength:2,components:4};case E:case T:case D:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function c_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function l_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var u_={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ir},alphaMap:{value:null},alphaMapTransform:{value:new ir},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ir}},envmap:{envMap:{value:null},envMapRotation:{value:new ir},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ir}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ir}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ir},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ir},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ir},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ir}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ir}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ir}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ir},alphaTest:{value:0},uvTransform:{value:new ir}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ir},alphaMap:{value:null},alphaMapTransform:{value:new ir},alphaTest:{value:0}}},d_={basic:{uniforms:Sp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:u_.meshbasic_vert,fragmentShader:u_.meshbasic_frag},lambert:{uniforms:Sp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:u_.meshlambert_vert,fragmentShader:u_.meshlambert_frag},phong:{uniforms:Sp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:u_.meshphong_vert,fragmentShader:u_.meshphong_frag},standard:{uniforms:Sp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:u_.meshphysical_vert,fragmentShader:u_.meshphysical_frag},toon:{uniforms:Sp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:u_.meshtoon_vert,fragmentShader:u_.meshtoon_frag},matcap:{uniforms:Sp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:u_.meshmatcap_vert,fragmentShader:u_.meshmatcap_frag},points:{uniforms:Sp([X.points,X.fog]),vertexShader:u_.points_vert,fragmentShader:u_.points_frag},dashed:{uniforms:Sp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:u_.linedashed_vert,fragmentShader:u_.linedashed_frag},depth:{uniforms:Sp([X.common,X.displacementmap]),vertexShader:u_.depth_vert,fragmentShader:u_.depth_frag},normal:{uniforms:Sp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:u_.meshnormal_vert,fragmentShader:u_.meshnormal_frag},sprite:{uniforms:Sp([X.sprite,X.fog]),vertexShader:u_.sprite_vert,fragmentShader:u_.sprite_frag},background:{uniforms:{uvTransform:{value:new ir},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:u_.background_vert,fragmentShader:u_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ir}},vertexShader:u_.backgroundCube_vert,fragmentShader:u_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:u_.cube_vert,fragmentShader:u_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:u_.equirect_vert,fragmentShader:u_.equirect_frag},distance:{uniforms:Sp([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:u_.distance_vert,fragmentShader:u_.distance_frag},shadow:{uniforms:Sp([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:u_.shadow_vert,fragmentShader:u_.shadow_frag}};d_.physical={uniforms:Sp([d_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ir},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ir},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ir},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ir},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ir},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ir},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ir},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ir},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ir},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ir},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ir},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ir},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ir}}]),vertexShader:u_.meshphysical_vert,fragmentShader:u_.meshphysical_frag};var f_={r:0,b:0,g:0},p_=new q,m_=new ir;m_.set(-1,0,0,0,1,0,0,0,1);function h_(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(f_,Tp(e)),n.buffers.color.setClear(f_.r,f_.g,f_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Sc(new ed(1,1,1),new nm({name:`BackgroundCubeMaterial`,uniforms:xp(d_.backgroundCube.uniforms),vertexShader:d_.backgroundCube.vertexShader,fragmentShader:d_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m_),l.material.toneMapped=cr.getTransfer(i.colorSpace)!==wt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Sc(new vp(2,2),new nm({name:`BackgroundMaterial`,uniforms:xp(d_.background.uniforms),vertexShader:d_.background.vertexShader,fragmentShader:d_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=cr.getTransfer(i.colorSpace)!==wt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function g_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function __(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function v_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function y_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ps,s=new ir,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var b_=class extends xr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ed(5,5,5),i=new nm({name:`CubemapFromEquirect`,uniforms:xp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Sc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=v),new vg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},x_=256,S_=3,C_=20,w_=256,T_=16,E_=3,e1=new K,t1=new J,n1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vg(1,10,null),this._boxMesh=new Sc(new ed(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t1));let h=new vg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x_,Cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?x_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=r1(e,!1,!1),n=Math.log2(e)-S_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a1(),this._integrationMaterial=o1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/T_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-E_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(w_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function r1(e,t,n){return new b_(e,{minFilter:b,generateMipmaps:t,type:O,colorSpace:St,depthBuffer:n})}function i1(e,t,n){return new nm({name:e,uniforms:t,vertexShader:u_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function a1(){return i1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w_}u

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
	`)}function o1(){return i1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T_}},`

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
	`)}function s1(){return i1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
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
	`)}function c1(){return i1(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function l1(){return i1(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new b_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new n1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?bo:yo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:un(`WebGLInfo: Unknown draw mode:`,r)}}}}function h1(e,t,n){let r=new WeakMap,i=new yr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Sr(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v1(e,t,n,r,i,a){let o=new xr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new as;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new rm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Sc(u,d),p=new ug(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xr(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new xr(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wu(t,n),a===!0&&(l.format=te,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},cr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var y1=new vr,b1=new wu(1,1),x1=new Tu(1),S1=new Sr,C1=new Cr,w1=new Su,T1=[],E1=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function r0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T1[i];if(a===void 0&&(a=new Float32Array(i),T1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o0(e,t){let n=E1[t];n===void 0&&(n=new Int32Array(t),E1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2fv(this.addr,t),a0(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i0(n,t))return;e.uniform3fv(this.addr,t),a0(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4fv(this.addr,t),a0(n,t)}}function d0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;n0.set(r),e.uniformMatrix2fv(this.addr,!1,n0),a0(n,r)}}function f0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;t0.set(r),e.uniformMatrix3fv(this.addr,!1,t0),a0(n,r)}}function p0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;e0.set(r),e.uniformMatrix4fv(this.addr,!1,e0),a0(n,r)}}function m0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2iv(this.addr,t),a0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i0(n,t))return;e.uniform3iv(this.addr,t),a0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4iv(this.addr,t),a0(n,t)}}function v0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2uiv(this.addr,t),a0(n,t)}}function b0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i0(n,t))return;e.uniform3uiv(this.addr,t),a0(n,t)}}function x0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4uiv(this.addr,t),a0(n,t)}}function S0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S0(b1):y1,n.setTexture2D(t||a,i)}function w0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C1,i)}function T0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S0(x1):w1,n.setTextureCube(t||a,i)}function E0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S1,i)}function ev(e){switch(e){case 5126:return s0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return h0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return b0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}function tv(e,t){e.uniform1fv(this.addr,t)}function nv(e,t){let n=r0(t,this.size,2);e.uniform2fv(this.addr,n)}function rv(e,t){let n=r0(t,this.size,3);e.uniform3fv(this.addr,n)}function iv(e,t){let n=r0(t,this.size,4);e.uniform4fv(this.addr,n)}function av(e,t){let n=r0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ov(e,t){let n=r0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sv(e,t){let n=r0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cv(e,t){e.uniform1iv(this.addr,t)}function lv(e,t){e.uniform2iv(this.addr,t)}function uv(e,t){e.uniform3iv(this.addr,t)}function dv(e,t){e.uniform4iv(this.addr,t)}function fv(e,t){e.uniform1uiv(this.addr,t)}function pv(e,t){e.uniform2uiv(this.addr,t)}function mv(e,t){e.uniform3uiv(this.addr,t)}function hv(e,t){e.uniform4uiv(this.addr,t)}function gv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i),o;i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S0(b1):y1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _v(e,t,n){let r=this.cache,i=t.length,a=o0(n,i);i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C1,a[e])}function vv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i),o;i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S0(x1):w1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i);i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S1,a[e])}function bv(e){switch(e){case 5126:return tv;case 35664:return nv;case 35665:return rv;case 35666:return iv;case 35674:return av;case 35675:return ov;case 35676:return sv;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}var xv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ev(t.type)}},Sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},Cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wv=/(\w+)(\])?(\[|\.)?/g;function Tv(e,t){e.seq.push(t),e.map[t.id]=t}function Ev(e,t,n){let r=e.name,i=r.length;for(wv.lastIndex=0;;){let a=wv.exec(r),o=wv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tv(n,l===void 0?new xv(s,e,t):new Sv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cv(s),Tv(n,e)),n=e}}}var ey=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ev(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ty(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ny=37297,ry=0;function iy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ay=new ir;function oy(e){cr._getMatrix(ay,cr.workingColorSpace,e);let t=`mat3( ${ay.elements.map(e=>e.toFixed(4))} )`;switch(cr.getTransfer(e)){case Ct:return[t,`LinearTransferOETF`];case wt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function sy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iy(e.getShaderSource(t),r)}return i}var cy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ly=new K;function uy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fy(e){return e!==``}function py(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function my(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gy(e){return e.replace(hy,_y)}function _y(e,t){let n=u_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gy(n)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yy(e){return e.replace(vy,by)}function by(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Sy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cy={302:`ENVMAP_MODE_REFRACTION`},wy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ty(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fy).join(`
`),p=uy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fy).join(`
`)).length>0&&(g+=`
`)):(h=[xy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fy).join(`
`),g=[xy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:u_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cy[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,u_.colorspace_pars_fragment,function(e,t){let n=oy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(cr.getLuminanceCoefficients(ly),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ly.x.toFixed(4)}, ${ly.y.toFixed(4)}, ${ly.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fy).join(`
`)),o=gy(o),o=py(o,n),o=my(o,n),s=gy(s),s=py(s,n),s=my(s,n),o=yy(o),s=yy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ty(i,i.VERTEX_SHADER,v),x=ty(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sy(i,b,`vertex`),n=sy(i,x,`fragment`);un(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ey(i,m),w=dy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ny)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ey=0,e2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t2(e),t.set(e,n)),n}},t2=class{constructor(e){this.id=Ey++,this.code=e,this.usedTimes=0}};function n2(e,t,n,r,i,a){let o=new si,s=new e2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=d_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,L=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,ne=!!i.displacementMap,V=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,et=!!i.gradientMap,H=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,U=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(U=e.toneMapping);let it=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:cr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?it.length-1:null,envMapSize:te?it[0].width:null,aoMap:L,lightMap:R,bumpMap:z,normalMap:B,displacementMap:ne,emissiveMap:V,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:H&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||H),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&cr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&cr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=d_[t];n=Ep.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ty(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i2),r.length>1&&r.sort(t||a2),i.length>1&&i.sort(t||a2)}}}function s2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o2,e.set(t,[i])):n>=r.length?(i=new o2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function l2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var u2=0;function d2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function f2(e){let t=new c2,n=l2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(d2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=u2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function p2(e){let t=new f2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function m2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new p2(e),t.set(n,[a])):r>=i.length?(a=new p2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g2=`uniform sampler2D shadow_pass;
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
}`,_2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],v2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],y2=new q,b2=new K,x2=new K;function S2(e,t,n){let r=new Tl,i=new G,a=new G,o=new yr,s=new sm,c=new cm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new nm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:h2,fragmentShader:g2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new as;m.setAttribute(`position`,new _o(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Sc(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xr(i.x,i.y,{format:z,type:O,minFilter:v,magFilter:v,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wu(i.x,i.y,D),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=I,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h}else l.isPointLight?(d.map=new b_(i.x),d.map.depthTexture=new Tu(i.x,E)):(d.map=new xr(i.x,i.y),d.map.depthTexture=new wu(i.x,i.y,E)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=I,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),b2.setFromMatrixPosition(l.matrixWorld),e.position.copy(b2),x2.copy(e.position),x2.add(_2[t]),e.up.copy(v2[t]),e.lookAt(x2),e.updateMatrixWorld(),n.makeTranslation(-b2.x,-b2.y,-b2.z),y2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(y2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xr(i.x,i.y,{format:z,type:O}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function C2(e,t){let n=new function(){let t=!1,n=new yr,r=null,i=new yr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new yr().fromArray(P),te=new yr().fromArray(F);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),z(e.CULL_FACE),re(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:un(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:un(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:un(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:un(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function w2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):an(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ct:cr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){L(e.target)}function I(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,F),P(e),z(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function R(e){e.removeEventListener(`dispose`,I),P(e),ne(e)}function z(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&B(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function B(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let V=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[f]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[m]:e.MIRRORED_REPEAT},se={[h]:e.NEAREST,[g]:e.NEAREST_MIPMAP_NEAREST,[_]:e.NEAREST_MIPMAP_LINEAR,[v]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&B(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=cr.getPrimaries(cr.workingColorSpace),r=o.colorSpace===``?null:cr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=ee(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=M(o,t);if(o.isDepthTexture)m=j(o.format===te,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=o_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=o_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=cr.getPrimaries(cr.workingColorSpace),r=o.colorSpace===``?null:cr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(le(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=j(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(cr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):un(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=V;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),V+=1,e},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(e){V=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,I),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}C.clear(),d.clear()}}function T2(e,t){return{convert:function(n,r=``){let i,a=cr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e4=`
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

}`,t4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nm({vertexShader:E2,fragmentShader:e4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sc(new vp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n4=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new t4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new G,w=null,T=null,D=new ag;D.viewport=new yr;let O=new ag;O.viewport=new yr;let k=[D,O],A=new yg,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getHandSpace()};function N(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,L);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,L),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?te:I,a=_.stencil?ee:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xr(d.textureWidth,d.textureHeight,{format:F,type:x,depthTexture:new wu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xr(f.framebufferWidth,f.framebufferHeight,{format:F,type:x,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;R(A,i);for(let e=0;e<a.length;e++)R(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),z(e,A,i)};function z(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let B=null,ne=new c_;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new ag,o.layers.enable(n),o.viewport=new yr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Eu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}B&&B(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},r4=new q,i4=new ir;i4.set(-1,0,0,0,1,0,0,0,1);function a4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function o4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c4=null;function l4(){return c4===null&&(c4=new ll(s4,16,16,z,O),c4.name=`DFG_LUT`,c4.minFilter=v,c4.magFilter=v,c4.wrapS=p,c4.wrapT=p,c4.generateMipmaps=!1,c4.needsUpdate=!0),c4}var u4=class{constructor(e={}){let{canvas:t=on(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=x}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ne,B,R]),g=new Set([x,E,w,ee,k,A]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,C=null,T=[],D=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,N=!1,P=null,F=null,I=null,te=null;this._outputColorSpace=xt;let L=0,z=0,V=null,re=-1,ie=null,ae=new yr,oe=new yr,se=null,ce=new J(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new yr(0,0,ue,de),ge=new yr(0,0,ue,de),_e=!1,ve=new Tl,ye=new eu,be=!1,xe=!1,Se=new q,Ce=new K,we=new yr,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return V===null?fe:1}let H=n;function tt(e,n){return t.getContext(e,n)}let nt,rt,U,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),H===null){let t=`webgl2`;if((H=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),un(`WebGLRenderer: `+e.message),e}function Tt(){nt=new d1(H),nt.init(),St=new T2(H,nt),rt=new v_(H,nt,e,St),U=new C2(H,nt),rt.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),F=H.createFramebuffer(),I=H.createFramebuffer(),te=H.createFramebuffer(),it=new m1(H),at=new r2,ot=new w2(H,nt,U,at,rt,St,it),st=new u1(M),ct=new l_(H),Ct=new g_(H,ct),lt=new f1(H,ct,it,Ct),ut=new g1(H,lt,ct,Ct,it),vt=new h1(H,rt,ot),ht=new y_(at),dt=new n2(M,st,nt,rt,Ct,ht),ft=new a4(M,at),pt=new s2,mt=new m2(nt),_t=new h_(M,st,U,ut,p,s),gt=new S2(M,ut,rt),wt=new o4(H,it,rt,U),yt=new __(H,nt,it),bt=new p1(H,nt,it),it.programs=dt.programs,M.capabilities=rt,M.extensions=nt,M.properties=at,M.renderLists=pt,M.shadowMap=gt,M.state=U,M.info=it}m!==1009&&(j=new v1(m,t.width,t.height,o,r,i));let Et=new n4(M,H);this.xr=Et,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){Et.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)un(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),U.viewport(ae.copy(he).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),U.scissor(oe.copy(ge).multiplyScalar(et()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){U.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=h.has(t)}if(e){let e=V.texture.type,t=g.has(e),n=_t.getClearColor(),r=_t.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),_t.dispose(),pt.dispose(),mt.dispose(),ot.dispose(),at.dispose(),st.dispose(),ut.dispose(),lt.dispose(),Ct.dispose(),wt.dispose(),dt.dispose(),Et.dispose(),Et.removeEventListener(`sessionstart`,dn),Et.removeEventListener(`sessionend`,pn),mn.stop()};function en(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),N=!0}function nn(){cn(`WebGLRenderer: Context Restored.`),N=!1;let e=it.autoReset,t=gt.enabled,n=gt.autoUpdate,r=gt.needsUpdate,i=gt.type;Tt(),it.autoReset=e,gt.enabled=t,gt.autoUpdate=n,gt.needsUpdate=r,gt.type=i}function rn(e){un(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=at.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial&&dt.releaseShaderCache(e))})(e),at.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=lt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ct.setup(i,r,s,n,c);let h,g=yt;if(c!==null&&(h=ct.get(c),(g=bt).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*et()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*et()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ct.get(c).bytesPerElement:1,o=at.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),be===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),C=mt.get(n),C.init(t),D.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),P!==null&&P.updateLights(C.state.lightsArray),xe=this.localClippingEnabled,(be=ht.init(this.clippingPlanes,xe))===!0&&ht.setGlobalState(this.clippingPlanes,t),P!==null&&gt.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),C=D.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=at.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function dn(){mn.stop()}function pn(){mn.start()}let mn=new c_;mn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){ln=e,Et.setAnimationLoop(e),e===null?mn.stop():mn.start()},Et.addEventListener(`sessionstart`,dn),Et.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){un(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;P!==null&&P.renderStart(e,t);let n=Et.enabled===!0&&Et.isPresenting===!0,r=j!==null&&(V===null||n)&&j.begin(M,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(t),t=Et.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,V),C=mt.get(e,D.length),C.init(t),C.state.textureUnits=ot.getTextureUnits(),D.push(C),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,tn,t.reversedDepth),xe=this.localClippingEnabled,be=ht.init(this.clippingPlanes,xe),S=pt.get(e,T.length),S.init(),T.push(S),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,M.sortObjects)}hn(e,t,0,M.sortObjects),S.finish(),P!==null&&P.updateLights(C.state.lightsArray),M.sortObjects===!0&&S.sort(pe,me),(Ee=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1)&&_t.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&ht.beginShadows();let i=C.state.shadowsArray;if(gt.render(i,e,t),be===!0&&ht.endShadows(),(r&&j.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);Ee&&_t.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(S,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),Ee&&_t.render(e),gn(S,e,t)}V!==null&&z===0&&(ot.updateMultisampleRenderTarget(V),ot.updateRenderTargetMipmap(V)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),Ct.resetDefaultState(),re=-1,ie=null,D.pop(),D.length>0?(C=D[D.length-1],ot.setTextureUnits(C.state.textureUnits),be===!0&&ht.setGlobalState(M.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null,P!==null&&P.renderEnd()};function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=ut.update(e),a=e.material;a.visible&&S.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,we.z,s,t)}}else a.visible&&S.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),be===!0&&ht.setGlobalState(M.clippingPlanes,n),r&&U.viewport(ae.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new xr(1,1,{generateMipmaps:!0,type:e?O:x,minFilter:b,samples:Math.max(4,rt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:cr.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ce),(le=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),Ee&&_t.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),be===!0&&ht.setGlobalState(M.clippingPlanes,r),vn(e,n,r),ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ce,le),d!==void 0&&(r.viewport=d),M.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=Te);let r=at.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=dt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=at.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ey.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=at.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=Te),ot.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:cr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=at.get(r),b=C.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;ht.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||S===!0)&&(w=S===!0?Sn(r,t,i,s,h):xn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=v.uniforms;if(U.useProgram(w.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||ie!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(H,`projectionMatrix`,e.projectionMatrix),O.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(H,Ce.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&O.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,D=E=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(H,`sunShadowMap`,b.state.sunShadowMap,ot),b.state.directionalShadowMap.length>0&&O.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,ot),b.state.spotShadowMap.length>0&&O.setValue(H,`spotShadowMap`,b.state.spotShadowMap,ot),b.state.pointShadowMap.length>0&&O.setValue(H,`pointShadowMap`,b.state.pointShadowMap,ot)),i.isSkinnedMesh){O.setOptional(H,i,`bindMatrix`),O.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(H,`boneTexture`,e.boneTexture,ot))}i.isBatchedMesh&&(O.setOptional(H,i,`batchingTexture`),O.setValue(H,`batchingTexture`,i._matricesTexture,ot),O.setOptional(H,i,`batchingIdTexture`),O.setValue(H,`batchingIdTexture`,i._indirectTexture,ot),O.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(H,`batchingColorTexture`,i._colorsTexture,ot));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&vt.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=l4()),E){if(O.setValue(H,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&En(k,D),a&&r.fog===!0&&ft.refreshFogUniforms(k,a),ft.refreshMaterialUniforms(k,r,fe,de,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}ey.upload(H,Cn(v),k,ot)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ey.upload(H,Cn(v),k,ot),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(H,`center`,i.center),O.setValue(H,`modelViewMatrix`,i.modelViewMatrix),O.setValue(H,`normalMatrix`,i.normalMatrix),O.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,w),wt.bind(n,w)}}return w}function En(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=at.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),at.get(e.texture).__webglTexture=t,at.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=at.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,L=t,z=n;let r=null,i=!1,a=!1;if(e){let o=at.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,U.viewport(ae),U.scissor(oe),U.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)ot.setupRenderTarget(e);else if(o.__hasExternalTextures)ot.rebindTextures(e,at.get(e.texture).__webglTexture,at.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&at.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ot.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=at.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ot.useMultisampledRTT(e)===!1?at.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).floor(),oe.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=F),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ae),U.scissor(oe),U.setScissorTest(se),i){let r=at.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=at.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=at.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}re=-1};function er(e){let t=at.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=at.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=V===null?null:at.get(V).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=at.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=V===null?null:at.get(V).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await fn(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ot.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(ot.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ot.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(ot.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=at.get(e),r=at.get(t),h=at.get(n.__renderTarget),g=at.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,at.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,at.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||at.has(e)){let n=at.get(e),r=at.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,I),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){at.get(e).__webglFramebuffer===void 0&&ot.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ot.setTextureCube(e,0):e.isData3DTexture?ot.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ot.setTexture2DArray(e,0):ot.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){L=0,z=0,V=null,U.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=cr._getDrawingBufferColorSpace(e),t.unpackColorSpace=cr._getUnpackColorSpace()}},{sin:d4,cos:f4,PI:p4,max:m4,min:h4,pow:g4}=Math,_4=2*p4;function v4(e,t,n){let r=e[m4(0,t-1)],i=e[t],a=e[t+1],o=e[h4(e.length-1,t+2)];return i.map((e,t)=>e+.5*n*(a[t]-r[t]+n*(2*r[t]-5*e+4*a[t]-o[t]+n*(3*(e-a[t])+o[t]-r[t]))))}function y4(e,t,n,r=1,i=!1){let a=i?6:e.remote?8:12,o=e.remote?2:i?3:4,s=new K(n[0],n[1],-n[2]),c=[];for(let e=0;e<t.length-1;e++)for(let n=0;n<o;n++)c.push(v4(t,e,n/o));c.push(t.at(-1));let l=d4(t[0][0]*1.07+t[0][1]),u=new K,d=new K,f=new K;for(let t=0;t<c.length;t++){let[n,i,o,p,m]=c[t],h=c[m4(0,t-1)],g=c[h4(t+1,c.length-1)];u.set(g[0]-h[0],g[1]-h[1],h[2]-g[2]).normalize(),d.crossVectors(u,s).normalize(),f.crossVectors(d,u);let _=t/(c.length-1),v=.51+.42*d4(p4*g4(_,.74))+.23*_+.054*l;for(let t=0;t<a;t++){let s=f4(t*_4/a),c=d4(t*_4/a),u=c*m4(p,.03),h=s*m4(m,.025)*(1+.08*f4(6*t*_4/a)),g=r*v*(.63+.36*s+.055*f4(4*t*_4/a+l));e.vertex((n+d.x*u+f.x*h)*.001,(i+d.y*u+f.y*h)*.001,(-o+d.z*u+f.z*h)*.001,0xe5e7ec,g);let y=e.uv.length;e.uv[y-2]=c*.5+.5+l*2,e.uv[y-1]=_}}e.grid(a,c.length,!0)}function b4(e){for(let t=0;t<=10;t++)for(let n=0;n<40;n++){let r=n*_4/40,i=f4(r),a=d4(r),o=t/10,s=o*(2.75-1.89*g4(m4(i,0),.94)-.56*g4(Math.abs(a),3)+.05*d4(9*r));e.vertex(.119*a*d4(s),.159+.137*f4(s),-.124*i*d4(s)+.004,9669793,.63+.24*o)}e.grid(40,11,!0,!0);for(let t=-8;t<=8;t++){let n=t*.183,r=d4(n),i=-f4(n),a=2+24*d4(t*4.2)+24*Math.abs(r),o=165+14*d4(t*1.9),s=(e,t,r,i,a)=>[e*d4(n+r),t,-e*f4(n+r),i,a];y4(e,[s(87,222,-.34,13,5),s(119,165,-.23,26,16),s(124,101+a*.43,-.13,23,16),s(132,54+a*.64,0,16,11),s(o-21,a+13,.11,8,6),s(o,a,.19,0,0)],[r,.04,i],.66+.075*f4(t*2))}for(let t=-9;t<=9;t++){let n=t*.174,r=82+34*d4(4.6*t)+13*d4(t*2.1),i=t<0?-1:1,a=(e,t,r,a,o)=>[d4(n+r*i)*e,t,-f4(n+r*i)*e,a,o];y4(e,[[13,279,-8,8,5],a(66,282,-.36,26,14),a(118,238+9*d4(t*3.7),-.31,33,17),a(135,181,-.15,30,16),a(140,134+r*.18,.006,22,12),a(149,r+14,.112,12,8),a(169+11*d4(t*1.6),r,.26,0,0)],[d4(n),.27,-f4(n)],.87+.065*d4(t*4.1))}for(let t=-5;t<=5;t++){let n=t*.259,r=t<0?-1:1,i=23*d4(4.26*t),a=.037*f4(t*2.7),o=(e,t,i,a,o)=>[d4(n+i*r)*e,t,-f4(n+i*r)*e,a,o];y4(e,[[9,287,31,6,4],o(46,297,-.65,22,12),o(104,268+i*.38,-.38,25,13),o(148,209+i,-.18,21,13),o(163,178+i,a,13,8),o(167,170+i,.31,0,0)],[d4(n),.47,-f4(n)],.94+.06*f4(t)),y4(e,[o(95,253,-.2,5,4),o(143,207,-.12,9,5),o(159,144+i,.07,6,4),o(176,132+i,.31,0,0)],[d4(n),.2,-f4(n)],1.04,!0)}let t=(t,n=1,r=!1)=>y4(e,t,[0,.18,1],n,r);t([[10,262,51,8,6],[31,267,76,21,12],[59,234,105,31,14],[78,194,94,24,13],[104,160,76,16,10],[127,149,62,0,0]],.76),t([[19,263,60,9,5],[-5,267,81,22,12],[-49,235,103,31,13],[-80,194,86,23,14],[-102,151,64,15,9],[-99,125,67,0,0]],.74);for(let t of[-1,1]){let n=(n,r=1,i=!1)=>y4(e,n.map(([e,n,r,i,a])=>[e*t,n,r,i,a]),[t*.8,.1,.72],r,i);n([[55,238,75,12,8],[88,202,72,22,13],[100,153,58,15,10],[94,115,64,12,7],[81,96,84,0,0]],.69),n([[82,212,68,8,5],[99,177,61,14,9],[104,144,56,11,7],[99,103,56,7,5],[109,76,56,0,0]],.81),n([[69,253,48,8,6],[107,222,44,22,14],[117,182,31,22,10],[116,149,31,14,10],[123,115,37,7,5],[140,102,42,0,0]],.87),n([[84,210,85,3,2],[101,170,77,5,4],[93,135,80,3,2],[76,118,93,0,0]],1.14,!0),n([[91,236,58,8,3],[120,191,54,9,5],[125,170,50,6,3],[139,145,32,0,0]],1.08);for(let e=0;e<3;e++){let r=22*e+t*7;n([[32,265+r*.46,19,12,8],[79,246+r*.58,48-e*14,26,14],[116,210+r,42-e*14,32,16],[132,165+r,7-e*15,23,12],[146,147+r,-25-e*16,13,8],[162-e*3,151+r,-70-e*14,0,0]],.79+.077*e)}n([[51,288,24,6,4],[91,266,34,10,6],[126,220,52,12,6],[146,203,33,7,4],[162,207,13,0,0]],1.04),n([[10,284,23,7,4],[60,293,12,21,8],[105,263,-4,20,11],[132,242,-37,13,8],[155,242,-54,0,0]],.97)}t([[9,268,70,10,6],[47,277,78,24,14],[74,247,100,31,17],[88,212,95,23,14],[116,178,82,13,9],[147,174,59,0,0]],.91),t([[13,277,65,12,6],[-32,286,63,28,13],[-74,250,88,29,16],[-107,203,76,27,14],[-134,186,55,15,9],[-160,187,36,0,0]],.88),t([[10,246,91,5,4],[-1,278,105,19,12],[-29,271,117,27,14],[-57,231,125,25,13],[-89,206,104,17,9],[-125,199,82,0,0]],.95),t([[18,243,92,8,4],[28,277,104,17,11],[57,264,117,22,12],[80,226,117,18,10],[105,202,100,10,6],[133,196,84,0,0]],.98),t([[9,235,103,7,4],[2,269,119,10,8],[-12,245,136,14,8],[-24,202,138,12,8],[-45,183,133,7,5],[-67,174,115,0,0]],.83),t([[21,259,87,8,5],[31,280,106,17,10],[32,252,135,19,11],[23,207,148,15,9],[8,169,151,10,6],[-17,129,151,0,0]],1),t([[10,254,116,2,1],[12,227,142,4,3],[6,193,149,3,1.8],[-11,164,148,0,0]],1.1,!0),t([[26,247,129,2,1],[32,218,145,5,2.5],[23,180,145,2,1.6],[11,159,141,0,0]],1.04,!0),t([[-8,262,96,8,6],[-23,277,122,14,9],[-37,252,136,17,11],[-53,217,136,16,8],[-84,184,122,10,6],[-120,173,91,0,0]],1),t([[-28,271,124,1,1],[-43,243,146,4,2],[-71,196,123,4,2],[-114,186,105,0,0]],1.12,!0),t([[48,265,110,8,5],[75,256,121,15,7],[101,225,103,12,6],[127,218,86,7,4],[153,223,54,0,0]],1.02),t([[41,252,122,3,1],[55,222,131,4,3],[82,196,124,2,1],[108,184,96,0,0]],1.08,!0),t([[-21,262,104,2,1],[-42,251,137,7,4],[-77,219,131,5,3],[-113,211,103,3,2],[-146,217,87,0,0]],1.17),t([[-37,267,100,3,2],[-84,245,104,7,4],[-99,211,111,4,2],[-122,190,85,0,0]],1.11),t([[36,272,112,5,2],[44,259,138,6,4],[59,232,142,4,2],[92,205,126,0,0]],1.17),t([[28,279,92,6,4],[42,275,124,9,6],[47,243,129,6,4],[39,210,143,3,2],[24,176,155,0,0]],.93),t([[9,265,99,2,1],[14,266,137,5,4],[10,247,151,4,2],[10,197,152,0,0]],1.12,!0);for(let t of[-1,1])for(let n=0;n<4;n++){let r=n*35-50;y4(e,[[12,268,r*.55,7,4],[15+t*36,297-n*3,r*.72,26,14],[t*66,281+n*2,r,25,15],[t*99,262+n*3,r-15,15,10],[t*(119+9*d4(n*4)),266+n*4,r-49,0,0]],[t*.65,1,.2],.88+.05*n)}y4(e,[[18,252,82,7,4],[29,287,76,17,9],[46,308,55,19,9],[78,302,32,13,6],[98,290,17,0,0]],[.3,1,1],.99),y4(e,[[9,245,83,7,5],[-2,291,66,18,10],[-29,307,37,22,11],[-68,296,17,17,8],[-103,279,5,0,0]],[-.3,1,1]),y4(e,[[19,277,72,2,1],[22,307,62,5,3],[42,323,50,5,2],[68,319,25,3,2],[83,314,10,0,0]],[0,.47,1],1.05,!0),y4(e,[[23,264,65,3,2],[42,296,46,6,3],[68,308,3,5,3],[92,326,-44,0,0]],[0,1,.6],1.05,!0)}function x4(e,t,n){for(let t=0;t<3;t++){let n=[];for(let e=0;e<=36;e++){let r=e/36,i=2*p4*t/3+3*_4*r,a=1-.35*r;n.push([-105-32*d4(r*p4)+14*a*d4(i),187-180*r,-55-91*r-6*a*d4(i*2),10*a,9*a])}y4(e,n,[-.46,0,-.94],.91+.06*t,!0)}e.shape(t,[[-.015,.013,.015,-.104,.152,0xa26435],[-.012,.016,.017,-.104,.152,0xffdf84],[-.009,.017,.017,-.104,.151],[.006,.018,.018,-.106,.145],[.009,.019,.019,-.106,.144,0xffdf84],[.012,.018,.018,-.106,.143,0xebac4c]],14),e.jewel(-.105,0,.166,.009,.015,n);for(let t=-1;t<=1;t++)y4(e,[[-105+t*5,-10,-153,7,4],[-103+t*10,-29,-163,10,7],[-110+t*8,-53,-180,9,5],[-131+t*14,-81+t*7,-189,0,0]],[-.38,0,-1],1+t*.08)}function S4(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=1536,e.height=768;let t=e.getContext(`2d`),n=(e,n)=>{t.fillStyle=e,t.fill(new Path2D(n))},r=(e,n,r,i,a)=>{t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fillStyle=a,t.fill()},i=(e,n,i,a,o)=>{t.save(),t.translate(e,n),t.scale(i,a);let s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,o),s.addColorStop(1,o.slice(0,7)+`00`),r(0,0,1,1,s),t.restore()},a=(e,n,...r)=>{let i=t.createLinearGradient(0,e,0,n);return r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),i};function o(e,o){if(t.save(),t.scale(e,1),i(64,18,38,18,`#fb788038`),i(45,-9,43,22,`#aa514766`),i(24,-4,15,28,`#b4615352`),i(54,-18,27,9,`#fff0df70`),n(`#c7806a5e`,`M14 -22 Q29 -24 53 -32 Q71 -37 88 -26 Q66 -31 58 -28 Q22 -16 14 -22`),n(a(-35,-20,`#62515a`,`#4b3031`,`#835348`),`M14 -25 C29 -26 48 -34 62 -35 Q73 -35 88 -25 C71 -31 66 -30 59 -29 Q36 -23 23 -20 Q16 -20 14 -25`),n(`#382538`,`M20 -20 Q43 -27 59 -29 Q47 -26 38 -23 L24 -20 L17 -21 Z`),n(`#ae8780`,`M27 -26 Q56 -36 65 -34 L49 -31 Z`),n(`#bf705a`,`M19 -9 C34 -18 60 -19 74 -15 Q46 -19 19 -9`),n(`#ad634f9c`,`M28 10 Q39 19 55 14 Q41 16 28 10`),n(`#fff4df9c`,`M44 18 L61 14 L57 17 Z`),o){n(`#cd8268`,`M18 6 Q45 -4 78 3 Q50 5 18 6`),n(`#321f2d`,`M17 6 C39 8 65 5 82 0 L75 5 L80 4 C70 10 36 13 17 6`),t.restore();return}let s=`M18 5 C28 -5 39 -9 55 -9 Q69 -9 75 -6 Q67 9 53 11 C38 13 26 10 18 5 Z`;n(`#ad6258`,`M16 6 Q36 -17 79 -9 Q67 12 54 12 Q28 14 16 6`),n(a(-10,11,`#918591`,`#dad7e2`,`#fffaff`,`#fff8ed`),s),t.save(),t.clip(new Path2D(s)),t.translate(45,0),r(0,-2,13.2,14.3,`#161827`),r(0,-1.8,11.7,13.2,a(-11,12,`#11203b`,`#0e4054`,`#128b97`,`#69e5d7`,`#d6ffc2`));for(let e=0;e<30;e++)t.rotate(Math.PI/15),n(e%3?`#a7fff438`:`#0c42595b`,`M0 6 L.6 11 L-.45 10 Z`);r(0,-2,5.7,8.3,`#0c2134`),r(0,-3,3.8,6.2,`#071326`),n(`#76fce9`,`M-9 4 Q0 11 9 4 Q2 13 -6 8 Z`),n(`#1510256b`,`M-23 -13 H22 L18 0 Q0 -6 -21 3 Z`),i(-5*e,-5,7,6,`#f1ffffd0`),r(-5.7*e,-4.2,2.85,2.6,`#ffffff`),r(-9*e,-1,1,.9,`#d5fcff`),r(7*e,5.4,1.7,1.35,`#efffff`),r(5*e,7,.85,.8,`#f8ffc3`),t.restore(),n(`#44202a`,`M16 6 C31 -10 49 -14 72 -12 L78 -13 L75 -9 L78 -10 Q76 -4 68 -2 C57 -10 32 -5 16 6`),n(`#1e1925`,`M16 6 C29 -7 47 -12 70 -10 L80 -13 L73 -7 L78 -9 L69 0 L69 -5 Q39 -10 16 6`),n(`#281726`,`M64 7 L74 -5 L73 -1 Z`),n(`#663e40`,`M55 11 Q63 10 69 4 Q65 11 55 11`),n(`#ffd7bd`,`M22 8 Q32 13 42 13 Q29 15 22 8`),t.restore()}for(let e=0;e<2;e++){t.save(),t.scale(3,3),t.translate(128+e*256,128),t.fillStyle=a(-128,128,`#9a5b52`,`#cd8364`,`#f9be9b`,`#ffcfac`,`#ffcfad`,`#ffc5a3`,`#e09c7d`),t.fillRect(-128,-128,256,256),i(0,24,102,103,`#fff0db82`);for(let t of[-1,1])i(t*105,10,33,128,`#cc654c81`),i(t*82,70,31,58,`#e385685e`),i(t*10,27,8,23,`#df7f6459`),o(t,e===1);i(0,18,6,24,`#fff9e4ac`),i(0,43,15,8,`#e48e71a6`),n(`#bf6a5480`,`M-10 42 Q-5 41 0 44 L10 42 Q4 46 1 48 Z`),n(`#a55648`,`M-10 42 Q-9 39 -5 42 L-3 43 Z M5 43 Q10 39 10 42 Z`),i(-1,35,5,4,`#fff4dec9`),n(`#fff2d5`,`M-4 35 L-1 33 L2 35 L-2 36 Z`),i(0,69,31,7,`#dd7a6c6f`),i(0,79,19,4,`#b8554048`),n(`#cf7963`,`M-27 66 Q-17 67 -6 65 L0 66 L7 65 Q17 66 26 64 Q2 71 -27 66`),n(`#6a3231`,`M-29 65 Q-20 67 -5 66 L2 67 L16 66 L28 63 Q19 68 6 68 Q-20 69 -29 65`),n(`#9a5047`,`M-27 67 L-29 64 L-23 67 Z M21 66 Q28 61 30 64 Z`),n(`#fff1dc`,`M-11 72 Q0 74 9 71 Q-4 76 -11 72`),t.restore()}let s=new Cu(e);return s.colorSpace=xt,s.anisotropy=4,s}var C4=[[22,0,-90,-90,-90],[25,19,-80,-99,-60],[32,33,-64,-104,-29],[48,56,-38,-106,13],[64,75,-18,-109,42],[79,88,-7,-111,61],[98,94,-3,-110,81],[116,101,0,-109,98],[133,104,0,-106,106],[146,105,0,-105,112],[162,106,0,-110,116],[188,106,0,-111,114],[213,102,0,-104,106],[239,87,0,-89,91],[261,61,0,-63,69],[277,32,0,-31,33],[281,0,0,0,0]];function w4(e,t){let n=C4[Math.max(0,e-1)],r=C4[e],i=C4[e+1],a=C4[Math.min(e+2,C4.length-1)];return r.map((e,r)=>e+.5*t*(i[r]-n[r]+t*(2*n[r]-5*e+4*i[r]-a[r]+t*(3*(e-i[r])+a[r]-n[r]))))}var T4=(e,t,n,r)=>Math.exp(-e*e/(n*n)-t*t/(r*r));function E4(){let e=[],t=[],n=[],r=4*(C4.length-1);for(let i=0;i<=r;i++){let r=Math.min(C4.length-2,Math.floor(i/4)),[a,o,s,c,l]=w4(r,i/4-r);for(let r=0;r<80;r++){let u=2*Math.PI*(r/80-.5),d=o*Math.sin(u),f=Math.cos(u),p=Math.abs(d),m=s+(f>0?(c-s)*f**.67:(s-l)*f);if(f>0&&(m-=12*T4(d,a-118,9,32)+14*T4(d,a-104,9,11)+4*T4(d,a-100,18,7),m-=3.5*T4(d,a-72,23,5)+2.2*T4(d,a-65,16,4),m+=2*T4(d,a-57,18,5),m-=3.2*T4(p-58,a-117,25,12)+2*T4(p-45,a-140,22,10)),e.push(d*.001,a*.001,m*.001),t.push(f>0?.25-d/512:.25-Math.sign(d)*.23,Math.min(.99,.5+(a-140)/256)),i){let e=(i-1)*80+r,t=(i-1)*80+(r+1)%80;n.push(e,e+80,t,t,e+80,t+80)}}}let i=new as;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`uv`,new Y(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var e3,t3,n3=new Map;function r3(e){if(e3??=E4(),t3??=S4(),!n3.has(e)){let t={value:0},n=new im({map:t3,roughness:.88});n.onBeforeCompile=e=>{e.uniforms.lids=t,e.fragmentShader=`uniform float lids;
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
      `)},n3.set(e,{mat:n,blink:t})}let{mat:t,blink:n}=n3.get(e),r=new Sc(e3,t);return r.castShadow=!0,{mesh:r,animate(t){let r=(t+e*1.41)%8.29,i=Math.min(Math.abs(r-3.44),Math.abs(r-8.1));n.value=Math.max(0,Math.min(1,1.43-i*13))}}}var{sin:i3,cos:a3,PI:o3,abs:s3,max:c3,min:l3,pow:u3}=Math,d3=o3*2,f3=e=>c3(0,l3(1,e)),p3=e=>f3(e)**2*(3-2*f3(e)),m3=(e,t,n)=>new K(e,t,n),h3=1516346,g3=923176,_3=2703198,v3=0xfff6dc,y3=0xdbc9b0,b3=0xffe6aa,x3=5846831,S3=8474167,C3=3745841,w3=0xebac4c,T3=0xa26435,E3=0xffdf84,e6=new Set([0xf1a886,0xd78b74,0xffc6a1,0xffba96,0xffbe9c,0xf4ab90]),t6=[-1,1],n6=[[1205622,1810338,6881267],[8464183,0xd94c48,0xffb494],[4669063,9333965,0xe9beff],[1593928,4298311,0xb7ff91]],r6=new Set([w3,T3,E3,b3,0xeffdfa,0x9ebad2,6322835,0xf5bc51,9720614,0xd4f7ff,8899807,3895438]),i6=new Set(n6.map(e=>e[2])),a6=new Set([x3,S3,C3,7684652,3745579]),o6=class{positions=[];colors=[];indices=[];finish=[];uv=[];tint=new J;vertex(e,t,n,r,i=1){this.positions.push(e,t,n);let a=this.tint.setHex(r);this.colors.push(a.r*i,a.g*i,a.b*i),this.finish.push(r6.has(r)?255:0,i6.has(r)?255:0,r===0xe5e7ec?255:e6.has(r)?90:0,a6.has(r)?255:0),this.uv.push((e+.61*n)*2.3,(t-.25*n)*2.3)}grid(e,t,n=!1,r=!1){let i=this.positions.length/3-e*t;for(let a=1;a<t;a++)for(let t=0;t<(n?e:e-1);t++){let n=i+(a-1)*e+t,o=n-t+(t+1)%e;r?this.indices.push(n,n+e,o,o,n+e,o+e):this.indices.push(n,o,n+e,o,o+e,n+e)}}shape(e,t,n=12,r=0){for(let[i,a,o=a,s=0,c=0,l=e]of t)for(let e=0;e<n;e++){let t=e*d3/n;this.vertex(s+i3(t)*a,i+i3(t)*a*r,c+a3(t)*o,l)}this.grid(n,t.length,!0,t[0][0]>t.at(-1)[0])}egg(e,t,n,r,i,a,o,s=10,c=0){let l=[],u=c3(4,Math.ceil(s*.55));for(let e=0;e<=u;e++){let s=o3*e/u;l.push([n-a*a3(s),i*i3(s),o*i3(s),t,r])}this.shape(e,l,s,c)}lock(e,t,n=[0,0,1],r=7,i=0){let a=m3(...n);for(let n=0;n<t.length;n++){let[o,s,c,l,u=l,d=e]=t[n],f=m3(...t[l3(n+1,t.length-1)]).sub(m3(...t[c3(n-1,0)])).normalize(),p=f.clone().cross(a).normalize(),m=p.clone().cross(f);for(let e=0;e<r;e++){let t=i3(d3*e/r)*l,n=a3(d3*e/r)*u,a=i*(.22*a3(d3*e/r)-.27+.102*a3(d3*e*4/r));this.vertex(o+p.x*t+m.x*n,s+p.y*t+m.y*n,c+p.z*t+m.z*n,d,1+a)}}this.grid(r,t.length,!0)}cord(e,t,n){this.lock(e,n.map(e=>[...e,t]),[.16,.17,1],6)}jewel(e,t,n,r,i,a,o=1){this.shape(w3,[[t-i,0,0,e,n,T3],[t,r,.011,e,n],[t+i,0,0,e,n,E3]],4),this.shape(a,[[t-i*.73,0,0,e,n+.004*o],[t,r*.7,.014,e,n+.004*o],[t+i*.73,0,0,e,n+.004*o,v3]],4)}build(){let e=new as;return e.setAttribute(`position`,new Y(this.positions,3)),e.setAttribute(`color`,new Y(this.colors,3)),e.setAttribute(`finishType`,new vo(this.finish,4,!0)),e.setAttribute(`uv`,new Y(this.uv,2)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function s6(e,t,n,r){for(let t of t6)e.egg(0xf1a886,t*.105,.113,-.003,.022,.035,.017,14,t*.38),e.egg(0xd78b74,t*.11,.115,-.011,.014,.023,.011,12,t*.38),e.egg(w3,t*.114,.089,-.013,.006,.007,.007,8),t<0&&(e.cord(w3,.002,[[-.114,.09,-.013],[-.119,.064,-.018]]),e.jewel(-.119,.057,-.019,.008,.018,r,-1));b4(e),x4(e,t,r)}function c6(e,t,n,r){for(let[i,a,o,s=2,c=0]of r){for(let[r,l,u,d,f,p=0]of n)for(let n=0;n<=s;n++){let m=i+(a-i)*n/s,h=d+(f-d)*m,g=i3(m*o3),_=c+.002*g;e.vertex(t*(l+_)*i3(h),r+p*m,-(u+_)*a3(h),o,.89+.15*g)}e.grid(s+1,n.length,!1,t>0)}}function l6(e,t,n,r){e.shape(0xffc6a1,[[.453,.084,.072],[.517,.054,.053,0,.008,0xffba96],[.55,.046,.049,0,.009,0xffbe9c],[.577,.046,.049,0,.007,0xf4ab90],[.634,.05,.056]],20),e.shape(g3,[[-.077,.068,.066],[-.052,.149,.108],[.045,.163,.113],[.132,.133,.093],[.204,.131,.093],[.264,.149,.103,0,0,h3],[.339,.179,.114],[.402,.188,.108],[.444,.186,.096],[.478,.128,.077],[.497,.076,.065]],24);for(let n of t6){c6(e,n,[[.017,.168,.118,.1,o3,.014],[.048,.164,.116,.07,o3],[.128,.144,.107,.03,o3],[.205,.14,.105,.14,o3],[.265,.155,.114,.25,o3],[.338,.184,.128,.39,o3],[.414,.194,.119,.5,o3],[.458,.176,.098,.44,o3],[.488,.105,.086,.15,o3]],[[0,.017,E3,1],[.017,.14,_3,3],[.14,1,h3,15]]),c6(e,n,[[.134,.147,.113,.03,.08],[.195,.146,.113,.071,.32],[.297,.172,.128,.23,.66],[.349,.19,.138,.34,.91],[.363,.192,.139,.37,.76],[.367,.192,.14,.38,.96],[.438,.196,.126,.48,1.07],[.493,.116,.101,.24,1.17]],[[0,.083,E3,1],[.083,.87,t,6],[.87,.94,w3,1],[.94,1,_3,1]]),e.cord(T3,.0027,[[n*.125,.33,-.097],[n*.102,.259,-.091],[n*.094,.2,-.08],[n*.101,.118,-.082]]),e.lock(w3,[[n*.09,.194,-.088,0],[n*.103,.247,-.088,.004],[n*.139,.283,-.067,0]]);for(let t=0;t<2;t++)e.egg(E3,n*(.063+.008*t),.181+.048*t,-.1-.008*t,.007,.007,.005)}for(let t of t6)e.lock(v3,[[t*.053,.452,-.06,.032,.019,y3],[t*.034,.424,-.101,.036,.017],[t*.008,.391,-.126,.038,.019,y3],[t*.013,.326,-.137,.03,.017],[t*.012,.266+t*.018,-.136,.019,.011],[t*.004,.224+t*.02,-.123,0]]),e.lock(0xc7ad91,[[t*.036,.44,-.12,0],[t*.006,.394,-.142,.006],[t*.022,.344,-.153,0]]),e.lock(b3,[[t*.015,.36,-.149,0],[t*.027,.318,-.15,.003],[t*.006,.246,-.132,0]]);e.shape(h3,[[.445,.095,.096],[.503,.081,.074],[.529,.084,.074],[.534,.066,.061]],20,-.09);let i=[[.44,.196,.139,.049,h3],[.448,.204,.154,.049,w3],[.455,.205,.155,.049,E3],[.455,.206,.155,.049,t],[.475,.192,.148,.044,n],[.494,.161,.123,.04,t],[.482,.162,.122,.036,h3],[.48,.169,.133,.035,t],[.493,.163,.128,.033,n],[.511,.135,.106,.022,t],[.511,.121,.103,.019,h3],[.526,.117,.098,.014,t],[.534,.106,.094,.014,n],[.537,.08,.081,.014,t],[.5,.058,.061,0,g3]];for(let[t,n,r,a,o]of i)for(let i=0;i<40;i++){let s=d3*i/40,c=c3(0,a3(s)),l=i3(s),u=c**2,d=a/.05,f=c3(0,1-1.08*s3(l-.35*(1-d)))*c;e.vertex(l*n,t+(.023*l-.091*f)*d-.018*c3(0,-a3(s)),-a3(s)*r-.014*u*d,o,1-.19*u)}e.grid(40,i.length,!0,!0);for(let t of t6)for(let n=0;n<2;n++)e.lock(n?w3:E3,[[0,.395-n*.012,-.168,.008],[t*.034,.408-n*.014,-.17,.008,.004],[t*(.071-n*.012),.445-n*.019,-.158,0]]);e.jewel(0,.39,-.17,.033,.048,r,-1),e.jewel(0,.326,-.157,.009,.021,n,-1),e.shape(t,[[.022,.174,.136],[.055,.165,.13,0,0,n],[.067,.155,.121],[.07,.159,.123,0,0,h3],[.077,.16,.125],[.084,.16,.125,0,0,n],[.097,.155,.12],[.105,.151,.117,0,0,h3]],26,-.135),e.shape(C3,[[.036,.185,.147],[.042,.187,.149,0,0,S3],[.047,.186,.148],[.083,.176,.136],[.088,.176,.136,0,0,S3],[.093,.175,.134],[.094,.162,.128]],28,.136);for(let t of t6){e.cord(w3,.005,[[t*.012,.037+t*.002,-.151],[t*.052,.046+t*.007,-.146],[t*.052,.083+t*.008,-.137],[t*.012,.088+t*.002,-.142]]),e.cord(S3,.01,[[t*.115,.093+t*.016,-.1],[t*.12,.058+t*.018,-.115],[t*.123,.032+t*.021,-.113]]);for(let n=0;n<2;n++)e.egg(T3,t*(.074+.02*n),.06+t*.015,-.135+.01*n,.006,.006,.005,7)}for(let t=0;t<2;t++)e.cord(t?E3:w3,.0027,[[.047,.05,-.152],[.111,-.002+t*.016,-.145],[.155,-.019+t*.027,-.105],[.187,-.004+t*.017,-.056],[.182,.065,-.017]]);e.jewel(0,.063,-.151,.032,.029,t,-1),e.lock(x3,[[-.119,.085,-.103,.016,.006],[-.127,.052,-.109,.017,.01],[-.128,.012,-.117,.017,.007],[-.125,-.014,-.125,0]]),e.jewel(-.127,.02,-.126,.018,.028,n,-1),e.cord(w3,.003,[[-.127,.006,-.133],[-.135,-.015,-.141],[-.133,-.032,-.149]]),e.shape(t,[[-.114,.015,.008,-.143,-.15,n],[-.055,.009,.008,-.134,-.149],[-.043,.008,.007,-.132,-.149,h3],[-.039,.011,.01,-.132,-.149,w3],[-.03,.011,.009,-.133,-.149,E3],[-.027,.005,.004,-.133,-.149]],10,.37),e.shape(t,[[.267,.028,.014,0,.207,h3],[.302,.093,.049,0,.16],[.345,.135,.064,0,.141],[.38,.174,.091,0,.107,n],[.398,.18,.091,0,.104],[.424,.195,.114,0,.078],[.461,.168,.092,0,.076,n],[.49,.126,.082,0,.064],[.513,.096,.057,0,.06,h3]],20);for(let t of t6)e.cord(w3,.005,[[t*.183,.45,.072],[t*.149,.406,.164],[t*.087,.337,.208],[0,.303,.216]]),e.cord(b3,.003,[[t*.174,.461,.08],[t*.116,.436,.179],[0,.413,.196]]),e.lock(n,[[t*.151,.407,.156,0],[t*.096,.394,.188,.007],[t*.024,.383,.2,0]]);e.jewel(0,.324,.212,.036,.055,r)}function u6(e,t,n,r){e.shape(v3,[[-.319,.027,.034],[-.292,.049,.054,0,0,y3],[-.261,.056,.06],[-.242,.053,.056,0,0,0xb69a85],[-.228,.06,.062],[-.216,.059,.061,0,0,y3],[-.185,.06,.066,0,-.007],[-.137,.061,.071,0,-.005],[-.1,.064,.071,0,0,y3],[-.052,.068,.073],[.002,.046,.049],[.016,.027,.026],[.02,0]],16,t*.12);for(let n of t6)e.lock(y3,[[t*.053,-.193,n*.026,0],[t*.027,-.212,n*.053,.004],[t*-.019,-.222,n*.056,0]]);let i=t>0,a=[[-.098,.074,.08,T3],[-.092,.077,.084,w3],[-.086,.078,.085,E3],[-.082,.078,.085,g3],[-.069,.077,.084,n],[-.043,.08,.084,h3],[-.017,.084,.082,_3],[.022,.08,.071,_3],[.043,.068,.054,h3],[.057,.042,.036,_3],[.059,0,0,h3]];for(let[n,r,o,s]of a)for(let a=0;a<24;a++){let c=d3*a/24,l=i3(c),u=c3(0,l)**4,d=f3((.04-n)*8),f=i?1:.69;e.vertex(t*(r*l+.014*u*d),n*f-d*(.063*u-.023*(1-s3(l)))*f,-a3(c)*o,s)}e.grid(24,a.length,!0,t>0);for(let n of t6){let a=i?1:.69;e.lock(E3,[[-t*.036,.028,n*.052,0],[t*.01,.01,n*.079,.006,.003],[t*.055,-.001,n*.066,.008,.004],[t*.087,-.041*a,n*.019,0]]),e.lock(w3,[[0,-.066*a,n*.084,0],[t*.038,-.038*a,n*.078,.011,.004],[t*.047,-.022*a,n*.075,0]]),e.lock(r,[[t*.042,-.072*a,n*.074,0],[t*.07,-.05*a,n*.049,.006,.004],[t*.089,-.061*a,n*.014,0]])}}function d6(e,t,n,r,i){e.shape(y3,[[-.091,.047,.049],[-.061,.056,.055,0,0,v3],[-.039,.059,.057],[-.006,.052,.055,0,0,y3],[.024,.047,.046],[.052,.026,.03]],14,t*.17),e.shape(C3,[[-.272,.032,.037],[-.224,.035,.041],[-.185,.038,.045,0,0,x3],[-.122,.05,.053],[-.085,.058,.059,0,0,S3],[-.064,.064,.064],[-.059,.064,.064,0,0,T3],[-.057,.055,.056]],14),c6(e,t,[[-.258,.038,.043,1.55,1.58],[-.21,.042,.048,.35,2.81],[-.161,.051,.054,-.12,3.25],[-.112,.058,.061,-.24,3.38],[-.071,.068,.068,-.24,3.38],[-.037,.068,.066,.54,2.59],[-.019,.067,.065,1.54,1.58]],[[0,.042,w3,1],[.042,.27,_3,3],[.27,.73,h3,6],[.73,.958,_3,3],[.958,1,w3,1]]),e.lock(n,[[t*.042,-.227,0,0],[t*.06,-.128,0,.023,.005],[t*.073,-.079,0,.02,.006],[t*.07,-.034,0,0]],[t,0,0]),e.shape(w3,[[-.242,.038,.044],[-.237,.04,.046,0,0,E3],[-.23,.038,.045]],14,-t*.35);for(let n of t6)e.cord(E3,.0035,[[t*.038,-.214,n*.023],[t*.05,-.169,n*.028],[t*.052,-.131,n*.044],[t*.024,-.097,n*.062],[t*.007,-.077,n*.069]]),e.lock(r,[[t*.027,-.169,n*.042,0],[t*.013,-.146,n*.056,.005,.004],[t*.008,-.108,n*.062,0]]);e.jewel(0,-.11,-.061,.012,.027,i,-1),e.shape(C3,[[-.327,.018,.039,0,0,x3],[-.307,.031,.052,0,-.003],[-.286,.033,.049,0,-.003],[-.261,.032,.039],[-.24,.033,.039]],12);for(let n=0;n<4;n++){let r=-.04+n*.025,i=[.061,.071,.068,.052][n],a=-.307+.002*n,o=t>0?[[t*.013,a,r,.013],[t*.022,a-.018,r,.014],[-t*.001,a-.04,r,.012,.011,x3],[-t*.023,a-.035,r,.011],[-t*.031,a-.014,r,.009],[-t*.03,a-.009,r,0]]:[[t*.01,a,r,.013],[t*.011,a-i*.4,r,.012],[-t*.001,a-i*.81,r,.011],[-t*.014,a-i,r,.008,.009,x3],[-t*.018,a-i,r,0]];e.lock(C3,o,[0,0,1],8)}e.lock(x3,[[-t*.007,-.266,-.024,.016],[-t*.023,-.285,-.042,.018],[-t*.035,-.31,-.048,.014],[-t*.036,-.327,-.035,.012],[-t*.032,-.332,-.03,0]],[0,0,1],8)}function f6(e,t,n,r){e.shape(g3,[[-.47,.038,.053],[-.428,.056,.06],[-.389,.058,.066],[-.358,.063,.067],[-.325,.061,.066,0,0,1054502],[-.299,.068,.075,0,0,h3],[-.21,.073,.082],[-.131,.083,.092,0,0,h3],[-.051,.09,.101],[.024,.088,.085],[.074,.064,.055]],16),e.hemStart=e.positions.length/3;let i=t>0?.034:0;c6(e,t,[[-.316-i,.178,.145,1.87,1.88],[-.262-i,.154,.142,1.16,2.41],[-.182-i,.122,.136,.42,2.95],[-.116,.111,.135,-.09,3.29],[-.066,.107,.131,-.42,3.56],[-.012,.097,.123,-.8,3.86],[.016,.084,.109,-.84,3.89],[.041,.06,.088,-.88,3.9]],[[0,.02,T3,1],[.02,.046,E3,1],[.046,.15,n,2],[.15,.167,w3,1],[.167,.41,_3,4],[.41,.84,h3,7],[.84,.96,n,2],[.96,1,w3,1]]),e.lock(r,[[t*.161,-.293-i,.036,0],[t*.144,-.232-i,.028,.008,.004],[t*.119,-.157,0,.007,.004],[t*.101,-.094,-.051,0]],[t,0,0]),e.lock(w3,[[t*.145,-.262-i,-.04,0],[t*.13,-.196-i,-.059,.008,.004],[t*.084,-.131,-.098,0]],[t,0,-.6])}function p6(e,t){e.shape(C3,[[-.444,.048,.061],[-.37,.05,.064],[-.336,.053,.061,0,0,x3],[-.316,.048,.056],[-.298,.051,.06],[-.277,.048,.056],[-.26,.05,.059],[-.202,.058,.066,0,.007],[-.149,.067,.073,0,.012,x3],[-.105,.068,.074,0,.009],[-.055,.064,.07,0,.004],[-.02,.061,.068],[.011,.057,.066],[.035,.033,.031]],16);let n=[[-.091,.067,.076,x3],[-.08,.072,.081,S3],[-.036,.073,.081,C3],[-.03,.075,.082,w3],[-.022,.074,.08,E3],[-.02,.063,.069,x3]];for(let[t,r,i,a]of n)for(let n=0;n<20;n++){let o=d3*n/20;e.vertex(r*i3(o),t+.065*c3(0,a3(o))**3-.014*c3(0,-a3(o)),-i*a3(o),a)}e.grid(20,n.length,!0,!0),e.lock(h3,[[0,.047,-.08,0],[0,.006,-.082,.037,.009],[0,-.041,-.084,.034,.008],[0,-.1,-.073,.025,.007],[0,-.215,-.062,0]],[0,0,-1],8),e.jewel(0,-.026,-.092,.016,.034,t,-1);for(let t of t6)e.cord(w3,.0029,[[0,-.151,-.068],[t*.032,-.081,-.073],[t*.052,-.052,-.058]]),e.cord(0xb28355,.002,[[t*.066,-.122,-.011],[t*.057,-.19,-.015],[t*.049,-.268,-.016],[t*.049,-.335,-.023]]),e.cord(0xb28355,.002,[[t*.025,-.102,.085],[t*.021,-.187,.076],[t*.017,-.26,.059],[t*.013,-.345,.066]]);e.shape(x3,[[-.373,.056,.068],[-.342,.058,.071,0,0,S3],[-.338,.057,.071,0,0,w3]],16,.34),e.jewel(0,-.075,.083,.019,.036,S3)}function m6(e){e.shape(C3,[[-.092,.061,.127,0,-.051,g3],[-.066,.065,.133,0,-.051],[-.05,.063,.138,0,-.056,x3],[-.033,.06,.131,0,-.055],[-.009,.056,.102,0,-.032],[.012,.054,.081,0,-.012],[.033,.053,.067],[.063,.051,.064]],18),e.shape(T3,[[-.068,.065,.134,0,-.05],[-.062,.066,.135,0,-.051]],18),e.shape(C3,[[-.095,0,0,0,.023,g3],[-.095,.055,.052,0,.023,g3],[-.071,.059,.054,0,.025,x3],[-.053,.059,.055,0,.025]]),e.shape(g3,[[-.094,0,0,0,-.101],[-.094,.041,.067,0,-.101],[-.086,.057,.078,0,-.104],[-.072,.062,.081,0,-.101]]);for(let t of t6)e.cord(T3,.0035,[[t*.051,-.034,-.133],[t*.031,-.02,-.132],[t*.014,-.012,-.132],[0,-.009,-.134]]),e.cord(S3,.0035,[[t*.05,.008,-.051],[t*.026,.023,-.072],[0,.036,-.071]])}function h6(e,t,n,r){function i(t,n,r,i){let a=s3(t),o=u3(n,3.4),s=t*(.236+.045*n+.052*n*n)+Math.sign(t)*.064*u3(c3(0,(n-.48)/.52),1.5),c=-n*1.01+o*(.29*s3(a-.36)+.046*s3(i3(o3*(a-.36)*1.6))),l=a3(a*o3*3.72+.65*n),u=.002+.206*n+.044*n*n-a*a*(.099-.108*n)+(.012+n*.025)*l+.005*a3(7.2*o3*a-2*n)+r,d=r6.has(i)||i6.has(i)?1:(.69+.26*l+.1*a3(7.2*o3*a-2*n))*(.74+.49*p3(n*4));e.vertex(s,c,u,i,d)}for(let r of t6){function a(t,n,a,o=0,s=1,c=4,l=0){let u=c3(1,Math.ceil(24*(s-o)));for(let e=0;e<=u;e++){let d=o+(s-o)*e/u;for(let e=0;e<=c;e++){let o=t+(n-t)*e/c,s=typeof a==`function`?a(o,d):a;i(r*c3(1e-5,o),d,l,s)}}e.grid(c+1,u+1,!1,r===1)}function o(t,n,a=.006){for(let o=0;o<n.length-1;o++){let[s,c,l]=n[o],[u,d,f]=n[o+1],p=c3(1,Math.ceil(s3(s-u)*28),Math.ceil(s3(c-d)*32)),m=(u-s)*.3,h=d-c,g=Math.hypot(m,h)||1;for(let e=0;e<=p;e++){let n=e/p,o=s*(1-n)+u*n,_=c*(1-n)+d*n,v=(l*(1-n)+f*n)*.5/g;i(r*(o-h*v/.3),_+m*v,a,t),i(r*(o+h*v/.3),_-m*v,a,t)}e.grid(2,p+1,!1,r===1)}}a(0,.81,(e,t)=>t<.11?g3:e<.45&&t<.8?h3:t>.93?2445412:2571872,0,1,22),a(.81,.84,w3,0,1,1),a(.84,.96,t),a(.96,.99,E3,0,1,1),a(.99,1,T3,0,1,1),a(0,.2,t,.49,1,6,.004),a(.057,.093,n,.517,.97,1,.006),a(0,.031,w3,.475,1,2,.004),a(.19,.213,w3,.51,1,2,.004),a(0,1,w3,.973,1,28,.005),a(0,1,b3,.988,.995,28,.006),a(0,1,w3,.944,.952,28,.005),a(.86,.89,n,0,1,1,.002);for(let e=0;e<6;e++){let t=.146+.137*e;o(b3,[[.909,t,0],[.929,t+.014,.011],[.909,t+.031,0]]),o(w3,[[.91,t,0],[.873,t+.014,.01],[.91,t+.031,0]]),o(6341309,[[.915,t+.032,0],[.911,t+.047,.008],[.91,t+.095,0]])}for(let e=0;e<3;e++){let t=.618+.093*e;o(2125958,[[.71,t-.04,0],[.646,t+.009,.018],[.61,t+.066,0]]),o(2454666,[[.77,t+.002,0],[.733,t+.045,.014],[.605,t+.086,0]])}o(w3,[[0,.286,.014],[.35,.351,.019],[.78,.223,.003]]),o(E3,[[.15,.281,.003],[.5,.223,.023],[.79,.136,0]]),o(b3,[[.29,.279,0],[.54,.249,.009],[.76,.181,0]]),o(n,[[.38,.367,.003],[.677,.305,.032],[.77,.258,0]]),o(w3,[[.27,.359,0],[.69,.469,.022],[.73,.638,0]]),o(w3,[[.272,.381,0],[.48,.467,.017],[.52,.534,0]]),o(t,[[.28,.406,0],[.442,.499,.016],[.48,.713,0]]),o(w3,[[0,.535,.004],[.36,.628,.012],[.63,.596,0]],.012),o(w3,[[.36,.62,0],[.37,.732,.009],[.36,.79,0]]),o(w3,[[.36,.96,.01],[.36,.9,.022],[.365,.789,0]]),o(b3,[[.04,.91,0],[.36,.846,.008],[.82,.925,0]],.012),o(0xbf833e,[[.52,.633,0],[.625,.714,.007],[.6,.88,0]]),o(w3,[[.14,.9,0],[.36,.873,.006],[.725,.915,0]],.009),o(w3,[[.36,.73,0],[.49,.776,.013],[.36,.835,0]]),o(w3,[[.36,.73,0],[.24,.776,.013],[.36,.835,0]]),o(n,[[.36,.748,0],[.36,.776,.019],[.36,.807,0]]),o(E3,[[.91,.4,0],[.91,.61,.009],[.91,.934,0]])}function a(t,n,r,a,o){let s=[[0,-r],[n*a,-r*a],[n,0],[n*a,r*a],[0,r],[-n*a,r*a],[-n,0],[-n*a,-r*a],[0,-r]];for(let n=0;n<8;n++){let r=e.positions.length/3;i(0,.286,o+.008,t),i(s[n][0],.286+s[n][1],o,t),i(s[n+1][0],.286+s[n+1][1],o,t),e.indices.push(r,r+2,r+1)}}a(w3,.505,.199,.215,.024),a(E3,.386,.173,.19,.035),a(t,.226,.094,.31,.045),a(r,.113,.056,.49,.055),a(v3,.046,.034,.2,.068)}function g6(e,t,n,r){let i=[[.124,.038,.013],[.214,.063,.017],[.305,.049,.016],[.68,.037,.013],[.837,.036,.012],[1.028,0,0]];for(let t of t6)for(let r of t6){for(let[n,a,o,s]of[[0,.32,3895438,8899807],[.32,.69,0x9ebad2,0xd4f7ff],[.69,1,0xeffdfa,0xeffdfa]]){for(let[c,l,u]of i){let i=t===r?s:o;for(let o of[n,a])e.vertex(t*l*o,c,r*u*(1-o*o),i)}e.grid(2,i.length,!1,t!==r)}e.lock(w3,[[t*.015,.194,r*.017,0],[t*.029,.28,r*.015,.005,.003],[t*.011,.395,r*.016,0]]),e.lock(n,[[t*.022,.272,r*.017,0],[t*.014,.304,r*.018,.005,.002],[t*.009,.367,r*.018,0]])}for(let n of t6)e.lock(w3,[[n*.028,.143,0,.025,.013],[n*.061,.209,0,.011,.009],[n*.044,.265,0,0]]),e.lock(6322835,[[0,.182,n*.014,.012,.006],[0,.309,n*.014,.009,.005],[0,.948,n*.008,0]]),e.lock(r,[[0,.21,n*.021,.007,.003],[0,.31,n*.02,.005,.003],[0,.877,n*.012,0]]),e.jewel(0,.254,n*.023,.014,.034,r,n),e.lock(T3,[[0,.129,0,.028,.022],[n*.077,.117,0,.024,.019],[n*.154,.167,0,.019,.011],[n*.184,.223,0,0]]),e.lock(w3,[[0,.147,0,.027,.026],[n*.076,.142,0,.026,.025],[n*.145,.173,0,.016,.016,E3],[n*.185,.223,0,0]]),e.lock(t,[[n*.045,.133,0,.013,.028],[n*.088,.151,0,.014,.026],[n*.16,.196,0,0]]),e.lock(w3,[[n*.072,.124,0,.02,.013],[n*.096,.108,0,.014,.011],[n*.128,.085,0,0]]),e.lock(E3,[[n*.078,.16,0,.012,.011],[n*.121,.198,0,.011,.009],[n*.129,.259,0,0]]),e.jewel(0,.146,n*.024,.048,.088,r,n);e.shape(h3,[[-.156,.017],[-.127,.022],[.073,.023],[.106,.028,.028,0,0,w3]],10);for(let t=0;t<5;t++)e.shape(w3,[[-.127+t*.044,.023],[-.119+t*.044,.023]],10,.3);e.shape(w3,[[-.225,0],[-.171,.046,.033,0,0,E3],[-.138,.026],[-.125,.021]],8);for(let t of t6)e.jewel(0,-.171,.023*t,.024,.037,n,t)}var _6=new Map,v6=function(){let e=new Uint8Array(65536),t=9243,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=new Float32Array(16384);for(let e=4;e<=128;e*=2){let t=Float32Array.from({length:e*e},()=>n()-.5),i=(n,r)=>t[r%e*e+n%e];for(let t=0;t<128;t++)for(let n=0;n<128;n++){let a=n/128*e,o=t/128*e,s=a|0,c=o|0,l=p3(a-s),u=p3(o-c);r[t*128+n]+=((1-l)*((1-u)*i(s,c)+u*i(s,c+1))+l*((1-u)*i(s+1,c)+u*i(s+1,c+1)))*(e===128?.5:.24)}}for(let t=0;t<16384;t++){let i=t%128,a=t/128|0;e[4*t]=255*f3(.5+r[t]),e[4*t+1]=128+56*i3((i+a)*o3*.5)+48*i3((i-a)*o3*.5),e[4*t+2]=128+94*i3(i*o3*.5+i3(a*o3*.0625))*(.5+n()*.68),e[4*t+3]=255}let i=new ll(e,128,128);return i.wrapS=i.wrapT=f,i.generateMipmaps=!0,i.minFilter=b,i.magFilter=v,i.needsUpdate=!0,i}(),y6={value:0},b6=new im({vertexColors:!0,side:2,roughness:.78,metalness:.02});b6.onBeforeCompile=e=>{e.uniforms.threads={value:v6},e.uniforms.breeze=y6;let t=`varying vec4 vFinishType; varying vec2 vThreadUv;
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
    `)};var x6=m3(0,1,0);function S6(e,t){let n=e.geometry,{position:r,normal:i}=n.attributes,a=[];for(let e=n.userData.hemStart;e<r.count;e++){let t=p3((r.getY(e)+.144)/.161);t>0&&a.push({i:e,w:t,p:new K().fromBufferAttribute(r,e),n:new K().fromBufferAttribute(i,e)})}r.setUsage(en),i.setUsage(en);let o=new tr,s=new tr,c=new K;return()=>{o.copy(e.quaternion).invert(),s.copy(o).multiply(t.quaternion);for(let{i:n,w:l,p:u,n:d}of a)c.copy(u).add(e.position).applyQuaternion(t.quaternion).sub(e.position).applyQuaternion(o).lerp(u,1-l),r.setXYZ(n,c.x,c.y,c.z),c.copy(d).applyQuaternion(s).lerp(d,1-l).normalize(),i.setXYZ(n,c.x,c.y,c.z);r.needsUpdate=i.needsUpdate=!0}}function C6(e=0){let t=n6[Math.abs(e|0)%n6.length],n=new wi;function r(e,n,r=0,i=0,a=0,o=0){let s=[n.name,o,t[0]].join(`:`),c=_6.get(s);if(!c){let e=new o6;e.remote=t!==n6[0],o?n(e,o,...t):n(e,...t),c=e.build(),e.hemStart!==void 0&&(c.userData.hemStart=e.hemStart),_6.set(s,c)}let l=new Sc(n===h6||n===f6?c.clone():c,b6);return l.position.set(r,i,a),l.castShadow=!0,e.add(l),l}let i=((e,t,n,r)=>{let i=new wi;return e.add(i),i.position.set(t,n,r),i})(n,0,.941,0),a=r(i,l6),o=r(a,s6,0,.555,-.014);o.scale.set(.946,.962,.955);let s=r3(e%4);o.add(s.mesh);let c=r(a,h6,0,.431,.16),l=c.geometry.attributes.position,u=l.array.slice();l.setUsage(en);let d=t6.map(e=>{let t=r(a,u6,e*.202,.425,0,e),n=r(t,d6,0,-.284,0,e),o=r(i,f6,e*.087,0,0,e),s=r(o,p6,0,-.422,0);return{s:e,upper:t,lower:n,hip:o,knee:s,ankle:r(s,m6,0,-.422,0),coat:S6(o,a)}}),f=d[1].lower,p=r(f,g6,0,-.309,-.015),m=m3(0,0,0),h=new tr,g=0,_=0;function v(e,t,n,r=0,v=0){y6.value=e,s.animate(e),_+=(f3(n*.25)-_)*(1-Math.exp(-t*15));let y=f3(n*.125);g+=t*l3(15,4.4+1.32*n);let b=i3(g),x=i3(e*2.8),S=i3(e*1.9)+.34*i3(e*3.1+.4),C=Math.sin(o3*v),w=p3(r/.22),T=p3((r-.2)/.41),E=w-p3((r-.615)/.385),D=(T-.5)*E*2;i.position.y=.938+_*(-.022-.008*a3(2*g))-.086*E-.21*C,i.position.x=b*.026*_-.015+.039*E,i.rotation.y=.121*b*_,a.rotation.order=`YXZ`,a.rotation.x=-.036-.015*x-.22*y-.47*C-.12*E,a.rotation.y=-.168-.36*b*_+1.28*D,a.rotation.z=.027-.04*_*b-.17*D,o.rotation.x=.06+.012*x+.15*y-.02*b*_,o.rotation.y=.183+.105*i3(e*.79)+.19*b*_-.76*D-.029*S,o.rotation.z=-a.rotation.z*.62+.032*i3(.95*e);for(let{s:e,upper:t,lower:n,hip:r,knee:i,ankle:a,coat:o}of d){let s=g+(e<0?0:o3),c=i3(s),l=_*(.42+.25*y),u=_*c3(0,a3(s+.44))*(.64+y*.89),d=_*c3(0,-a3(s))**3*.45;r.rotation.x=.068+.091*e*(1-_)+c*l+.635*u+.5*d+.42*E+.76*C,r.rotation.z=e*(.094-.09*_+.22*E+.24*C),o(),i.rotation.x=-.135-u-d-.54*E-.99*C,a.rotation.x=-r.rotation.x-i.rotation.x-.44*u,a.rotation.y=-e*(.19-.157*_),a.rotation.z=-r.rotation.z,t.rotation.order=`YXZ`,t.rotation.x=-.162-.067*e-.034*x-c*l-.21*y,t.rotation.z=e*(.172+.028*x+.162*_+.32*C),t.rotation.y=-e*.21,n.rotation.x=.29+.093*e+.76*y-.13*c*_+.63*C,e>0?(t.rotation.x+=E*(.78+.65*T),t.rotation.z+=E*(1.11-1.48*T),n.rotation.x+=E*(.49-.68*T)):(t.rotation.x-=D*.51,t.rotation.z-=E*.51,n.rotation.x+=.4*E)}let O=2.477+.053*x+.13*b*_-.32*y-(.57+3.39*T)*E,k=-.64+.05*b*_+(.99-.61*T)*E+.38*C+.18*y;m.set(i3(O)*a3(k),i3(k),-a3(O)*a3(k)),h.copy(a.quaternion).multiply(d[1].upper.quaternion).multiply(f.quaternion).invert(),p.quaternion.setFromUnitVectors(x6,m).premultiply(h),c.rotation.x=-.06*y-.09*C-.061*E+.022*x,c.rotation.y=.05*S-.17*D-.035*_*a3(g-.42);let A=e*3+g*.22;for(let e=0;e<u.length;e+=3){let t=u[e],n=c3(0,-u[e+1]),r=n*n,i=i3(3*n-A*.67+.58*t),a=i3(9*t-6*n+A);l.array[e]=t+r*(.085*i+.086*y+.048*b*_-.28*D+.016*a),l.array[e+1]=u[e+1]+r*(.043+.025*i+.245*y+.18*C+.13*E+.022*a),l.array[e+2]=u[e+2]+r*((.045+.044*y)*a+.32*y+.16*E+.13*C+.11*t*S)+1.06*r*(1-n)*y*s3(t)}l.needsUpdate=!0}return v(0,0,0),{root:n,update:v}}var{sin:w6,cos:T6,PI:E6,acos:eb,atan2:tb,hypot:nb,max:rb,min:ib}=Math,ab=[-1,1],ob=0xb18043,sb=7753776,cb=0xe9d9b2,lb=2170403,ub=0xff7900,db=63999,fb=65362,pb=[0,1,0],mb=[0,0,1],hb=[1,0,0];function gb(e,t,n,r,i,a,o,s,c=2181486,l=7256797,u=0xd8fbff){for(let d=0;d<6;d++){let f=e.positions.length/3,p=.83+.16*T6(d*3.4);for(let u of[d,d+1]){let d=E6*u/3+.2,f=i*w6(d),m=i*T6(d);e.vertex(t+f,n,r+m,c,p),e.vertex(t+f*.79+a*.56,n+o*.65,r+m*.79+s*.56,l,p)}e.vertex(t+a,n+o,r+s,u),e.indices.push(f,f+2,f+1,f+1,f+2,f+3,f+1,f+3,f+4)}}var _b=.92,vb=nb(.393,.198),yb=nb(.368,.116),bb=tb(.198,.393),xb=tb(-.116,.368);function Sb(e){return .1*(2*(e/E6%1)-1)**2}function Cb(e,t,n){let r=t/E6%2,i=r%1,a=r>=1,o=a?T6(i*E6):2*i-1;e.drop=Sb(t)*n;let s=.082-n*(.08+o*_b/2),c=.761-e.drop-(a?.168*w6(E6*i)**2*n:0),l=ib(nb(s,c),vb+yb-.001),u=(e,t,n)=>eb(rb(-1,ib(1,(e*e+t*t-n*n)/(2*e*t))));e.hip=tb(s,c)+u(vb,l,yb)-bb,e.knee=u(vb,yb,l)-E6+bb-xb}function wb(e,t,n=!1){let r=n?3761024:5667467,i=7705250,a=3425365,o=5125424,s=8475714,c=2504521,l=0xabc4c9,u=0xe7f0e7,d=t([0,.898,.103],(e,{phase:t,pace:n,wind:r,bite:i})=>{e.position.y=.898-.74*n*Sb(t)-.067*r-.082*i,e.rotation.y=.168*T6(t)*n});e.shape(o,[[.746,.259,.239,0,.123],[.859,.416,.32,0,.11],[1.104,.38,.274,0,.081]],18);for(let t=0;t<15;t++){let n=t*2*E6/15,r=w6(n),i=T6(n),a=.63+.065*T6(t*4);e.lock(t%2?s:o,[[r*.349,.987,.088+i*.307,.09,.042],[r*.391,.82,.1+i*.335,.102,.039],[r*.419,a,.124+i*.38,.067,.016,o],[r*.406,a-.061,.117+i*.391,.004,.003]],[r,0,i],7,.7)}e.shape(c,[[.884,.427,.34,0,.094],[.909,.449,.351,0,.094,sb],[1.043,.427,.341,0,.094],[1.06,.426,.34,0,.094,ob]],20),e.jewel(0,.98,-.257,.12,.14,7589375,-1);let f=t([0,1,.083],(e,{time:t,phase:n,pace:r,wind:i,bite:a})=>{e.rotation.y=-.31*T6(n)*r,e.rotation.x=.017*w6(t*2.21)+.18*i-.51*a,e.position.y=.102+.017*w6(t*2.91),e.position.z=-.02+.057*i-.1*a},d);e.shape(r,[[.974,.351,.286,0,.05],[1.219,.394,.342,0,.082],[1.514,.616,.438,0,.034],[1.741,.796,.437,0,.014],[1.896,.643,.442,0,.058],[2.026,.407,.313,0,.081],[2.093,.126,.149,0,.046]],22);for(let t of ab){e.egg(r,t*.267,1.623,-.24,.314,.243,.198,13,t*.16),e.lock(i,[[t*.067,1.519,-.405,.037],[t*.324,1.583,-.431,.114,.043,r],[t*.53,1.698,-.351,.102,.061,r],[t*.73,1.804,-.164,.076]],mb,8,.73);for(let i=0;i<4;i++){let a=.069+i*.105;e.lock(n?u:l,[[t*a,1.959,.239,.142],[t*(a+.111),1.897,.42,.121,.087],[t*(a+.178),1.669,.432,.012,.01,r]],mb,8,.63)}for(let i=0;i<5;i++){let a=i/4;e.lock(n?u:l,[[t*(.226+a*.231),1.918,.18-.3*a,.116],[t*(.377+a*.206),1.976,.17-.46*a,.124,.11],[t*(.511+a*.145),1.719,.196-.54*a,.003,.003,r]],mb,9,.65)}for(let r=0;r<(n?8:4);r++){let n=r%4,i=r>=4;gb(e,t*(.339+.11*n),1.943,i?-.13:.18,.12,t*(.142+.055*n),(i?.248:.44)-n*.044+.12*w6(r*2),i?-.12:.17)}if(n){e.lock(ob,[[t*.64,1.952,-.213,.074],[t*.466,1.773,-.398,.091],[t*.347,1.59,-.482,.078],[t*.19,1.474,-.468,.084],[0,1.422,-.447,.042]],mb,8,.67);for(let n=0;n<3;n++)e.egg(u,t*(.138+.108*n),1.449+.063*n,-.519,.04,.04,.03,8)}else e.lock(o,[[t*.607,1.953,-.185,.067],[t*.482,1.684,-.388,.071,.036],[t*.319,1.479,-.406,.07,.041],[t*.093,1.362,-.318,.064,.036]],mb,8,.43)}n&&(e.jewel(0,1.403,-.489,.207,.272,223384,-1),e.shape(db,[[1.251,0,0,0,-.515],[1.409,.089,.031,0,-.528],[1.555,0,0,0,-.515]],4)),t([0,1.869,-.214],(e,{time:t,wind:n,bite:r})=>{e.rotation.x=-.14*n+.38*r+.037*w6(t*2.63),e.rotation.y=.11*w6(t*1.69)*(1-r)},f),e.shape(r,[[1.693,.168,.112,0,-.425],[1.754,.241,.177,0,-.445],[1.941,.238,.244,0,-.435],[2.107,.254,.239,0,-.374],[2.238,.146,.153,0,-.33],[2.262,.016,.016,0,-.325]],16),e.egg(a,0,1.848,-.612,.201,.121,.107,14),e.egg(lb,0,1.817,-.614,.177,.081,.113,14),e.egg(r,0,1.736,-.601,.213,.102,.166,14),e.egg(i,0,1.933,-.661,.116,.073,.086,12);for(let t of ab){e.lock(r,[[t*.156,1.976,-.397,.096],[t*.287,1.998,-.303,.083,.052],[t*.448,2.105,-.157,.001,.001,i]],mb,9,.67),e.egg(c,t*.118,1.993,-.63,.098,.072,.051,11,t*.29),e.egg(db,t*.122,1.992,-.662,.054,.023,.031,10,t*.27),e.lock(i,[[t*.012,2.042,-.63,.061],[t*.112,2.047,-.66,.059,.042],[t*.235,2.112,-.539,.039,.02],[t*.255,2.129,-.431,.004]],mb,9,.59),e.egg(a,t*.048,1.925,-.733,.031,.024,.019,7);for(let n=0;n<3;n++){let r=t*(.047*n+.022);e.shape(cb,[[1.862,.022,.026,r,-.716],[1.81,.002,.002,r,-.727]],6)}e.lock(cb,[[t*.149,1.748,-.674,.061],[t*.171,1.837,-.743,.041],[t*.199,1.915,-.756,.024],[t*.221,1.986,-.739,.001]],hb,9,.47);for(let r=0;r<5;r++){let i=.022+.041*r;e.lock(n?l:c,[[t*i,1.77,-.683,.064],[t*(i+.029),1.682,-.743,.057],[t*i,1.557+r*.028,-.624,.036,.041,l],[t*i,1.44+r*.037,-.595,.001,.001,u]],mb,8,.67),e.lock(c,[[t*.145,2.228,-.465+.071*r,.084],[t*.219,2.153,-.445+.097*r,.072,.063],[t*.294,1.999,-.385+.086*r,.002,.002,l]],mb,8,.68)}}if(n){e.shape(ob,[[2.119,.26,.266,0,-.385,sb],[2.155,.278,.271,0,-.385],[2.24,.267,.235,0,-.371],[2.262,.281,.255,0,-.368,cb]],14);for(let t=-3;t<=3;t++){let n=t*.76;gb(e,.237*w6(n),2.204,-.38-.211*T6(n),.096,w6(n)*.146,.555-.095*Math.abs(t)+.04*T6(n*5),-.083*T6(n))}e.jewel(0,2.17,-.665,.082,.102,db,-1)}else for(let t=-2;t<=2;t++)gb(e,.087*t,2.12,-.295,.082,.055*t,.328-.053*Math.abs(t),.126,c,r,l);for(let a of ab){let l=a<0?0:E6,u=.673*a,d=t([u,1.734,-.033],(e,{phase:t,pace:n,wind:r,bite:i})=>{e.rotation.x=-.42*T6(t+l)*n+2.29*r+.18*i,e.rotation.z=a*(.037+.29*r+.07*i)},f);e.lock(r,[[a*.474,1.816,.036,.192],[u,1.738,-.008,.267],[a*.82,1.514,-.028,.21],[a*.884,1.365,-.009,.225],[a*.948,1.123,-.055,.166]],hb,14,.26),e.shape(n?sb:o,[[1.396,.24,.229,a*.869,-.015],[1.416,.263,.246,a*.867,-.015,n?ob:s],[1.443,.26,.245,a*.857,-.018],[1.516,.25,.24,a*.815,-.028],[1.54,.256,.241,a*.8,-.028,n?cb:s],[1.553,.241,.235,a*.787,-.026]],16);let p=.925*a;t([p,1.191,-.038],(e,{phase:t,pace:n,wind:r,bite:i})=>{e.rotation.x=.12+.19*n*T6(t+l)+.53*r-.17*i},d),e.lock(r,[[p,1.337,.012,.087],[p,1.152,-.052,.209],[a*.95,.986,-.164,.218],[a*.936,.755,-.282,.159],[a*.918,.582,-.324,.146]],hb,13,.48);for(let t=0;t<3;t++){let r=.728+.099*t,i=-.297+.052*t,c=.202+.025*t;e.shape(n?ob:s,[[r-.055,c,c,p,i,o],[r-.036,c+.011,c+.009,p,i],[r+.04,c+.01,c+.012,p,i+.039],[r+.053,c,c,p,i+.045,sb]],12),gb(e,a*1.034,r,i,.114,a*(.14+.054*t),.19,.083)}e.egg(r,p,.586,-.343,.186,.192,.213,12),e.egg(i,a*.786,.595,-.451,.087,.128,.083,10);for(let t=0;t<4;t++){let n=a*(.802+.079*t),o=.367+.012*t;e.lock(r,[[n,.632,-.42,.059],[n,.488,-.472,.063],[n,o,-.467,.048,.052,i],[n,o-.058,-.409,.046,.032,c],[n,o-.027,-.314,.009,.012,cb]],hb,8,.66)}let m=a*.265,h=a*.371,g={},_=t([m,.922,.113],(e,{phase:t,pace:n})=>{Cb(g,t+l,n),e.position.y=.922-g.drop,e.rotation.x=g.hip});e.lock(r,[[m,.995,.104,.142],[m,.822,.107,.225],[h,.628,-.029,.199],[h,.481,-.087,.138]],hb,13);let v=t([h,.529,-.085],e=>{e.rotation.x=g.knee},_);e.lock(r,[[h,.668,-.041,.138],[h,.51,-.088,.161],[h,.344,.017,.163],[h,.161,.031,.121]],hb,12),e.shape(o,[[.186,.147,.168,h,.021],[.236,.179,.187,h,-.007,s],[.356,.192,.18,h,-.02],[.391,.19,.192,h,-.031,n?ob:s]],12),t([h,.161,.031],e=>{e.rotation.x=-g.hip-g.knee},v),e.egg(r,h,.134,-.063,.211,.134,.28,13);for(let t=-1;t<=1;t++){let n=h+.124*t;e.egg(i,n,.092,-.274,.081,.081,.116,9),e.lock(c,[[n,.093,-.308,.064],[n,.087,-.379,.044],[n,.049,-.449,.003,.003,cb]],hb,7)}}}var Tb=(e,t)=>wb(e,t,!0),{sin:Eb,cos:e8,PI:t8,max:n8}=Math,r8=[-1,1],i8=0xe7c18a,a8=4666154,o8=1511192,s8=0xffad30,c8=0xff3416;function l8(e){let t=new o6,n=[],r=[];e(t,function(e,i,a=-1){let o=n.length;return n.push({origin:e,parent:a,start:t.positions.length/3}),i&&r.push({index:o,animate:i}),o});let i=t.build(),a=i.attributes.position.count,o=new Uint16Array(a*4),s=new Float32Array(a*4);for(let e=0;e<n.length;e++){let t=n[e+1]?.start??a;for(let r=n[e].start;r<t;r++)o[r*4]=e,s[r*4]=1}return i.setAttribute(`skinIndex`,new yo(o,4)),i.setAttribute(`skinWeight`,new _o(s,4)),i.deleteAttribute(`finishType`),{geo:i,joints:n,motion:r}}var u8=new Map,d8={worm:function(e,t){let n=0xb39c61,r=9667154,i=7496505,a=9978904,o=5908506;for(let s=0;s<8;s++){let c=-.41+s*.19,l=[1,1.06,1.08,1.02,.93,.79,.64,.46][s],u=.25*l+.178*n8(0,1-s/2),d=n8(0,1-s/5),f=t([0,u,c],(e,t)=>{let{time:n,phase:r,pace:i,wind:a,bite:o}=t,l=Eb(r-.79*s);e.position.x=(.012+.062*i)*Eb(r*.48-.7*s),e.position.y=u+d*(.03*Eb(n*2.7)+.28*a-.063*o)+(.023+.04*i)*n8(0,l),e.position.z=c+l*(.018+.042*i)+d*(.12*a-.17*o),e.rotation.x=.12*l+.27*a*d-.24*o*d,e.rotation.y=.14*e8(r*.48-.7*s)}),p=.293*l,m=.231*l,h=.233*l;e.egg(i,0,u,c,p,m,h,14);for(let[t,a,o]of[[-.89,.35,a8],[-.6,.92,i],[-.29,1.05,n],[.45,1.03,r],[.76,.92,n],[.84,.84,i]])for(let n=0;n<17;n++){let l=(n/16-.5)*3.82,d=Math.abs(l),f=a*(1+.049*e8(l*7));e.vertex(p*f*Eb(l),u+m*f*e8(l),c+h*(t+.19*e8(l*3)),d>1.23?i:d<.32?r:o,.91+.13*e8(15*l+s))}e.grid(17,6);for(let t of r8)e.egg(a8,t*p,u,c,.015*l,.042*l,.061*l,8),e.egg(o8,t*(p+.01*l),u,c,.009*l,.024*l,.037*l,8),e.lock(a8,[[t*p*.76,u-.04,c,.047*l],[t*p*1.29,u*.48,c-.06,.044*l,.04,a],[t*p*1.47,.05,c-.02,.021*l],[t*p*1.71,.015,c-.11,.001,.001,i8]],[0,0,1],6),e.lock(i,[[t*p*.74,u+.09*l,c,.078*l],[t*p*.98,u+m*.73,c+.03,.042*l,.04,n],[t*p*1.22,u+m*1.12,c+.1,.001,.001,i8]],[0,0,1],6);if(s===0){e.egg(o,0,u+.012,c-.126,.307,.256,.253,16),e.lock(a,[[0,u+.246,c-.042,.19,.044],[0,u+.222,c-.228,.23,.049],[0,u+.143,c-.349,.159,.049,o],[0,u+.04,c-.397,.03,.021,a8]],[0,1,0],14,.91),e.egg(o8,0,u-.067,c-.316,.188,.133,.106,12);for(let t of r8){for(let n=0;n<3;n++){let r=t*(.14+.055*n),i=u+.046+.029*n,a=c-.341+.048*n;e.egg(o8,r,i,a,.068,.052,.052,9),e.egg(s8,r+t*.019,i,a-.027,.041,.032,.035,9)}e.lock(a,[[t*.18,u+.091,c-.26,.047],[t*.314,u+.17,c-.096,.066],[t*.34,u+.263,c+.09,.034],[t*.303,u+.325,c+.164,.001,.001,i8]],[1,0,0],7);for(let n=0;n<3;n++)e.lock(i8,[[t*(.028+n*.043),u-.003,c-.396,.021],[t*(.03+n*.042),u-.08,c-.428,.001]],[1,0,0],6)}for(let n of r8)t([n*.21,u-.055,c-.24],(e,{time:t,wind:r,bite:i})=>{e.rotation.y=n*(.13+.07*Eb(t*5)-r*.67+i*.34)},f),e.lock(a8,[[n*.17,u-.038,c-.197,.053],[n*.239,u-.094,c-.292,.084,.067,o],[n*.244,u-.11,c-.444,.061,.056,a],[n*.184,u-.089,c-.548,.037,.035,i8],[n*.076,u-.047,c-.614,.001]],[0,1,0],10),e.lock(i8,[[n*.24,u-.1,c-.41,.03],[n*.145,u-.073,c-.44,.001]],[0,1,0],6)}}},spider:function(e,t){let n=2103850,r=4469322,i=7493738,a=0xcc4726,o=8661281,s=t([0,.43,0],(e,{time:t,pace:n,phase:r,wind:i,bite:a})=>{e.position.y=.43+.014*Eb(t*3)+.032*n*Eb(2*r)+.074*i+.071*a,e.rotation.x=.21*i-.17*a,e.rotation.z=.043*n*Eb(r)});e.egg(r,0,.43,-.204,.338,.235,.354,16),e.egg(n,0,.392,-.456,.272,.184,.196,14),e.egg(o,0,.571,-.36,.151,.082,.196,12);for(let t of r8)for(let n=0;n<3;n++){let a=t*(.078+.068*n),o=.447+.03*n,s=-.622+.048*n;e.egg(o8,a,o,s,.084,.078,.073,9),e.egg(c8,a,o,s-.043,.053,.054,.052,10),e.egg(0xffdea3,a+.01,o+.02,s-.091,.012,.011,.009,6),e.lock(r,[[t*.14,.51,-.389+n*.143,.085],[t*.295,.656,-.305+n*.143,.058,.06,i],[t*.371,.691,-.241+n*.143,.001,.001,i8]],[0,0,1],6)}for(let i of r8)t([i*.117,.36,-.5],(e,{time:t,wind:n,bite:r})=>{e.rotation.y=i*(-.48*n+.19*r+.12*Eb(t*4)),e.rotation.x=-.37*r+.18*n},s),e.lock(n,[[i*.119,.35,-.498,.072],[i*.15,.337,-.656,.088,.077,r],[i*.139,.243,-.707,.041,.045,o],[i*.062,.15,-.72,.001,.001,i8]],[1,0,0],10),e.lock(r,[[i*.21,.368,-.47,.066],[i*.325,.288,-.647,.044],[i*.272,.228,-.802,.001,.001,a]],[1,0,0],7);t([0,.43,.102],(e,{time:t,phase:n,pace:r})=>{e.rotation.x=.036*e8(t*2.4),e.rotation.y=.064*Eb(n)*r},s),e.egg(n,0,.525,.373,.386,.326,.471,20);for(let t=0;t<4;t++){let n=.126+t*.145,s=.525+.32*Math.sqrt(1-((n-.373)/.48)**2);for(let c of r8)e.lock(t%2?o:a,[[0,s,n,.04,.025],[c*.2,s-.022,n-.071,.038,.024],[c*.32,s-.112,n-.11,.023,.017,o],[c*.346,s-.242,n-.066,.001]],[0,0,1],7),e.lock(r,[[c*.151,s-.1,n,.115],[c*.244,s+.022,n+.051,.076,.066,i],[c*.346,s+.19-t*.017,n+.123,.001,.001,i8]],[0,0,1],7)}for(let c of r8)for(let l=0;l<4;l++){let u=-.37+.17*l,d=l-1.6,f=c*(.74-.071*Math.abs(d)),p=u+.271*d,m=.756-.076*Math.abs(d),h=c===1?0:t8,g=t([c*.21,.392,u],(e,{phase:t,pace:n,wind:r,bite:i,time:a})=>{let o=t+h+l*t8;e.rotation.y=c*(.23*e8(o)*n+.012*Eb(a*3+l)+(l===0?.52*i-.32*r:0)),e.rotation.z=c*(.32*n*n8(0,Eb(o))+(l===0?.34*r-.14*i:0))},s);e.lock(n,[[c*.161,.385,u,.066],[c*.31,.411,u,.073,.077,o],[f*.81,m-.071,p,.043,.047,r],[f,m,p,.071,.062,i],[f*1.13,m+.036,p+.04*d,.004]],[0,1,0],9),t([f,m,p],(e,{phase:t,pace:n,wind:r,bite:i})=>{let a=t+h+l*t8;e.rotation.z=c*(.19*n*n8(0,Eb(a-.2))+(l===0?.29*r+.17*i:0))},g),e.lock(r,[[f,m,p,.063],[f*1.13,m-.128,p+.099*d,.066,.069,o],[f*1.31,.427,p+.22*d,.049,.055,a],[f*1.36,.381,p+.24*d,.051,.046,o8],[f*1.43,.211,p+.293*d,.039],[f*1.49,.126,p+.305*d,.029,.032,i],[f*1.46,.01,p+.319*d,.004,.004,o8]],[0,0,1],8)}},wolf:function(e,t){let n=2696752,r=5066329,i=8486521,a=0xaa9880,o=0xddd0af,s=t([0,.687,.27],(e,{phase:t,pace:n,time:r,wind:i,bite:a})=>{e.position.y=.687+.032*n*e8(2*t)+.009*Eb(r*3.1)-.057*i+.076*a,e.rotation.x=.078*a-.11*i+.024*n*Eb(2*t)});e.lock(i,[[0,.71,-.62,.033],[0,.741,-.466,.209,.298],[0,.734,-.235,.24,.277],[0,.727,.029,.209,.226],[0,.732,.227,.168,.186],[0,.723,.405,.201,.233],[0,.725,.592,.096,.12],[0,.74,.638,.015]],[0,1,0],18,.38),e.lock(r,[[0,.758,-.489,.24,.21],[0,.856,-.17,.202,.163],[0,.876,.16,.136,.076],[0,.792,.579,.084,.052]],[0,1,0],14,.7),e.lock(i,[[0,.654,-.311,.242],[0,.871,-.415,.266],[0,1.006,-.546,.223],[0,1.014,-.681,.097]],[0,1,0],18,.52);for(let t of r8)for(let s=0;s<6;s++){let c=-.63+.072*s,l=.944-.045*s;e.lock(s<3?a:i,[[t*.157,l,c,.094],[t*.214,l-.058,c+.07,.092,.067],[t*.241,l-.199,c+.154,.002,.002,o]],[1,0,0],7,.6),e.lock(r,[[t*.05,l+.113,c+.063,.073],[t*.095,l+.14,c+.124,.077],[t*.142,l+.106,c+.262,.001,.001,n]],[0,1,0],7,.62)}e.lock(o,[[0,.928,-.647,.139],[0,.756,-.594,.159,.119],[0,.54,-.517,.113,.083],[0,.411,-.416,.002]],[0,0,1],10,.47);let c=t([0,.991,-.577],(e,{phase:t,pace:n,time:r,wind:i,bite:a})=>{e.rotation.x=.044*n*Eb(2*t)+.05*Eb(r*2)+.32*i-.41*a,e.rotation.y=.156*Eb(r*1.29)*(1-n)*(1-a)},s);e.egg(i,0,1.009,-.695,.195,.199,.189,16),e.lock(r,[[0,1.152,-.637,.092],[0,1.122,-.77,.112,.078],[0,1.027,-.879,.073,.079],[0,.994,-.988,.067,.064]],[0,1,0],12),e.lock(o,[[0,.938,-.741,.155,.106],[0,.938,-.875,.121,.088],[0,.952,-1.017,.084,.057],[0,.967,-1.054,.046]],[0,1,0],14),e.egg(o8,0,.985,-1.036,.079,.052,.047,12);for(let t of r8){e.shape(r,[[1.089,.096,.098,t*.116,-.637],[1.186,.081,.072,t*.131,-.658],[1.249,.045,.045,t*.16,-.643],[1.341,.001,.001,t*.189,-.593]],10),e.shape(n,[[1.143,.048,.014,t*.135,-.721],[1.203,.056,.013,t*.146,-.716],[1.304,.001,.001,t*.182,-.632,a]],7),e.egg(n,t*.111,1.039,-.827,.065,.046,.053,12,t*.21),e.egg(s8,t*.113,1.041,-.857,.037,.025,.031,10,t*.22),e.egg(o8,t*.117,1.038,-.888,.008,.015,.006,7),e.lock(a,[[t*.047,1.056,-.877,.016],[t*.124,1.087,-.843,.032,.047],[t*.208,1.113,-.711,.001]],[0,1,0],8);for(let n=0;n<4;n++){let i=1.017-.034*n;e.lock(n>0?o:r,[[t*.081,i,-.868,.048],[t*.17,i-.011,-.755,.055],[t*(.253-.014*n),i-.022*n,-.641+.025*n,.002]],[1,0,0],7,.64)}e.lock(0xffefcc,[[t*.073,.938,-.987,.019],[t*.071,.866,-.972,.002]],[1,0,0],7)}t([0,.876,-.753],(e,{time:t,bite:n,wind:r})=>{e.rotation.x=-.11-.29*r-.057*Eb(t*7)+.08*n},c),e.lock(o,[[0,.862,-.718,.119,.089],[0,.846,-.864,.098,.056],[0,.873,-.974,.072,.046],[0,.89,-1.02,.004]],[0,1,0],11),e.egg(5711667,0,.902,-.91,.083,.027,.096,10),t([0,.797,.444],(e,{phase:t,pace:n,time:r})=>{e.rotation.x=.18*Eb(r*2)-.47*n,e.rotation.y=.25*Eb(r*1.51)+.19*Eb(t)},s),e.lock(r,[[0,.81,.412,.069],[0,.741,.62,.104],[0,.562,.78,.116,.128],[0,.411,.927,.094,.11,i],[0,.368,1.02,.066,.075,o],[0,.377,1.126,.001,.001,o]],[1,0,0],11,.93);for(let n of r8)for(let c of[!1,!0]){let l=n*.152,u=c?-.338:.36,d=u+(c?.096:-.154),f=c===(n===1)?0:t8,p=t([l,.741,u],(e,{phase:t,pace:n,bite:r,wind:i})=>{e.rotation.x=.438*Eb(t+f)*n+(c?.51*r-.29*i:-.19*r)},s);e.lock(i,[[l,.896,u,.031],[l,.723,u,.112,.14,r],[l,.59,(u+d)/2,.105,.127],[l,.41,d,.068,.076,a],[l,.36,d,.032]],[1,0,0],11,.4),t([l,.404,d],(e,{phase:t,pace:n,bite:r})=>{e.rotation.x=(c?-.97:.66)*n*n8(0,e8(t+f))+(c?.23:-.31)*r},p);let m=u+(c?.015:.079);e.lock(a,[[l,.45,d,.072],[l,.365,d,.062],[l,.233,m+.037,.046],[l,.104,m,.038,.047,o],[l,.064,m-.022,.046,.062,o]],[1,0,0],10),e.egg(o,l,.062,m-.052,.068,.052,.108,9);for(let t=-1;t<=1;t++)e.egg(a8,l+t*.035,.038,m-.124,.019,.026,.043,7)}},bird:function(e,t){let n=9713186,r=14259e3,i=0xf2d491,a=6828075,o=1588297,s=t([0,1.14,0],(e,{time:t,pace:n,wind:r,bite:i,beat:a})=>{e.position.y=1.14+.066*T6(a-.9)+.064*w6(t*1.7)+.27*r-.48*i,e.rotation.x=.09*w6(a+.4)-.13*n+.31*r-.38*i,e.rotation.z=.07*w6(t*2.6)});e.lock(n,[[0,1.17,-.405,.034],[0,1.11,-.253,.183,.215,i],[0,1.14,-.057,.208,.232,r],[0,1.146,.183,.168,.147],[0,1.143,.415,.078,.078,a]],pb,16,.46),e.lock(i,[[0,1.22,-.29,.081],[0,1.035,-.242,.138],[0,.936,-.092,.144,.064,r],[0,.979,.068,.075,.028,r],[0,1.084,.241,.002]],pb,10,.62);for(let i of ab){for(let t=0;t<5;t++){let o=i*(.076+.038*t);e.lock(t%2?n:r,[[o*.46,1.275,-.24,.046,.024],[o*.92,1.315,-.054+t*.02,.055,.028],[o,1.305,.1+t*.033,.002,.002,a]],pb,6,.6)}let o=i*.113;t([o,1.039,.05],(e,{beat:t,wind:n,bite:r})=>{e.rotation.x=-.66+.12*w6(t)+.62*n+1.42*r},s),e.lock(n,[[o,1.06,.11,.071],[o,.899,.026,.066,.066,a],[o,.823,.043,.032,.03,ob],[o,.769,.002,.025,.028,r]],hb,8);for(let t=-1;t<=1;t++){let n=o+.04*t;e.lock(r,[[o,.797,.008,.024],[n,.75,-.048,.02],[n,.732,-.083,.018,.018,lb],[n,.693,-.136,.011,.011,lb],[n,.665,-.127,.002,.002,lb]],hb,6)}}let c=t([0,1.234,-.257],(e,{time:t,wind:n,bite:r,beat:i})=>{e.rotation.x=-.09*w6(i+.3)-.23*n+.44*r,e.rotation.y=.18*w6(t*1.93)*(1-r)},s);e.egg(a,0,1.271,-.344,.163,.17,.18,14),e.lock(o,[[0,1.278,-.47,.087],[0,1.393,-.342,.104,.071],[0,1.431,-.189,.06,.049],[0,1.52,.04,.002,.002,r]],pb,9,.8);for(let t of ab){e.lock(i,[[t*.05,1.239,-.484,.049],[t*.117,1.19,-.385,.069],[t*.127,1.097,-.214,.002,.002,r]],hb,8,.58),e.egg(lb,t*.104,1.299,-.458,.047,.044,.054,10),e.egg(ub,t*.114,1.297,-.488,.032,.029,.032,9),e.egg(lb,t*.119,1.3,-.512,.012,.021,.011,7);for(let a=0;a<3;a++){let o=1.321+a*.033;e.lock(a===0?i:n,[[t*.025,o-.029,-.525,.018],[t*.136,o+.021,-.445,.033],[t*(.175-.021*a),o+.053,-.267,.047,.027,r],[t*(.24-.039*a),o+.098+a*.023,-.1+.022*a,.001,.001,n]],pb,7,.65)}}e.lock(r,[[0,1.276,-.435,.108,.073],[0,1.259,-.56,.064,.058,i],[0,1.223,-.612,.042,.037,lb],[0,1.172,-.607,.005,.004,lb]],pb,11),t([0,1.21,-.423],(e,{wind:t,bite:n})=>{e.rotation.x=-.27*t-.42*n},c),e.lock(sb,[[0,1.228,-.418,.079,.047],[0,1.197,-.522,.056,.029],[0,1.196,-.594,.007,.008,lb]],pb,8),t([0,1.14,.281],(e,{time:t,beat:n,wind:r})=>{e.rotation.x=.21*w6(n-1.72)-.16*r,e.rotation.y=.17*w6(t*1.7)},s);for(let t=-4;t<=4;t++){let a=t/4,s=Math.abs(a);e.lock(n,[[a*.059,1.134,.234,.024],[a*.144,1.172,.543,.065,.02,r],[a*.278,1.194-.086*s,.735+.12*s,.061,.018,o],[a*.323,1.274-.09*s,.823+.22*s,.002,.002,i]],pb,6,.64)}for(let c of ab){let l=t([c*.116,1.213,-.117],(e,{beat:t,wind:n,bite:r})=>{e.rotation.z=c*((.68-.34*r)*w6(t)+.18*n-.21*r),e.rotation.y=-c*(.11+.12*T6(t)+.56*r)},s);e.lock(a,[[c*.058,1.176,-.054,.096,.061],[c*.288,1.256,-.098,.148,.076],[c*.576,1.255,-.143,.111,.058,r],[c*.679,1.219,-.22,.024,.032]],pb,10,.35);for(let t=0;t<8;t++){let o=.161+.057*t;e.lock(n,[[c*o,1.253,-.156,.029],[c*(o+.046),1.209,.055,.069,.024,r],[c*(o+.126),1.184,.257+.03*T6(t),.055,.022,a],[c*(o+.158),1.175,.349-.012*t,.001,.001,i]],pb,6,.6)}for(let t=0;t<7;t++){let a=.154+.056*t;e.lock(r,[[c*a,1.248,-.209,.026],[c*(a+.061),1.306,-.08,.053,.023,n],[c*(a+.17),1.252,.125,.001,.001,i]],pb,6,.43)}t([c*.54,1.237,-.147],(e,{beat:t,wind:n,bite:r})=>{e.rotation.z=c*((.49-.31*r)*w6(t-1.18)-.21+.33*n),e.rotation.y=-c*(.17*T6(t-.68)+.49*r)},l);for(let t=0;t<10;t++){let s=t/9,l=.57+.665*s,u=.315-.43*s;e.lock(n,[[c*.516,1.244,-.148,.031],[c*(.48+.19*s),1.208,-.088-.153*s,.065,.026,r],[c*(l*.79+.144),1.189+.048*s,u-.154,.069,.019,t<3?n:o],[c*l,1.145+.081*s,u,.044,.012,t<3?a:lb],[c*(l+.102),1.15+.131*s,u+.091,.001,.001,t<7?i:r]],pb,7,.72)}e.lock(r,[[c*.492,1.26,-.117,.079,.039],[c*.668,1.273,-.219,.076,.053,i],[c*.92,1.252,-.207,.031,.025,n],[c*1.12,1.248,-.178,.003,.002,lb]],pb,8,.47)}},troll:wb,titan:Tb,druid:function(e,t){let n=1461313,r=5275723,i=0xa5c75c,a=1060658,o=6240549,s=9396537,c=0xb8a16c,l=t([0,.884,0],(e,{time:t,phase:n,pace:r,wind:i,bite:a})=>{e.position.y=.884+.046*w6(t*2.89)+.027*r*T6(n*2)+.15*i,e.rotation.x=.025*w6(t*2.04)-.145*r+.1*i-.22*a,e.rotation.y=.097*w6(n)*r-.28*i+.29*a});e.shape(a,[[.219,.313,.268,0,.12],[.55,.337,.258,0,.083],[.89,.202,.188],[1.14,.17,.138],[1.398,.306,.204],[1.524,.26,.152],[1.539,.086,.119]],20);for(let t=0;t<22;t++){let o=2*E6*t/22,s=w6(o),c=T6(o),l=.211+.105*w6(t*4.1);e.lock(t%4?n:r,[[s*.148,1.075,c*.136,.051,.024],[s*.241,.812,c*.196,.061,.025],[s*.299,.539,c*.243+.056,.071,.037,t%2?n:a],[s*.391,l+.091,c*.314+.129,.066,.017,n],[s*.471,l,c*.357+.178,.004,.003,t%4?r:i]],[s,0,c],8,.81),e.lock(t%3?r:n,[[s*.24,1.483,c*.18,.063],[s*.228,1.29,c*.177,.062,.052],[s*.154,1.04,c*.156,.018,.031]],[s,0,c],7,.78)}e.shape(o,[[.962,.217,.201,0,0,sb],[1.022,.214,.211],[1.101,.218,.191,0,0,ob]],16),e.jewel(0,1.03,-.211,.077,.135,fb,-1);for(let t of ab){e.lock(o,[[t*.117,1.41,-.194,.038],[t*.129,1.211,-.168,.033],[t*.142,.879,-.199,.044],[t*.172,.427,-.253,.051],[t*.11,.194,-.242,.002,.002,ob]],mb,7,.49);for(let n=0;n<4;n++)e.egg(ob,t*(.132+.005*n),.851-.122*n,-.247,.018,.024,.02,7);for(let a=0;a<3;a++)for(let o=0;o<7;o++){let s=(o/6-.5)*2.9,c=T6(s),l=w6(s),u=.204+.055*a;e.lock((a+o)%3?n:r,[[t*u*c,1.563,l*.117,.048],[t*(u+.094)*c,1.556-a*.035,l*.221,.076,.049,r],[t*(u+.147)*c,1.411-a*.036,l*.257,.081,.034,(o+a)%4?r:i],[t*(u+.176)*c,1.257-a*.052,l*.308,.002,.002,n]],[t*c,0,l],8,.86)}}t([0,1.567,0],(e,{time:t,pace:n,wind:r,bite:i})=>{e.rotation.y=.134*w6(t*1.74)+.21*r-.27*i,e.rotation.x=.043*T6(t*2.5)+.15*n-.16*i},l),e.shape(a,[[1.428,.177,.204],[1.604,.216,.19],[1.836,.181,.166],[1.937,.069,.063],[1.979,.002,.003]],14),e.egg(lb,0,1.67,-.145,.17,.19,.097,15),e.shape(s,[[1.412,.021,.02,0,-.268,cb],[1.59,.057,.067,0,-.241],[1.747,.061,.047,0,-.229],[1.872,.088,.034,0,-.157,c]],9);for(let t of ab){e.egg(fb,t*.093,1.688,-.221,.052,.018,.022,9,t*.48);for(let n=0;n<3;n++){let r=.05+.051*n;e.lock(n===1?s:o,[[t*r,1.486+n*.045,-.242+n*.033,.003],[t*(r+.024),1.591+n*.033,-.217+n*.028,.037,.032],[t*.191,1.713+n*.038,-.141+n*.044,.046,.033],[t*(.287+.05*n),1.824+n*.024,-.107+n*.051,.003,.003,cb]],mb,7,.77),e.lock(n===0?c:s,[[t*.011,1.724+.036*n,-.242,.021],[t*.106,1.766+.036*n,-.217,.039,.021],[t*.213,1.853+.05*n,-.119,.006,.004,cb]],mb,7,.85)}e.lock(o,[[t*.117,1.813,-.048,.067],[t*.246,1.947,-.042,.077,.071,s],[t*.48,2.097,.006,.047,.042,c],[t*.629,2.294,.017,.027,.029,cb],[t*.624,2.51,-.017,.001,.001,cb]],mb,8,.86);for(let n=0;n<3;n++){let r=.226+n*.139,i=1.946+.104*n;e.lock(s,[[t*r,i,-.032,.049],[t*(r+.042),i+.093,-.067,.043,.034,c],[t*(r+.027),i+.198,-.13,.026,.023,cb],[t*(r-.043),i+.309,-.201,.001,.001,cb]],mb,7,.84)}e.lock(s,[[t*.442,2.084,.018,.051],[t*.697,2.167,.022,.03,.035,c],[t*.783,2.288,.046,.004,.004,cb]],mb,7,.69),e.cord(ob,.006,[[t*.652,2.163,.025],[t*.656,2.011,.027]]),e.jewel(t*.655,1.976,.021,.026,.068,fb,-1)}e.jewel(0,1.84,-.228,.058,.091,fb,-1);for(let r of ab){let i=r*.313,u=r===1,d=t([i,1.383,0],(e,{time:t,wind:n,bite:i})=>{e.rotation.x=.12*w6(t*2.31+r)+(u?.36:.95)*n+(u?-.094:.71)*i,e.rotation.z=r*(.071*w6(t*2.75)+.265*n)},l);e.lock(a,[[i,1.49,.017,.105],[r*.337,1.281,.019,.117],[r*.403,1.132,-.049,.089],[r*.45,1.091,-.143,.116],[r*.511,1.034,-.247,.146,.126,n],[r*.526,1.053,-.289,.126,.134,ob]],hb,11,.58),e.lock(o,[[r*.439,1.127,-.117,.064],[r*.557,1.108,-.308,.059],[r*.606,1.121,-.398,.066,.061,s]],hb,10,.81),e.egg(s,r*.62,1.12,-.414,.066,.054,.097,9);for(let t=0;t<4;t++){let n=1.076+.026*t;e.lock(s,[[r*.606,n,-.421,.023],[r*.61,n,-.492,.018],[r*(u?.662:.611),n,-.543,.016,.017,c],[r*(u?.706:.579),n,u?-.498:-.63,.003,.003,cb]],pb,7)}if(u){e.lock(o,[[.709,.179,-.442,.012],[.681,.509,-.436,.049],[.671,1.049,-.457,.034],[.663,1.358,-.466,.037,.037,s],[.708,1.605,-.451,.053],[.699,1.751,-.469,.029]],mb,9,.83);for(let t=0;t<6;t++)e.shape(t%2?ob:sb,[[.841+.047*t,.041,.042,.669,-.455],[.879+.047*t,.045,.047,.669,-.455]],8,.25);for(let t of ab)e.lock(s,[[.701,1.564,-.445,.032],[.704+t*.133,1.727,-.477,.037],[.701+t*.157,1.941,-.476,.024,.028,c],[.701+t*.082,2.094,-.41,.003,.005,cb]],mb,8,.7);t([.703,1.868,-.459],(e,{time:t,wind:n})=>{e.rotation.y=t*2.35,e.scale.setScalar(1+.13*w6(t*3)+.49*n)},d),e.shape(fb,[[1.721,.001,.001,.703,-.459],[1.813,.087,.089,.703,-.459],[1.906,.066,.067,.703,-.459],[2.003,.001,.001,.703,-.459,cb]],5)}}}},f8={worm:1.17,wolf:1.48,spider:1.21,slime:1.48,bird:1.88,troll:2.7,titan:4.75,druid:2.82},p8=e=>Object.hasOwn(d8,e);function m8(e){let t=`varying vec3 vHide;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vHide=position;
  `),e.fragmentShader=t+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    vec3 p=vHide*vec3(83.,95.,61.);
    float rings=sin(p.z+.48*p.y+sin(.41*p.x+sin(.23*p.y)));
    float grit=sin(p.x*1.91-p.y+cos(p.z*1.75))*sin(p.y*1.07+p.z+sin(p.x*1.83));
    float speckle=smoothstep(.64,.95,rings*grit);
    diffuseColor.rgb*=.96+.14*rings+.145*grit-.32*speckle;
  `).replace(`#include <opaque_fragment>`,`
    float eye=smoothstep(.73,.93,vColor.r)*smoothstep(.18,.43,vColor.r-vColor.g);
    float magic=smoothstep(.65,.95,vColor.g)*(1.-smoothstep(.01,.20,vColor.r));
    outgoingLight+=magic*vec3(.1,1.43,1.33*vColor.b);
    outgoingLight+=eye*vec3(1.6,.32,.018);
    #include <opaque_fragment>
  `)}function h8(e){u8.has(e)||u8.set(e,l8(d8[e]));let{geo:t,joints:n,motion:r}=u8.get(e),i=new im({vertexColors:!0,side:2,roughness:e===`wolf`||e===`druid`?.88:e===`bird`?.7:.46,metalness:e===`spider`?.16:0});i.onBeforeCompile=m8;let a=new sl(t,i);a.name=e,a.castShadow=a.receiveShadow=!0;let o=n.map(()=>new cl);n.forEach(({origin:e,parent:t},r)=>{let i=o[r];i.position.fromArray(e),t>=0&&i.position.sub(new K(...n[t].origin)),(t===-1?a:o[t]).add(i)}),a.bind(new fl(o)),e===`titan`&&a.scale.setScalar(1.56);let s=e===`druid`||e===`titan`||e===`troll`;a.boundingSphere=new wo(new K(0,s?1.42:.73,0),s?2.75:2.04);let c={};return{body:a,pose:function(e,t,n,i){c.time=e,c.phase=t,c.pace=n,c.beat=e*12.47,c.wind=Eb(t8*Math.min(1,i/.46)),c.bite=Eb(t8*Math.min(1,n8(0,(i-.315)/.41)));for(let{index:e,animate:t}of r)t(o[e],c)},staff:e===`druid`?o.at(-1):null}}var g8={coin:`<circle cx="12" cy="12" r="9.5"/><path d="m12 5 5 7-5 7-5-7z" fill="currentColor"/>`,warrior:`<path d="M12 2 3 5v6q0 6 9 11 9-5 9-11V5zM12 5v13M7 8l5-2 5 2" />`,mage:`<path d="M3 21 14 10m-6 1 5 5M12 5l3 4 4 3 3-10zM5 2v6M2 5h6m11 11v5m-2.5-2.5h5"/>`,assassin:`<path d="m3 2 5 2 11 14-2 2L4 7zM21 2l-5 2-4 5 3 3 5-5zM4 14l6 6M7 17l-5 5m12-2 6-6m-3 3 5 5M9 13l-4 5 2 2 5-5"/>`,priest:`<path d="M10 2h4v5h6v4h-6v8l-2 3-2-3v-8H4V7h6z"/><path d="M7 3a8 8 0 0 0 0 13M17 3a8 8 0 0 1 0 13"/>`,bow:`<path d="M2 4q19-1 18 18L2 4ZM4 20 22 2m-6 0h6v6M3 16l1 4 4 1"/>`,fire:`<path d="M11 2c8 3 11 12 7 17-4 5-15 3-14-5 0-3 3-6 3-6 0 4 2 4 2 4s5-4 2-10zM13 13q-5 4-2 8 6-1 2-8"/>`,storm:`<path d="M14 1 4 14h7l-1 9 10-14h-7z"/>`,ice:`<path d="M12 1v22M3 7l18 10M3 17 21 7M9 3l3 3 3-3M3 11l4-2-1-4M3 13l4 2-1 4M9 21l3-3 3 3m6-8-4 2 1 4m3-8-4-2 1-4"/>`,back:`<path d="M20 12H3m8-8-8 8 8 8"/>`,turn:`<path d="M19 7c-3-4-16-3-17 3s10 7 15 6M14 13l4 3-4 4m6-16v5l-5-1"/>`,diamond:`<path d="m12 1 9 11-9 11-9-11zM12 6l4 6-4 6-4-6z" />`,solo:`<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-2c0-4 3-6 8-6s8 2 8 6v2z"/>`,party:`<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-3 3-5 7-5s7 2 7 5v2zM15 5a3 3 0 0 1 0 6m3 3q4 1 4 6h-3"/>`,swap:`<path d="M3 8h17l-4-4M21 16H4l4 4"/>`,gear:`<path d="m10 2-.7 2.5-2 .9-2.3-1-2 3.5 1.8 1.8v4.6L3 16.1l2 3.5 2.3-1 2 .9L10 22h4l.7-2.5 2-.9 2.3 1 2-3.5-1.8-1.8V9.7L21 8l-2-3.6-2.3 1-2-.9L14 2z"/><circle cx="12" cy="12" r="3.6"/>`,book:`<path d="M12 6c-2-2-5-3-10-2v15q5-1.5 10 1 5-2.5 10-1V4q-6-1-10 2v14M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1"/>`,bag:`<path d="M9 6V4q3-3 6 0v2M5 15V9q0-3 3-3h8q3 0 3 3v6M5 11l5 2h4l5-2M5 13q-4 0-3 7l3 1m14-8q4 0 3 7l-3 1M5 15v6h14v-6M11 12h2v4h-2z"/>`,sound:`<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>`,mute:`<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>`,close:`<path d="M5 5l14 14M5 19 19 5"/>`,mouse:`<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v8M5 10h14"/><path fill="currentColor" d="M6 9h5V3q-5 1-5 6"/>`,quest:`<path d="M12 1 22 12 12 23 2 12Z"/><path stroke="none" fill="currentColor" d="m12 5 2.2 5L18 12l-3.8 2L12 19l-2.2-5L6 12l3.8-2Z"/>`,pin:`<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 23Q3.5 15 3.5 10a8.5 8.5 0 0 1 17 0Q20.5 15 12 23M12 4l-4 6 4 5 4-5Z"/>`,slash:`<g transform="rotate(43 12 12)" fill="currentColor" stroke="none">
    <path d="m12 .2-2 3.9.57 10.3 1.43 1 1.43-1L14 4.1zM11.6 4.8l.4-2.3v11.8z" fill-rule="evenodd"/>
    <path d="m6 13.2 4.1 1.8 1.9 1 1.9-1 4.1-1.8-1.6 2.5-2.4.9-2 2-2-2-2.4-.9zM11.25 18.3l.75.9.75-.9v2.3l.65.7-1.4 2.3-1.4-2.3.65-.7z"/></g>
    <path fill="currentColor" stroke="none" d="M3 16Q2 8 14 2 3 5.6 3 16M9 21Q18 20 22 9 21.5 20 9 21M4.2 3l.66 2.2L7 6l-2.14.6L4 9l-.55-2.4L1 6l2.45-.8Z"/> `,nova:`<g fill="currentColor" stroke="none"><path fill-rule="evenodd" d="m12 0 2.15 8 5.75-3.9-3.9 5.75L24 12l-8 2.15 3.9 5.75-5.75-3.9L12 24l-2.15-8-5.75 3.9L8 14.15 0 12l8-2.15-3.9-5.75L9.85 8zm0 5.8L10.8 11l-4.3 1 4.3 1 1.2 5.2 1.2-5.2 4.3-1-4.3-1z"/></g><circle cx="12" cy="12" r="8.7" stroke-dasharray="3 1.56" stroke-width=".65"/>`,dodge:`<g fill="currentColor" stroke="none"><path d="m1 12 9-1-2 2zM3 15l6-.9-2.1 2.3zM0 18l5.5-.6-2 2zM4 9l8-1-2 2zM6 20l8.5-10-2.9-4L23 4l-4 11-2.8-3z"/><path d="m10.5 20 5.8-6.3 1.8 2.4z"/></g>`,chat:`<path d="M2 10q0-7 10-7t10 7-10 7H9l-5 4v-6q-2-1-2-5z"/><path d="M7 10h.2m4.8 0h.2m4.8 0h.2" stroke-width="2.6"/>`};function _8(e){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">`+g8[e]+`</svg>`}var v8=class e extends Sc{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new J(8355711):new J(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ps,d=new K,f=new K,p=new K,m=new q,h=new K(0,0,-1),g=new yr,_=new K,v=new K,y=new yr,b=new q,x=new xr(a,o,{samples:l,type:O}),S=new nm({name:c.name===void 0?`unspecified`:c.name,uniforms:Ep.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};v8.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var y8=new Map;function b8(e,t=1,n=!1){let r=e+`/`+t+`/`+n;if(y8.has(r))return y8.get(r);let i=new vh().load(`./art/valley/`+e+`.webp`);return n||(i.colorSpace=xt),i.wrapS=i.wrapT=f,i.anisotropy=t>1?6:2,i.repeat.set(t,t),y8.set(r,i),i}function x8(){let e=b8(`lane`,39),t=b8(`lane-normal`,39,!0),n=b8(`lane-arm`,1,!0),r=b8(`floor`),i=b8(`path`),a=b8(`floor-normal`,1,!0),o=new im({map:e,normalMap:t,vertexColors:!0,roughness:.94});return o.onBeforeCompile=e=>{Object.assign(e.uniforms,{meadow:{value:r},meadowN:{value:a},trail:{value:i},arm:{value:n}}),e.vertexShader=`attribute float paved; varying float vPaved; varying vec2 ground;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPaved=paved;ground=position.xz;`),e.fragmentShader=`varying float vPaved; varying vec2 ground; uniform sampler2D meadow, meadowN, trail, arm;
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
        // Mineral crust, wind-carved sand and the damp forest floor blend
        // over one continuous mesh, including the protected approach roads.
        float rim=abs(ground.y+100.);
        float grain=roughnessSample*3.+lawn.g;
        float border=ground.x+sin(.29*ground.y)*1.1+grain*2.4;
        float wilds=1.-smoothstep(57.,63.,rim+grain*2.);
        float frost=wilds*(1.-smoothstep(20.5,26.,abs(border)));
        float desert=wilds*(1.-smoothstep(-27.,-21.,border));
        float grove=wilds*smoothstep(21.,27.,border);
        float crack=texture2D(meadowN,vMapUv*.28).r;
        float drift=sin(ground.x*4.62+sin(ground.y*1.53+grain*.67)+.71*sin(1.4*ground.x));
        vec3 snow=mix(vec3(.18,.36,.48),vec3(.69,.78,.82),smoothstep(.32,.88,grain+crack*.61));
        snow*=.94+.29*lawn.g+.1*crack;
        vec3 ice=mix(vec3(.095,.235,.32),vec3(.33,.58,.68),smoothstep(.23,.71,crack+.32*earth.r));
        vec3 dunes=vec3(.84,.48,.205)*(.72+.07*drift+earth.r+.44*roughnessSample);
        wild=mix(wild,mix(snow,ice,.88*dry),frost);
        wild=mix(wild,dunes*(1.-.22*dry),desert);
        wild=mix(wild,mix(lawn*vec3(.48,.93,.45),earth*vec3(1.63,1.34,.94),dry),grove);
        float damp=smoothstep(.122,.285,roughnessSample+earth.r*.42);
        diffuseColor.rgb=mix(wild,stone,cobble)*vColor.r*(1.-.27*damp);
      `).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`
        float roughnessFactor=mix(.96-.66*frost*dry-.22*grove,clamp(.22+params.g*.83-.28*damp,.33,.97),cobble);
      `).replace(`#include <normal_fragment_maps>`,`
        vec3 wall=texture2D(normalMap,vMapUv).xyz*2.-1.;
        vec3 blades=texture2D(meadowN,vMapUv*.85).xyz*2.-1.;
        normal=normalize(tbn*mix(vec3(blades.xy*(.41-.29*desert-.31*frost),blades.z),vec3(wall.xy*1.03,wall.z),cobble));
      `)},o}function S8(e,t,n){let{sin:r,cos:i,abs:a}=Math,o=(e,t)=>.7*r(e*1.4+t*.54)+.44*i(e*4.3-t*1.14)+.17*i(e*10+t*.8),s=(e,t)=>Math.abs(r(t*.65+e*.071+r(e*.22)*.4))**.32,c=e=>14.9+er.smoothstep(a(e),2.4,6.1)*(1.8+1.3*o(e,.12)+2.7*r(e*.17)+.9*r(e*.67)+Math.min(3.1,a(e)*.22));for(let l of[1]){let u=new vp(126,1,252,52),d=u.attributes.position,f=u.attributes.uv,p=[];for(let e=0;e<d.count;e++){let t=d.getX(e),n=d.getY(e)+.5,u=-2+n*(l>0?c(t):c(t*.45+18)*.8)+.12*o(t,n*2),m=s(t,u),h=o(t,u*.2)+.7*m+.45*o(t*.31,u),g=er.smoothstep(a(t),1.9,5.2),_=l>0?-56.2-4*n+(h+.005*t*t+3.1*i(.23*t)-2.4-1.6*n)*g:40+7*n+h;d.setXYZ(e,t,u,_),f.setXY(e,t*.142,u*.161);let v=.66+.4*m+.19*o(t*.37,u*.4),y=(n>.75||n<.3)&&i(t*.87)+r(t*.32+u*.94)>.6;p.push(v*(y?.46:1),v*(y?.61:1),v*(y?.36:1))}u.setAttribute(`color`,new Y(p,3)),u.computeVertexNormals();let m=new im({map:b8(`cliff`),normalMap:b8(`cliff-normal`,1,!0),normalScale:new G(1.12,1.12),vertexColors:!0,side:2,roughness:.91});m.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float val=dot(diffuseColor.rgb,vec3(.35,.45,.2));
        diffuseColor.rgb=mix(vec3(1.12,1.14,1.21)*val,diffuseColor.rgb,.22);
      `)};let h=new Sc(u,m);e.add(h);for(let e=0;e<165;e++){let e=t(-50,50),r=t(2.4,6.7);l>0&&a(e)<5||n(e,(l>0?c(e):c(e*.45+18)*.8)-3.4+r*.45,l>0?-65+.005*e*e+3.1*i(.23*e):48,r*.42,r,1,8952195,e)}}}var C8=`
  uniform mat4 textureMatrix;
  varying vec4 mirrorUv;
  varying vec3 worldPoint;
  void main(){
    mirrorUv=textureMatrix*vec4(position,1.);
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
  }`,w8=`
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
    float edge=smoothstep(2.7,5.,abs(p.x+23.)+n.x*.73);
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
  }`;function T8(e){let t=new v8(new vp(116,11),{textureWidth:512,textureHeight:288,clipBias:.002,multisample:0,shader:{uniforms:{textureMatrix:{value:new q},color:{value:new J},tDiffuse:{value:null},rippleMap:{value:null},clock:{value:0},reflection:{value:0},phase:{value:new G}},vertexShader:C8,fragmentShader:w8}}),n=t.material.uniforms;n.rippleMap.value=b8(`cliff-normal`,1,!0),t.position.set(0,-.51,-36),t.rotation.x=-Math.PI/2;let r=t.onBeforeRender;return t.onBeforeRender=function(e,t,i,...a){let o=e.shadowMap.enabled&&e.extensions.has(`EXT_color_buffer_float`);n.reflection.value=o?er.smoothstep(-i.position.x,4,18):0,n.reflection.value>0&&r.call(this,e,t,i,...a)},e.add(t),(e,t)=>{n.clock.value=e,n.phase.value.copy(t)}}var E8=`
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
}`;function ex(e,t){let n=new im({roughness:.94});return n.customProgramCacheKey=()=>e,n.onBeforeCompile=e=>{let n=`varying vec3 vNatural;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vNatural=position;`),e.fragmentShader=n+E8+`
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+t)},n}function tx(){return new im({map:b8(`bark`),normalMap:b8(`bark-normal`,1,!0),color:0xe4eae3,roughness:.94})}function nx(){let e=new gp(1,3),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.93+.12*Math.cos(5*n-i)*Math.sin(4*i+2*r)+.04*Math.sin(13*r+3*i-2*n);t.setXYZ(e,(n-r*.15)*a,Math.tanh(r*1.38)*a,i*a)}e.computeVertexNormals();let n=ex(`rock`,`
    vec3 q=vNatural;
    float coarse=grainTree(q*3.);
    float veins=grainTree(q*vec3(5.,22.,5.)+coarse*3.);
    float speckle=grainTree(q*68.);
    diffuseColor.rgb*=(.48+.52*coarse+.43*veins+.35*speckle)*smoothstep(-.6,.4,q.y+.25);
    float moss=smoothstep(.5,.66,.25*q.y+.68*coarse+.13*speckle);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.066,.025)*(.65+speckle),moss);
  `);return n.map=b8(`stone`),n.color.setRGB(2.23,2.08,1.9),[e,n]}function rx(){let e=new as,t=[],n=[];function r(e,r,i,a,o,s){t.push(...e,...r,...i);for(let e of[a,o,s])n.push(e,e,e)}for(let e=0;e<6;e++){let t=e*Math.PI/3,n=(e,n,r)=>[n*Math.cos(t+e),r,n*Math.sin(t+e)],i=n(-.56,.64,.25),a=n(.56,.64,.25),o=n(0,1.08,.68+.18*Math.sin(13*t)),s=n(-.32,.98,.58),c=n(.32,.98,.58);r(i,n(0,.06,.08),a,.73,.35,.87),r(i,a,o,.77,.88,1),r(i,o,s,.73,1,.91),r(o,a,c,1,.88,.95)}return e.setAttribute(`position`,new Y(t,3)),e.setAttribute(`color`,new Y(n,3)),e.computeVertexNormals(),e}function ix(e){let t=new wi;e.add(t);let n={value:0},r={value:new J(0xffffff)},i=new J(0xffaf76),a=new J(6520518),o=new vp(1,1,36,48),s=new nm({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:n,tint:r},vertexShader:`
      uniform float clock; varying vec2 fall;
      void main(){
        fall=uv;
        vec3 p=position;
        float t=sqrt(max(0.,1.-uv.y));
        p.x*=1.+.16*t;
        p.x+=.006*sin(clock*2.+t*19.+uv.x*31.);
        p.z=t*7.2+sin(uv.x*10.)*.22;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:E8+`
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
      }`});for(let[e,n,r,i,a]of[[0,6.2,4.4,13.5,-60.18],[-2.2,6.1,1.5,13.4,-60.52],[2.2,6.14,.84,13.44,-60.58]]){let c=new Sc(o,s);c.position.set(e,n,a),c.scale.set(r,i,1),t.add(c)}let c=new Sc(new vp(1,1),new nm({transparent:!0,depthWrite:!1,uniforms:{clock:n,tint:r},vertexShader:`varying vec2 mistUV;void main(){mistUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:E8+`varying vec2 mistUV;uniform float clock;uniform vec3 tint;
      void main(){
        float d=length((mistUV-vec2(.5,.21))*vec2(2.,1.4));
        float a=(1.-smoothstep(.1,1.,d))*(.47+.67*grainTree(vec3(mistUV*5.-vec2(clock*.25,clock*.42),clock*.24)));
        gl_FragColor=vec4(tint*vec3(.61,.73,.81),a*.89);
        #include <colorspace_fragment>
      }`}));return c.scale.set(16,6.7,1),c.position.set(0,2.45,-50),t.add(c),(e,t)=>{n.value=e,r.value.setHex(0xffffff).lerp(i,t.x).lerp(a,t.y)}}var{cos:ax,sin:ox,PI:sx,sqrt:cx}=Math,lx=2*sx,ux=(e,t,n)=>new K(e,t,n);function dx(e){let t=35278,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=[],i=[],a=[],o=[],s=[];function c(e,t,n,c,l){let u=r.length/3,[d,f,p,m]=l,h=t.clone().cross(n).normalize();h.y<0&&h.multiplyScalar(-1),h.y+=.82,h.normalize();for(let s of[0,1])for(let l of[-1,1]){let u=e.clone().addScaledVector(t,s).addScaledVector(n,l);r.push(...u.toArray()),i.push(...h.toArray()),a.push(l===1?f:d,s?m:p);let g=c*(s?1.12:.58);o.push(g,g,g)}s.push(u,u+1,u+2,u+2,u+1,u+3)}if(e)for(let e=0;e<16;e++){let t=e/16,r=.115+t*.87,i=e<9?9:7;for(let a=0;a<i;a++){let o=a/i*lx+e*2.399+n()*.45,s=.74+n()*.46,l=(.54-.48*t)*s,u=r-.444+n()*.052,d=ux(ax(o),0,ox(o));c(ux(0,u,0),d.multiplyScalar(l).add(ux(0,-.078+.124*t-.072*n(),0)),ux(-ox(o)*l*.78,.081*ox(o*4+e),ax(o)*l*.78),(.64+t*.84)*(.72+.62*n()),e%3?[.31,.64,.222,.606]:[.64,.967,.166,.551])}}else{let e=[[0,.157,.47,1],[.157,.34,.48,1],[.34,.506,.48,1],[.506,.661,.48,1],[.661,.824,.48,1],[0,.167,0,.409],[.167,.36,0,.409],[.36,.58,0,.409]];for(let t=0;t<75;t++){let r=1-2*(t+.5)/75,i=t*2.399+n()*.31,a=cx(1-r*r),o=ox(i),s=ax(i),l=ux(s*a,r,o*a),u=l.clone().multiplyScalar(.18+n()*.18),d=ux(-o,0,s),f=l.clone().cross(d),p=.62+r*.36+n()*.45;for(let r=0;r<9;r++){let i=r*2.38+t,a=.066+.039*n(),o=u.clone().addScaledVector(l,r*.021),s=d.clone().multiplyScalar(ox(i)).addScaledVector(f,ax(i));c(o,s.clone().multiplyScalar(a).addScaledVector(l,.042+n()*.036),l.clone().cross(s).multiplyScalar(.036+.012*n()),p*(.7+.65*n()),e[Math.floor(n()*e.length)])}}}let l=new as;for(let[e,t,n]of[[`position`,r,3],[`normal`,i,3],[`uv`,a,2],[`color`,o,3]])l.setAttribute(e,new Y(t,n));return l.setIndex(s),l}function fx(e,t){let n=new om({map:b8(e+`-diff-map`),alphaMap:b8(e+`-alpha-map`,1,!0),alphaTest:e===`twig`?.23:.49,side:2,vertexColors:!0});return n.onBeforeCompile=e=>{e.uniforms.clock=t,e.vertexShader=`uniform float clock;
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
    `)},n}function px(e,t,n,r){let i=e(dx(!1),fx(`leaves`,n)),a=e(dx(!0),fx(`twig`,n),!1,!1);return{fir:function(e,t,n,i,o,s,c,l){if(o<1)return;let u=t-o*.5,d=new J(c).multiplyScalar(.87);a(e,t,n,i,o,i,d,l),r(ux(e,u-.31,n),ux(e,u+o*.966,n),o*.013,9074527)},clump:function(e,n,r,a,o,s){let c=new J(s).multiplyScalar(n>2?2.62:2.38);n>2&&(c.b*=1.66,c.g*=1.12),i(e,n,r,a,o,a,c,t(0,lx))},bake(){i.bake(),a.bake()}}}var{sin:mx,cos:hx,PI:gx,abs:_x}=Math,vx=gx*2,yx=e=>new J(e);function bx(){let e=[],t=[],n=[],r=[];return{point:function(r,i,a,o,s,c){let l=e.length/3;return e.push(r,i,a),t.push(o,s),n.push(c.r,c.g,c.b),l},link:function(e,t){r.push(e-t-1,e-1,e,e,e-t,e-t-1)},geometry:function(){let i=new as;for(let[r,a,o]of[[`position`,e,3],[`uv`,t,2],[`color`,n,3]])i.setAttribute(r,new Y(a,o));return i.setIndex(r),i.computeVertexNormals(),i}}}function xx(){let e=bx();return[[-.26,1.2],[.13,1.04],[.29,.98],[.32,.89],[.42,.94],[.55,.78],[.61,.86],[.76,.79],[.81,.72],[.85,.84],[.96,.79],[1,.69],[1.01,.002]].forEach(([t,n],r)=>{for(let i=0;i<=16;i++){let a=vx*i/16,o=.11*mx(5*a+.3)+.052*hx(a*7+t*2),s=t+.035*mx(3*a+t*3)+.025*mx(a*5)+.013*hx(11*t+2*a),c=n*(1+o+.055*mx(9*t+a*3)),l=(r===3||r===8?.68:1)*(.89+.12*mx(3*a+t*11)+.07*mx(a*7-t*12)),u=e.point(c*hx(a)+.11*t,s,c*mx(a)+.03*t,3*i/16,s*2.3,yx(0xffffff).multiplyScalar(l));r&&i&&e.link(u,17)}}),e.geometry()}function Sx(){let e=bx();for(let t=0;t<=24;t++){let n=(t-12)/12;for(let r=0;r<=10;r++){let i=vx*r/10,a=1+.18*mx(7*n+2*i)+.04*hx(i*4+n*23),o=7*n+.16*mx(n*7+i),s=6.86-2.8*n**4+hx(i)*a*(1.11+2.42*n**4)+.22*mx(n*7)+.11*hx(n*23),c=-mx(i)*a*(1.62+n*n)+.52*hx(n*6),l=yx(0xffffff).multiplyScalar(.98+.16*hx(i)+.08*mx(n*29)),u=e.point(o,s,c,o*.156+c*.05,s*.244-.08*c,l);r&&t&&e.link(u,11)}}return e.geometry()}function Cx(){let e=new im({vertexColors:!0,map:b8(`cliff`),normalMap:b8(`cliff-normal`,1,!0),normalScale:new G(.94,.94),roughness:.89});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 strata=texture2D(map,vMapUv).rgb;
      float seams=sin(vMapUv.y*31.+strata.r*1.64+sin(vMapUv.x*6.28)*.46);
      float wear=.83+.17*smoothstep(-1.,-.42,seams);
      diffuseColor.rgb*=mix(strata*vec3(3.,4.2,5.8),vec3(.93),.18)*wear;
    `)},e}function wx(){let e=bx();[[1,-.14,6261680],[.89,.12,7576760],[.63,.59,8570327],[.52,.91,0xa5d8ea],[.53,.928,0xe0eff0],[.43,.98,0xf3ffff],[.02,1,0xf8ffff]].forEach(([t,n,r],i)=>{for(let a=0;a<=7;a++){let o=a/7*vx,s=t*(1+.18*hx(o*3)),c=s*mx(o),l=s*hx(o),u=n+.12*l+.05*c,d=e.point(l+.45*n,u,c+.3*n,a/7,u*2,yx(r).multiplyScalar(.87+.13*hx(o*3)));a&&i&&e.link(d,8)}});let t=e.geometry().toNonIndexed();return t.computeVertexNormals(),t}function Tx(e){let t=bx();for(let n=0;n<17;n++){let r=n*2.4,i=hx(r),a=mx(r),o=.18+.7*n/17,s=e(.78,1.16)*(1.08-.25*o);for(let c=0;c<18;c++){let l=(c+.3)/18,u=s*l,d=o*l-.8*l*l,f=.16*mx(l*gx)**.47*e(.8,1.24);for(let o of[-1,1]){let s=e(.88,1.18)*(.54+.46*l);for(let e=0;e<2;e++){let p=u+e*.059,m=p+f*.77+.014*hx(r*19+c),h=yx(n<4?0xb8a35e:0xb4ce62).multiplyScalar(s);t.point(i*p,d+.014*e,a*p,e,l,h);let g=t.point(i*m-a*o*f,d-.69*f+.028*mx(c*3),a*m+i*o*f,e,l+.1,h.multiplyScalar(1.25));e&&t.link(g,2)}}}}return t.geometry()}function Ex(e,t=14){let n=bx();for(let r=0;r<t;r++){let i=r*2.4,a=mx(i),o=hx(i),s=e(.53,1.05),c=r/t,l=e(.09,.17);for(let e=0;e<=5;e++){let t=e/5,r=s*t*(1-.52*c),i=t*(.85+c)-t*t*.8,u=mx(gx*t)**.66*l;for(let s=-1;s<=1;s++){let l=1-.22*_x(s),d=yx(0xe9ffcf).multiplyScalar((.18+t*.67+.42*c)*l),f=n.point(o*r-a*s*u,i-.42*u*_x(s),a*r+o*s*u,(s+1)*.5,t,d);e&&s>-1&&n.link(f,3)}}}return n.geometry()}function e5(e){let t=bx(),n=[[0,.157,.47,1],[.157,.34,.48,1],[.34,.506,.48,1],[.506,.661,.48,1],[.661,.824,.48,1],[0,.167,0,.409],[.167,.36,0,.409],[.36,.58,0,.409]];for(let r=0;r<103;r++){let i=r*2.39996,a=e(-.85,1),o=Math.sqrt(1-a*a)*e(.5,1),s=hx(i),c=mx(i),l=e(.09,.2),[u,d,f,p]=n[r%n.length],m=yx(0xdfffbe).multiplyScalar((.95+a*.61)*e(.76,1.34));for(let e of[0,1])for(let n of[-1,1]){let r=o*.63+.42*e,h=t.point(r*s-n*c*l,.71*a-.18*e+n*.12*mx(i*4),r*c+n*s*l,n>0?d:u,e?p:f,m);e&&n>0&&t.link(h,2)}}return t.geometry()}function t5(e,t=!1){let n=new om({vertexColors:!0,side:2});return t&&(n.map=b8(`leaves-diff-map`),n.alphaMap=b8(`leaves-alpha-map`,1,!0),n.alphaTest=.45),n.onBeforeCompile=t=>{t.uniforms.clock=e,t.vertexShader=`uniform float clock;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      vec3 transformed=position;
      float wave=dot(instanceMatrix[3].xz,vec2(.28,.69))+clock*1.28;
      transformed.x+=.032*sin(wave+position.z)*uv.y;
      transformed.z+=.014*cos(wave*1.53+position.y)*uv.y;
    `),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*.105;
      #include <opaque_fragment>
    `)},n}function n5(e){let t=bx();for(let n=0;n<19;n++){let r=vx*n/19,i=e(.1,.77),a=e(.4,1.23),o=e(.024,.055),s=i*hx(r),c=i*mx(r),l=r+e(-.65,.65);for(let e of[0,.61,1])for(let n of[-1,1]){let r=n*o*(1-e),i=e*e*.32,u=.38+.91*e,d=t.point(s+r*hx(l)+i*mx(l),a*e,c+r*mx(l)-i*hx(l),n,e,yx(0xffffde).multiplyScalar(u));e&&n>0&&t.link(d,2)}}return t.geometry()}var{sin:r5,cos:i5,PI:a5,max:o5,min:s5,abs:c5,hypot:l5,floor:u5}=Math,d5=(e,t,n)=>new K(e,t,n),f5=e=>new J(e),p5=d5(0,1,0),m5=a5*2;function h5(e){let t=[],n=[];return{batch:function(r,i,a=!0,o=!0,s=95){let c=new Map,l=s>65?58:27;function u(e,t,n,r,i,a,o,s=0,u){let d=u5((e+l*.5)/l)*100+u5((n+100+l*.5)/l);c.has(d)||c.set(d,[]);let f=u||new tr().setFromAxisAngle(p5,s),p=new q().compose(d5(e,t,n),f,d5(r,i,a));c.get(d).push([p,f5(o)])}return u.bake=()=>{for(let n of c.values()){let c=new xl(r,i,n.length);n.forEach(([e,t],n)=>{c.setMatrixAt(n,e),c.setColorAt(n,t)}),c.castShadow=a,c.receiveShadow=o,c.computeBoundingSphere();let{center:l,radius:u}=c.boundingSphere;t.push({mesh:c,x:l.x,z:l.z,limit:(s+u)**2}),e.add(c)}c.clear()},n.push(u),u},bake:function(){for(let e of n)e.bake()},update:function(e){for(let{mesh:n,x:r,z:i,limit:a}of t)n.visible=(e.x-r)**2+(e.z-i)**2<a}}}function g5(e,t){let n=Array.from({length:480},()=>[t(0,32),t(0,9),t(0,32)]),r=new as,i=new Y(n.flat(),3);r.setAttribute(`position`,i);let a=new hu({transparent:!0,size:.043,opacity:.66,depthWrite:!1});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      diffuseColor.a*=1.-smoothstep(.15,.48,length(gl_PointCoord-.5));
      #include <opaque_fragment>
    `)};let o=new bu(r,a);o.frustumCulled=!1,e.add(o);let s=(e,t)=>e-32*u5((e-t+16)/32);return(e,t)=>{let c=s5(1,(60-c5(t.z+100))*.15);if(o.visible=c>0,!o.visible)return;let l=t.x<-24,u=!l&&t.x<24;a.color.setHex(u?0xf6fcff:l?0xffda88:0xffee85),a.opacity=(u?.78:l?.44:.66)*c,a.size=u?.047:.058;let d=u?n.length:130;r.setDrawRange(0,d);for(let r=0;r<d;r++){let[a,o,c]=n[r],d=e*.88+r,f=u?9-(9-o+e*.91)%9:o*.75+.37*r5(d);i.setXYZ(r,s(a+e*(l?2.87:.54)+.64*r5(d),t.x),f,s(c+.38*i5(d),t.z))}i.needsUpdate=!0}}function _5(e,t){let n=14843;function r(e,t){return n=Math.imul(n,1664525)+0x3c6ef35f>>>0,e+(t-e)*n/4294967296}let i=()=>r(0,m5),a={value:0},{batch:o,bake:s,update:c}=h5(e),l=xx(),u=o(l,Cx()),d=o(wx(),function(){let e=new im({vertexColors:!0,map:b8(`stone`),normalMap:b8(`cliff-normal`,1,!0),normalScale:new G(.23,.28),roughness:.24,metalness:.14,envMapIntensity:1.5});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      float depth=texture2D(map,vMapUv*vec2(1.3,.46)).g;
      float cuts=texture2D(map,vMapUv*vec2(4.,1.36)).r;
      float icicles=smoothstep(.19,.32,cuts+.41*depth);
      diffuseColor.rgb*=.68+depth*1.15+vec3(.40,.32,.26)*icicles;
    `).replace(`#include <opaque_fragment>`,`
      float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight+=diffuseColor.rgb*(rim*.35+.051);
      #include <opaque_fragment>
    `)},e}()),f=new im({map:b8(`stone`),normalMap:b8(`cliff-normal`,1,!0),normalScale:new G(.64,.64),roughness:.93,vertexColors:!0}),p=o(l,f),m=f.clone();m.vertexColors=!1;let h=o(new ed,m),g=t5(a),_=o(e5(r),t5(a,!0)),v=o(Ex(r),g,!1,!0,26),y=o(Tx(r),g),b=o(new gp(1,1),new om({map:b8(`stone`)}),!1,!0,27),x=o(new vp().rotateX(-a5*.5),function(e){let t=new im({color:3845036,transparent:!0,roughness:.14,metalness:.14,depthWrite:!1,normalMap:b8(`floor-normal`,1,!0),normalScale:new G(.26,.26)});return t.onBeforeCompile=t=>{t.uniforms.clock=e,t.fragmentShader=`uniform float clock;
`+t.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 p=vNormalMapUv-.5;
      vec2 flow=vec2(.012,.026)*clock;
      vec3 a=texture2D(normalMap,p*1.62+flow).rgb-.5;
      vec3 b=texture2D(normalMap,p.yx*2.9-flow*.7).rgb-.5;
      vec2 ripple=a.xy+b.yx*.76;
      normal=normalize(tbn*vec3(ripple*.28,1.));
      float r=length(p)+ripple.x*.153+.012*sin(p.y*39.+ripple.y);
      diffuseColor.rgb*=vec3(.6,.85,1.1)+.73*smoothstep(.18,.48,r);
      diffuseColor.a=.93-.93*smoothstep(.37,.475,r);
    `)},t}(a),!1,!0),S=o(new td(.74,1,1,7,1,!0),tx());function C(e,t,n,r){let i=e.clone().lerp(t,.5),a=t.clone().sub(e);S(i.x,i.y,i.z,n,a.length(),n,r,0,new tr().setFromUnitVectors(p5,a.normalize()))}let{fir:w}=px(o,r,a,C),T=o(rx(),new om({vertexColors:!0,side:2}),!1,!0,22),E=[0xffc338,0xe45a24,0xf12f55,0xfdc1ba];function D(e,t,n,a){let o=n*1.1;v(e,-.02,t,n*.62,n,n*.62,7902531,i());for(let i=0;i<4;i++){let s=i*2.4,c=n*.21,l=r(.068,.12);T(e+c*r5(s),o*r(.73,.89),t+c*i5(s),l,l,l,a,s)}}function O(e,t,n,i){for(let a=0;a<8;a++){let o=a*2.4,s=r(.83,1.5)*n,c=r(.26,.67);b(e+s*r5(o),.01,t+s*i5(o),c,c*r(.26,.62),c*.69,f5(i).multiplyScalar(5.2),o)}}function k(e,n,a,o=!0){let s=i(),c=r(.1,.31),l=t=>d5(e+i5(s)*t*t*c*a,t*a,n+r5(s)*t*t*c*a);for(let e=0;e<8;e++)C(l((e-.1)/8),l((e+1)/8),a*(.044-.002*e),0xba9572);let u=l(.99),d=a*.46;y(u.x,u.y,u.z,d,d,d,0x99c987,s),o&&(t(e,n,.23),v(e,0,n,1.13,.72,1.13,8816962,s))}o(Sx(),Cx())(-50,0,-75,1,1.34,1.19,0xe19969);for(let[e,n,r,a]of[[-57,-75,3.32,12],[-43,-75,3.14,8],[-39,-77,2.17,6],[-32,-85,2.7,8],[-70,-58,2.85,8],[-63,-66,1.62,6],[-32,-51,2.46,5],[-67,-126,4.1,11],[-63,-127,2.41,7],[-44,-127,2.76,9],[-41,-129,1.85,4],[-34,-110,3,6],[-36,-119,1.66,9],[-34,-152,2.48,6],[-60,-151,2.9,7]]){let o=i();u(e,0,n,r,a,r*.92,0xd98c5d,o),u(e,-.1,n,r*1.22,a*.28,r*1.3,0xdba16b,o+.71),O(e,n,r*1.28,0xa57254),t(e,n,r*1.25)}for(let e=0;e<41;e++){let t=-25-e*3.65,n=-88-r(0,14),a=r(6,13),o=r(11,22)+5*r5(t*.16);u(n,0,t,a,o,a,0xc78b69,i()),u(n-11,0,t,a*.62,o*1.45,a*.73,0xcb8253,i())}for(let e of[-1,1])for(let t=0;t<12;t++)u(-31-t*4.4,-1,-100+e*r(66,75),r(4,8),r(5,18),r(3,5),0xde9b6c,i());x(-68,.024,-92,16,1,9,0xc8e9cf,.29);for(let[e,t,n]of[[-74,-92,8],[-72,-96,5],[-66,-87,6],[-69,-87,4],[-62,-94,6],[-30,-118,6],[-32,-115,4],[-62,-145,6],[-63,-147,7],[-35,-49,6],[-44,-50,4]])k(e,t,n);function A(e,n,a,o){let s=i();d(e,0,n,a,o,a,0xedf7ff,s);for(let t=0;t<8;t++){let i=t*2.4,c=r(.47,1.26)*a,l=a*r(.28,.62);d(e+c*r5(i),0,n+c*i5(i),l,o*r(.23,.75),l,0xdaf8fd,i+s)}O(e,n,a*1.59,0xb1cbd9),t(e,n,a*1.37)}for(let[e,t,n,r]of[[-15,-54,2.7,10],[17,-55,2.5,9],[-20,-70,3,13],[22,-71,2.2,6],[-8,-77,1.42,5],[-15,-85,2.3,7],[17,-91,2.6,10],[-21,-92,2.37,13],[-17,-109,2.9,15],[19,-110,2.24,12],[-10,-118,2.14,6],[21,-130,2.49,9],[-19,-130,2.66,11],[15,-145,3,13],[-12,-151,1.9,9]])A(e,t,n,r);for(let[e,n]of[[-10,-48],[12,-48],[-16,-56],[19,-56],[8,-69],[-14,-72],[-20,-81],[20,-84],[-10,-91],[14,-94],[-21,-114],[14,-112],[-16,-121],[11,-130],[-14,-133],[18,-143],[-19,-147],[10,-154]])for(let a=0;a<3;a++){let a=e+r(-2.3,2.3),o=n+r(-1.6,1.6),s=r(4,9);w(a,s*.5,o,s*.42,s,1,f5(0xd1efff).multiplyScalar(2.55),i()),t(a,o,.16)}let ee=o(new td(.84,1,1,4,1,!0),new om);function j(e,t,n,r){let a=d5(e,t,n);for(let i=1;i<=4;i++){let o=d5(e+.24*r5(i*.97+t),t-i*r*.25,n+.16*i5(i*.78+e)),s=o.clone().sub(a),c=a.clone().lerp(o,.5);ee(c.x,c.y,c.z,.034,s.length(),.034,5006117,0,new tr().setFromUnitVectors(p5,s.normalize())),a=o}_(a.x,a.y,a.z,.31,.97,.31,9484108,i())}function M(e,n,i,a){let o=d5(e,-.25,n),s=d5(e+r(-.6,.6),i*.48,n+r(-.6,.6)),c=d5(e+r(-.9,.9),i*.93,n+r(-.9,.9));C(o,s,i*.063,9667688),C(s,c,i*.046,9733480);let l=a?6:3;for(let t=0;t<l;t++){let c=t*2.4+e,l=r(.22,.43)*i,u=d5(e+l*i5(c),i*r(.65,1),n+l*r5(c));C(s,u,i*.024,9206881);let d=i*r(.24,.36);if(_(u.x,u.y,u.z,d,d*.83,d,f5(0xb8e199).multiplyScalar(r(1.1,2.16)),c),!a)continue;t<2&&j(u.x,u.y,u.z,r(1.4,4));let f=d5(e+.46*l*r5(c),-.24,n+.46*l*i5(c));C(f,o.clone().lerp(s,.44),i*.032,8811864),v(f.x,0,f.z,1.36,1.6,1.36,6859074,c)}a&&t(e,n,i*.07)}for(let[e,t]of[[31,-47],[39,-51],[56,-48],[62,-55],[71,-47],[30,-68],[36,-71],[42,-70],[58,-70],[69,-74],[74,-66],[29,-83],[34,-86],[56,-91],[66,-88],[69,-83],[31,-112],[31,-119],[55,-108],[63,-110],[69,-115],[34,-131],[43,-126],[57,-129],[68,-126],[74,-136],[29,-149],[44,-146],[55,-149],[64,-146],[70,-154]])M(e,t,r(8,14),!0);for(let e=0;e<28;e++){let t=r(85,91),n=-26-e*5.6;if(c5(n+100)<7)continue;let a=r(11,23),o=r(5,9);p(t,-1,n,o,a,o,9614724,i()),M(t-5,n,a*1.3,!1)}for(let e of[-1,1])for(let t=0;t<14;t++){let n=29+t*4,a=-100+e*r(66,70);p(n,-1,a,r(3,8),r(3,9),r(3,6),0xacc18a,i()),M(n,a,r(9,18),!1)}for(let[e,n,i]of[[44,-82,8],[56,-82,8],[44,-117,5.6],[56,-117,3.2],[65,-68,3.3],[30,-91,5],[68,-131,6]]){let a=0xcbb989;h(e,.29,n,3.44,.61,3.44,a),h(e,.8,n,2.93,.47,2.93,a);let o=Math.ceil(i/.84);for(let t=0;t<o;t++){let s=t%3==0?2.31:2.06;h(e,1+(t+.5)*i/o,n,s,i/o-.023,s,t%3?0xb3ac86:a,r(-.04,.04))}h(e,i+1,n,2.57,.4,2.57,a),h(e,i+1.4,n,3.04,.41,3.04,a);for(let t=0;t<4;t++){let a=t*1.58;_(e+r5(a),i+1.68,n+i5(a),1.2,.86,1.34,9878373,a),j(e+1.54*r5(a),i+1.67,n+1.54*i5(a),r(1.2,i*.81))}O(e,n,1.58,6907970),t(e,n,1.72)}for(let e=0;e<3;e++)h(50,9.6+e*.43,-82,16-e,.47,2.74-e*.4,0xd7c594);for(let e=0;e<13;e++){let t=44+e;_(t,10.8,-82,1.6,1.4,1.8,0xb7ce8c,i()),e%2==0&&j(t,10.5,-80.46,r(2,4))}let N=new wi;N.position.set(24,0,-100),N.rotation.y=-a5/2,N.scale.set(1.57,1.43,1),e.add(N);let P=ix(N);p(92,-.1,-100,9,18.58,11,9743747,0);for(let e of[-1,1]){p(84,0,-100+e*9,6.5,22,5.81,8231797,1);for(let t=0;t<6;t++)_(81,17-t*1.82,-100+e*r(5.3,8.3),4,3.2,3.6,0x9fd370,i())}x(79,.028,-100,18,1,13,0xbfefed);for(let e=0;e<950;e++){let t=r(-77,77),n=r(-159,-41),a=s5(c5(n+100),c5(c5(n+100)-38)),o=c5(c5(t)-(66-c5(n+100))*1.36)/1.687;if(s5(c5(t),c5(c5(t)-50),a,o)<2.75)continue;let s=r(.19,.77),c=i();t>25?(v(t,-.01,n,s*1.83,s*1.5,s*1.83,e%4?5542460:0xb5c55e,c),e%4==0&&D(t+.4,n+.13,s,E[u5(r(0,4))]),e%3==0&&_(t,.39,n,1.26,.94,1.24,f5(0xb0cd89).multiplyScalar(1.57),c)):t<-25?(e%4==0&&v(t,-.015,n,s,s,s,e%8==0?0xc9aa62:8824204,c),e%3==0&&b(t,0,n,s,s*.57,s*.8,f5(0xc69370).multiplyScalar(4.4),c)):(b(t,0,n,s*.76,s*.27,s,f5(0xc8efff).multiplyScalar(5.2),c),e%5==0&&v(t,-.02,n,s*.52,s*.6,s*.52,0xd1e2e2,c))}let F=o(n5(r),g,!1,!0,23);for(let e=0;e<1480;e++){let t=e<920?r(25,77):r(-77,-25),n=r(-158,-42);if(s5(c5(c5(t)-50),c5(n+100),c5(c5(n+100)-38))<1.7||l5((t+68)*.58,n+92)<4.5)continue;let a=r(.32,.75);F(t,-.012,n,a,t>0?r(.13,.42):r(.1,.27),a,t>0?e%3?8363074:0xabbd62:e%4?0xcea960:0xf1ce86,i())}for(let e=0;e<42;e++){let t=i(),n=r(1,1.41),a=-68+6.4*n*i5(t),o=-92+3.93*n*r5(t)-n*1.65*i5(t);F(a,-.016,o,.68,r(.29,.91),.73,e%3?9671757:6916932,t),e%3==0&&D(a,o,.64,0xffc336)}let I=g5(e,r),te=new G;return s(),(e,t,n,r,i=te)=>{a.value=e,c(r),I(e,r),N.visible=l5(r.x-80,r.z+100)<76,N.visible&&P(e,i)}}function v5(e,r){let i=new im({map:b8(`lane`,.55),color:0xb9afa1}),a=new im({metalness:.65,roughness:.37,color:0xd19945}),o=new im({map:b8(`bark`),color:9467486}),s=new uc({color:0xffc666}),l=[];for(let[c,u,d]of[[-40,1,1332583],[t,-1,9973281],[n.z,0,6703230]]){let t=new wi;l.push(t),t.position.z=c,e.add(t);let n=new Map,f=new ed,p=new _p(.65);function m(e,t,r,i,a,o,s,c,l=0){n.has(t)||n.set(t,new Map);let u=n.get(t);u.has(e)||u.set(e,[]);let d=new Ci;d.position.set(r,i,a),d.scale.set(o,s,c),d.rotation.y=l,d.updateMatrix(),u.get(e).push(d.matrix)}if(u){let e=new im({color:d,roughness:.93,side:2});for(let e=-9;e<=9;e++){let t=e*8;m(f,a,t,.014,0,7.98,.024,.22),m(f,s,t,.032,0,7.96,.012,.04);for(let e of[-1,1])m(f,i,t,.018,e*.17,7.96,.036,.09)}for(let t=-9;t<9;t++){let n=t*8+4,l=Math.abs(n)===4?3.43:1.35,u=Math.sign(n);m(f,i,n,.27,0,.95,.54,.95),m(f,i,n,.72,0,.66,.62,.66),m(f,a,n,.99,0,.76,.1,.76),m(f,o,n,l*.5+.58,0,.21,l,.21),m(f,a,n,l+.55,0,.33,.24,.33),m(p,s,n,l+.96,0,.32,.56,.32),l>2&&(m(f,o,n+u*.66,l+.26,0,1.8,.095,.095),m(f,e,n+u*.81,l-.7,0,1.18,1.92,.035),m(f,a,n+u*.81,l-1.48,0,1.19,.046,.053),m(p,s,n+u*.81,l-.59,0,.43,.76,.067)),r(n,c,.47,0,0,l+.8)}}else{let e=-1.56;for(let t=0;t<4;t++)m(f,t===2?a:i,e,.18+.36*t,0,1.7-.22*t,.36,1.7-.22*t,Math.PI/4);for(let t=0;t<6;t++){let n=t*Math.PI/3;m(f,a,e+.53*Math.cos(n),1.57,.53*Math.sin(n),.15,1.47,.15,n)}m(p,s,e,2,0,.72,1.53,.72),r(e,c,1.05,0,0,2.9)}for(let[e,r]of n)for(let[n,i]of r){let r=new xl(n,e,i.length);i.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=e!==s,t.add(r)}}let u=e.fog,d=new J,f=new J,p=e.children.find(e=>e.isDirectionalLight&&e.castShadow);return(e,t,n)=>{for(let e of l)e.visible=Math.abs(e.position.z-t.z)<76;let r=er.smoothstep(-c(t.z),28,52),i=er.smoothstep(-t.x,18,36),a=er.smoothstep(t.x,18,36);d.setHex(0xc3dff3).lerp(f.setHex(0xf4c58f),i).lerp(f.setHex(0xa5c8b1),a),u.color.lerp(d,.68*r*(1-n.y-.7*n.x)),u.density+=.0045+r*(.002+.003*a),d.setHex(0xd7efff).lerp(f.setHex(0xffdc9f),i).lerp(f.setHex(0xffefb8),a),p.color.lerp(d,r*(1-n.y-n.x)*.74),s.color.setRGB(1.4+.4*Math.sin(3*e),.59,.17)}}var y5=`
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
  float horizon=1.-smoothstep(-.04,.215,ray.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,skyMist,horizon);
  diffuseColor.rgb=mix(diffuseColor.rgb,zenith,smoothstep(.914,1.,v));
`;function b5(e,t,n,r,i,a){let o=new lg(t,0,a);return o.position.set(n,r,i),e.add(o),o}function x5(e,t,n,r,i,a,o,s){let c=new G,l=new G;t.material.onBeforeCompile=t=>{t.uniforms.skyMist={value:e.fog.color},t.uniforms.zenith={value:e.background},t.uniforms.phase={value:c},t.vertexShader=`varying vec3 vHorizon;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHorizon=position+vec3(0.,17.,0.);`),t.fragmentShader=`uniform vec3 skyMist;uniform vec3 zenith;uniform vec2 phase;varying vec3 vHorizon;
`+t.fragmentShader.replace(`#include <map_fragment>`,y5)};let u=b5(e,4452351,-4.6,2.82,3.7,7.8),d=Array.from({length:3},()=>b5(e,0xffa24e,0,0,0,7)),f=a.map(([e,t,n])=>n?new K(e,n,t):new K(e+(e<0?.43:-.43),2.37,t+.26)),p=new J;function m(e,t,n,r){e.setHex(t).lerp(p.setHex(n),c.x).lerp(p.setHex(r),c.y)}let h=0,g=0,_=[`晴晝`,`金色夕照`,`星夜`];return{phase:c,get name(){return _[h]},cycle(){return h=(h+1)%3,l.set(+(h===1),+(h===2)),_[h]},update(t,a){let p=t-g;g=t,c.lerp(l,1-Math.exp(-p*4.5));let{x:h,y:_}=c,v=.38*h+_,y=1-_-h;m(e.background,8037319,6314098,792635),m(e.fog.color,0xc1d3dc,0xe1a079,3161977),e.fog.density=.0098+.004*h+.006*_,e.environmentIntensity=.38-.21*h-.34*_,m(r.color,0xc7dcff,0xdfa4f7,9542399),m(r.groundColor,0xf5d9c9,0xffad89,7503044),r.intensity=.56-.06*_,m(n.color,0xffebce,0xffc174,8959999),n.intensity=3.15+.55*h-2.05*_;let b=Math.round(a.x/3)*3,x=Math.round(a.z/3)*3-3;n.target.position.set(b,0,x),n.position.set(b-14-12*h+3*_,24-9*h-2*_,x-26*y-32*h-28*_),m(i.color,0xfff1d6,0xffddb7,7248878),i.intensity=.52-.16*h-.19*_,i.position.set(10,6,-21+39*(h+_));for(let e of s)m(e.color,0xffffff,0xf5b478,4547233);o.twilight.value=v,f.sort((e,t)=>(a.x-e.x)**2+(a.z-e.z)**2-((a.x-t.x)**2+(a.z-t.z)**2)),d.forEach((e,n)=>{e.position.copy(f[n]),e.intensity=v*(28+1.5*Math.sin(t*3.7+n))}),u.intensity=(1+v*11)*(.97+Math.sin(t*2.6)*.08)}}}function S5(e){let t=new Uint8Array(262144),n=new Float32Array(65536);for(let t=4;t<=256;t*=2){let r=Float32Array.from({length:t*t},()=>e()-.5),i=(e,n)=>r[e%t+n%t*t];for(let e=0;e<n.length;e++){let r=e%256*t/256,a=(e/256|0)*t/256,o=r|0,s=a|0,c=r-o,l=a-s;n[e]+=((i(o,s)*(1-c)+i(o+1,s)*c)*(1-l)+(i(o,s+1)*(1-c)+i(o+1,s+1)*c)*l)/(1+Math.log2(t)*.28)}}let{sin:r,cos:i,PI:a,exp:o}=Math,s=Float32Array.from({length:256},()=>e()-.5),c=e=>Math.max(0,Math.min(255,e));for(let l=0;l<n.length;l++){let u=l%256/256,d=(l/256|0)/256,f=n[l],p=2*a*u,m=2*a*d,h=o(25*(i(p-1.3)-1)+14*(i(m-3.7)-1)),g=d+.009*r(p+m*4)+.004*r(3*p-m)+.31*h*r(m-3.7),_=g*256+256|0,v=Math.max(0,i(2*a*g*17+f*.68))**6,y=e()<.019?53:0;t[l*4]=c(162+89*f-y),t[l*4+1]=c(181+35*f+s[_%256]*72-64*v-79*h-y),t[l*4+2]=c(140+e()*84+55*f-y),t[l*4+3]=255}let l=new ll(t,256,256);return l.magFilter=v,l.minFilter=b,l.wrapS=l.wrapT=f,l.generateMipmaps=!0,l.needsUpdate=!0,l}var C5={chalk:0,wood:1,gold:2,glass:3,iron:4,canvas:5,wall:6,granite:7,stone:8,slate:9};function w5(e){let t={},n=new vh;function r(t,r){if(typeof document>`u`)return e;let i=n.load(`./art/buildings/`+t+`_`+r+`.webp`);return i.wrapS=i.wrapT=f,i.anisotropy=4,r===`diff`&&(i.colorSpace=xt),i}for(let[e,n]of[[`timber`,`rough_wood`],[`plaster`,`white_plaster_rough_01`],[`masonry`,`granite_wall`],[`granule`,`rock_01`]])t[e+`Color`]={value:r(n,`diff`)},t[e+`Normal`]={value:r(n,`nor_gl`)};return t}function T5(e,t,n){e.uniforms.twilight=t,Object.assign(e.uniforms,n);let r=`uniform float twilight; varying vec4 vEdges; varying vec2 vFinish;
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
    `)}function E5(e,t,n){let r=S5(e),i=w5(r),a=new im({vertexColors:!0,map:r,normalMap:i.granuleNormal.value,side:2,roughness:.83});a.onBeforeCompile=e=>T5(e,n,i);let o=new uc({vertexColors:!0,side:2}),s=new im({vertexColors:!0,side:2,transparent:!0,opacity:.8,depthWrite:!1,roughness:.195,metalness:.11,emissive:927016});return s.onBeforeCompile=e=>function(e,t,n){e.uniforms.springTime=t,e.uniforms.evening=n;let r=`uniform float springTime; varying vec3 vLocal;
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
    `)}(e,t,n),[a,o,s]}function e7(){let e=new Uint8Array(36864);for(let t=0;t<9216;t++){let n=Math.min(1,Math.hypot(t%96-47.5,(t/96|0)-47.5)/48);e.set([255,255,255,Math.round(255*(1-n)**2.7)],t*4)}let t=new ll(e,96,96);return t.minFilter=t.magFilter=v,t.needsUpdate=!0,t}var{PI:t7,sin:n7,cos:r7,hypot:i7}=Math,a7=2*t7,o7=[-1,1],s7=(e,t,n)=>new K(e,t,n),Z=7359545,c7=9527617,l7=0xb68054,u7=4337187,d7=3684658,Q=0xc6914b,f7=0xe2cca8,p7=9854513,m7=[0xe1c8a5,0xcfa485,0xded5c0],h7=[4936796,0x994d32,4875617],g7=[3627613,8730415,5522256];function _7(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var v7=new Map;for(let e of[Z,c7,l7,u7,9786675,0xb97347,0xbe8049,8933434,9984316,9259314,0xc1844f])v7.set(e,C5.wood);for(let e of[p7,Q])v7.set(e,C5.gold);for(let e of[5004633,4541004,6194067])v7.set(e,C5.glass);for(let e of m7)v7.set(e,C5.wall);for(let e of[...g7,0xb67c3b,0x9c392a,4420455,0xe4d5b5])v7.set(e,C5.canvas);v7.set(d7,C5.iron);for(let e of h7)v7.set(e,C5.slate);for(let e of[0xd3b386,0xe6cfaa,0xffefcf,1670273,1398378,0xcdb395,0xba9e81,0xe3c199,0xb19883,0xd4b99d,0xb4977e])v7.set(e,C5.stone);for(let e of[0xa49889,0xb19877])v7.set(e,C5.granite);function y7(e,t){let n=_7(t),r=e.map(()=>({p:[],c:[],n:[],uv:[],rim:[],surface:[],index:[]})),i=new q,a=s7(0,0,0),o=s7(0,0,0),s=new J,c=new ir,l=new ed,u=new gp(1),d=new td(1,1,1,7),f=s7(0,1,0);function p(e,t,n,r,a){let o=i;i=o.clone().multiply(new q().makeRotationY(r).setPosition(e,t,n)),a(),i=o}let m=0;function h(e,t,n,r,i,c,l){if(e.c.push(s.r*t,s.g*t,s.b*t),e.p.push(a.x,a.y,a.z),e.n.push(o.x,o.y,o.z),e.surface.push(n),r){let t=c*r,a=l*i;if(e.rim.push(t,a,r-t,i-a),n===C5.wood){e.uv.push((r>i?a:t)*.81+m,(r>i?t:a)*.47+m*.52);return}}else e.rim.push(1,1,1,1);let u=Math.abs(o.y)>.7,d=n===C5.wall?.28:n===C5.granite?.35:.68,f=Math.abs(o.x)>.7&&!u;e.uv.push((f?a.z:a.x)*d,(u?a.z:a.y)*d+.053)}function g(e,t,n,u,d,f,p=0,g=.11){let _=new q().multiplyMatrices(i,f.setPosition(t,n,u));c.getNormalMatrix(_);let{position:v,normal:y}=e.attributes,b=r[p],x=b.p.length/3;s.set(d);let S=v7.get(d)??C5.chalk;m=t*.581+u*.72+n*1.002;let C=e===l?s7(0,0,0).setFromMatrixScale(_):null;for(let t=0;t<v.count;t++){a.fromBufferAttribute(v,t).applyMatrix4(_),o.fromBufferAttribute(y,t).applyMatrix3(c).normalize();let n=1+g*v.getY(t);C?h(b,n,S,y.getX(t)?C.z:C.x,y.getY(t)?C.z:C.y,e.attributes.uv.getX(t),e.attributes.uv.getY(t)):h(b,n,S)}if(e.index)for(let t of e.index.array)b.index.push(x+t);else for(let e=0;e<v.count;e++)b.index.push(x+e)}function _(e,t,n,r,i,a,o,s=0,c=0,u=.11){g(l,e,t,n,o,new q().makeRotationZ(s).scale(s7(r,i,a)),c,u)}function v(e,t,n,r,i,a,o,s=0,c=0){g(u,e,t,n,o,new q().makeRotationZ(c).scale(s7(r,i,a)),s,.23)}function y(e,t,n,r,i,a,o,s=12,c=0){g(new td(r,i,1,s),e,t,n,o,new q().makeScale(1,a,1),c)}function b(e,t,n,r,i=0){let a=s7(...t),o=s7(...e),s=a.clone().sub(o),c=o.add(a).multiplyScalar(.5),l=new tr().setFromUnitVectors(f,s.clone().normalize());g(d,c.x,c.y,c.z,r,new q().makeRotationFromQuaternion(l).scale(s7(n,s.length(),n)),i)}function x(e,t,n,r,i,a,o,s){_((e+n)/2,(t+r)/2,i,i7(n-e,r-t),a,o,s,Math.atan2(r-t,n-e))}function S(e,t,n=[],c=0){let l=r[c],u=l.p.length/3,[d,f,p]=e.map(e=>s7(...e));o.crossVectors(f.sub(d),p.sub(d)).normalize().transformDirection(i),s.set(t),e.forEach((e,r)=>{a.set(...e).applyMatrix4(i),h(l,n[r]??1,v7.get(t)??C5.chalk),r>1&&l.index.push(u,u+r-1,u+r)})}function C(e,t,n,r=1){let i=(i,a,o,s,c,l)=>y(e,t+i*r,n,a*r,o*r,s*r,c,6,l);i(.116,.161,.146,.095,0xe6b46d,1),i(-.009,.146,.137,.157,0xffe9b2,1),i(-.124,.137,.125,.075,0xeaba68,1),i(.069,.151,.154,.014,p7),i(-.088,.148,.144,.015,p7),i(.21,.052,.212,.105,d7),i(.16,.204,.204,.028,Q),i(-.18,.164,.085,.07,p7),i(-.156,.161,.163,.017,Q),i(.251,.068,.107,.029,Q),i(-.237,.08,.015,.065,d7);for(let i=0;i<6;i++){let a=r7(i*t7/3)*r,o=n7(i*t7/3)*r;b([e+o*.17,t+r*.17,n+a*.17],[e+o*.13,t-r*.17,n+a*.13],.014*r,d7),b([e+o*.21,t+.176*r,n+a*.21],[e+o*.054,t+.263*r,n+a*.054],.0085*r,Q)}}let w=[3429166,4676653,5005351,6650420,6648121,8687690];function T(e,t,n,r,i,a,o,s){let c=n7(r),l=r7(r),u=(r,s,u)=>[e+c*r*i+l*s*o,t+a*r+u*o,n+l*r*i-c*s*o],d=u(0,0,0),f=u(.43,0,.6),p=u(1,0,0);for(let e of o7)S([d,f,p,u(.44,e,.21)],s,[.33,1.28,.94,e<0?.77:.91])}function E(e,t,r,i,a){let o=.15+n()*.62,s=n()*a7;for(let n=0;n<5;n++){let c=s+n*a7/5;function l(n,a,s){let l=i*n*n7(c);return[e+i*(n*r7(c)-a*n7(c)),t+l+a*i*r7(c),r-l*o+s*i]}S([l(0,0,0),l(.83,.52,.39),l(1.06,0,.25),l(.86,-.47,.35)],a,[.19,1.15,1.23,.84])}let c=i*.16;S([[e-c,t,r+c],[e,t+c,r+c],[e+c,t,r+c],[e,t-c,r+c]],0xf4bd52)}function D(e,t,r,i){_(e,t,r+.155,i,.21,.325,Z),_(e,t+.102,r+.155,i+.045,.066,.367,c7),_(e,t+.137,r+.169,i-.042,.009,.274,3482394);for(let n of o7)_(e+n*i*.37,t-.015,r+.164,.047,.268,.365,d7),_(e+n*i*.37,t-.087,r+.341,.096,.065,.021,d7),_(e+n*i*.37,t-.14,r+.145,.059,.05,.339,d7);let a=[[0xc43239,0xf57065,0xe44d3e],[0xe7abb0,0xd1486c,0xae253f],[0xf0dfa1,0xfff5ea,0xdf974b]][n()*3|0];for(let o=0;o<Math.ceil(12*i);o++){let s=e+(n()-.5)*i,c=t+.155+n()*.151,l=r+.27+n()*.068;for(let e=0;e<5;e++){let e=n()*a7,r=n()*.08+.066;T(s,t+.128,l-.067,e,r,c-t-.027,r*.38,w[n()*6|0])}for(let e=0;e<2;e++){let r=s+.09*n()-.045,i=c+.046+e*.041;S([[s-.005,t+.136,l-.067],[s+.005,t+.136,l-.067],[r+.003,i,l+.06],[r-.003,i,l+.06]],w[1],[.52,.57,.97,.91]),E(r,i,l+.06,.028+n()*.038,a[n()*3|0])}if(o%4==0){let e=[s,t+.159,r+.268],i=3+Math.floor(n()*5);for(let a=0;a<i;a++){let i=[s+.054*n7(o+a*.54),t+.099-a*.058,r+.396-.04*n7(a*.47)];b(e,i,.004,w[1]),T(...i,(a%2?1:-1)*.96,.095,-.039,.046,w[n()*6|0]),e=i}}}}function O(){y(0,.077,0,.266,.221,.154,8933428),y(0,.255,0,.362,.263,.211,0xa36441,20),y(0,.423,0,.331,.362,.132,0xae6b48,20),y(0,.537,0,.278,.33,.108,0xb4714e,20),y(0,.587,0,.31,.3,.039,0xb77850,20),y(0,.598,0,.274,.274,.021,3416859);for(let e=0;e<4;e++)y(0,.337+e*.028,0,.361-e*.004,.36-e*.004,.013,8868403,20);b([0,.6,0],[.021,1.068,.016],.048,u7),b([.021,1.068,.016],[-.043,1.631,-.027],.036,Z);for(let e=0;e<25;e++){let t=e*2.4,r=.79+e*.03,i=.35*(1-e*.026),a=i*n7(t),o=i*r7(t),s=r+.26+n()*.172;b([e>10?-.019:0,r,0],[a,s,o],.012,Z);for(let e=0;e<15;e++){let i=.52+n()*.5,c=s*i+r*(1-i),l=n()*.116+.079,u=t+(e%2?-1:1)*n()*2.34;T(a*i,c,o*i,u,l,.064+n()*.135,l*.235,w[n()*6|0])}}for(let e=0;e<26;e++)T(n()*.21-.105,.61,n()*.21-.105,e*2.41,.193,.12,.072,w[n()*6|0])}function k(e,t,n,r){p(e,0,t,0,()=>{let e=e=>n*(1-.58*(e-.5)**2);for(let t=0;t<16;t++){let n=t*a7/16,i=(t+.981)*a7/16,a=[8933434,Z,9984316,c7,9259314][t%5],o=(t,n)=>[n7(t)*e(n),n*r,r7(t)*e(n)];for(let e=0;e<4;e++){let t=e*.25,r=t+.25;S([o(n,t),o(i,t),o(i,r),o(n,r)],a,[.64,.98,1.14,.93])}}y(0,.967*r,0,n*.86,n*.86,.019,Z,16);for(let t of[.075,.257,.745,.929])y(0,t*r,0,e(t+.023)+.011,e(t-.023)+.011,r*.051,d7,16),v(0,t*r,e(t)+.013,.018,.018,.01,d7)})}function A(e,t,n,r,i,a,o){let s=a===1?5004633:4541004;if(_(e,t,n+.022,r+.18,i+.2,.066,u7),_(e,t,n+.06,r,i,.034,s,0,0,.98),o){_(e,t+i*.5+.081,n+.115,r+.301,.077,.252,l7),_(e,t+i*.5+.145,n+.148,r+.36,.045,.314,h7[a]);for(let a=-2;a<=2;a++)_(e+a*r*.196,t+i*.5+.063,n+.254,.08,.08,.051,Z,t7/4);_(e,t+i*.5+.063,n+.279,.066,.066,.023,Q,t7/4)}for(let s of o7)if(_(e+r/2*s,t,n+.09,.088,i+.12,.158,Z),_(e,t+i/2*s,n+.118,r+.215,.092,.18,s>0?Z:c7),o){let o=e+(r/2+.233)*s;_(o,t,n+.066,.322,i,.064,h7[a]);for(let e of o7)_(o,t+i*.341*e,n+.109,.336,.067,.046,u7),_(o+.103*s,t+i*.341*e,n+.141,.031,.031,.015,Q,t7/4),_(o+.062*e,t,n+.101,.008,i-.08,.006,3688268);x(o-.144,t-i*.333*s,o+.144,t+i*.333*s,n+.109,.046,.033,c7),_(e+r/2*s,t+i*.435,n+.171,.14,.092,.121,l7),_(e+r/2*s,t-i*.425,n+.174,.138,.092,.124,c7)}if(_(e,t,n+.104,.061,i,.079,l7),_(e,t+.148*i,n+.097,r,.062,.069,l7),_(e,t-.22*i,n+.097,r,.047,.069,l7),o){for(let a of o7){let o=e+a*r*.25,s=t+.32*i;for(let e of o7)x(o-.23*r,s,o,s+e*i*.16,n+.091,.031,.033,f7),x(o+.23*r,s,o,s+e*i*.16,n+.091,.031,.033,f7)}D(e,t-i/2-.126,n+.08,r+.172)}}function ee(e,t,n,r){for(let i=0;i<12;i++){let a=i*a7/12,o=(i+1)*a7/12,s=e+r7(a)*r,c=t+n7(a)*r,l=e+r7(o)*r,u=t+n7(o)*r;S([[e,t,n],[s,c,n],[l,u,n]],i%2?3240583:6004394),x(s,c,l,u,n,r*.181,.118,Z),x(s,c,l,u,n+.065,r*.063,.022,Q),i%2==0&&x(s,c,e,t,n+.022,r*.101,.082,c7)}_(e,t,n+.074,r*.421,r*.421,.061,Q,t7/4),_(e,t,n+.111,r*.264,r*.264,.032,f7,t7/4)}function j(e,t,r,i,a,o=!1){let s=o?1:.61,c=e+i,l=t+i,u=h7[a],d=a===1?9714729:3228500,f=t=>r*(1-t/e)+.12*s*(t/e)**4;for(let i of o7)p(0,0,0,i===1?0:t7,()=>{S([[-e,0,t],[e,0,t],[0,r,t]],m7[a],[.83,.92,.57]);for(let n of o7)x(0,r,n*e,0,t+.03,.16*s,.18*s,Z),o&&(x(n*.68*e,.04,n*.245*e,r*.62,t+.04,.138,.158,Z),x(0,r,n*e*.61,0,t+.056,.136,.145,c7),_(n*e*.625,.59,t+.041,.125,1.167,.148,Z),_(n*e*.853,.216,t+.041,.121,.482,.148,Z));o?(_(0,r*.666,t+.068,.181,r*.67,.148,Z),ee(0,r*.344,t+.127,.672)):_(0,r*.41,t+.053,.114,r*.911,.084,Z);let i=Math.ceil(i7(c,r)/.357),p=Math.ceil(2*l/.427);for(let e=0;e<i;e++){let t=c*e/i,r=c*(e+1)/i,a=f(t),o=f(r);x(t,a-.059,r,o-.059,0,.139,l*2,d),x(t,a,r,o,l-.031,.193*s,.242*s,Z),x(t,a,r,o,l+.088*s,.075*s,.024*s,l7),x(t,a,r,o,-l+.031,.193*s,.242*s,Z),x(t,a,r,o,-l-.088*s,.075*s,.024*s,l7);for(let i=0;i<p+e%2;i++){let s=i-e%2*.5,c=(Math.max(0,s)*2/p-1)*l,d=(Math.min(p,s+1)*2/p-1)*l,f=.79+n()*.43,m=.082+n()*.024;S([[t,a+.038,c],[t,a+.038,d],[r,o+m,d],[r,o+m,c]],u,[f*.62,f*.7,f*1.34,f*1.23]),S([[r,o+m,c],[r,o+m,d],[r,o+.026,d],[r,o+.026,c]],u,[f,f,.59,.59])}}if(_(c,f(c)-.087,0,.163,.242*s,2*l+.17,Z),_(c+.08,f(c)-.047,0,.036,.066*s,2*l+.219,l7),o){let e=f(c)-.256;for(let t=0;t<13;t++){let n=(t/12-.5)*l*1.91;x(c-.85,e+.108,c+.028,e,n,.117,.122,Z),_(c-.015,e,n,.112,.119,.143,c7)}b([c+.108,e+.122,-l],[c+.108,e+.122,l],.066,d7);let t=l-.95;b([c+.108,e+.122,t],[c-.47,e-.42,t],.06,d7),b([c-.47,e-.42,t],[c-.47,-5.23,t],.06,d7),b([c-.47,-5.23,t],[c-.39,-5.494,t],.061,d7);for(let e=1;e<5;e++)b([c-.47,-e-.016,t],[c-.47,-e+.016,t],.072,p7)}for(let e of o7){let t=e*c;_(t,f(c)-.042,l+.111,.142*s,.142*s,.049,p7,t7/4),o&&(x(t,f(c)+.01,t+e*.147,f(c)+.281,l,.085,.11,l7),_(t+e*.155,f(c)+.299,l,.123,.123,.126,Q,t7/4))}v(0,r+.172*s,l,.115*s,.35*s,.115*s,Q),_(0,r+.018,l,.256*s,.256*s,.355*s,Z,t7/4),_(0,r+.018,l+.175*s,.142*s,.142*s,.044,Q,t7/4)});_(0,r+.065,0,.263*s,.196*s,l*2+.231,d),_(0,r+.155*s,0,.146*s,.084*s,l*2+.237,l7)}function M(e,t,n,r,i=1.07){p(e,t,n,0,()=>{_(0,.227,0,i*2,1.5,2.28,m7[r]),_(0,-.476,1.146,i*2+.116,.177,.228,Z);for(let e of o7)_((i-.071)*e,.227,1.14,.134,1.53,.15,Z);A(0,.229,1.14,i*.921,.969,r,!1),p(0,.968,-.423,0,()=>j(i,1.563,1.16,.244,r))})}function N(e,t,r){_(e,t-1.092,r,.72,2.371,.719,0xb19877);for(let i=0;i<8;i++)_(e+(n()-.5)*.44,t-i*.236,r+.363,.246,.144,.021,0xb58169),_(e+.363,t-i*.239,r+(n()-.5)*.44,.023,.154,.278,0xad7d65);_(e,t,r,.832,.144,.839,0xad785c),_(e,t+.153,r,.747,.216,.749,8413526),_(e,t+.334,r,.893,.165,.887,0xe9ceaa);for(let n of o7)y(e+.194*n,t+.578,r,.13,.165,.339,9458233,8),y(e+.194*n,t+.753,r,.184,.184,.081,0xb87751,8)}function P(e,t,n,r){S([[e-.358,t,n],[e-.358,t-1.29,n],[e,t-1.673,n+.143],[e+.358,t-1.29,n],[e+.358,t,n]],r,[.61,.92,1.22,1.14,.72]);for(let r of o7){x(e+r*.314,t,e+r*.314,t-1.271,n+.011,.026,.021,Q),b([e+r*.314,t-1.271,n+.011],[e,t-1.591,n+.142],.019,Q);for(let i of o7)x(e+r*.215,t-.689,e,t-.689+i*.361,n+.018,.039,.025,f7)}_(e,t-.689,n+.021,.158,.158,.044,Q,t7/4),b([e-.461,t,n],[e+.461,t,n],.036,p7),v(e,t-1.69,n+.149,.053,.117,.049,Q)}function F(){_(0,3.06,3.462,3.232,.254,.966,Z),_(0,3.11,3.935,3.317,.066,.062,l7);for(let e of o7)_(1.542*e,3.63,3.451,.108,.093,.976,c7),_(1.542*e,3.831,3.451,.108,.101,.976,c7);for(let e=-4;e<=4;e++)_(e*.38,3.481,3.891,.091,.721,.108,Z),_(e*.38,3.493,3.891,.131,.131,.135,l7,t7/4);_(0,3.861,3.891,3.211,.11,.148,c7),D(0,3.637,3.932,2.828)}function I(e,t){p(e,0,2.784,0,()=>{_(0,.079,.481,2.091,.187,1.013,0xba9e81),_(0,.202,.293,1.882,.146,.617,0xe3c199),_(0,1.212,.083,1.484,2.206,.21,u7);for(let e=0;e<8;e++)_((e-3.5)*.147,1.26,.19,.139,1.985,.069,e%2?8933434:Z);_(0,1.761,.23,.62,.57,.045,u7),_(0,1.761,.256,.513,.46,.013,4541004);for(let e of o7){_(e*.278,1.761,.269,.048,.536,.045,c7),_(0,1.761+e*.253,.269,.512,.043,.044,c7);for(let t of[.077,.18])b([e*t,1.53,.279],[e*t,1.991,.279],.009,d7);_(0,1.762+e*.074,.282,.516,.017,.023,d7);for(let t of[.58,1.294,2.112]){_(e*.467,t,.24,.322,.054,.027,d7);for(let n of[.319,.566])v(e*n,t,.259,.015,.015,.012,p7);_(e*.598,t,.26,.052,.127,.029,d7)}}_(.413,1.034,.241,.119,.291,.026,d7),v(.413,1.124,.284,.043,.037,.047,p7),v(.413,1.006,.262,.02,.023,.011,1512984),_(.413,.978,.262,.014,.043,.019,1512984);for(let e=0;e<12;e++){let t=e=>[.413+.068*n7(e*a7/12),1.057+.067*r7(e*a7/12),.314];b(t(e),t(e+1),.011,e<6?p7:Q)}let e=e=>.826*r7(e),n=e=>2.143+.638*n7(e);for(let t=0;t<11;t++){let r=t*t7/11,i=(t+1)*t7/11;if(x(e(r),n(r),e(i),n(i),.169,.184,.217,c7),x(e(r),n(r),e(i),n(i),.287,.039,.049,Q),t%2==1){let t=(r+i)*.5;_(e(t),n(t),.283,.133,.133,.095,l7,t),v(e(t),n(t),.344,.031,.031,.023,Q)}}for(let e of o7)_(e*.753,1.284,.154,.181,2.144,.29,c7),_(e*.753,2.265,.189,.274,.181,.293,l7),_(e*.753,.435,.155,.292,.37,.335,0xb19883),_(e*.66,1.288,.214,.088,2.01,.068,Z),_(e*.753,.719,.158,.232,.091,.339,l7),_(e*.753,2.08,.153,.231,.093,.321,Z),_(e*.753,1.947,.307,.087,.087,.051,Q,t7/4);for(let t=0;t<11;t++){let r=t*t7/11,i=(t+1)*t7/11;S([[0,2.225,.124],[e(r)*.91,n(r),.124],[e(i)*.91,n(i),.124]],4541004),t%2==1&&x(0,2.225,e(r)*.92,n(r),.146,.023,.046,d7)}_(0,2.246,.182,1.827,.104,.252,Z),_(0,2.281,.192,1.812,.042,.308,c7),_(0,2.276,.353,.238,.131,.024,g7[t]);for(let e of o7)v(.095*e,2.276,.372,.012,.012,.01,Q);for(let e=0;e<=t;e++)_(.038*(e-t*.5),2.276,.371,.015,.063,.009,f7,.1);C(-1.043,1.984,.356,.914),b([-1.043,2.223,.356],[-1.043,2.366,.028],.032,d7);for(let e of o7)p(1.416*e,0,0,-t7/2,()=>{x(0,2.134,.81,2.956,0,.149,.156,Z),_(.075,2.331,0,.194,1.127,.193,Z)})})}function te(e,t,r,i){for(let a=0;a<3;a++){let o=[e,.012,t],s=14+a*6;for(let c=1;c<=s;c++){let l=c/s,u=l*i*(.49+.24*a),d=e+r*(.14*n7(c*.71+a)+Math.max(0,l-.62)*a*1.03),f=t+.048*n7(c*.4+a*2.1),p=[d,u,f];(c===1||c%2==0)&&(b(o,p,.014-.01*l,5719083),o=p);for(let e=0;e<7;e++){let e=n()*.23-.112,t=u+n()*.137,r=n()*3.07-1.52,i=.046+.025*n();T(d+e,t,f+n()*.087,r,.154,-.065-n()*.102,i,w[n()*5|0])}}}}function L(e,t){let n=.424;p(e,.436,t,.164,()=>{for(let e=0;e<16;e++){let t=e*a7/16,r=(e+1)*a7/16,i=e=>[n*r7(e),n*n7(e),.074-.093*n7(e)],a=i(t),o=i(r);b(a,o,.036,Z),b(a.map((e,t)=>t<2?e*1.061:e),o.map((e,t)=>t<2?e*1.061:e),.012,d7),e%2==0&&b([0,0,.074],a,.026,c7)}b([0,0,-.04],[0,0,.148],.081,Z),b([0,0,.139],[0,0,.176],.057,d7)})}return{house:function(e){let t=e===1,n=m7[e];_(0,1.438,0,6.564,3.064,5.566,n,0,0,-.289),_(0,4.46,0,7.004,2.948,6.002,n,0,0,-.314),_(0,2.954,0,7.225,.298,6.215,Z),_(0,3.121,0,7.247,.076,6.24,l7),_(0,2.791,0,6.967,.097,6.022,u7),_(0,5.822,0,7.163,.224,6.184,Z),_(0,5.63,0,7.115,.054,6.119,c7),_(0,.371,0,6.647,.903,5.637,0xa49889),_(0,.817,0,6.784,.106,5.76,0xcdb395);for(let t=0;t<4;t++)p(0,0,0,t*t7/2,()=>{let n=t%2,r=n?3:3.5,i=n?3.5:3,a=t===0,o=t<2;for(let e=0;e<3;e++)for(let n of o7)_(n*(r-.31),.125+e*.27,i-.19,.29+.074*((e+t)%2),.257,.114,0xb4977e);for(let t of o7){let s=(r-.128)*t,c=(r-.254)*t;_(s,4.46,i,.197,2.868,.186,Z),_(c,1.831,i-.211,.186,2.002,.183,Z),_(1.141*t,4.418,i,.133,2.635,.137,Z),x(1.143*t,3.105,1.51*t,3.911,i,.092,.115,c7),x(1.143*t,5.781,1.727*t,5.167,i,.112,.119,Z),x(s,5.695,s-.562*t,5.124,i,.118,.127,Z),_(s,5.369,i,.245,.134,.219,c7),a&&_(s,5.364,i+.124,.119,.119,.039,Q,t7/4);for(let e=0;e<3;e++)_(c-.123*t,1.023+e*.514,i-.154,.386-e%2*.14,.224,.157,0xd4b99d);A((r-1.284)*t,1.792,i-.207,n?.803:1.061,1.27,e,o),A((r+1.03)*.5*t,4.418,i,n?.861:1.039,1.454,e,o)}if(a&&e!==2?(A(0,4.288,i,1.462,1.91,e,!1),F()):(A(0,4.431,i,1.034,1.382,e,!1),x(-1.123,3.087,-.59,3.736,i,.105,.129,Z),x(1.123,3.087,.59,3.736,i,.105,.129,Z)),!a){_(0,1.795,i-.215,.188,1.98,.19,Z);for(let e of o7)x(0,1.908,e*.821,2.726,i-.204,.133,.164,Z)}});I(0,e),e===2&&p(0,2.947,3.243,0,()=>j(1.16,.464,.658,.216,e)),p(0,5.883,0,t?t7/2:0,()=>{let n=t?3:3.5,r=t?3.5:3;j(n,r,e===2?3.75:3.183,.58,e,!0);for(let r of o7)p(0,0,0,r*t7/2,()=>{if(t&&r===1)for(let t of o7)M(1.655*t,.324,n-1.157,e);else M(0,.501,n-1.159,e,t?1.702:1.144)});N(-1.21,3.224,-r*.665)});let r=e===1?-3.066:3.069;b([r,4.018,3.068],[r,4.018,4.143],.051,d7),b([r,4.407,3.032],[r,4.018,3.788],.038,p7),v(r,4.018,4.145,.08,.097,.094,Q),p(r,4.018,3.713,t7*.337,()=>P(0,0,0,g7[e])),p(-r,0,3.29,0,O),k(r*.9,3.145,.298,.821),e===1?L(r*.589,3.006):k(r*.723,3.112,.227,.584),te(e===0?3.127:-3.127,3.081,e===0?-1:1,e===2?3.1:4.87)},stall:function(e){let t=[0xb67c3b,0x9c392a,4420455][e];for(let e of o7){for(let t of o7)_(1.5*e,1.19,.782*t,.117,2.49,.117,Z),_(1.5*e,1.97,.782*t,.15,.1,.15,Q);_(1.5*e,2.7,0,.128,.795,.12,Z),_(1.5*e,2.342,0,.117,.117,1.746,Z),v(1.5*e,3.149,0,.087,.187,.087,Q),y(1.5*e,3.055,0,.153,.154,.077,p7,8),y(1.5*e,3.092,0,.077,.143,.052,Q,8),_(0,2.261,.78*e,3.43,.116,.114,c7),x(1.5*e,1.91,1.03*e,2.38,.782,.084,.097,c7),_(1.5*e,1.124,.782,.166,.101,.167,p7)}_(0,2.979,0,3.49,.087,.14,Z),_(0,.452,0,3.09,.87,1.71,Z);for(let e=0;e<15;e++)_((e-7)*.206,.466,.857,.196,.833,.057,e%2?c7:9984316);_(0,.155,.88,3.2,.153,.115,l7),_(0,.911,0,3.28,.141,1.928,c7),_(0,.877,.966,3.25,.032,.014,l7),_(0,.726,.892,3.126,.032,.022,p7);for(let e of o7){_(e*1.427,.46,.905,.122,.756,.072,Z);for(let t of[.26,.677])_(e*1.427,t,.946,.098,.098,.042,Q,t7/4);x(e*1.336,.256,e*.942,.692,.911,.072,.064,l7)}p(0,.821,.934,0,()=>{S([[-.36,0,0],[-.33,-.401,.033],[0,-.593,.045],[.33,-.401,.033],[.36,0,0]],g7[e],[.64,.84,1.17,1,.73]);for(let e of o7)x(e*.32,-.036,e*.291,-.379,.046,.022,.021,Q),x(e*.295,-.378,0,-.547,.053,.022,.021,Q),x(e*.137,-.284,0,-.103,.057,.031,.021,f7),x(e*.137,-.284,0,-.461,.057,.031,.021,f7);_(0,-.282,.063,.122,.122,.025,Q,t7/4)});let r=[[0,3.06],[.32,2.755],[.61,2.53],[.96,2.402],[1.157,2.39]];for(let e of o7)p(0,0,0,e===1?0:t7,()=>{for(let e=0;e<11;e++){let n=(e-5)*.324,i=e%2?0xe4d5b5:t,a=e=>.083*(1-(e/1.782)**2);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=n+(s-.5)*.324,u=n+(c-.5)*.324,d=(e,t,n)=>.022*n7(t7*e)-a(t)-n*.012;for(let e=1;e<r.length;e++){let[t,n]=r[e-1],[a,o]=r[e],f=.86+.21*n7(t7*s),p=.86+.21*n7(t7*c);S([[l,n+d(s,l,t),t],[l,o+d(s,l,a),a],[u,o+d(c,u,a),a],[u,n+d(c,u,t),t]],i,[f,f,p,p])}let f=(e,t)=>2.247-.103*n7(e*t7)-a(t),p=f(s,l),m=f(c,u);S([[l,2.39+d(s,l,1.157),1.157],[l,p,1.18],[u,m,1.18],[u,2.39+d(c,u,1.157),1.157]],i,[.67,.99,1.12,.76]),S([[l,p+.02,1.181],[l,p,1.181],[u,m,1.181],[u,m+.02,1.181]],e%2?t:Q)}e%2||(_(n,2.261-a(n),1.183,.059,.059,.015,f7,t7/4),v(n,2.112-a(n),1.18,.023,.049,.023,Q))}});C(-1.475,1.83,1.025,.88),b([-1.475,2.04,1.025],[-1.475,2.38,1.025],.019,p7);let i=[[0x9c2e21,7871252,0xb44b27],[0x9eae46,0xb6a737,8488760],[0xedaf43,0xc3881c,0xe29124],[6373987,5648195,4336706],[0xcc5127,0xb86019,0xce7b29]],a=i.map((e,t)=>{let n=new yp(1,8,6),r=n.attributes.position;for(let e=0;e<r.count;e++){let i=r.getY(e),a=t===1?1-.36*i:t===0?1+.119*i:1,o=t<2?a*(1+.037*n7(a7*n.attributes.uv.getX(e)*5)):a;r.setXYZ(e,r.getX(e)*o,t===2?i:i-.22*Math.max(0,i)**12,r.getZ(e)*o)}return n.computeVertexNormals(),n});for(let t=0;t<3;t++){let r=(t-1)*.925;for(let e of o7){_(r+e*.431,1.065,.43,.052,.2,.872,9259314),_(r,1.065,.43+e*.405,.865,.196,.058,0xc1844f),_(r,1.127,.43+e*.405,.91,.034,.077,l7);for(let t of o7)v(r+e*.385,1.063+t*.046,.865,.013,.013,.008,d7)}let o=e+t,s=i[o];for(let e=0;e<=1;e++){let t=e?4:5;for(let i=0;i<t;i++)for(let c=0;c<t;c++){let l=r+(i-(t-1)*.5)*.151+(n()-.5)*.027,u=.425+(c-(t-1)*.5)*.146+(n()-.5)*.025,d=1.101+e*.119+n()*.025,f=.075+n()*.011,p=f*[1.09,1.38,1.21,1.08,1.03][o],m=(n()-.5)*1.05,h=new q().makeRotationZ(m).scale(s7(f,p,f));if(g(a[o],l,d,u,s[n()*3|0],h,0,.58),e&&n()>.28){let e=l-n7(m)*p,t=d+r7(m)*p;b([l,d+p*.42,u],[e,t+.019,u],.005,Z),T(e,t+.014,u,n()*a7,.074,-.034,.023,w[n()*5|0])}}}let c=r+.212;_(c,1.272,.756,.021,.339,.022,Z),_(c,1.354,.754,.222,.134,.029,c7,-.058),_(c,1.354,.771,.197,.116,.011,3683891,-.058);for(let e=0;e<2+t;e++)x(c-.063+e*.024,1.324,c-.052+e*.024,1.38,.78,.006,.006,f7);x(c-.081,1.33,c+.013,1.366,.781,.006,.006,f7);for(let e=0;e<8;e++){let t=e*a7/8,n=(e+1)*a7/8;x(c+.059+.019*n7(t),1.352+.022*r7(t),c+.059+.019*n7(n),1.352+.022*r7(n),.781,.004,.005,f7)}_(c+.059,1.352,.781,.011,.011,.006,Q,t7/4)}for(let t=0;t<6;t++){let r=1.2-.479*t,i=.245+n()*.231,a=[8013873,8738617,6315081][(e+t)%3],o=[[0,.123],[.18,.173],[.54,.189],[.75,.137],[.83,.096],[.99,.091]];for(let e=1;e<o.length;e++){let[t,n]=o[e-1],[s,c]=o[e];y(r,.98+.5*(t+s)*i,-.44,c,n,(s-t)*i,a)}y(r,.98+i,-.44,.11,.109,.044,a),y(r,.996+i,-.44,.092,.094,.027,3285789),y(r,.973+i*.77,-.44,.147,.143,.016,f7)}let o=e=>[e*1.49,2.229-.171*(1-e*e),.633];for(let e=0;e<14;e++)b(o(e/7-1),o((e+1)/7-1),.008,9397559);for(let t of[-.77,-.576,.48,.664,.845]){let[r,i,a]=o(t),s=.18+n()*.134;b([r,i,a],[r,i-s,a],.016,8941636);for(let t=0;t<24;t++){let o=n(),c=e===2?w[n()*5|0]:[0xac6434,0x9a7b40,0xc6a15e,0xad773a][t%4];T(r,i-.084-o*s*.66,a,t*2.418,.047+n()*.055,-.112-n()*.096,.022,c)}y(r,i-.087,a,.029,.024,.031,f7)}},crate:function(){_(0,.39,0,.784,.757,.784,Z);for(let e=0;e<4;e++)p(0,0,0,e*t7/2,()=>{for(let e=0;e<4;e++)_(0,.103+e*.196,.392,.765,.183,.014,[c7,9786675,0xb97347,c7][e]);for(let e of o7){_(.37*e,.4,.397,.079,.8,.06,l7),_(0,.4+.355*e,.396,.68,.09,.065,l7);for(let t of[.057,.74])_(.321*e,t,.431,.117,.061,.012,d7),v(.368*e,t,.442,.018,.018,.009,Q),v(.289*e,t,.442,.013,.013,.009,p7)}if(_(0,.4,.416,.885,.089,.04,0xbe8049,t7/4),e%2==0){_(0,.418,.441,.141,.141,.012,p7,t7/4),_(0,.418,.449,.107,.107,.013,2639190,t7/4);for(let e of o7)_(0,.418,.458,.025,.108,.009,Q,e*t7/4)}});for(let e=0;e<5;e++)_(-.31+e*.154,.785,0,.146,.05,.79,c7)},lamp:function(){for(let[e,t,n,r,i]of[[.12,.15,.235,.29,d7],[.32,.132,.17,.15,p7],[.6,.08,.13,.48,d7],[.87,.1,.1,.065,Q],[1.95,.052,.087,2.16,d7],[2.45,.084,.1,.08,p7],[2.93,.095,.085,.12,Q],[3.07,.063,.1,.14,d7],[3.22,.005,.081,.2,Q]])y(0,e,0,t,n,r,i,8);let e=[[0,2.58,0],[0,2.92,.19],[0,3.02,.39],[0,2.99,.57],[0,2.84,.63],[0,2.73,.58]];for(let t=1;t<e.length;t++)b(e[t-1],e[t],.034,d7);b([0,2.46,.04],[0,3.01,.46],.023,p7);let t=e=>[0,2.709+.174*(1-e*.81)*r7(-2.44+e*6.91),.321+.174*(1-e*.81)*n7(-2.44+e*6.91)];for(let e=0;e<14;e++)b(t(e/14),t((e+1)/14),.017,d7);v(...t(1),.021,.033,.033,Q),y(0,.421,0,.134,.142,.041,Q),y(0,.771,0,.122,.123,.043,p7);for(let e=0;e<6;e++)p(0,0,0,e*a7/6,()=>{_(0,.547,.123,.046,.226,.037,p7),_(0,.701,.112,.068,.068,.034,Q,t7/4)});C(0,2.36,.58,1.38),v(0,1.956,.58,.047,.112,.047,Q)},sign:function(){_(0,1.06,0,.15,2.14,.15,Z),y(0,.13,0,.147,.2,.31,0xa79982,7),y(0,2.13,0,.145,.145,.064,Q,8),v(0,2.3,0,.106,.21,.106,5871751);for(let e of o7)p(0,1.5+e*.216,0,e===1?-.19:.31,()=>{_(.08*e,0,0,1.33,.339,.188,c7),_(.08*e,0,0,1.24,.257,.195,Z),_(.742*e,0,0,.24,.24,.182,c7,t7/4);for(let t of o7){for(let e=0;e<4;e++)_(e*.232-.354,0,t*.101,.065,.065,.01,f7,t7/4);for(let n of o7)x(e*.525,n*.078,e*.624,0,t*.105,.037,.014,Q)}})},fountain:function(){let e=0xd3b386,t=0xe6cfaa,r=0xffefcf,i=1670273,a=1398378;function o(e,t,n,r,i,a=16,o=0){y(0,e,0,t,n,r,i,a,o)}o(.041,2.451,2.451,.229,e),o(.16,2.439,2.45,.036,t),o(.185,2.406,2.439,.028,r),o(.25,2.268,2.268,.103,e),o(.316,2.302,2.302,.079,r),o(.426,2.012,2.124,.146,t),o(.406,2.11,2.16,.033,e),o(.474,2.07,2.056,.031,i),o(.535,2.07,2.061,.069,p7),o(.559,2.084,2.07,.027,Q);for(let n=0;n<16;n++)p(0,0,0,(n+.5)*a7/16,()=>{_(0,.633,1.935,.784,.213,.166,t),_(0,.626,2.02,.776,.127,.022,n%2?a:i),_(0,.707,1.944,.787,.037,.196,e),_(0,.762,1.924,.802,.079,.266,r),_(0,.817,1.924,.797,.037,.227,t),_(0,.837,1.924,.787,.014,.202,r),_(0,.627,2.026,.145,.145,.05,p7,t7/4),_(0,.627,2.058,.091,.091,.025,Q,t7/4),_(0,.627,2.076,.057,.057,.018,i,t7/4);for(let e of o7)_(e*.243,.627,2.037,.281,.019,.019,Q),_(e*.328,.627,2.047,.045,.045,.017,f7,t7/4),x(e*.102,.627,e*.169,.682,2.043,.013,.012,Q),x(e*.102,.627,e*.169,.574,2.043,.013,.012,Q);n%2==0&&_(0,.844,1.924,.072,.072,.069,Q,t7/4)});o(.582,1.903,1.903,.015,a,32),o(.655,1.9,1.9,.039,5279379,48,2);for(let[n,i,s,c,l]of[[.77,.688,.845,.24,r],[.926,.672,.682,.094,Q],[1.161,.402,.586,.439,t],[1.34,.469,.476,.058,Q],[1.413,.543,.516,.096,p7],[1.488,.763,.526,.09,e],[1.587,.96,.763,.11,t],[1.704,1.119,.942,.179,r],[1.78,1.125,1.112,.042,a],[1.813,1.148,1.148,.068,Q],[1.882,1.108,1.146,.083,r],[2.023,.244,.388,.247,e],[2.15,.271,.256,.069,Q],[2.254,.407,.215,.155,r]])o(n,i,s,c,l);o(1.934,1.114,1.114,.052,0xabc3b7,32,2);for(let n=0;n<16;n++)p(0,0,0,n*a7/16,()=>{b([0,.976,.568],[0,1.373,.428],.058,t),b([0,1.435,.531],[0,1.688,1.013],.051,e),v(0,1.708,1.049,.057,.057,.053,Q),_(0,1.881,1.104,.048,.048,.042,p7,t7/4)});for(let e=0;e<8;e++)p(0,0,0,e*a7/8,()=>{_(0,1.716,1.041,.144,.144,.106,p7,t7/4),_(0,1.716,1.104,.097,.097,.039,2594460,t7/4),v(0,1.148,.523,.076,.263,.094,f7);let t=e%2?.165:.254;v(0,2.335,.367,.084,t,.085,Q),v(0,2.335,.395,.058,t*.77,.083,i),v(0,2.332+t,.361,.029,.058,.029,0xd9ffff,1),b([0,1.837,.784],[0,2.197,.298],.035,p7);let r=e%2==0?.161:.088;function a(t,n){let i=.009*n7(t*17+e*.74+n*1.53);return[n*r*(1-.31*t)+i,1.969-1.308*t*t-.012*n*n,1.015+.595*t-.039*n*n*t+i]}let o=[0xd7f5ee,8890532,0xb2ccc7,7771800,0xdce9e9],s=[-1,-.87,-.29,-.12,.89,1];for(let e=0;e<14;e++){let t=e/14,n=(e+1)/14;for(let e=0;e<5;e++){let r=s[e],i=s[e+1];S([a(t,r),a(n,r),a(n,i),a(t,i)],o[e],[.79,1,1,.79],2)}}for(let e=0;e<11;e++)v((n()-.5)*.276,.667+n()*.038,1.518+n()*.173,.066,.03,.036,0xb1ccc9,2)})},crystal:function(){let e=[0xbbf6e5,8506301,6930872,2453105,9554879,0xcce9de];for(let t=0;t<6;t++){let n=t*a7/6,r=n+a7/6,i=[.289*r7(n),-.074,.289*n7(n)],a=[.289*r7(r),-.074,.289*n7(r)],o=[.237*r7(n),.148,.237*n7(n)],s=[.237*r7(r),.148,.237*n7(r)],c=[0,.674,0];S([o,c,s],e[t],[.65,1.76,1.12],1),S([i,o,s],e[(t+2)%6],[.36,1.07,.54],1),S([i,s,a],e[(t+3)%6],[.57,.98,1.31],1),S([i,a,[0,-.581,0]],e[t],[.93,.55,1.34],1),b(o,c,.006,0xffffff,1),b(i,a,.019,Q),t%2==1&&(b(i,[0,-.581,0],.012,Q),v(i[0]*1.542,.126,i[2]*1.542,.041,.105,.041,0xffffb9,1))}let t=(e,t=1)=>[.587*r7(e)*t,.627*n7(e)*t,.195*n7(e)*t];for(let e=0;e<48;e++){let n=e*a7/48,r=(e+1)*a7/48;if(b(t(n),t(r),e%12<2?.029:.017,Q),e%12<=8&&b(t(n,1.14),t(r,1.14),.012,p7),e%3==0&&b(t(n),t(n,1.14),.012,Q),e%12==0){let[e,r,i]=t(n,1.084);_(e,r,i,.117,.117,.072,Q,t7/4),_(e,r,i,.074,.074,.09,0xe4ffff,t7/4,1)}}v(0,.713,.197,.058,.144,.053,Q)},finish:function(){let t=new wi;return r.forEach(({p:n,c:r,n:i,uv:a,rim:o,surface:s,index:c},l)=>{if(!n.length)return;let u=new as;for(let[e,t,o]of[[`position`,n,3],[`normal`,i,3],[`color`,r,3],[`uv`,a,2]])u.setAttribute(e,new Y(t,o));l===0&&(u.setAttribute(`rim`,new Y(o,4)),u.setAttribute(`surface`,new Y(s,1))),u.setIndex(c);let d=new Sc(u,e[l]);d.castShadow=d.receiveShadow=l===0,t.add(d)}),t}}}function b7(){let e={value:0},t={value:0},n=E5(_7(592),e,t),r=e7(),i=e=>new gs({map:r,color:e,transparent:!0,depthWrite:!1,blending:2}),a=i(0xffa339);function o(e,t,n,r,i,a){let o=new rc(t);return o.scale.setScalar(a),o.position.set(n,r,i),e.add(o),o}let s=new Map;function c(e,t=0){t=Math.abs(t|0)%3;let r=e+t;if(!s.has(r)){let i=y7(n,10153+t);i[e](t);let c=i.finish();e===`lamp`&&o(c,a,0,2.36,.58,1.46),c.name=e,s.set(r,c)}return s.get(r).clone()}return{twilight:t,house:e=>c(`house`,e),stall:e=>c(`stall`,e),lamp:()=>c(`lamp`),crate:()=>c(`crate`),sign:()=>c(`sign`),fountain(){let r=c(`fountain`),a=c(`crystal`);r.add(a);let s=o(r,i(7995391),0,3.176,0,2.49),l=o(r,i(3201023),0,1.984,0,3.26),u=r.children.find(e=>e.material===n[2]);return r.userData.animate=n=>{e.value=n,a.rotation.y=n*.613,s.material.opacity=.45+.105*n7(n*2)+.2*t.value,s.position.y=3.176+n7(n*1.99)*.088,l.material.opacity=.21+.051*r7(n*2)+.18*t.value,a.position.y=3.176+Math.sin(n*1.99)*.088,u.scale.y=1+Math.sin(n*3.59)*.005},r.userData.animate(0),r}}}var{PI:x7,cos:S7,sin:C7,abs:w7,max:T7,min:E7,hypot:e9}=Math,t9=x7*2,n9=(...e)=>new K(...e),r9=(e,t,n)=>n9(56+e,t,n),i9=[-1,1],a9=[[-9.2,-3.8,.56,1.14],[9,-3.1,-.55,1.09],[-12.2,5.5,1.73,1.03],[12.9,5.8,-1.24,1.2],[-9.4,14.3,2.25,1.07],[8.8,14.4,-2.51,.95],[-3.4,20,x7,1.25],[4.7,20.5,-2.77,1.28]];function o9(e,t){return E7(w7(e-56+C7(.37*t)*.83),e9((e-56)*.66,t-4.3)-2.36)}var s9=0xb03523,c9=0xd9ae85,l9=0xb89465,u9=0xe7cd99,d9=4670777;function f9({scene:e,batch:t,block:n,shadow:r,H:i,rocks:a,fir:o,lamps:s}){let c=510994,l=(e,t)=>e+(t-e)*((c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296),u=e=>e[Math.floor(l(0,e.length))],d=tx(),f=new im({metalness:.49,roughness:.58}),p=new im({roughness:.91}),m=t(new td(.87,1,1,9),d),h=t(new nd(1,1,8),p),g=t(new td(1,1,1,8),p),_=t(new bp(1,.115,5,10).rotateX(x7/2),p),v=t(new ed,d),y=t(new yp(1,10,7),p),b=t(new td(1,1,1,24),f),x=t(new id(1),new om({flatShading:!0}),!1),S=n9(0,1,0);function C(e,t,n,r=c9,i=m,a=n){let o=t.clone().sub(e),s=e.clone().lerp(t,.5),c=new tr().setFromUnitVectors(S,o.clone().normalize());i(s.x,s.y,s.z,n,o.length(),a,r,0,c)}function w(e,t,n=3){for(let r=0;r<n;r++)_(e.x,e.y+r*t*.22,e.z,t,t,t,r%2?0x9d734b:l9)}function T(e,t,n){let r=e.clone().lerp(t,.78);C(e,r,n,u([0xcbab8b,0xe3c098,0xa67a5b])),C(r,t,n*.87,u([9859144,0xb98551,0xaa8258]),h)}function E(e,t,n){let r=e.clone().add(n9(0,t,0));return T(e,r,n),w(e.clone().lerp(r,.68),n*.97),r}let D=[],O=[],k=[],A=[],ee=(e,t,n,r)=>{D.push(e.x,e.y,e.z),O.push(n,r),k.push(t.r,t.g,t.b)};function j(e,t,n,r){let i=D.length/3;for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let s=o/e,c=a/t;if(ee(n(s,c),r(s,c),s,c),!o||!a)continue;let l=i+a*(e+1)+o,u=l-e-2;A.push(u,l-1,l,u,l,u+1)}}function M(e,t,n,r){let i=new Cd(e,t,n);j(10,16,(e,t)=>{let n=i.getTangent(t),a=n9(0,0,1).cross(n).normalize(),o=n.clone().cross(a),s=r*(1.012-t**1.28)*(1-.035*S7(t*12*x7));return i.getPoint(t).addScaledVector(a,s*S7(e*t9)).addScaledVector(o,s*C7(e*t9))},(e,t)=>new J(u9).multiplyScalar((.32+E7(.8,t*3))*(.96+.04*S7(e*18))))}function N(e,t){let n=(n,r,i)=>e.clone().add(n9(n*t,r*t,i*t));function r(e,r,i,a,o,s,c=u9,l=0){let u=n(e,r,i);y(u.x,u.y,u.z,a*t,o*t,s*t,c,0,new tr().setFromAxisAngle(n9(0,0,1),l))}r(0,0,0,.41,.37,.27),r(0,-.24,.055,.263,.41,.225,0xd8ba86),r(0,-.51,.128,.173,.18,.16);for(let e of i9){let i=e;M(n(.28*i,.07,0),n(1.11*i,.12,-.09),n(1.26*i,.95,.25),.187*t),r(.26*i,-.07,.186,.134,.11,.074,2826521,.27*i),r(.25*i,.045,.2,.222,.063,.076,u9,.35*i),r(.071*i,-.495,.277,.035,.097,.017,3548704,-.32*i);for(let e=0;e<2;e++)C(n((.043+e*.077)*i,-.589,.16),n((.045+e*.082)*i,-.742+.057*e,.17),t*.042,u9,h)}}function P(e,t,n){let r=(r,i)=>e.clone().add(n9((r-.5)*t+i*.16,-n*i+i**8*(.14*w7(C7(r*x7*4))+.36*(1-w7(r*2-1))+.04*C7(87*r)),i*.085*C7(8*r+4*i)+.06*i+.035*C7(27*r)));j(32,34,r,(e,t)=>{let n=w7(e-.5)*2;return new J(t>.14&&t<.6&&w7(t-.51+.44*n)<.059&&n<.68||t>.28&&t<.68&&w7(t-.655+.42*n)<.04&&n<.52||t>.085&&t<.32&&w7(n*.83)+w7(t-.186)<.1?u9:n>.9?4529950:s9).multiplyScalar(.87+.14*S7(28*e)+.12*C7(t*8))}),C(r(-.13,0),r(1.13,0),.048,l9,g);for(let e=0;e<5;e++){let t=r(.07+.215*e,0);_(t.x,t.y,t.z,.066,.066,.066,l9,0,new tr().setFromAxisAngle(n9(0,0,1),x7/2))}}function F(e,t,i,a){let o=(n,r,o)=>r9(e+a*(n*S7(i)+o*C7(i)),a*r,t+a*(o*S7(i)-n*C7(i))),s=(e,t,n)=>o(C7(e)*n,t,S7(e)*n),c=u([0x9b6849,9851192,8738355,8611151]);r(e+56,t,a*9),n(e+56,t,a*2.85,0,0,a*5.4);for(let e=0;e<14;e++){let t=(e-.5)*t9/14,n=(e+.5)*t9/14;if(e!==0){for(let e=0;e<10;e++)C(s(t,.145+e*.218,2.45),s(n,.145+e*.218,2.45),a*.138,u([c9,0xb18e70,0xe4bf92]));for(let e=0;e<3;e++){let r=s(t+(n-t)*e/3,.12,2.58);x(r.x,r.y,r.z,.36,.31,.33,8480850,t)}}let r=s(t,2.29,2.58);C(s(t,-.05,2.67),r,a*.142),w(s(t,1.9,2.595),.132*a);let i=(e,r)=>{let i=3.13-r*2.69-.26*C7(r*x7);return s(t+(n-t)*e,2.15+r*2.45-.12*C7(x7*e)-.2*C7(r*x7),i)},o=new J(e%5==1?s9:c).multiplyScalar(l(.8,1.09));j(6,7,i,(e,t)=>o.clone().multiplyScalar((.73+.34*t)*(e===0||e===1?.55:1))),C(i(0,-.08),i(0,.94),.074*a),C(i(0,0),i(1,0),.06*a,8149309,g),e%2==0&&C(s(t,4.18,.91),s(t,5.19,.31),.075*a),C(s(t,4.49,.46),s(n,4.49,.46),.125*a,7952442,g)}let d=o(0,1,2.12);v(d.x,d.y,d.z,1.68*a,2.16*a,.32*a,2694679,i);for(let e of i9){let t=o(e*.78,2.31,2.8);C(o(e*.96,0,2.93),t,.121*a),C(t,o(-e*.42,3.08,2.24),.114*a),w(t,.126*a),j(7,10,(t,n)=>o(e*(.07+.81*t+.92*n*(1-t)),2.27-n*2.13,2.72+.22*n+.06*C7(13*t)),(e,t)=>new J(e<.16?l9:9257257).multiplyScalar(.58+.28*C7(14*e)+.35*(1-t)))}N(o(0,2.86,2.64),a*.58)}for(let e of a9)F(...e);for(let e of i9){n(56+9.64*e,-8.86,6.65,.34,0,2.05);for(let t=0;t<35;t++){let n=(3.16+t*.379)*e,r=l(1.72,2.35)+.53*S7(.69*t);T(r9(n,-.11,-8.9),r9(n+l(-.15,.15),r,-8.9+l(-.22,.22)),l(.16,.264)),t%3==0&&C(r9(n,.02,-7.89),r9(n,1.21,-8.81),.109)}for(let t of[.45,1.14])C(r9(e*3,t,-8.68),r9(e*16,t,-8.68),.083);for(let t of[0,.6]){let n=r9(e*3,0,-8.89+t);E(n,5.6-t,.34),w(n.clone().add(n9(0,.53,0)),.35,5),w(n.clone().add(n9(0,3.9,0)),.32,5)}n(56+e*3,-8.65,.47,.68,0,5.4),r(56+e*3,-8.65,2.15),M(r9(e*3,3.9,-8.93),r9(e*2.99,6.31,-8.88),r9(+e,7.14,-8.11),.37),C(r9(e*3,5.21,-8.36),r9(e*1.64,3.83,-8.36),.141),E(r9(e*4.45,0,-8.11),5.68,.145),P(r9(e*4.45,4.75,-7.92),1.72,3.16)}for(let e of[3.8,4.12])C(r9(-3.6,e,-8.42),r9(3.6,e,-8.42),.218);N(r9(0,4.11,-8.1),1.36);let I=(e,t)=>r9(4.29+3.8*e-.4*t,2.59+1.13*t-.2*C7(x7*e)-.23*C7(x7*t)+.045*C7(33*e),5.96-3.2*t);j(25,12,I,(e,t)=>new J(e<.045||e>.955||t<.07?7356973:e>.68?0x9f6439:8861479).multiplyScalar(.78+.17*S7(e*33)+.1*C7(22*t)));for(let e of[0,1])for(let t of[0,1]){let r=I(e,t),i=n9(r.x,.01,r.z);E(i,r.y+.77,.112),C(r,I(1-e,t),.062),C(r,I(e,1-t),.062),w(r,.12),n(i.x,i.z,.115,0,0,r.y)}for(let e=0;e<16;e++){let t=I(e/16,0),n=I((e+1)/16,0);j(3,2,(r,i)=>t.clone().lerp(n,r).add(n9(0,-i*(.15+.155*C7(x7*r)+.076*S7(e*3)),.04*i)),()=>new J(e%3?0x9a4832:0xb48658))}for(let e=0;e<6;e++)v(62,1+e*.012,5.16+e*.15,3.34,.085,.14,0xc18a61);for(let e of i9)C(r9(6+e*1.42,0,5.45),r9(6+e*1.42,1.08,5.48),.14),C(r9(6+e*1.42,0,5.45),r9(6-e*1.42,1.08,5.48),.086);for(let e=0;e<8;e++){let t=5.9+e*.26,n=r9(t,l(1.89,2.6),3.51+.25*C7(e));C(r9(t+.38,0,3.17),n,.034,0xe6cc93),C(n,n.clone().add(n9(-.073,.39,.05)),.072,0x9c968b,h),C(r9(t-.21,1.32,3.1),r9(t+.82,1.32,3.1),.063)}for(let e of[5.77,7.88])C(r9(e,0,3.1),r9(e,1.49,3.1),.079);for(let e=0;e<7;e++){let t=r9(4.58+e*.455,1.087,5.58);y(t.x,t.y,t.z,.195,.083,.36,e%2?9994604:9920846,.13*e),C(t.clone().add(n9(0,.09,-.31)),t.clone().add(n9(0,.09,.31)),.029,l9,g)}n(62,4.46,1.83,1.46,0,1.3),r(62,4.52,7,5);for(let[e,t,i]of[[3.67,6.6,.86],[4.5,6.9,1.06],[4.53,7.74,.81],[-5.6,-1.9,1.05],[-3.9,8,.88],[-4.64,7.66,.74]]){for(let n=0;n<12;n++){let r=n*t9/12;v(56+e+.423*i*C7(r),.525*i,t+.423*i*S7(r),.218*i,1.05*i,.081*i,u([0xefd3af,0xdba577,0xf1be96]),r)}for(let n of[.13,.86]){b(56+e,n*i,t,.492*i,.09*i,.492*i,d9);for(let r=0;r<8;r++){let a=r*t9/8;y(56+e+.493*i*S7(a),n*i,t+.493*i*C7(a),.019,.019,.019,0x9d795a)}}g(56+e,i,t,.408*i,.048*i,.408*i,7423020),r(56+e,t,2*i),n(56+e,t,.46*i,0,0,1.05*i)}let te=[];function L(e,t,n,i){te.push({x:e,y:t,z:n,s:i}),s.push([e,n,t+.65*i]);for(let r=0;r<10;r++){let a=r*t9/10;C(n9(e+.69*i*S7(a),t,n+.69*i*C7(a)),n9(e+.08*i*C7(a),t+.47*i,n+.08*i*S7(a)),.103*i,5650473)}r(e,n,3.42*i)}let R=r9(-4.83,0,3.75);for(let e=0;e<14;e++){let t=e*t9/14;x(R.x+S7(t),.22,R.z+C7(t),.33,.32,.34,u([6310211,7429709,9992291]),t)}n(R.x,R.z,1.27,0,0,1.2),L(R.x,.27,R.z,1.28);for(let e of i9){let t=r9(-4.83+1.05*e,0,2.88);E(t,3.78,.2),w(t.clone().add(n9(0,2.28,0)),.205,5),M(t.clone().add(n9(0,2.56,0)),t.clone().add(n9(.58*e,3.23,0)),t.clone().add(n9(.52*e,4.42,.53)),.193),n(t.x,t.z,.19,0,0,3.7);let r=r9(e*3.19,0,-1.75);E(r,2.65,.132),b(r.x,2.04,r.z,.27,.22,.27,d9),w(r.clone().add(n9(0,1.64,0)),.146),L(r.x,2.13,r.z,.45),n(r.x,r.z,.166,0,0,2.48)}C(r9(-6.32,2.63,2.87),r9(-3.27,2.63,2.87),.179),N(r9(-4.83,2.81,3.09),.94);for(let[e,t,i]of[[-4.74,10.4,1.23],[6.64,11.47,.95],[-6.13,-7,.84],[5.25,-6.71,1.05],[16,4,1.3],[-17,14,1],[16,-21,1.1]]){let a=r9(e,0,t),o=r9(e+.18,2.4*i,t);C(a,o,.21*i);for(let e=0;e<6;e++){let t=e*2.39,n=o.clone().add(n9(i*S7(t),i*(.56+.2*e),i*C7(t)));C(a.clone().lerp(o,.67+.057*e),n,.122*i);for(let e=0;e<3;e++){let r=n.clone().add(n9(i*S7(t+e),l(.39,1.13)*i,i*C7(t+e)));C(n,r,.064*i),C(r,r.clone().add(n9(.57*S7(t),.54,.56*C7(t))),.043*i,c9,h)}}r(a.x,t,3),n(a.x,t,.24,0,0,3.4)}for(let e=0;e<530;e++){let t=l(37,74),n=l(-30,18);if(n>-9&&t<42||o9(t,n)<l(-1.87,1.68))continue;let r=l(.022,.144);x(t,i(t,n),n,r,r*.7,r*.74,u([0x997b62,7823171,5587766]),e)}for(let e=0;e<158;e++){let t=e%3?56+i9[e%2]*l(19,38):l(28,82),n=e%3?l(-28,37):l(23,42),r=l(1.82,7.5);a(t,i(t,n)-.21,n,r*.62,r,r*.64,0xb4a18c,e),e%3&&o(t+.32,i(t,n)+r*1.16,n-.87,r*.66,r*1.22,1,0xb09c77,e)}let z=new as;z.setAttribute(`position`,new Y(D,3)),z.setAttribute(`uv`,new Y(O,2)),z.setAttribute(`color`,new Y(k,3)),z.setIndex(A),z.computeVertexNormals();let B=new im({map:b8(`path`),vertexColors:!0,side:2,roughness:.97});B.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 hide=texture2D(map,vMapUv).rgb;
      float grain=texture2D(map,8.*vMapUv).r;
      diffuseColor.rgb*=clamp(.43+1.6*hide.r+.73*grain,.54,1.27);`)};let ne=new Sc(z,B);ne.castShadow=ne.receiveShadow=!0,e.add(ne);for(let e of[m,h,g,_,v,y,b,x])e.bake();let V=e7(),re=[];for(let t of te){let n=new rc(new gs({map:V,color:0xff6017,blending:2,depthWrite:!1}));n.position.set(t.x,t.y+t.s*.65,t.z),n.scale.setScalar(t.s*3.65),e.add(n),re.push(n)}let ie={value:0},ae=new uc({map:b8(`path`),transparent:!0,side:2,blending:2,depthWrite:!1,fog:!1});ae.forceSinglePass=!0,ae.onBeforeCompile=e=>{e.uniforms.clock=ie,e.fragmentShader=`uniform float clock;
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
    `)};let oe=t(new vp,ae,!1,!1);for(let{x:e,y:t,z:n,s:r}of te)for(let i=0;i<4;i++){let a=i*x7/2,o=r*(1.2+.46*C7(a+.7));oe(e+r*.132*S7(a),t+o*.5+r*.12,n+r*.13*C7(a),r,o,r,0xffffff,a*.71)}oe.bake();let se=new as,ce=[];for(let e of te)for(let t=0;t<22;t++)ce.push({...e,phase:l(0,1),angle:l(0,t9),r:l(.15,.55)});let le=new Y(new Float32Array(ce.length*3),3),ue=new Y(new Float32Array(ce.length*3),3);se.setAttribute(`color`,ue),se.setAttribute(`position`,le);let de=new bu(se,new hu({map:V,size:.093,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));return de.frustumCulled=!1,e.add(de),(e,t)=>{ie.value=e;for(let t=0;t<ce.length;t++){let{x:n,y:r,z:i,s:a,r:o,angle:s,phase:c}=ce[t],l=(c+e*.81)%1,u=o*a*(1+l);le.setXYZ(t,n+S7(s+l*3)*u+l*.37,r+a*(.39+l*(2.57-o*1.6)),i+C7(s+l)*u);let d=C7(l*x7);ue.setXYZ(t,2*d,.51*d,.08*d)}ue.needsUpdate=!0,le.needsUpdate=!0,re.forEach((n,r)=>n.material.opacity=.87+.13*C7(e*4+r)+t.y*.61)}}var{PI:p9,sin:m9,cos:h9,abs:g9,hypot:_9,max:v9,min:y9}=Math,b9=[[-9.6,-4.8,.39,0],[9.8,-4.6,-.38,1],[-13.5,3.5,1.29,1],[13.8,4.4,-1.47,2],[-11,13,1.85,2],[10,13,-1.87,0],[-5.4,21,2.94,1],[4.3,21,-2.92,2],[-21,-9,.12,2],[20,-2,-.3,0],[21,15,-1.91,1],[-22,13,1.2,0]],x9=[-4.6,3.7],S9=[[5.8,4.65,-.78,1],[8,.7,-.92,0],[-7.4,10.5,1.5,2]],C9=(e,t,n)=>v9(t,y9(n,e)),w9=e=>(e=C9(e,0,1))*e*(3-2*e),T9=(e,t)=>{let n=c(t),r=g9(e),i=v9((r-l(t)-1)*w9((n+34)/7),r-81,n-20),a=1.9+m9(.35*e+.2*t)+h9(.4*t-.25*e)*.77,o=w9((-e-17)/4)*w9((e+29)/4)*w9((t+26)/5)*w9((18-t)/6);return w9(i/12)*a*(.75+.063*v9(0,i))*(1-o)-1.63*o},E9=(e,t)=>y9(11.7-_9(e*.99,t-4.8),3.05-g9(e)+y9(0,(t+7)*.9,18-t));function eS(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new Cu(n);return r.colorSpace=xt,r}var tS=(...e)=>new K(...e),nS=e=>new J(e);function rS(t){let n=3788,r=()=>(n=Math.imul(1664525,n)+0x3c6ef35f>>>0)/4294967296,i=(e,t)=>e+r()*(t-e),a=e=>e[Math.floor(r()*e.length)],o=b7(),s=[];function d(e,n=0,r=0,i=0,a=0){return e.position.set(n,r,i),e.rotation.y=a,t.add(e),e}function f(e,t,...n){return d(new Sc(e,t),...n)}function h(e,t,n,r=0,i=0,a=3){s.push({x:e,z:t,w:n,d:r,s:m9(i),c:h9(i),h:a})}let g=b8(`skyline`);g.wrapS=m,g.wrapT=p;let _=f(new td(110,110,70,216,1,!0,p9*.52),new uc({map:g,side:1,fog:!1,toneMapped:!1})),v=_.geometry.attributes.uv;for(let e=0;e<v.count;e++){let t=v.getX(e);v.setX(e,2-2*t)}t.background=nS(`#1474d9`),t.fog=new aa(0xbbdff9,.015);let y=new bh(0xc7dcff,0xf5d9c9,.81),b=new fg(0xffecd0,2.86),x=new fg(0xfff1d6,.82);x.position.set(10,6,-21),t.add(x),t.add(b,b.target,y),b.castShadow=!0,Object.assign(b.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:2,far:95}),b.shadow.mapSize.set(2048,2048),b.shadow.bias=-23e-5,b.shadow.normalBias=.026,b.shadow.radius=2;function S(e,n,r=!0,i=!0,a=t){let o=[];function s(e,t,n,r,i,a,s,c=0,l){let u=l||new tr().setFromAxisAngle(tS(0,1,0),c);o.push([new q().compose(tS(e,t,n),u,tS(r,i,a)),nS(s)])}return s.bake=()=>{if(!o.length)return;let t=new xl(e,n,o.length);return o.forEach(([e,n],r)=>{t.setMatrixAt(r,e),t.setColorAt(r,n)}),t.castShadow=r,t.receiveShadow=i,a.add(t),o.length=0,t},s}let C=eS(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`#211027df`),n.addColorStop(.4,`#39243292`),n.addColorStop(1,`#59374400`),e.fillStyle=n,e.fillRect(0,0,t,t)}),w=new vp().rotateX(-p9/2),T=new uc({map:C,transparent:!0,opacity:.65,depthWrite:!1}),E=S(w,T,!1,!1);function D(e,t,n,r=n,i=0){E(e,T9(e,t)+.021,t,n,1,r,0xffffff,i)}let O=function(e){let t=e.onBeforeCompile;return e.onBeforeCompile=e=>{t(e),e.fragmentShader=e.fragmentShader.replace(`stone*=vec3`,`
      vec3 loam=mix(earth*vec3(1.76,1.12,.79),lawn*vec3(1.42,.89,.51),.25);
      vec3 ochre=mix(loam,earth*vec3(2.48,1.73,1.19),dry);
      wild=mix(wild,ochre,vColor.b);
      stone*=vec3`)},e}(x8());for(let t=0;t<8;t++)for(let r=0;r<5;r++){let a=n,o=new vp(40,36,80,72).rotateX(-p9/2).translate((r-2)*40,0,26-t*36),s=o.attributes.position,l=[],u=[];for(let t=0;t<s.count;t++){let n=s.getX(t),r=s.getZ(t),a=c(r),d=r<e;o.attributes.uv.setXY(t,(n+66)/132,(66-r)/132),s.setY(t,T9(n,r));let f=m9(n*1.15+m9(r*1.7))*m9(r*.89+m9(n*2)),p=E9(n,r)+.2*f+i(-.17,.17),m=d?o9(56-n,a):g9(n-1.9*m9((r+7)*.23)),h=y9(g9(r+62),g9(r+100),g9(r+138)),g=g9(g9(n)-v9(0,-a-34)*1.36),_=y9(g9(n),g9(g9(n)-50),h,g),v=w9(v9(2.38-(a>-35?m:_+.66*m9(n*.41+r*.28))+.52*f+i(-.18,.18),p+1.3)),y=i(.94,1.04)*(.99+f*.048+.07*m9((n+r)*.91));l.push(y,v,d?w9((a+47)/14):0),u.push(w9(p+.5))}o.setAttribute(`color`,new Y(l,3)),o.setAttribute(`paved`,new Y(u,1)),o.computeVertexNormals(),f(o,O).receiveShadow=!0,n=a}let k=new wi;t.add(k);let A=T8(k),ee=k.children.find(e=>e.isReflector);ee.position.x=-9,k.rotation.y=p9/2,k.position.set(13,0,-14);for(let[e,t,n,r]of b9)d(o.house(r),e,T9(e,t),t,n),h(e,t,3.6,3.32,n,9),D(e,t,12,11,n);let j=d(o.fountain(),x9[0],0,x9[1]);h(...x9,2.28),D(...x9,6.7);for(let[e,t,n,r]of S9)d(o.stall(r),e,0,t,n),D(e,t,6,4,n),h(e,t,1.83,1.07,n);let M=[[-3.5,-4],[3.5,-4],[-8,1],[4,7.2],[-4.4,13],[4.4,13],[-3.3,-9],[3.3,-9]];for(let[e,t]of M)d(o.lamp(),e,0,t,e<0?1:-1),D(e,t,1.38),h(e,t,.19,0,0,0);d(o.sign(),2.6,0,-6.7,-.42),h(2.6,-6.7,.25,0,0,0);for(let[e,t]of[[6.4,6],[6.2,7],[-7.3,-.12],[-6.4,-.5],[-6.1,9],[3.94,8.4],[4.87,8.1]])d(o.crate(),e,0,t,r()),h(e,t,.48,0,0,.84),D(e,t,2.1),r()>.4&&d(o.crate(),e,.835,t,r());let N=new om({map:b8(`bark`),color:0xeae7d9}),P=S(new td(.72,1,1,12),tx()),F=S(new ed,N),I=S(...nx()),te=ix(k),L=new tf;L.moveTo(-4,-1),L.lineTo(-4,6.52),L.lineTo(4,6.52),L.lineTo(4,-1),L.lineTo(3.35,-1),L.lineTo(3.35,2.34),L.absarc(0,2.34,3.35,0,p9,!1),L.lineTo(-3.35,-1),L.closePath();let R=b8(`lane`,.17),z=S(new pp(L,{depth:2,bevelEnabled:!1}),new im({map:R}),!1,!1);for(let e=-2;e<=2;e++){let t=8*e;h(t+4,-44,.94,1.48,0,6.6),z(t,0,-45,1,1,1,0xc1b6a6);for(let e=0;e<21;e++){let n=(e+.5)*p9/21,r=new tr().setFromAxisAngle(tS(0,0,1),n);F(t+3.59*h9(n),2.34+3.59*m9(n),-42.95,e===10?.8:.48,.51,.22,e%2?0xe5d8c2:0xdac6a9,0,r)}F(t+4,2.37,-44,1.65,.32,2.75,0xc5b39b);for(let e=0;e<6;e++){let n=1.93-e*.055;F(t+4,-.37+e*.455,-44,n,.448,n+.8,e%2?0xaa9e86:0xbcac98)}for(let e of[.12,1.72])F(t+4,e,-44,2.02,.15,2.98,0xe8d6b4);F(t,6.47,-44,8,.36,2.77,0xeaddc2),F(t,7.35,-43.1,8,.12,.18,6440758);for(let e=0;e<8;e++)F(t-4+e,6.96,-43.1,.12,.84,.11,6574660);F(t-4,7.06,-43.1,.45,1.13,.45,0xeee0c3)}z.bake();function B(e,t,n,r,i=P){let a=t.clone().sub(e),o=t.clone().add(e).multiplyScalar(.5),s=new tr().setFromUnitVectors(tS(0,1,0),a.clone().normalize());i(o.x,o.y,o.z,n,e.distanceTo(t),n,r,0,s)}for(let e of[-1,1]){for(let t=0;t<=7;t++){let n=(3.1+t*1.95)*e,r=-9.28;if(F(n,.53,r,.17,1.17,.17,8996392),F(n,1.14,r,.21,.09,.21,0xd59255),t<7)for(let t of[.4,.84])F(n+.97*e,t,r,1.98,.132,.09,0xab6a3b)}for(let t=0;t<9;t++){let n=e*17,r=-9.3-1.94*t;if(F(n,.53,r,.16,1.16,.16,8996392),t<8)for(let e of[.4,.84])F(n,e,r-.97,.12,.12,1.94,0xab6a3b)}}function ne(e,t,n,r,a,o,s){function c(i){return tS(e+i*(n-e),a-o*m9(i*p9),t+i*(r-t))}let l=[],u=[];function d(e,t,n,r){l.push(...e.toArray(),...t.toArray(),...n.toArray());let i=nS(r);for(let e=0;e<3;e++)u.push(...i.toArray())}for(let e=0;e<s;e++){B(c(e/s),c((e+1)/s),.018,4796194);let t=c((e+.12)/s),n=c((e+.88)/s),r=c((e+.5)/s),a=r.clone().add(tS(.09,-i(.52,.76),.16));d(t,n,a,[0x994633,0xcf9c61,3561048,0xd8c6a6][e%4]);let o=a.clone().sub(r);r.z+=.012,d(r.clone().addScaledVector(o,.13),r.clone().addScaledVector(o,.5),r.clone().add(tS(-.085,-.2,0)),0xffeab1)}let p=new as;p.setAttribute(`position`,new Y(l,3)),p.setAttribute(`color`,new Y(u,3)),p.computeVertexNormals(),f(p,new om({vertexColors:!0,side:2})).castShadow=!0}ne(-9,7,8.8,5.35,6.58,1.2,24),ne(-7,15.4,8,14,5.82,1.1,22);let V={value:0},re=px(S,i,V,B),{fir:ie,clump:ae}=re;function oe(e,t,n,r=0xffffff){let a=T9(e,t),o=tS(e+.12*n,a+2.9*n,t),s=tS(e-.11*n,a+1.62*n,t+.085*n);B(tS(e,a-.35,t),s.clone().add(tS(0,.16,0)),.37*n,0xffffff),B(s,o,.284*n,0xf7f4ee);for(let r=0;r<7;r++){let i=r*2.4+e;B(tS(e+h9(i)*.27*n,a+(.46+.24*m9(i))*n,t+m9(i)*.27*n),tS(e+.76*n*h9(i),a-.085,t+.76*n*m9(i)),.153*n,0xebe4d8)}D(e,t,n*3.4),g9(e)<18&&h(e,t,.32*n,0,0,2);for(let c=0;c<13;c++){let l=c*2.4,u=c/13,d=(1-u*.76)*n*i(1.63,2.28),f=tS(e+h9(l)*d,a+(3.6+2.3*u)*n,t+m9(l)*d),p=o.clone().lerp(f,.57);p.y-=.4*n,B(s.clone().lerp(o,.25+u*.63),p,.159*n,0xffffff),B(p,f,.093*n,0xffffff),B(p,f.clone().add(tS(.74*n*h9(l+1),.28*n,.78*n*m9(l+1))),.063*n,0xffffff);for(let e=0;e<4;e++){let t=e*2.4+l;B(f,f.clone().add(tS(n*h9(t)*.96,(e*.27-.22)*n,n*m9(t)*.96)),.029*n,0xada695)}ae(f.x,f.y,f.z,3.35*n,2.68*n,nS(r).multiplyScalar(.67+u*.42))}}for(let[e,t,n,r]of[[-6.25,7.9,1.36],[7.83,8.6,1.29],[5.5,-.25,1.04],[-5.55,-.8,.87,0xfeba81],[-4.9,-8,.92],[5.1,-8.1,.8,0xfdb987],[-6.5,15,1.21],[5.1,14,1.05],[12.9,-16,1.28],[-13,-21,1.5],[7.9,-29,1],[-12,-30,1],[-16,5,1.2]])oe(e,t,n,r);k.scale.x=.32,ee.scale.x=1.1,S8(k,i,(e,t,n,...r)=>ie(13+n,t,-14-.32*e,...r));let se=[[-6.8,6.45],[-7.8,6],[-7.1,7.6],[-5.6,8.2],[4.8,8.94],[5.8,8.84],[6.7,8.37],[5,1],[-5,-1],[-4.6,-1.4],[-4.8,14],[4.94,13.3]];for(let e=0;e<220;e++){let t=e%3?a([-1,1])*i(19,48):i(-44,44),n=e%3?i(-28,39):i(24,43);if(t<-17&&t>-31&&n<18)continue;let r=i(4.6,14.6);ie(t,T9(t,n)+r*.485,n,r*.54,r,1,a([0xaadddd,9815729,0xc9e1c3]),t)}for(let e=0;e<172;e++){let e=a([-1,1])*i(17.4,41),t=i(-29,21),n=i(.37,2.5);I(e,T9(e,t)+.1,t,n,n*i(.65,1.2),n*.87,a([0x989991,0x9b9588,0xafb9b7]),r()*6),se.push([e-.9,t])}for(let[e,t]of se){let n=i(1.2,2.34);g9(e)<21&&ae(e,T9(e,t)+n*.172,t,n,n*.72,0xe3eace),D(e,t,n*1.7)}let ce=new wi,le=[];ce.position.set(56,0,-200),ce.rotation.y=p9,t.add(ce);let ue=f9({scene:ce,batch:(e,t,n,r)=>S(e,t,n,r,ce),block:(e,t,...n)=>h(56-e,-200-t,...n),shadow:(e,t,...n)=>D(56-e,-200-t,...n),H:(e,t)=>T9(56-e,-200-t),rocks:(e,t,n,...r)=>I(56-e,t,-200-n,...r),fir:(e,t,n,...r)=>ie(56-e,t,-200-n,...r),lamps:le});for(let[e,t,n]of le)M.push([56-e,-200-t,n]);re.bake(),I.bake(),P.bake(),F.bake(),E.bake();function de(e){let t=new as,n=[],r=[],a=[],o=[];function s(e,t,s,c,l,u,d,f){let p=n.length/3,m=h9(c),h=m9(c),g=t+l,_=h*d+.031,v=-m*d,y=i(.76,1.17),b=(e,t,r,i,s=1)=>{n.push(e,t,r),a.push(i*y*s,i*y,i*y*(f?1.42:1)),o.push(m*.34,1,h*.34)},x=e+.29*_,S=s+.29*v,C=t+l*.63;if(b(e-m*u,t,s,.27),b(e+m*u,t,s,.27),b(x+m*u*.62,C,S+h*u*.62,.88),b(x-m*u*.62,C,S-h*u*.62,.88),b(e+_,g,s+v,1.33,1.08),r.push(p,p+1,p+2,p,p+2,p+3,p+3,p+2,p+4),f){let t=p+5;b(e+_,g-.022,s+v,1.28,1.45),b(e+_+m*.008,g+.045,s+v+h*.008,1.46,1.59),b(e+_-m*.008,g+.045,s+v-h*.008,1.46,1.59),b(e+_*1.18,g+.11,s+v*1.18,1.65,1.55),r.push(t,t+1,t+2,t+2,t+1,t+3)}}for(let t=0;t<17;t++){let n=t*2.4,r=i(.004,.011),a=e&&t%5==0;s(i(-.17,.17),-.011,i(-.17,.17),n,a?i(.28,.56):i(.14,.36),a?.004:r,i(.045,.22),a)}return t.setAttribute(`position`,new Y(n,3)),t.setAttribute(`normal`,new Y(o,3)),t.setAttribute(`color`,new Y(a,3)),t.setIndex(r),t}let fe=new om({vertexColors:!0,side:2});fe.onBeforeCompile=e=>{e.uniforms.clock=V,e.vertexShader=`uniform float clock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      vec3 transformed=position;
      vec2 plot=instanceMatrix[3].xz;
      float wind=.65*sin(plot.x+plot.y-clock*1.83)+.30*sin(plot.y*.68+position.x*5.+clock*3.);
      transformed.x+=position.y*position.y*(.45*wind+.14);
      transformed.z+=position.y*position.y*(.26*wind);
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`)};let pe=S(de(!1),fe,!1,!0),me=S(de(!0),fe,!1,!0),he=S(new td(.0016,.0032,1,3),new om,!1,!0),ge=S(rx(),new om({vertexColors:!0,side:2}),!1,!0),_e=S(new gp(1),new om,!1,!0),ve=b9.map(([e,t,n])=>({x:e,z:t,c:h9(n),s:m9(n)}));function ye(e,t,n=0,o=!1){if(t>-32&&(Te(e,t,0,.25)||ve.some(n=>{let r=e-n.x,i=t-n.z,a=r*n.s+i*n.c;return a>3&&a<4.5&&g9(r*n.c-i*n.s)<1.5})))return;let s=m9(e*.62+t*.7)*m9(t*1.57+m9(e*2))*.5+.5,c=nS(6583361).lerp(nS(0x9c9c52),s).multiplyScalar(i(.79,1.08)),l=i(.42,.92)*(.86+.48*s);if((r()<.16?me:pe)(e,n,t,i(.84,1.12),l,i(.86,1.16),c,r()*p9*2),o){let r=a([0xf0e8d4,0xd5ae50,0xdacead,0xcc7e76,0xf6e5b8,9016265]);for(let a=0;a<4;a++){let a=e+i(-.22,.22),o=t+i(-.22,.22),s=i(.16,.44);he(a,n+s*.5,o,1,s,1,c);let l=new tr().setFromEuler(new oi(.39+.26*h9(a*17),o,.48*m9(o*13))),u=i(.028,.049);ge(a,n+s,o,u,.035,u,r,0,l),_e(a,n+s+.014,o+.005,.014,.012,.013,0xd5a53a,o)}}}for(let e=0;e<14800;e++){let e=i(-17,17),t=i(-30,18);if(E9(e,t)>-.25||g9(e-1.9*m9((t+7)*.23))<i(.83,1.85))continue;let n=m9(e*1.63+m9(t*2.73))*h9(t*1.03);ye(e,t,0,r()<.025+.16*v9(0,n))}for(let[e,t]of se.slice(0,12))for(let n=0;n<44;n++)ye(e+i(-1,1),t+i(-.9,.9),0,r()<.34);for(let e=0;e<1700;e++){let e=i(-36,36),t=i(-38,-30);g9(e)<3||ye(e,t,T9(e,t))}pe.bake(),me.bake(),ge.bake(),_e.bake(),he.bake();let be=S(de(!0),fe,!1,!0);for(let e=0;e<6400;e++){let e=i(-17,17),t=i(-35,18);if(o9(56-e,t)<i(.8,1.85)||Te(e,-200-t,0,0))continue;let n=m9(e*.95+t*.37)*m9(t*1.17+m9(e));if(n<-.2)continue;let a=nS(7831625).lerp(nS(0xc3a066),w9((e+23)/29)).multiplyScalar(i(.54,1.17));be(e,T9(e,-200-t),-200-t,i(1.1,1.7),i(.27,.76)*(.8+.52*n),1.1,a,r()*p9*2)}be.bake();let xe=new as,Se=Array.from({length:85},()=>[r()*6.28,i(.18,.36),r()]);xe.setAttribute(`position`,new Y(new Float32Array(Se.length*3),3)),d(new bu(xe,new hu({map:eS(32,(e,t)=>{e.fillStyle=`#ddf7ff`,e.beginPath(),e.arc(t/2,t/2,t*.46,0,p9*2),e.fill()}),color:0xd9f9ff,size:.032,transparent:!0,opacity:.66,depthWrite:!1,blending:2})),x9[0],0,x9[1]);let Ce=new as,we=Array.from({length:304},()=>[i(-13,13),i(0,8),i(-20,17)]);Ce.setAttribute(`position`,new Y(we.flat(),3)),d(new bu(Ce,new hu({map:eS(64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`#ffffff`),n.addColorStop(.18,`#fff9c7`),n.addColorStop(.35,`#ffcf5866`),n.addColorStop(1,`#ffb32700`),e.fillStyle=n,e.fillRect(0,0,t,t)}),size:.077,transparent:!0,opacity:.44,depthWrite:!1,blending:2})));for(let e of[-1,1])h(10*e,-9.27,6.88,.1,0,1.18);function Te(e,t,n=0,r=.32){return s.some(i=>{if(n>i.h)return!1;let a=e-i.x,o=t-i.z;return i.d?g9(a*i.c-o*i.s)<i.w+r&&g9(o*i.c+a*i.s)<i.d+r:a*a+o*o<(i.w+r)**2})}let Ee=_5(t,h),et=v5(t,h),H=0,tt=x5(t,_,b,y,x,M,o,[]);return{update:function(e,t,n){V.value=e;let r=xe.attributes.position;Se.forEach(([t,n,i],a)=>{let o=(e*1.38+i)%1,s=1.59+n*o;r.setXYZ(a,h9(t)*s,.75+4*n*o*(1-o),m9(t)*s)}),r.needsUpdate=!0,_.position.copy(t.position),_.position.y+=17,j.userData.animate(e),ce.visible=n.z<-100,k.visible=n.z>-74,tt.update(e,n),et(e,n,tt.phase),Ee?.(e,Math.min(.1,Math.max(0,e-H)),t,n,tt.phase),H=e,ue(e,tt.phase),te(e,tt.phase),A(e,tt.phase);let i=Ce.attributes.position;we.forEach(([t,n,r],a)=>i.setXYZ(a,t+m9(e*.42+a)*1.1,n+h9(e*.8+a)*.61,r+.42*m9(e*.79+a))),i.needsUpdate=!0},move:function(e,t,n){let r=u({x:e.x+t,z:e.z+n},e.race),i=l(r.z);if(g9(e.x)>i&&g9(r.x-e.x)>_9(t,n)){let i=(l(r.z)-l(e.z))/(r.z-e.z)*Math.sign(e.x),a=(n+i*t)/(1+i*i);r.x=e.x+a*i,r.z=e.z+a,u(r,e.race)}g9(r.x)<=l(e.z)&&!Te(r.x,e.z)&&(e.x=r.x),g9(e.x)<=l(r.z)&&!Te(e.x,r.z)&&(e.z=r.z)},blocked:Te,actorShadow:function(e){let t=new Sc(w,T);t.scale.set(1.18,1,.85),t.position.y=.024,e.add(t)},block:h,light:tt}}var iS=248;function aS(){let n=document.createElement(`canvas`);n.width=n.height=1736;let r=n.getContext(`2d`);r.scale(7,7),r.translate(iS/2,iS/2-e);let i=71363,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,o=(e,t,n,i)=>{r.fillStyle=i,r.beginPath(),r.arc(e,t,n,0,Math.PI*2),r.fill()};function s(e,t,n){r.strokeStyle=t,r.lineWidth=n,r.lineJoin=r.lineCap=`round`,r.beginPath();for(let[t,n]of e)r.lineTo(t,n);r.stroke()}r.fillStyle=`#465b57`,r.fillRect(-124,-224,iS,iS);for(let e=0;e<2300;e++){let e=a()*248-124,t=a()*248-224,n=1.8+a()*6;Math.abs(e)<l(t)-3&&t>-217&&t<17||(o(e,t,n,`#263f4077`),o(e-.2*n,t-.24*n,.92*n,`#adac7f42`),s([[e-n*.69,t],[e,t-n*.6],[e+n*.64,t-.04*n]],`#dbcaa751`,.31))}r.save(),r.beginPath();for(let e of[-1,1])for(let n of e===1?[16.8,-26,-40,t,-174,-216.8]:[-216.8,-174,t,-40,-26,16.8])r.lineTo(e*l(n),n);r.closePath(),r.lineWidth=2.6,r.strokeStyle=`#f0dcb1`,r.stroke(),r.clip();let c=r.createLinearGradient(-78,0,78,0);for(let[e,t]of[[0,`#b87541`],[.3,`#eaba70`],[.37,`#9ac0c5`],[.5,`#dbe5da`],[.62,`#b8d5df`],[.7,`#628956`],[1,`#315f4e`]])c.addColorStop(e,t);r.fillStyle=c,r.fillRect(-78,t,156,-40-t),r.fillStyle=`#9aad65`,r.fillRect(-78,-40,156,65),r.fillStyle=`#bb8456`,r.fillRect(-78,t-65,156,65);for(let e=0;e<4900;e++){let e=a()*156-78,t=a()*248-224,n=a()*3.8;e>24&&t>-160&&t<-40?(o(e,t+.6,n,`#223c387a`),o(e,t,n,`#558961`),o(e-.23*n,t-.31*n,.72*n,`#cee08842`)):e<-24&&t>-160&&t<-40?s([[e-n,t+.45*n],[e,t],[e+n,t+.1*n]],`#ffeaae43`,.38):o(e,t,n,a()<.5?`#edf0ce33`:`#40574b18`)}for(let e of[-1,1])for(let t=-152;t<-45;t+=5+6*a()){let n=e*(15+6*a()),r=1.5+a()*3;s([[n-r,t+2],[n,t-r],[n+r,t+2],[n-r,t+2]],`#59879b8c`,1.1),s([[n-r,t+1],[n,t-r],[n+r,t+2]],`#eef9ed`,.74)}o(-68,-92,5.7,`#6fa890`),o(-68,-92,4,`#388999`);for(let e of[-62,-100,-138])s([[-76,e],[74,e]],`#fff6d4a1`,1.56);for(let e of[-1,1])s([[e*50,-138],[e*50,-62]],`#fff0bf98`,1.64),s([[0,-34],[e*49,-70]],`#fff1c39e`,1.78),s([[0,-166],[e*49,-130]],`#fff1c39e`,1.78);s([[0,-220],[0,17]],`#fae5afcc`,3),o(0,-205,11,`#935739`),o(0,-205,10,`#d59b5b`);for(let[e,t,n,r]of a9)o(-e,-200-t,3.1*r,`#683b2b`),o(-e-.17,-200-t-.23,2.67*r,`#cc8b49`),o(-e,-200-t,.47*r,`#65402e`),o(-e-Math.sin(n)*2.5*r,-200-t-Math.cos(n)*2.5*r,.6*r,`#793f2a`);o(0,5,11.6,`#c9af77`),o(0,5,11,`#ebd39b`);for(let[e,t]of[[-6,8],[7,9],[5,0],[-5,-1],[5,-8],[-5,-8],[-6,15],[5,14]])o(e,t,2.4,`#91a457`),o(e-.3,t-.5,1.79,`#b4c266`);o(...x9,2.2,`#ad925f`),o(...x9,1.7,`#5abcbc`),o(...x9,.63,`#e9efdd`);for(let[e,t,n,i]of[...b9,...S9])r.save(),r.translate(e,t),r.rotate(-n),Math.abs(e)<8&&t<12&&r.scale(.57,.45),r.fillStyle=`#835539`,r.fillRect(-3.47,-2.9,6.94,5.8),r.fillStyle=[`#927462`,`#bb6042`,`#617378`][i],r.fillRect(-3.1,-2.5,6.2,5),r.fillStyle=`#ffce8d80`,r.fillRect(-3.1,-2.5,6.2,2.5),r.fillStyle=`#ffe4aa`,r.fillRect(-3.1,-.23,6.2,.4),r.restore();r.restore();for(let e=0;e<45e3;e++)o(a()*iS-124,a()*iS-224,a()*.26,a()<.5?`#fff3cd38`:`#211e1822`);return n}var oS=new Path2D(`M0 -20 L14 15 L0 9 L-14 15Z`),sS=new Path2D(`M-14 9 L-18 -9 L-7 -3 L0 -16 L7 -3 L18 -9 L14 9 Z`);function cS(){let n=aS();return(r,i,o,s=!1)=>{let c=r.getContext(`2d`),l=r.width,u=l/(s?iS:37),d=l*.5-(s?0:i.x)*u,f=l*.5-(s?e:i.z)*u;c.setTransform(1,0,0,1,d,f),c.shadowBlur=0,c.drawImage(n,-124*u,-224*u,iS*u,iS*u),c.shadowBlur=4,c.shadowColor=`#3b251f`,c.lineWidth=3,c.strokeStyle=`#fff9cd`,c.save(),c.setLineDash([12,8]),c.lineWidth=s?6:4,c.strokeStyle=`#9d372c`;for(let e of[t,-40])c.beginPath(),c.moveTo(-78*u,e*u),c.lineTo(78*u,e*u),c.stroke();c.restore();function p(e,t,n,r,i=!1){c.fillStyle=n,c.beginPath(),i?(c.moveTo(e*u,t*u-r),c.lineTo(e*u+r,t*u),c.lineTo(e*u,t*u+r),c.lineTo(e*u-r,t*u),c.closePath()):c.arc(e*u,t*u,r,0,Math.PI*2),c.fill(),c.stroke()}if(s){c.save(),c.textAlign=`center`,c.fillStyle=`#fff2d4`,c.strokeStyle=`#282520`,c.lineWidth=6,c.lineJoin=`round`;for(let[e,t,n,r=31]of[[`灰牙寨`,-41,-203],[`風鈴村`,-41,9],[`卡斯獵場`,36,-181,26],[`埃爾獵場`,36,-14,26],[`赤羽沙海`,-51,-93],[`霜冠冰原`,0,-87],[`迷霧叢林`,51,-99],[`烽火台`,-4,-111,23],[`北 ↑`,95,-200,28]])c.font=`bold `+r+`px serif`,c.strokeText(e,t*u,n*u),c.fillText(e,t*u,n*u);c.restore()}for(let e of o.mobs)e.hp&&(e.kind===`titan`?(c.save(),c.translate(e.x*u,e.z*u),c.fillStyle=`#701d32`,c.strokeStyle=`#ffda82`,c.fill(sS),c.stroke(sS),c.restore()):p(e.x,e.z,`#c94840`,s?6:8,!0));for(let e of[`el`,`kas`]){let t=a(e,-2.56,1.42);p(t.x,t.z,`#ffc43b`,10,!0)}if(o.marker){let e=o.marker.x-i.x,t=o.marker.z-i.z,n=s?1:Math.min(1,15.5/(Math.hypot(e,t)||1)),r=i.x+n*e,a=i.z+n*t;c.save(),c.strokeStyle=`#ffd456`,c.lineWidth=4,p(r,a,`#8b4c18`,13,!0),c.beginPath(),c.arc(r*u,a*u,19,0,Math.PI*2),c.lineWidth=3,c.strokeStyle=`#ffefa2cc`,c.stroke(),c.restore()}for(let e of o.players)e.id!==o.id&&e.hp&&(e.race===i.race?p(e.x,e.z,`#384acf`,9):(c.save(),c.translate(e.x*u,e.z*u),c.lineCap=`round`,c.beginPath(),c.moveTo(-7,-7),c.lineTo(7,7),c.moveTo(-7,7),c.lineTo(7,-7),c.lineWidth=10,c.stroke(),c.strokeStyle=`#a00e31`,c.lineWidth=6,c.stroke(),c.restore()));c.save(),c.translate(i.x*u,i.z*u),c.rotate(-i.yaw),s&&c.scale(1.22,1.22),c.fillStyle=`#1fb9de`,c.lineJoin=`round`,c.fill(oS),c.stroke(oS),c.restore()}}var lS={el:{title:`埃爾`,folk:`人類`,home:`風鈴村`,x:0,lead:`歐文`,badge:`風鈴徽章`},kas:{title:`卡斯`,folk:`獸人`,home:`灰牙寨`,x:0,lead:`古爾`,badge:`灰牙徽章`}},uS={mage:{title:`法師`,specs:[`ice`,`fire`,`storm`]},assassin:{title:`刺客`,specs:[`bow`,`dagger`]},warrior:{title:`戰士`,specs:[`tank`]},priest:{title:`祭司`,specs:[`heal`]}},dS={ice:{title:`冰霜`,weapon:`霜晶杖`,basic:`冰錐`,special:`凜冬禁錮`,hint:`遠距施法，凍結範圍內的敵人 1.6 秒。`,hp:90,range:10,damage:22,rate:.65,power:42,radius:3.6,cd:6},fire:{title:`火焰`,weapon:`烈焰杖`,basic:`火球`,special:`焚天之火`,hint:`從遠處引爆火球，重創聚集的敵人。`,hp:90,range:10,damage:24,rate:.68,power:66,radius:3.8,cd:6},storm:{title:`雷電`,weapon:`雷鳴杖`,basic:`電弧`,special:`連鎖雷暴`,hint:`召來雷暴，擊中大範圍敵人並短暫麻痺。`,hp:90,range:10,damage:19,rate:.51,power:44,radius:5.6,cd:5},bow:{title:`弓`,weapon:`獵鷹長弓`,basic:`射擊`,special:`穿雲箭雨`,hint:`保持距離快速射擊，以箭雨覆蓋目標四周。`,hp:95,range:12,damage:19,rate:.46,power:49,radius:3,cd:5},dagger:{title:`匕首`,weapon:`鴉羽短刃`,basic:`快刺`,special:`暗影迴刃`,hint:`近身連刺，旋身撕裂周圍敵人，短暫迴避傷害。`,hp:92,range:2.6,damage:23,rate:.34,power:61,radius:3.5,cd:4},tank:{title:`坦克`,weapon:`守誓長劍`,basic:`斬擊`,special:`鐵壁震擊`,hint:`震擊周圍敵人，吸引野怪，3 秒內受到的傷害減少 65%。`,hp:100,range:3,damage:25,rate:.46,power:55,radius:6,cd:6},heal:{title:`補師`,weapon:`晨光權杖`,basic:`聖光`,special:`聖域祈禱`,hint:`遠距聖光攻擊，為自己與附近友軍恢復 45 點生命。`,hp:92,range:9,damage:24,rate:.58,power:45,radius:7,cd:5}},fS={worm:{name:`食屍蟲`,hp:75,gold:9,damage:12,speed:1.85},slime:{name:`水晶史萊姆`,hp:65,gold:7,damage:10,speed:1.65},wolf:{name:`荒原狼`,hp:110,gold:16,damage:17,speed:3.2},spider:{name:`棘背蛛`,hp:92,gold:13,damage:14,speed:2.2},bird:{name:`焰翎沙鳥`,hp:58,gold:8,damage:8,speed:2.85,range:1.6,radius:2.1,duration:.9,rate:2},troll:{name:`冰原巨魔`,hp:210,gold:32,damage:21,speed:2.55,range:2.4,radius:3.2,duration:1.65,rate:2.7,area:!0},titan:{name:`霜冠巨魔王`,hp:850,gold:240,damage:36,speed:2.35,range:3.9,radius:5.3,duration:2.3,rate:3.5,area:!0,freeze:.65,boss:!0,respawn:60},druid:{name:`森語德魯伊`,hp:130,gold:25,damage:19,speed:2.3,range:9,radius:2.6,duration:1.85,rate:3.1,area:!0,freeze:.65,ranged:!0}},pS=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),mS=(e={})=>{let t=e.race===`kas`?`kas`:`el`,n=e.sex===`female`?`female`:`male`,r=typeof e.job==`string`&&Object.hasOwn(uS,e.job)?e.job:`warrior`,i=uS[r].specs;return{race:t,sex:n,job:r,spec:i.includes(e.spec)?e.spec:i[0]}},hS=(e,t=0,n=1e9)=>Number.isSafeInteger(e)&&e>=0?Math.min(e,n):t;function gS(e={}){return{gold:hS(e.gold,100),kills:hS(e.kills),worms:hS(e.worms),wolves:hS(e.wolves),spiders:hS(e.spiders),scouted:!!e.scouted,claims:hS(e.claims,+!!e.claimed,15)}}var _S=[{x:-2.56,z:1.42,el:`村長・歐文`,kas:`族長・古爾`},{x:3.66,z:4.48,el:`花商・莉亞`,kas:`採藥人・薩雅`},{x:-1.65,z:-3.71,el:`巡守員・凱`,kas:`獵手・沃克`},{x:-7.26,z:2.8,el:`麵包師・露娜`,kas:`斥候・塔拉`}];function vS(e){let t=e.race===`kas`;return[[t?`灰牙的試煉`:`草原的騷動`,`擊敗任意野怪`,e.kills,3,30,t?`寨子缺糧，南門外的獵道上卻全是野獸。替族人擊敗三隻野怪，我就授你灰牙徽章。`:`北門外的獸群驚擾商隊。沿石路出村，擊敗三隻野怪再回來領取風鈴徽章。`],[t?`腐土之藥`:`花田蟲害`,`清除食屍蟲`,e.worms,2,25,t?`食屍蟲正在啃食最後一批藥草。到南門外殺掉兩隻，帶回牠們的硬殼。`:`北邊的花田引來一群食屍蟲。替我清掉兩隻，好讓村民安心採花。`],[t?`獵人的誓言`:`雙獸懸賞`,`獵狼與棘背蛛`,Number(e.wolves>0)+Number(e.spiders>0),2,45,`在城外的新手獵場各獵殺一隻荒原狼與棘背蛛。獵場有族人守護，敵族無法闖入。`],[t?`餘燼哨線`:`越界的烽煙`,`抵達冰原烽火`,+e.scouted,1,60,`從`+(t?`南`:`北`)+`門直行，穿過新手獵場，靠近冰原中央的烽火台。中立地帶兩族可交戰，留意敵方斥候和巨魔王。`]].map(([t,n,r,i,o,s],c)=>{let l=_S[c];return{i:c,title:t,goal:n,n:Math.min(r,i),total:i,reward:o,story:s,done:!!(e.claims&1<<c),ready:r>=i,name:l[e.race],...a(e.race,l.x,l.z)}})}var yS=(e,t)=>e.race!==t.race&&r(e.z)&&r(t.z);function bS(e,t){return!i(e.z)||!i(t.z)?!1:r(e.z)?r(t.z):s(e.x,e.z)===e.race&&s(t.x,t.z)===e.race}function xS(e,t,n,r){if(!i(e.z))return null;let a=t=>t.filter(t=>t.hp&&pS(e,t)<=r).sort((t,n)=>pS(e,t)-pS(e,n))[0];return a(t.filter(t=>yS(e,t)))||a(n.filter(t=>bS(e,t)))||null}var SS=`maoge.characters.v2`;function CS(e){let t=e.getItem(SS);if(t!=null){let e=JSON.parse(t);if(!Array.isArray(e?.slots))throw Error(`Invalid character roster`);return e}let n=JSON.parse(e.getItem(`windbell.progress.v1`)??`null`);if(Number.isSafeInteger(n?.kills)&&n.kills>=0){let e={id:`legacy`,name:`艾洛`,...mS(),...gS({...n,claimed:n.claimed&&n.kills>=3})};return{slots:[e],active:e.id}}}function wS(e){try{let t=CS(e??globalThis.localStorage);if(t){let e=t.slots.filter(e=>e&&typeof e.name==`string`&&typeof e.id==`string`).map(e=>({name:TS(e.name)||`艾洛`,id:e.id,...mS(e),...gS(e)})),n=e.find(e=>e.id===t.active);return{slots:e,active:n,...n?.id===`legacy`&&!t.slots.find(e=>e?.id===`legacy`)?.raceChosen?{chooseRace:!0}:{}}}}catch{}return{slots:[]}}function TS(e){return Array.from(e.replace(/[^\p{L}\p{N} ·_-]/gu,``).trim()).slice(0,12).join(``)}function ES(e,t,n){try{t??=globalThis.localStorage;let r=CS(t)??{slots:[],active:e.id},i=r.slots.find(t=>t?.id===e.id);return i&&mS(i).race!==mS(e).race||!n(r,i)?!1:(t.setItem(SS,JSON.stringify(r)),!0)}catch{return!1}}function eC(e,t,n,r=!1){return ES(e,n,(n,i)=>{if(i)Object.assign(i,gS(t));else if(r||n.active===e.id)n.slots.push({...e,...gS(t)});else return!1;return r&&(n.active=e.id),!0})}function tC(e,t){let n=ES(e,t,(e,t)=>!t||e.active!==t.id?!1:(e.slots.splice(e.slots.indexOf(t),1),e.active=null,!0));if(n&&e.id===`legacy`)try{(t??globalThis.localStorage).removeItem(`windbell.progress.v1`)}catch{}return n}function nC(e,t,n){return ES(e,n,(e,n)=>!n||e.active!==n.id?!1:(Object.assign(n,gS({...n,...t})),n.race=n.race===`kas`?`el`:`kas`,n.id===`legacy`&&(n.raceChosen=!0),!0))}function rC(e,t,n){return ES(e,n,(e,n)=>n?.id!==`legacy`||n.raceChosen||e.active!==n.id||![`el`,`kas`].includes(t)?!1:(n.race=t,n.raceChosen=!0,!0))}var iC={desert:`赤羽沙海`,ice:`霜冠冰原`,jungle:`迷霧叢林`,el:`風鈴草原`,kas:`灰牙荒地`},aC=[[`bird`,`沙鳥群`],[`titan`,`巨魔王`],[`druid`,`德魯伊`]],$=e=>document.querySelector(e),oC=(e,t)=>{e.textContent!==String(t)&&(e.textContent=t)},sC=(e,t=``)=>{let n=document.createElement(`div`);return n.className=e,n.textContent=t,$(`#labels`).append(n),n};function cC({session:e,camera:t,p:o,audio:l,trigger:u,home:d,quality:f,profile:p,save:m,transfer:h,light:g}){let _=dS[p.spec],v=lS[p.race],y={tank:`warrior`,heal:`priest`,dagger:`assassin`}[p.spec]||p.spec,b={slash:[_.basic,`J`],nova:[_.special,`E`],dodge:[`閃避`,`Space`]},x=e=>{let[t,n]=b[e];return`<button id="${e}" class="action" title="${t}（${n}）" aria-label="${t}">${_8(e===`nova`?y:e===`slash`&&_.range>4?p.spec===`bow`?`bow`:p.job:e)}<span></span><kbd>${n}</kbd></button>`},S=cS(),C=()=>e.players.find(t=>t.id===e.id),w=()=>C().name,T,E,D=!0,O=-1,k=-1,A=[],ee=``;function j(){let e=C(),t=[e.race,e.kills,e.worms,e.spiders,e.wolves,e.scouted,e.claims].join(`.`);return t!==ee&&(ee=t,A=vS(e)),A}let M=()=>j().find(e=>e.i===k&&!e.done)||j().find(e=>e.ready&&!e.done)||j().find(e=>!e.done);function N(t){if(!t)return null;if(t.ready)return t;if(t.i===3)return n;let i=C();return e.mobs.filter(e=>e.hp&&(r(e.z)||s(e.x,e.z)===o.race)&&(t.i===0||t.i===1&&e.kind===`worm`||t.i===2&&(!i.wolves&&e.kind===`wolf`||!i.spiders&&e.kind===`spider`))).sort((e,t)=>pS(e,o)-pS(t,o))[0]||a(o.race,0,-16)}let P=``,F=!0,I=null;function te(t){if(!I)return F?N(t):null;let n=e.mobs.filter(e=>e.kind===I),i=n.filter(e=>e.hp),s=(i.length?i:n).sort((e,t)=>pS(e,o)-pS(t,o))[0];return s?!r(o.z)&&c(o.z)>-30?a(o.race,0,-34):s:null}let L=new Map,R=[];document.body.insertAdjacentHTML(`beforeend`,`
    <div id="hud" hidden>
      <div id="labels"></div>
      <section id="profile">
        <div class="portrait ${p.race}" title="${v.title} · ${uS[p.job].title}">${_8(p.job)}</div>
        <div id="vitals">
          <div id="who"><strong id="name"></strong><small id="level">Lv. 1</small></div>
          <div class="hp bar"><i></i><span>100 / 100</span></div>
          <div class="stamina bar"><i></i></div>
          <div id="identity"><span>${v.title} · ${uS[p.job].title}</span>${_8(`coin`)}<b id="gold"></b></div>
        </div>
      </section>
      <button id="quest" aria-label="任務詳情">${_8(`quest`)}<div><b>草原的騷動</b><div id="goal">擊敗水晶史萊姆　<span>0 / 3</span></div></div></button>
      <div id="location"><i></i><b>風鈴村</b><i></i></div>
      <div id="boss" hidden><strong>霜冠巨魔王</strong><small></small><div><i></i></div></div>
      <nav>
        <button id="mode" title="切換遊戲模式"><span></span>${_8(`swap`)}</button>
        <button class="round" id="bag" aria-label="背包" title="背包（B）">${_8(`bag`)}</button>
        <button class="round" id="settings" aria-label="設定" title="設定（Esc）">${_8(`gear`)}</button>
        <button id="minimap" aria-label="地圖" title="地圖（M）"><canvas width="320" height="320"></canvas><i>N</i></button>
      </nav>
      <div id="utilities">
        <button id="help">${_8(`book`)} 操作指南 <kbd>H</kbd></button>
        <button id="audio" title="開啟聲音" aria-label="開啟聲音">${_8(`mute`)}</button>
      </div>
      <div id="stick"><i></i></div>
      <div id="skills">${x(`nova`)}${x(`dodge`)}${x(`slash`)}</div>
      <button id="talk" hidden><kbd>F</kbd> <span></span> ${_8(`chat`)}</button>
      <div id="toast" role="status"></div>
      <div id="status"></div><div id="hurt"></div>
      <div id="down" hidden>失去意識<small>即將在村裡甦醒</small></div>
    </div>
    <dialog aria-labelledby="dialogTitle"><div class="paper"><button id="close" aria-label="關閉">${_8(`close`)}</button><h2 id="dialogTitle"></h2><div id="content"></div></div></dialog>
  `);let z=$(`dialog`),B=$(`#minimap canvas`);function ne(e){oC($(`#toast`),e),$(`#toast`).classList.add(`show`),clearTimeout(T),T=setTimeout(()=>$(`#toast`).classList.remove(`show`),2400)}function V(){z.close(),P=``,document.activeElement?.blur()}let re=e=>`<button class="primary">${e}</button>`;function ie(e,t,n){oC($(`h2`),e),$(`#content`).innerHTML=t,z.scrollTop=0,n&&$(`.primary`)&&($(`.primary`).onclick=n),z.open||z.showModal()}let ae={music:`背景音樂`,effects:`遊戲音效`,ambience:`環境音`};function oe(){return Object.entries(ae).map(([e,t])=>`
      <div class="volume">
        <label for="${e}-volume">${t}</label>
        <input id="${e}-volume" type="range" min="0" max="100" step="1" value="${l.levels[e]}">
        <output for="${e}-volume"></output>
      </div>`).join(``)}function se(){for(let e of Object.keys(ae)){let t=$(`#`+e+`-volume`),n=()=>{let e=t.value+`%`;t.nextElementSibling.value=e,t.style.setProperty(`--level`,e),t.setAttribute(`aria-valuetext`,e)};n(),t.oninput=()=>{l.setLevel(e,Number(t.value)),n()},t.onkeydown=e=>{e.key.startsWith(`Arrow`)&&e.stopPropagation()}}}function ce(){let e=$(`#audio`),t=l.enabled?`全部靜音`:`開啟聲音`;e.innerHTML=_8(l.enabled?`sound`:`mute`),e.title=t,e.setAttribute(`aria-label`,t),P===`settings`&&oC($(`#sound`),t)}let le=[`pointerdown`,`pointerup`,`keydown`,`click`];function ue(){for(let e of le)window.removeEventListener(e,de,!0)}function de(e){e.target.closest?.(`#audio,#sound`)||e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||(e.type!==`pointerdown`||e.pointerType===`mouse`)&&(!l.enabled&&!l.muted&&l.enable(),(l.enabled||l.muted)&&ue(),ce())}if(!l.enabled&&!l.muted)for(let e of le)window.addEventListener(e,de,!0);ce();function fe(){ue(),l.enabled?l.disable():l.enable(),ce(),P!==`settings`&&ne(l.enabled?`已開啟聲音`:`已靜音`)}let pe=[[`跑步`,`W A S D　或　方向鍵`],[`轉動視角`,`按住滑鼠拖曳`],[`鏡頭遠近`,`滾輪　或　雙指縮放`],[`疾跑`,`按住 Shift`],[_.basic,`左鍵　或　J`],[_.special,`E`],[`閃避`,`空白鍵`],[`與村民交談`,`F`],[`切換光線`,`T`],[`隱藏或顯示介面`,`P`],[`地圖  /  背包`,`M　/　B`],[`設定  /  關閉`,`Esc`]];function me(t){let n=p.race===`el`?`kas`:`el`,r=lS[n],i=C(),a=`<section class="item">${_8(p.job)}<div><strong>${p.name}　Lv. ${1+Math.floor(i.kills/3)}</strong>
      <small>${v.title} · ${_.title}${uS[p.job].title}　${i.gold} 金幣</small></div></section>`,o=t?`<p>將永久刪除此角色的等級、金幣與任務紀錄，無法復原。其他角色不受影響。</p><small>刪除後回到種族選擇畫面。</small>`:`<div class="destination"><span>${v.title}<small>${v.home}</small></span>${_8(`swap`)}<span>${r.title}<small>${r.home}</small></span></div>
      <p>轉為${r.title}${r.folk}，立即傳送至${r.home}。保留名稱、性別、職業、專精、等級、金幣和任務進度。</p>
      <small>不收費，已領取的任務獎勵不會重置。${e.online?`轉族後會自動重新連線。`:``}</small>`;ie(t?`刪除角色`:`轉換種族`,a+o+`
      <div id="characterError" role="alert"></div>
      <div class="confirm-actions"><button id="cancelChange">取消</button>
      <button id="confirmChange" class="primary${t?` danger`:``}">${t?`永久刪除`:`轉為`+r.title}</button></div>`),$(`#cancelChange`).onclick=()=>he(`settings`),$(`#cancelChange`).focus({preventScroll:!0}),$(`#confirmChange`).onclick=()=>{let i=$(`#characterError`);if(e.connecting||!C().hp)return oC(i,`請等待連線或復活後再試。`);if(t)return tC(p)?($(`#confirmChange`).disabled=!0,e.disconnect(),history.replaceState(null,``,location.pathname+location.search),location.reload()):oC(i,`刪除失敗，請重新整理並確認存檔。`);if(!h(n))return oC(i,`無法更新存檔，請重新整理後再試。`);I=null,v=r;let a=$(`.portrait`);a.className=`portrait `+p.race,a.title=v.title+` · `+uS[p.job].title,oC($(`#identity span`),a.title),E=null,_e=``,O=-1,V(),ne(`已加入`+r.title+`　·　`+r.home)}}function he(t){if(C().hp<=0)return;P=t;let n=C().kills;switch(t){case`help`:ie(`貓哥傳奇 · 操作指南`,`<div class="rows">${pe.map(([e,t])=>`<div>`+e+`<b>`+t+`</b></div>`).join(``)}</div><p>${_.hint} 攻擊會優先選擇射程內最近的敵族，再選野怪。手機用左下搖桿移動、拖曳轉鏡，點右下技能出招。</p><p>城外新手獵場受本族保護。越過金色界線進入中立地帶後，兩族可交戰。陣亡時交出持有金幣的 10%（取整數）給擊殺者。野怪擊殺不扣金幣。</p>`);break;case`settings`:ie(`遊戲設定`,`<div class="rows">
        <div>遊戲聲音<button id="sound"></button></div>
        ${oe()}
        <div>畫面品質<button id="quality">${D?`高畫質`:`流暢`}</button></div>
        <div>場景光線<button id="lighting">${g.name}</button></div>
        <div>顯示模式<button id="screen">${document.fullscreenElement?`離開全螢幕`:`全螢幕`}</button></div>
        <div>移動與戰鬥<button id="guide">操作指南</button></div>
        <div>角色管理<button id="switchHero">切換或新建</button></div>
        <div class="character-actions"><button id="changeRace">${_8(`swap`)}轉換種族</button><button id="deleteHero">刪除角色</button></div>
        </div>`+(e.online&&i(o.z)?`<small>連線時在野外無法直接回城，請沿小地圖返回村莊。</small>`:re(`回到`+v.home)),()=>{V(),d()}),$(`#switchHero`).onclick=()=>{m(),e.disconnect(),location.hash=`characters`,location.reload()},$(`#changeRace`).onclick=()=>me(!1),$(`#deleteHero`).onclick=()=>me(!0),$(`#sound`).onclick=fe,ce(),se(),$(`#quality`).onclick=()=>{D=!D,f(D),he(t)},$(`#lighting`).onclick=()=>oC($(`#lighting`),g.cycle()),$(`#screen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),he(t)}catch{oC($(`#screen`),`此裝置不支援`)}},$(`#guide`).onclick=()=>he(`help`);break;case`bag`:ie(`旅人背包`,`<section class="item">${_8(p.job)}<div><strong>${v.title} · ${uS[p.job].title}　${_.title}</strong>
          <small>${v.home}　／　${p.sex===`female`?`女性`:`男性`}　／　生命 ${C().maxHp}</small></div></section>
          <section class="item">${_8(`slash`)}<div><strong>${_.weapon}</strong><small>${_.basic} · 傷害 ${_.damage} · 距離 ${_.range} 公尺</small></div></section>
          <section class="item">${_8(y)}<div><strong>${_.special}</strong><small>${_.hint}</small></div></section>
          <section class="item">${_8(`coin`)}<div><strong>金幣　× ${C().gold}</strong><small>兩族通用 · 被敵族擊敗將失去 ${Math.floor(C().gold/10)} 金幣</small></div></section>
          <section class="item">${_8(`nova`)}<div><strong>澄藍晶核　× ${n}</strong><small>每累積 3 枚，旅人等級提高一級。</small></div></section>
          ${C().claims&1?`<section class="item">`+_8(`quest`)+`<strong>`+v.badge+`</strong></section>`:``}
          <p>角色進度保存在目前的瀏覽器，可從設定切換或建立其他角色。</p>`);break;case`mode`:e.online?ie(`共用世界`,`<p>同族可一起狩獵，只在中立地帶可攻擊敵族。名字前的「敵」代表敵對玩家。</p><div class="roster"></div>`+re(`返回單機模式`),()=>{e.disconnect(),V()}):(ie(`進入共用世界`,`<p>同族玩家可以合作狩獵。城鎮與新手獵場受保護，沙漠、冰原和叢林可互相攻擊。被敵族擊敗，將轉交身上 10% 金幣給對方。</p><small>公開世界最多 12 人。建議使用暱稱。角色動作會經由 itty.ws 同步。</small><br><label for="nickname">旅人名稱</label><input id="nickname" maxlength="12" autocomplete="off" value="${p.name}">`+re(`開啟連線模式`),()=>{let t=$(`#nickname`).value.trim();!t||!/^[\p{L}\p{N} ·_-]+$/u.test(t)?($(`#nickname`).setCustomValidity(`請輸入中英文字或數字`),$(`#nickname`).reportValidity()):(e.connect(t),V())}),$(`#nickname`).oninput=e=>e.target.setCustomValidity(``),$(`#nickname`).onkeydown=e=>{e.key===`Enter`&&$(`.primary`).click()}),$(`#content`).insertAdjacentHTML(`beforeend`,`<button class="copy-link">複製遊戲網址給朋友</button>`),$(`.copy-link`).onclick=async e=>{let t=location.origin+location.pathname,n=e.currentTarget;try{await navigator.clipboard.writeText(t),oC(n,`已複製網址`)}catch{let e=document.createElement(`input`);e.value=t,e.readOnly=!0,n.replaceWith(e),e.select()}};break;case`map`:ie(`邊境地圖`,`<canvas class="chart" width="960" height="960" aria-label="北方灰牙寨，南方風鈴村。西沙漠、中冰原、東叢林"></canvas>
          <div class="legend"><span>▲ 你</span><span>◆ 委託人</span><span>◆ 野怪</span><span>● 友方</span><span>✕ 敵族</span></div>
          <div class="hunts">${aC.map(([e,t])=>`<button data-hunt="`+e+`" aria-pressed="`+(I===e)+`">`+(I===e?`取消`:`追蹤`)+t+`</button>`).join(``)}</div>
          <small>兩條紅線之間可交戰。線外為各族保護區。</small>`);for(let e of document.querySelectorAll(`[data-hunt]`))e.onclick=()=>{let t=e.dataset.hunt;I=I===t?null:t,V(),O=-1,ne(I?`跟隨金色菱形　·　`+fS[I].name:`已取消獵場導引`)};O=-1;break;case`quest`:{let e=M();ie(v.home+`委託`,`<div class="journal">${j().map(t=>`<button data-quest="${t.i}" aria-pressed="${e===t}" ${t.done?`disabled`:``}>
          <strong>${t.title}<small>${t.done?`已完成`:t.ready?`可交付`:t.n+` / `+t.total}</small></strong>
          <span>${t.name}　·　${t.reward} 金幣</span>
          ${t.done?``:`<p>`+t.story+`</p>`}
          ${t.i===2&&!t.done?`<span>荒原狼 `+(C().wolves?`✓`:`0/1`)+`　棘背蛛 `+(C().spiders?`✓`:`0/1`)+`</span>`:``}
          </button>`).join(``)}</div><small>點選委託以追蹤目標，金色菱形標示方向。</small>`+re(F?`收起追蹤`:`顯示追蹤`),()=>{I?(I=null,F=!0):F=!F,V()});for(let e of document.querySelectorAll(`[data-quest]`))e.onclick=()=>{I=null,k=Number(e.dataset.quest),F=!0,V(),ne(`追蹤中　·　`+j()[k].title)};break}case`talk`:{if(!E){P=``;break}let t=j()[E.i],n=t.done?`告辭`:t.ready?`領取 `+t.reward+` 金幣`+(t.i?``:`與`+v.badge):`追蹤這項委託`;ie(t.name,`<strong>${t.title}</strong><p>${t.done?`多虧有你，大家總算可以喘口氣。`:t.ready?`做得好，這是你應得的酬勞。`:t.story}</p>
          <div class="rows"><div>${t.goal}<b>${t.n} / ${t.total}</b></div><div>報酬<b>${t.reward} 金幣</b></div></div>`+re(n),()=>{V(),t.done||(t.ready?e.claim(t.i)||ne(`請靠近委託人再試一次`):(I=null,k=t.i,F=!0,ne(`已追蹤　·　`+t.title)))})}}l.play(`click`)}z.oncancel=e=>{e.preventDefault(),V()},z.onclick=e=>{e.target===z&&V()},$(`#close`).onclick=V,$(`#audio`).onclick=fe;for(let e of[`help`,`settings`,`bag`,`quest`,`mode`,`talk`,`minimap`])$(`#`+e).onclick=()=>he(e===`minimap`?`map`:e);for(let e of Object.keys(b))$(`#`+e).onclick=()=>u(e);let ge=``,_e=``;function ve(e,t,n,r,i,a,o){let s=L.get(e);s||(s=sC(`label `+t),s.innerHTML=`<b></b><div><i></i></div>`,L.set(e,s)),s.hidden=!1,oC(s.firstChild,n),s.lastChild.style.display=o===void 0?`none`:``,o!==void 0&&(s.querySelector(`i`).style.width=100*o+`%`),be(s,r,i,a)}let ye=new K;function be(e,n,r,i){ye.set(n,r,i).project(t),e.hidden=ye.z<0||ye.z>1||Math.abs(ye.x)>1||Math.abs(ye.y)>1,e.hidden||(e.style.transform=`translate(`+Math.round((ye.x+1)*innerWidth/2)+`px,`+Math.round((1-ye.y)*innerHeight/2)+`px) translate(-50%,-100%)`)}let xe=new Map;function Se(){let e=[],t=0;for(let[n,r]of xe)e.push(fS[n].name+(r.count>1?` × `+r.count:``)),t+=r.gold;ne(e.join(`、`)+`　·　+`+t+` 金幣`),xe.clear()}return{open:he,close:V,update:function(t,n,a,l,u){let d=C(),f=d.kills;E=a,oC($(`#name`),w()),oC($(`#level`),`Lv. `+(1+Math.floor(f/3))),oC($(`.hp span`),d.hp+` / `+d.maxHp),oC($(`#gold`),d.gold),$(`.hp i`).style.width=d.hp/d.maxHp*100+`%`,$(`.stamina i`).style.width=u+`%`,$(`#down`).hidden=d.hp>0;let m=s(o.x,o.z),h=r(o.z);oC($(`#location b`),i(o.z)?iC[m]:v.home);let g=h&&e.players.some(e=>e.hp&&e.race!==d.race&&r(e.z)&&pS(e,o)<14),y=c(o.z)+40,b=h&&(d.race===`el`?o.z<-100:o.z>-100),x=h?g?`敵族接近`:b&&y>-3?`敵方領地 · 禁止進入`:`中立地帶 · 可交戰`:i(o.z)?y<=7?`前方可交戰 · `+Math.ceil(y)+` m`:`新手獵場 · 本族保護`:``;oC($(`#status`),d.frozen?`行動受阻`:d.guard?`鐵壁守護`:x),$(`#status`).classList.toggle(`alert`,h||y<6);let T=e.mobs.find(e=>e.kind===`titan`&&e.hp&&pS(o,e)<22);$(`#boss`).hidden=!T,T&&(oC($(`#boss small`),T.hp+` / `+T.maxHp),$(`#boss i`).style.width=100*T.hp/T.maxHp+`%`),$(`#talk`).hidden=!a,a&&oC($(`#talk span`),a.name);let D=e.online?`共用世界 · `+e.players.length:e.connecting?`連線中…`:`單機模式`;D!==ge&&(ge=D,$(`#mode span`).innerHTML=_8(e.online?`party`:`solo`)+ge,$(`#mode`).classList.toggle(`online`,e.online),$(`#mode`).disabled=e.connecting);let k=M(),A=k?k.ready?`回報`+k.name:k.goal+`　<span>`+k.n+` / `+k.total+`</span>`:`所有報酬皆已領取`;if(!I&&_e!==A&&(_e=A,$(`#goal`).innerHTML=A,oC($(`#quest b`),k?.title||`委託完成`)),$(`#goal`).hidden=!F&&!I,t-O>.075||O<0){if(e.marker=te(k),I&&e.marker){oC($(`#quest b`),fS[I].name);let t=e.marker,n=t.hp===void 0?`前往岔路`:t.hp?`距離`:`等候重生`;oC($(`#goal`),n+`　`+Math.ceil(pS(o,t))+` m`),$(`#goal`).hidden=!1,_e=null}S(B,o,e),P===`map`&&S($(`.chart`),o,e,!0),P===`mode`&&$(`.roster`)&&oC($(`.roster`),`在線旅人（`+e.players.length+`）
`+e.players.map(e=>lS[e.race].title+` · `+e.name).join(`
`)),O=t}for(let e in l){let t=l[e]>0;$(`#`+e).classList.toggle(`cooldown`,t),oC($(`#`+e+` span`),t&&e!==`slash`?l[e].toFixed(1):``)}for(let e of L.values())e.hidden=!0;for(let t of e.mobs)!t.hp||t.kind===`titan`||Math.hypot(o.x-t.x,o.z-t.z)>Math.max(11,_.range)||ve(t.id,`monster`,fS[t.kind].name,t.x,f8[t.kind],t.z,t.hp/t.maxHp);for(let t of e.players){if(t.id===e.id||!t.hp||pS(o,t)>21)continue;let n=t.race!==p.race;ve(t.id,n?`enemy`:`peer`,(n?`敵 · `:``)+t.name,t.x,2.14,t.z,t.hp/t.maxHp)}k?.ready&&pS(o,k)<13&&ve(`objective`,`objective`,`◆ `+k.name,k.x,2.23,k.z);for(let[e,t]of L)t.hidden&&(t.remove(),L.delete(e));for(let e=R.length-1;e>=0;e--){let t=R[e];t.age+=n,be(t.el,t.x,1.58+t.age*1.5,t.z),t.age>.79&&(t.el.remove(),R.splice(e,1))}},event:function(t){if(t.type===`damage`&&(t.id===e.id&&($(`#hurt`).animate([{opacity:.72},{opacity:0}],400),t.hp||V()),t.source===e.id||t.id===e.id)){let n=sC(`damage `+(t.source===e.id?`hit`:`ouch`),t.source===e.id?t.amount:`−`+t.amount);R.push({el:n,x:t.x,z:t.z,age:0})}if(t.type===`kill`&&t.contributors.includes(e.id)){xe.size||queueMicrotask(Se);let e=xe.get(t.kind)??{count:0,gold:0};e.count++,e.gold+=t.gold,xe.set(t.kind,e)}t.type===`heal`&&(t.id===e.id||t.source===e.id)&&R.push({el:sC(`damage healing`,`+`+t.amount),x:t.x,z:t.z,age:0}),t.type===`duel`&&(t.id===e.id&&ne(`遭敵族擊敗　−`+t.gold+` 金幣`),t.source===e.id&&ne(`擊敗敵族　+`+t.gold+` 金幣`)),t.id===e.id&&t.type===`scout`&&ne(`烽火台已偵察　·　返回`+v.home),t.id===e.id&&t.type===`reward`&&(k=-1,ne(`委託完成　+`+t.amount+` 金幣`)),t.type===`connected`&&ne(`已進入共用世界　·　野外可交戰`),t.type===`disconnected`&&ne(`已返回單機模式`),t.type===`error`&&(V(),ne(`連線中斷或世界已滿，已切回單機模式`))},toast:ne,get active(){return z.open}}}function lC(e,t){let n=new K,r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new tr,d=new tr,f=new tr,p=new K(0,1,0),m=new K(0,0,1);function h(e,t,n){e.worldToLocal(c.copy(n)).normalize(),s.copy(t.position).normalize(),e.quaternion.multiply(f.setFromUnitVectors(s,c))}function g(t,s,c,m,g,_,v,y,b){c.getWorldQuaternion(u),u.premultiply(f.setFromAxisAngle(p,-b)),c.getWorldPosition(r),r.lerp(e.localToWorld(l.set(m,g,_)),y),t.getWorldPosition(n),i.subVectors(r,n);let x=s.position.length()*e.scale.y,S=c.position.length()*e.scale.y,C=Math.min(i.length(),x+S-.001);i.normalize();let w=(x*x-S*S+C*C)/(2*C),T=Math.sqrt(Math.max(0,x*x-w*w));a.set(v*.23,0,1).applyQuaternion(e.getWorldQuaternion(d)),a.addScaledVector(i,-i.dot(a)).normalize(),o.copy(n).addScaledVector(i,w).addScaledVector(a,T),h(t,s,o),h(s,c,r),c.quaternion.copy(s.getWorldQuaternion(d).invert().multiply(u))}let _=t.calf_l.position.length()/.418,v=_*.227;return function(n,r,i,a,o,l,u){if(t.Root.position.y+=.008*_,l&&(t.Root.position.x+=.012*u*l,t.thigh_l.quaternion.premultiply(f.setFromAxisAngle(m,-.055*l)),t.thigh_r.quaternion.premultiply(f.setFromAxisAngle(m,.055*l))),l>0&&l<.998){let n=Math.min(t.ball_l.getWorldPosition(s).y,t.ball_r.getWorldPosition(c).y);t.Root.position.y+=Math.max(0,.01-n)/e.scale.y}n<.001||(t.Root.position.x+=_*n*(-.037*r+.045*i),t.Root.position.y-=_*n*(.053+.026*r+.057*i),t.Root.position.z+=_*n*(.018-.088*r+.188*i),t.Root.quaternion.premultiply(f.setFromAxisAngle(p,n*o)),g(t.thigh_l,t.calf_l,t.foot_l,v,_*(.071+.057*r),_*(.18+.185*a),1,n,n*o),g(t.thigh_r,t.calf_r,t.foot_r,-v,_*(.071+.019*i),_*(-.185+.044*i),-1,n,n*o))}}var uC=e=>Math.max(0,Math.min(1,e)),dC=e=>uC(e)**2*(3-2*uC(e)),fC=e=>[`ice`,`fire`,`storm`,`heal`].includes(e);function pC(e,t,n,r){let{sword:i,grip:a,shield:o}=n,s=fC(r),c=r===`bow`,l=r===`tank`,u=lC(e,t),d=new q,f=new K,{sin:p,cos:m,PI:h}=Math,g=t.hand_r,_=new K(0,1,0),v=new K,y=v.clone(),b=t.index_01_r.position.clone().sub(t.pinky_01_r.position).normalize(),x=new tr,S=x.clone(),C=x.clone(),w=Object.values(t).map(e=>[e,e.quaternion.clone()]),T=t.Root.position.clone(),E=[];for(let e of[`l`,`r`])for(let n of[`index`,`middle`,`ring`,`pinky`])for(let r of[`01`,`02`,`03`]){let i=t[n+`_`+r+`_`+e];E.push([i,e===`r`,r===`02`?1.04:.78])}function D(e,t,n,r,i){i<=0||(e.parent.getWorldQuaternion(S).invert().multiply(C),y.copy(_).applyQuaternion(e.quaternion),v.set(t,n,r).normalize().applyQuaternion(S),x.setFromUnitVectors(y,v).multiply(e.quaternion),e.quaternion.slerp(x,i))}let O=r===`dagger`||c,k=x.clone(),A=v.clone(),ee=new tr(.27,.19,-.26,.9).normalize(),j=new tr(-.22,.18,-.85,.43).normalize(),M=()=>Math.min(t.foot_l.getWorldPosition(v).y,t.foot_r.getWorldPosition(v).y),N=0,P=+!!s,F=0,I=0,te=0,L=0,R=0,z=0,B=0,ne=0,V=0,re=!1,ie=0,ae=1;return{reset(){for(let[e,t]of w)e.quaternion.copy(t);t.Root.position.copy(T)},apply(n,r,oe,se,ce,le,ue=!1){for(let[e,t]of w)t.copy(e.quaternion);T.copy(t.Root.position),e.getWorldQuaternion(C),N=r||ce||s?3:Math.max(0,N-n),P=uC(P+(N?n/(r?l?.17:.29:.42):-n/.52));let de=dC(P),fe=dC(P/.38)*dC((1-P)/.59),pe=dC((P-.29)/.22),me=1-Math.exp(-42*n),he=p(h*oe)**2,ge=(1-he)*dC(r/.3)*dC((1-r)/.36),_e=dC((r-.15)/.5);F+=(ge*(1-_e)-F)*me,I+=(ge*_e-I)*me,te+=(he-te)*me,F<1e-4&&(F=0),I<1e-4&&(I=0),te<1e-4&&(te=0);let ve=le?.run||0,ye=m(2*h*((le?.phase||0)+.015)),be=ve*(1-te);if(l){r>0&&(!ie||r<ie-.5)&&(re=ae<.18&&!re),ie=r,ae=r?0:ae+n;let e=1-Math.exp(-68*n),t=dC(r/.28)*dC((1-r)/.32)*(1-he),i=dC((r-.161)/.365),a=dC((r-.455)/.27);L+=(t*(1-i)-L)*e,R+=(t*i*(1-a)-R)*e,z+=(t*a-z)*e,B+=(dC((r-.17)/.33)*dC((1-r)/.36)*(1-he)-B)*e,ne+=(dC((r-.1)/.265)*dC((1-r)/.24)*(1-he)-ne)*e,V+=(dC((r-.237)/.47)*t-V)*e}let xe=l?L+R+z:F+I,Se=xe?(l?V:I)/xe:0,Ce=be*se*(1-xe),we=Ce*ye,Te=l?de*(1-se)*(1-te):0,Ee=re?.57*L+.52*R-.44*z:-.63*L+.58*R+.8*z,et=-.11+.46*Ee;u(Te,L,B,ne,et,be,ye);let H=l?Ee-Te*et-.19*Te*(1-xe):c?.45*xe:s?(I-F)*.27:.5*I-.39*F,tt=te||xe?Math.min(M(),.08*e.scale.y):0;t.Root.position.y-=.122*te+(l?0:.018*xe);let nt=l&&ue?R:0,rt=Ce*(.087+.07*(le?.sprint||0))+(l?.06*Te-.07*L+.24*B+.105*nt:.05*F+.15*I);t.spine_01.rotateX(.34*te+rt),t.spine_01.rotateZ(.039*we),t.spine_02.rotateY(H*.68+.105*we),t.spine_03.rotateY(H*.54+.092*we),t.head.rotateY(-H*.73-Te*et*.7-.17*we),t.neck_01.rotateX(-.19*te-rt*.65+.14*nt),D(t.thigh_l,.19,-.57,.79,te),D(t.calf_l,.06,-1,-.21,te),D(t.thigh_r,-.17,-.82,-.49,te),D(t.calf_r,-.14,-.71,-.56,te),(te||xe&&!l)&&(t.Root.position.y+=Math.max(0,tt-M())/e.scale.y);let U=.27+.22*se+.34*Ce;for(let[e,t,n]of E)e.rotateX(n*(U+(1-U)*(t?pe:+!!o)));let it=o?de*(1-xe)*(1-te):0;if(o&&(D(t.upperarm_l,.64,-1,.19,de),D(t.lowerarm_l,-.18,.01,1,de)),l){let e=re?z:L;D(t.upperarm_l,.45,-.55-.38*R,1.3*e-.91*R-.55*(L+z),xe),D(t.lowerarm_l,-.22,.43*e-.48*R,.87,xe)}else c?(D(t.upperarm_l,.57,-.58,-.08,xe),D(t.lowerarm_l,-.78,.64,.73,xe)):(D(t.upperarm_l,.54,-.52,-1,xe*.78),D(t.lowerarm_l,.24,-.61,-1,xe*.57));if(D(t.upperarm_l,.55,-.67,-.76,te),D(t.lowerarm_l,.24,-.81,-.56,te),Ce){let e=Ce*(o?1-.47*de:1),n=o?.72:1;D(t.upperarm_l,o?.33:.2,-.85-.14*ye,-.15-.78*ye*n,e),D(t.lowerarm_l,-.2,-.6*ye*n,.85,e),D(t.upperarm_r,-.2,-.85+.14*ye,-.15+.78*ye,Ce*(1-de)),D(t.lowerarm_r,.2,.6*ye,.85,Ce*(1-de))}if(P){let n=1-xe;s||c?(D(t.upperarm_r,-.48*n+(c?.23:-.06)*xe,-.87*n+(c?.14*xe:.37*F-.19*I),.2*n+xe,de),D(t.lowerarm_r,-.14*n+(c?.21:.05)*xe,-.37*n+(c?.06*xe:.92*F-.08*I),1,de)):l&&re?(D(t.upperarm_r,-.39*n+.46*L-.18*R-.98*z,-.94*n-.82*L-.53*R+.06*z-.17*nt,.08*n+.64*L+R+.33*z+.41*we,de),D(t.lowerarm_r,-.12*n+.83*L+.1*R-.49*z,-.35*n-.47*L-.3*R+.48*z+.27*we-.27*nt,.86*n+.6*L+R+.85*z,de)):l?(D(t.upperarm_r,-.39*n-1.03*L-.06*R+.6*z,-.94*n+.18*L-.58*R-.77*z-.13*nt,.08*n-.12*L+R+.69*z+.41*we,de),D(t.lowerarm_r,-.12*n-.31*L+.07*R+.83*z,-.35*n+.89*L-.38*R-.52*z+.27*we-.19*nt,.86*n+.28*L+R+.41*z,de)):(D(t.upperarm_r,-.49*n-.92*F+.43*I,-n-.15*F-.37*I,.13*n+.56*F+I,de*(.67+.33*xe)),D(t.lowerarm_r,-.26*n-.24*F+.66*I,-.67*n+.61*F-.48*I,.64*n+.68*F+.58*I+.47*p(h*Se)*xe,de*(.8+.2*xe))),O&&fe?(D(t.upperarm_r,-1.35,-.5,-1.15,fe),D(t.lowerarm_r,.67,c?-.42:-.7,c?-.18:.02,fe*fe)):fe&&(t.upperarm_r.quaternion.slerp(ee,fe),t.lowerarm_r.quaternion.slerp(j,fe)),D(t.upperarm_r,-.63,-.56,-1,te*de),D(t.lowerarm_r,-.32,-.43,-1,te*de);let r=-1.32+2.58*Se;if(v.set(-.53,-.43,.88),y.set(p(r),.56-1.03*Se,m(r)),l){let e=(-1.66+3.46*Se)*(re?-1:1);v.set(-.43,-.41+.16*we,.91),y.set(.88*p(e),-.19-(re?.41:.58)*p(e)-.18*nt,m(e))}(s||c)&&(v.set(-.16,1,-.115),y.set(-.04,1,c?.03:Se*1.56)),v.lerp(y,xe),s||c?y.set(-.54,.87,-.49):y.set(-.81,-.45,.22),v.lerp(y,te),g.parent.getWorldQuaternion(S).invert().multiply(C),y.copy(b).applyQuaternion(g.quaternion),x.setFromUnitVectors(y,v.normalize().applyQuaternion(S)),x.multiply(g.quaternion),g.quaternion.rotateTowards(x,.93*pe),t.thumb_02_r.rotateX(.42*pe),t.thumb_03_r.rotateX(.36*pe),g.localToWorld(i.position.set(-.023,.096,.006)),e.worldToLocal(i.position),v.applyQuaternion(S.invert()),v.negate().normalize(),s||c?(y.set(1,0,c?-.33-xe*3:0),f.crossVectors(y,v).normalize(),y.crossVectors(v,f),i.quaternion.setFromRotationMatrix(d.makeBasis(y,v,f))):i.quaternion.setFromUnitVectors(_,v)}if(P<1&&(a.getWorldPosition(A),e.worldToLocal(A),a.getWorldQuaternion(k),k.premultiply(C.invert()),i.position.lerp(A,1-pe),i.quaternion.slerp(k,1-dC((P-.45)/.54))),c){let e=dC((r-.1)/.25)*dC((.55-r)/.09)*pe;t.index_01_l.getWorldPosition(v),i.userData.draw(i.worldToLocal(v),e)}if(o){t.hand_l.localToWorld(o.position.set(.022,.067,.008)),e.worldToLocal(o.position);let n=1.19-.83*it;o.rotation.set(0,n,0),o.position.add(v.set(p(n)*.115,.051,m(n)*.115))}}}}var mC=e=>Math.min(1,Math.max(0,e)),hC=e=>mC(e)**2*(3-2*mC(e));function gC(e,t,n,r=!1,i=1.047){let a=t.getClip().duration,o=n.getClip().duration,s=(r?1.211:1.386)*i,c=(r?1.944:2.219)*i;t.timeScale=n.timeScale=0;let l=.11,u=0,d=0,f=1,p={motion:0,step:!1,phase:0,run:0,sprint:0,update:function(r,i,m=0,h=i){let g=Math.sin(Math.PI*m)**2,_=Math.min(7.4,i)*(1-g),v=hC(_/.97);if(v>.05&&h>.3){let e=hC((Math.max(_,h)-1.65)/1.58);d=u<.01?e:d+(e-d)*(1-Math.exp(-r*14))}(u+=(v-u)*(1-Math.exp(-r*(v>u?17:15))))<.001&&(u=0,l=.11),e.weight=1-u,t.weight=u*(1-d),n.weight=u*d;let y=hC((_-3.7)/2.55);f+=(1+hC((_/c-1.13)/1.68)*.34-f)*(1-Math.exp(-r*10));let b=s*(1-d)+c*f*d,x=l+r*_/b;p.step=u>.44&&!m&&Math.floor(l*2)!==Math.floor(x*2),l=x%1;let S=l%.5,C=.265/f,w=S*f-.5*(f-1)*hC((S-C)/(.5-C));return p.phase=l-S+w,t.time=l*a,n.time=p.phase*o,p.motion=u,p.run=u*d,p.sprint=y,u}};return p}function _C(){let e=0,t=0,n={x:0,z:0,update:function(r,i,a){let o=-Math.sin(i)*a,s=-Math.cos(i)*a,c=a?e*o+t*s<0?26:18:30,l=1-Math.exp(-c*r);n.x=o*r+(e-o)*l/c,n.z=s*r+(t-s)*l/c,e+=(o-e)*l,t+=(s-t)*l,!a&&Math.abs(e)+Math.abs(t)<.01&&(e=t=0)},reset:function(){e=t=n.x=n.z=0}};return n}function vC(e,t,n,r=!1){let i=Math.atan2(Math.sin(t-e),Math.cos(t-e)),a=n*(r?24:16),o=i*(1-Math.exp(-(r?30:19)*n));return e+Math.max(-a,Math.min(a,o))}function yC(e){let t=0,n=0;return(r,i)=>{if(r>0&&(!t||t-r>.45))n=Math.min(.16,r);else if(n>0){let t=i/e;(n+=t*(1+Math.min(.7,Math.max(-.35,(r-n)*3))))>=1&&(n=0)}return t=r,n}}function bC(e,t){let n=[.3,.82,.975,1.01],r=new _o(new Float32Array(12*n.length*3),3),i=new _o(new Float32Array(12*n.length*4),4),a=[],o=[6672329,0xffc877,0xfff7df,0xffdd8c].map(e=>new J(e)),s=[0,.18,.82,0],c=Array.from({length:12},()=>({age:1,hand:new K,tip:new K}));for(let e=0;e<12;e++)for(let t=0;t<n.length;t++){let r=e*n.length+t,s=o[t];if(i.setXYZW(r,s.r,s.g,s.b,0),!e||!t)continue;let c=r-n.length;a.push(c-1,r-1,r,r,c,c-1)}let l=new as;l.setAttribute(`position`,r.setUsage(en)),l.setAttribute(`color`,i.setUsage(en)),l.setIndex(a);let u=new uc({side:2,vertexColors:!0,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1}),d=new Sc(l,u);d.visible=d.frustumCulled=!1,e.add(d);let f=new K;return{update:function(e,a){if(!e)return;let o=a>.26&&a<.7;if(!o&&!d.visible)return;for(let t of c)t.age+=e;if(o){let e=c.pop();e.age=0,e.hand.copy(t.position),e.tip.set(0,-1,0).applyQuaternion(t.quaternion).add(t.position),c.unshift(e)}if(d.visible=c[0].age<.095,!d.visible)return;let l=c[0];for(let e=0;e<12;e++){let t=c[e],a=Math.max(0,1-t.age/.095);a&&(l=t);for(let t=0;t<n.length;t++){let o=e*n.length+t;f.copy(l.hand).lerp(l.tip,n[t]),r.setXYZ(o,f.x,f.y,f.z),i.setW(o,s[t]*a**1.6)}}r.needsUpdate=i.needsUpdate=!0},dispose(){l.dispose(),u.dispose()}}}var xC=[[[-34,1718,92],[-37,1722,121],[-22,1700,151],[15,1669,170],[38,1650,154],[59,1646,133]],[[-52,1713,110],[-40,1715,126],[-32,1691,164],[-11,1665,168],[17,1643,160],[34,1641,152]],[[-48,1708,112],[-37,1694,148],[-29,1669,161],[-13,1654,164],[0,1638,163],[2,1627,162]],[[-43,1711,115],[-19,1730,102],[12,1728,116],[39,1699,138],[60,1677,129],[79,1674,102]],[[-35,1726,91],[3,1738,85],[31,1724,117],[52,1702,113],[70,1695,114],[84,1676,86]],[[-34,1723,112],[-53,1704,119],[-58,1686,137],[-64,1661,129],[-61,1638,124],[-52,1628,126]],[[-42,1712,116],[-55,1700,121],[-74,1686,116],[-88,1661,92],[-88,1640,89]],[[-54,1713,103],[-65,1704,106],[-86,1695,96],[-91,1679,55],[-95,1663,42]],[[-46,1715,90],[-32,1732,95],[-5,1740,71],[28,1732,47],[43,1720,14]]],SC=[2365713,3615007,5060133,2825751,3812388,5324335,2890773],CC=new im({vertexColors:!0,roughness:.64,side:2}),wC;function TC(){let e=208,t=()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296-.5,n=new o6,r=new K,i=new K,a=i.clone();function o(e,o,s,c=1){let l=new md(e.map(e=>new K(...e))),u=new K(...o);for(let e=0;e<s;e++){let o=e===0?4.8:e<5?1.85:.37+t()*.41,s=SC[Math.floor((.5+t())*SC.length)],d=e===0?0:t(),f=e?t()*8:-3,p=e===0?.77:.94+t()*.12,m=t()*5;for(let e=0;e<=12;e++){let t=e/12;l.getPoint(t*p,r),l.getTangent(t*p,a),i.crossVectors(a,u).normalize(),r.addScaledVector(i,c*d*(13+6*Math.sin(5*t+m))),r.addScaledVector(u,c*(f+1.7*Math.cos(t*6+m)));let h=o*(1-t*t)*c;for(let e of[-1,0,1]){let t=r.clone().addScaledVector(i,e*h).addScaledVector(u,e===0?.38*h:0);n.vertex(t.x*.001,t.y*.001,t.z*.001,s,e===0?1.08:.81)}}n.grid(3,13)}}for(let e of xC)o(e,[0,.4,1],24);for(let e of[-1,1]){let t=(t,n)=>o(t.map(([t,n,r])=>[t*e,n,r]),n,17,.77);t([[61,1683,101],[76,1667,103],[72,1647,104],[67,1623,104],[66,1600,101]],[e,0,.4]),t([[61,1696,84],[80,1680,92],[81,1649,71],[85,1635,55],[89,1624,47]],[e,0,0]),t([[54,1696,28],[78,1667,9],[76,1624,8],[67,1581,7],[78,1564,-4]],[e,0,-.26]),t([[48,1675,-13],[65,1635,-19],[55,1586,-28],[60,1559,-23],[56,1542,-5]],[e,0,-.6]),t([[10,1700,0],[13,1665,-47],[31,1622,-51],[34,1583,-35],[28,1535,-18]],[e*.31,0,-1])}return n.build()}var{cos:EC,sin:ew,PI:tw}=Math,nw=[-1,1],rw=0xa37238,iw=0xe3bd7c,aw=0xe8d8ae,ow=5730430,sw=5122843,cw=new im({vertexColors:!0,metalness:.68,roughness:.33,side:2}),lw=new im({vertexColors:!0,roughness:.78,side:2}),uw=Object.fromEntries([[`ice`,2444400,7780046,8776703],[`fire`,7745057,0xc67435,0xff873a],[`storm`,4535398,8945862,0xc2a2ff],[`heal`,0xa39470,3497047,0xffe18c],[`bow`,2637613,9007164,8765841],[`dagger`,2630711,8465726,0xe4534b],[`tank`,2509143,0xa23b20,4568513]].map(([e,...t])=>[e,t]));function dw(e,t=cw){let n=new Sc(e.build(),t);return n.castShadow=n.receiveShadow=!0,n}function fw(e,t,n,r,i,a,o,s=o){let c=[];for(let e=0;e<=36;e++){let t=e*tw/18;c.push([r+o*EC(t),i+s*ew(t),a])}e.cord(t,n,c)}function pw(e){let t=e===`heal`,n=uw[e][2],r=new o6,i=new o6,a=new o6;i.shape(t?6307373:4137241,[[-.675,.016],[-.53,.023],[-.12,.014],[.095,.016],[.56,.013],[.627,.017]],14);for(let[e,t]of[[-.6,.022],[-.54,.024],[-.19,.019],[-.16,.019],[-.103,.019],[.11,.02],[.13,.017],[.548,.017],[.607,.02]])r.shape(rw,[[e-.009,t],[e-.005,t+.002,void 0,0,0,iw],[e+.005,t+.002],[e+.008,t]],14);for(let e=0;e<12;e++)i.shape(8409911,[[-.09+e*.015,.017],[-.079+e*.015,.0175]],12,.24);r.shape(iw,[[.604,.018],[.635,.025],[.67,.001]],10),r.shape(rw,[[-.7,.031],[-.66,.039],[-.615,.023],[-.58,.03],[-.56,.018]],12);let o=-.776;if(fw(r,iw,.006,0,o,0,.103),t){fw(r,rw,.013,0,o,0,.082);for(let e=0;e<12;e++){let t=e*tw/6,n=(e,n)=>[ew(t)*e,o+EC(t)*e,0,n,n*.74];r.lock(iw,[n(.039,.003),n(.083,.012),n(.105,.013),n(e%3==0?.177:.136,2e-4)])}}else for(let e of nw)r.lock(rw,[[.012*e,-.503,0,.005],[.023*e,-.59,0,.015],[.077*e,-.667,0,.024],[.109*e,-.743,0,.019],[.092*e,-.8,0,.011],[.074*e,-.872,0,.001]]),r.cord(iw,.004,[[.02*e,-.59,.013],[.079*e,-.667,.023],[.11*e,-.743,.018],[.092*e,-.8,.011]]),r.egg(iw,.084*e,-.665,0,.016,.02,.02);a.shape(n,[[-.879,0,0,0,0,aw],[-.794,.043],[-.767,.043],[-.675,0,0,0,0,2363440]],6);for(let e=0;e<3;e++){let t=e*Math.PI*2/3,n=(e,n,r)=>[e*ew(t),o+n,e*EC(t),r];r.lock(iw,[n(.026,.055,.007),n(.044,.03,.006),n(.052,-.003,.001)],[EC(t),0,-ew(t)])}let s=dw(a,new im({vertexColors:!0,emissive:n,emissiveIntensity:.24,roughness:.11,metalness:.21,flatShading:!0}));s.userData.uniqueMaterial=!0;let c=new wi;return c.add(dw(r),dw(i,lw),s),c}function mw(){let e=new o6,t=new o6;for(let n of nw){let r=[[0,0,.015],[0,.103,.021],[.045,.193,.023],[.113,.359,.02],[.168,.487,.017],[.193,.561,.013],[.182,.64,.009],[.156,.697,.004]];t.lock(8079408,r.map(([e,t,r])=>[e,n*t,0,r,r*.6]),[0,0,1],10);for(let t of nw)e.cord(iw,.0028,r.map(([e,r,i])=>[e+.005,n*r,t*i*.58]));e.lock(rw,[[0,.092*n,0,.023],[.01,.14*n,0,.028],[.044,.196*n,0,.024],[.035,.243*n,0,0]]),e.egg(iw,.157,.692*n,0,.012,.015,.012),e.cord(aw,.002,[[.156,.699*n,0],[.209,.548*n,0]])}let n=new wi;n.add(dw(e),dw(t,lw));let r=nw.map(e=>{let t=new o6;t.shape(aw,[[0,.0017],[1,.0017]],5);let r=dw(t,lw);return r.position.set(.209,.548*e,0),r.castShadow=!1,n.add(r),r}),i=new o6;i.shape(9921342,[[0,.005],[.67,.005]],7),i.shape(ow,[[.65,.005],[.672,.022],[.727,0]],4);for(let e of nw)i.lock(aw,[[0,.025,0,.004],[.013*e,.037,0,.012,.003],[0,.123,0,.002]]);let a=dw(i,lw);n.add(a);let o=new K(0,1,0),s=new K;return n.userData.draw=(e,t)=>{let n=a.position.set(.216,0,0).lerp(e,t);a.visible=t>.55,a.quaternion.setFromUnitVectors(o,s.set(0,-.034,0).sub(n).normalize());for(let e of r)s.subVectors(n,e.position),e.scale.y=s.length(),e.quaternion.setFromUnitVectors(o,s.normalize())},n.userData.draw(s,0),n}function hw(e){let t=new o6,n=new o6;n.shape(sw,[[-.43,.047],[-.389,.055],[.019,.071],[.03,.067]],16);for(let e of[-.404,-.12,-.02,.025]){let n=.073+e*.038;t.shape(rw,[[e-.007,n],[e,n+.001,void 0,0,0,iw],[e+.007,n]],16)}for(let e=0;e<8;e++){let r=.046*EC(e*.785),i=.046*ew(e*.785),a=.245+.049*ew(e*2);n.cord(0xaa7647,.005,[[r,0,i],[r*1.7,a,i*1.7]]);for(let t of nw)n.lock(e%2?aw:0x9c4434,[[1.44*r,a-.103,1.44*i,.004,.002],[1.6*r+.009*t,a-.065,1.6*i,.012,.003],[1.68*r+.013*t,a-.022,1.68*i,.016,.003]]);t.egg(iw,1.7*r,a,1.7*i,.005,.014,.005)}let r=new wi;return r.add(dw(n,lw),dw(t)),r.rotation.z=-.44,r.position.set(.147,e?1.255:1.368,e?-.127:-.192),r}function gw(e,t){let n=new o6,r=new o6,i=t?7613984:1591644;for(let e=0;e<=9;e++){let t=e/9;for(let e=0;e<48;e++){let r=e*Math.PI/24;n.vertex(.262*EC(r)*t,.262*ew(r)*t,.058*(1-t*t),i,.94+.07*ew(e*2))}}n.grid(48,10,!0,!0);for(let[e,t,n]of[[.254,.013,.005],[.226,.004,.018],[.096,.008,.049],[.058,.005,.053]])fw(r,e>.23?ow:iw,t,0,0,n,e);r.egg(ow,0,0,.056,.068,.068,.058,24),r.egg(iw,0,0,.105,.03,.03,.014),n.lock(sw,[[0,-.077,.039,.011],[0,-.073,-.076,.014],[0,-.055,-.103,.018],[0,.055,-.103,.018],[0,.073,-.076,.014],[0,.077,.039,.011]],[1,0,0],10);for(let e=0;e<16;e++){let t=e*tw/8;if(r.egg(rw,.239*EC(t),.239*ew(t),.014,.007,.007,.008,8),e%2==0){let n=(e,n,r)=>[e*EC(t),e*ew(t),n,r,.005];r.lock(iw,[n(.087,.051,.012),n(.121,.047,.028),n(e%4?.176:.219,.026,.001)])}}let a=new wi;return a.add(dw(n,lw),dw(r)),a.scale.setScalar(e?.8:.92),a}function _w(e,t,n){let r=new o6,i=new o6,[a,o,s]=uw[t],c=t===`tank`,l=t===`bow`||t===`dagger`,u=.264,d=c?1.315:l?1.36:1.31,f=1.481,p=n?0x9b6436:rw;if(c||l)for(let e of nw){let t=e*.201,a=c?i:r,o=c?n?6049351:ow:4467489;for(let n=0;n<(c?3:2);n++){let r=c?.117:.095,s=.135+n*.003,l=d+.044*n,u=t+e*(.038-n*.019);a.shape(o,[[l,r,s,u,.026,p],[l+.006,r+.002,s+.004,u,.026,iw],[l+.013,r+.002,s+.003,u,.026],[l+.057,r*.92,s*.9,u,.031],[l+.081,r*.64,s*.67,u,.037],[l+.091,0,0,u,.039]],28,-e*.19);for(let e of nw)i.egg(iw,u,l+.026,.027+e*s,.009,.009,.004)}if(c&&n)for(let t=0;t<3;t++){let n=-.05+t*.078;i.lock(0xa8a9a0,[[e*.253,1.445,n,.031],[e*.269,1.478,n,.02],[e*.298,1.511+(t===1?.045:0),n-.009,5e-4]])}}else{let e=[[d,u,.186,o],[d+.004,u,.187,iw],[d+.011,.261,.186,o],[d+.019,.261,.185,o],[d+.023,.261,.184,iw],[d+.031,.262,.184,a],[1.396,.255,.17,a],[1.456,.208,.139,a],[f,.124,.104,o],[1.49,.09,.08,iw]];for(let[t,n,i,a]of e)for(let e=0;e<68;e++){let o=e*2*tw/68,s=ew(14*o+t*7);r.vertex((n+.004*s)*ew(o),t-(.09*Math.abs(EC(o))**6+.022*Math.abs(ew(o)))*(f-t)/(f-d),.04+(i+.004*s)*EC(o),a,.88+.1*s)}r.grid(68,e.length,!0),i.egg(p,0,1.349,.222,.031,.038,.009,16),i.jewel(0,1.349,.227,.023,.033,s);for(let e of nw)for(let t=0;t<6;t++){let n=t*.19+.21;i.egg(iw,e*.245*ew(n),1.36-.042*EC(n)**6,.04+.177*EC(n),.004,.004,.005)}}let m=new wi;return r.positions.length&&m.add(dw(r,lw)),m.add(dw(i)),e&&m.scale.set(.85,.912,c||l?.82:.913),m}function vw(e,t){for(let n of nw){let r=t===`tank`,i=n===1?`l`:`r`,a=new o6,o=new o6,s=r?3754070:4270113,c=(e,t,r,i)=>[e,t,r,n*(.186-e*.098),.017+Math.max(0,e-.328)*.118,i];a.shape(s,[c(.147,.036,.036,s),c(.19,.049,.052,s),c(.202,.055,.055,iw),c(.209,.056,.055,rw),c(.216,.055,.054,s),c(.3,.065,.066,s),c(.329,.065,.067,s),c(.369,.061,.066,s),c(.375,.064,.068,rw),c(.38,.064,.068,iw),c(.393,.064,.068,s),c(.396,.063,.066,iw),c(.4,.04,.041,s)],24);for(let e=0;e<4;e++)a.egg(rw,n*(.162-e*.005),.233+e*.036,.073+e*.004,.006,.006,.004);let l=(e,t,r)=>[n*(.311+.109*e),1.092-.12*e,.024+.135*e,t,t,r];o.lock(s,[l(.075,.045,s),l(.103,.059,rw),l(.133,.059,iw),l(.16,.057,s),l(.27,.056,s),l(.325,.054,rw),l(.35,.053,s),l(.78,.041,s),l(.83,.043,rw),l(.864,.042,iw),l(.89,.036,s)],[0,0,1],20);let u=r?cw:lw;e.push([`lowerarm_`+i,dw(o,u)],[`calf_`+i,dw(a,u)])}}function yw(e,t){let n=t===`tank`?5853262:4795168,r=3940632,i=7030836;for(let t of nw){let a=t===1?`l`:`r`,o=new o6,s=new o6,c=(e,n,r,i)=>[e,n,r,t*(.206-e*.1),.013-e*.019,i];o.shape(n,[c(.094,.055,.065,r),c(.108,.072,.088,i),c(.114,.074,.087,rw),c(.125,.071,.086,r),c(.139,.073,.085,i),c(.152,.071,.086,r),c(.275,.078,.085,n),c(.311,.08,.084,n),c(.348,.079,.087,n),c(.361,.08,.089,rw),c(.376,.081,.09,r),c(.401,.082,.09,i),c(.407,.084,.092,rw),c(.412,.084,.092,iw),c(.42,.081,.089,r),c(.425,.067,.078,r)],24);for(let e=0;e<3;e++){let n=.165+e*.061;o.shape(i,[c(n,.081,.09,r),c(n+.005,.082,.091,i),c(n+.025,.082,.092,i),c(n+.03,.079,.088,r)],24,(e%2-.5)*t*.68),o.egg(iw,t*(.206-n*.1),n+.014,.099,.006,.006,.005)}let l=(e,n,r)=>[t*(.351+.135*e),1.189-.128*e,.016+.191*e,n,n*.97,r];s.lock(n,[l(.129,.056,r),l(.147,.079,i),l(.165,.078,iw),l(.19,.077,r),l(.233,.077,n),l(.44,.07,n),l(.61,.065,n),l(.655,.065,i),l(.72,.065,r),l(.764,.066,rw),l(.795,.066,i),l(.842,.066,r),l(.974,.065,rw),l(.985,.066,iw),l(1.036,.062,i),l(1.044,.05,r)],[0,0,1],20);for(let e of[.285,.48,.63]){let t=.087-.021*e;s.lock(n,[l(e,t,r),l(e+.014,t,rw),l(e+.087,t-.002,i),l(e+.09,t-.005,r)],[0,0,1],20)}e.push([`lowerarm_`+a,dw(s,cw)],[`calf_`+a,dw(o,cw)])}}function bw(e,t){let n=new o6,r=new o6,i=t===`tank`||t===`bow`||t===`dagger`,a=5309,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=i?[4797997,7032635,9598042,0xbda289,0xd9c3a3]:[3155490,5194556,7956310,0x9f907d,0xc5ae8d],c=(e,t)=>{let n=Math.max(0,EC(e)),r=1.467+.038*ew(t*tw)-.058*t-.116*n**3*t-.017*EC(e*3)*t;return[(.094+.134*t)*ew(e),r,.034+(.08+.088*t)*EC(e)+.034*n*t]};for(let e=0;e<=5;e++)for(let t=0;t<=42;t++){let r=.42+t*(tw*2-.84)/42;n.vertex(...c(r,e/5),s[+(e<2)])}n.grid(43,6);for(let e=0;e<3;e++)for(let t=0;t<104;t++){let r=.38+(t+o())*(tw*2-.76)/104,i=e*.24,a=Math.round(o()*1.8),l=.009+o()*.009,u=(o()-.5)*.21,d=.008+.018*o(),f=.46+o()*.355,p=(e,t,n,a)=>{let o=c(r+e*u,i+e*f);return[o[0],o[1]+t,o[2],l*n,l*n*.43,s[a]]};if(n.lock(s[0],[p(0,0,.69,0),p(.35,d,1,a+1),p(.76,d*.74,.45,a+1),p(1,-.007-o()*.019,0,a+2)],[0,1,0],5,.44),t%2==0){let e=p(.15,d*.82,.28,a),t=p(.86,d*.79,.07,a+2);n.lock(s[2],[e,p(.48,d*1.42,.31,a+1),t],[0,1,0],4)}}for(let e of nw){let[t,n,i]=c(.48,.91);r.egg(rw,t*e,n,i+.012,.021,.022,.009,16),r.egg(iw,t*e,n,i+.018,.017,.018,.007,16),r.egg(5912100,t*e,n,i+.022,.013,.014,.007,12),r.egg(iw,t*e,n,i+.027,.006,.007,.006,8),r.lock(aw,[[t*e,n-.015,i+.019,.007],[(t-.001)*e,n-.032,i+.025,.008],[(t-.009)*e,n-.059,i+.032,4e-4]])}let l=new wi;return l.add(dw(n,lw),dw(r)),e&&l.scale.set(.858,.917,.938),l}function xw(e){let t=new o6,n=new o6,[r,i,a]=uw[e];for(let[e,n,a,o,s]of[[0,.163,.132,.04,r],[.004,.163,.133,.04,iw],[.009,.16,.13,.04,r],[.031,.155,.12,.05,i],[.038,.15,.112,.05,r],[.085,.138,.099,.056,r],[.096,.137,.102,.056,i],[.107,.133,.102,.056,iw],[.112,.131,.096,.056,r]])for(let r=0;r<56;r++){let i=r*tw/28,c=.0015*EC(5*i+e*20);t.vertex((n+c)*ew(i),.93+e+.007*ew(3*i),o+(a+c)*EC(i),s,.76+.08*ew(2*i+e*113))}t.grid(56,9,!0);for(let e of[-1,0,1]){let t=e*.046,r=.184-.008*Math.abs(e);e===0?n.jewel(0,.977,r,.019,.032,a):n.egg(iw,t,.976,r,.0045,.005,.003)}let o=new wi;return o.add(dw(t,lw),dw(n)),o}function Sw(e){let{race:t,sex:n,spec:r}=e,i=n===`female`,a=[[`spine_03`,_w(i,r,t===`kas`)]];return r===`bow`&&a.push([`spine_03`,hw(i)]),i?vw(a,r):t===`kas`&&yw(a,r),t===`kas`&&a.push([`spine_03`,bw(i,r)]),i&&[`ice`,`fire`,`storm`,`heal`].includes(r)&&a.push([`spine_01`,xw(r)]),a}function Cw(e,t){let n=new wi,r=new Ci;return n.position.set(-.093,t?1.062:1.163,t?-.146:-.203),n.rotation.z=.51,n.add(r),{holster:n,grip:r,sword:e===`bow`?mw():pw(e)}}var{sin:ww,cos:Tw,PI:Ew}=Math,eT=new K(0,1,0),tT=0xc6924b,nT=0xe7c485,rT=0xb7c3c5,iT=5462368,aT=7092001,oT=3284760,sT=0xbd8654,cT=[-1,1];function lT(e,t){let n=new vh().load(`./art/people/leather-`+e+`.webp`);return n.wrapS=n.wrapT=f,n.anisotropy=4,n.colorSpace=t,n}var uT=lT(`nor_gl`,``),dT=lT(`diff`,xt),fT=new im({vertexColors:!0,metalness:.77,roughness:.32,side:2}),pT=new im({vertexColors:!0,roughness:.59,normalMap:uT,normalScale:new G(.39,.39),side:2});pT.onBeforeCompile=e=>{e.uniforms.cowhide={value:dT},e.fragmentShader=`uniform sampler2D cowhide;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float worn=texture2D(cowhide,vNormalMapUv).g;
    diffuseColor.rgb*=.77+1.5*worn;
  `)};function mT(e,t){let n=new Sc(e.build(),t);return n.castShadow=n.receiveShadow=!0,n}function hT(e,t,n,r,i,a,o=.004){let s=[];for(let e=0;e<4;e++)for(let c=0;c<5;c++){let l=(2*e+c*.5)*Ew/4;s.push([t+(e===0||e===3?1:-1)*(i-o*2)+2*o*Tw(l),n+(e<2?1:-1)*(a-o*2)+2*o*ww(l),r])}e.cord(tT,o,[...s,s[0]]),e.cord(nT,o*.64,[[t-i,n,r],[t+i,n,r+.002]])}function gT(){let e=new o6,t=new o6,n=[[.176,1.015,.105],[.156,1.077,.149],[.119,1.137,.171],[.056,1.206,.186],[-.005,1.269,.193],[-.064,1.326,.19],[-.105,1.384,.163],[-.141,1.438,.114],[-.147,1.458,.07],[-.15,1.462,.017],[-.153,1.449,-.056],[-.128,1.388,-.104],[-.069,1.322,-.136],[-.022,1.273,-.143],[.05,1.194,-.143],[.128,1.1,-.11],[.17,1.045,-.073]];for(let t=0;t<n.length;t++){let[r,i,a]=n[t],o=Math.min(1,Math.max(0,(t-6)/5))*Ew,s=new K(...n[Math.min(n.length-1,t+1)]).sub(new K(...n[Math.max(0,t-1)])).normalize(),c=s.clone().cross(new K(0,ww(o),Tw(o))).normalize(),l=c.clone().cross(s).normalize();for(let[t,n,o]of[[-.034,-.004,oT],[-.034,.004,oT],[-.03,.008,aT],[-.027,.009,aT],[-.026,.009,sT],[-.025,.009,aT],[0,.011,aT],[.025,.009,aT],[.026,.009,sT],[.027,.009,aT],[.03,.008,aT],[.034,.004,oT],[.034,-.004,oT]])e.vertex(r+t*c.x+n*l.x,i+t*c.y+n*l.y,a+t*c.z+n*l.z,o)}e.grid(13,n.length,!0);for(let[e,n,r]of[[.146,1.09,.163],[.114,1.14,.186],[.088,1.17,.193],[-.094,1.366,.19]])t.egg(tT,e,n,r,.006,.006,.007);for(let e of[-.019,.019])t.cord(tT,.004,[[-.059+e,1.3-e,.205],[-.003+e,1.348-e,.201]]);for(let e of[-.027,.027])t.cord(nT,.003,[[-.05+e,1.344+e,.2],[-.012+e,1.305+e,.204]]);for(let e of cT)for(let[n,r,i]of[[.091,1.153,.153],[.139,1.326,.147],[.146,1.399,.115]])t.egg(tT,n*e,r,i,.009,.009,.006,12);return[mT(e,pT),mT(t,fT)]}function _T(){let e=new o6,t=new o6,n=(e,t)=>[e,.209+t,.173+t,0,.026];e.shape(aT,[n(1.007,-.004),n(1.01,.002),n(1.068,.002),n(1.071,-.004)],48,-.03);for(let t of[1.011,1.064])e.shape(sT,[n(t,.003),n(t+.002,.003)],48,-.03);for(let t=0;t<e.positions.length;t+=3){let n=e.positions[t],r=e.positions[t+2];e.positions[t+2]+=Math.max(0,r-.085)*Math.sin(n*13)**2*.28}hT(t,0,1.038,.207,.05,.031,.005);for(let e of cT)for(let n of[.071,.097,.119])t.egg(tT,e*n,1.035,.035+.177*Math.sqrt(1-(n/.211)**2)+.012,.005,.005,.0035);for(let n of cT)for(let r of[.091,.157]){let i=.026-.171*Math.sqrt(1-(r/.21)**2);e.shape(oT,[[1.003,.018,.018,n*r,i],[1.081,.018,.018,n*r,i]],8),t.egg(tT,r*n,1.064,i-.018,.005,.005,.0035)}let r=.13,i=-.145;e.shape(7487014,[[.815,0,0,r,i],[.819,.081,.038,r,i],[.833,.096,.057,r,i],[.949,.096,.057,r,i],[.98,.091,.045,r,i],[.992,0,0,r,i]],20),e.shape(9589810,[[.897,.052,.064,r,i],[.916,.096,.064,r,i],[.958,.099,.061,r,i],[.986,.098,.052,r,i],[1.004,.09,.022,r,i],[1.007,0,0,r,i]],24);for(let n of cT){let i=r+n*.047;e.lock(oT,[[i,.848,-.196,.003],[i,.853,-.196,.013],[i,.935,-.206,.013],[i,.98,-.195,.013],[i,1.003,-.165,.013],[i,1.043,-.085,.013]]),hT(t,i,.906,-.21,.015,.018,.0027),t.egg(nT,i,.864,-.2,.003,.003,.003)}return[mT(e,pT),mT(t,fT)]}function vT(e,t){let n=new o6,r=uw[t]?.[1]??[0xa23b20,0xc6a573,5466244,5931633][e],i=uw[t]?.[0]??[6627606,8543030,2769498,2769974][e];for(let[e,t,a,o]of[[1.383,.138,.122,i],[1.416,.137,.126,r],[1.45,.119,.108,r],[1.46,.107,.099,i],[1.48,.108,.102,r],[1.493,.103,.095,r],[1.506,.092,.09,i],[1.504,.059,.066,r],[1.485,.054,.051,i]])for(let r=0;r<40;r++){let i=r*Ew/20,s=Math.max(0,Tw(i)),c=.62+.38*Tw(i*3+e*54),l=s**3*Math.max(0,1.49-e);n.vertex(t*ww(i),e-.72*l+.011*c-.012*ww(i),.053+a*Tw(i)+.24*l+.011*(1-s),o,.76+.27*c)}return n.grid(40,9,!0),mT(n,pT)}function yT(){let e=new o6,t=new o6;e.shape(rT,[[-1,0,0],[-.91,.017,.004],[-.19,.03,.007],[-.123,.033,.007],[-.1,.032,.009]],4);for(let t of cT)e.lock(iT,[[0,-.131,.008*t,.005,.001],[0,-.188,.008*t,.005,.001],[0,-.826,.005*t,.001,.001]]);e.lock(tT,[[-.15,-.115,0,.002],[-.144,-.115,0,.012],[-.114,-.094,0,.009],[-.043,-.084,0,.014],[0,-.096,0,.026],[.043,-.084,0,.014],[.114,-.094,0,.009],[.144,-.115,0,.012],[.15,-.115,0,.002]]),e.shape(oT,[[-.1,.024,.018],[-.068,.021,.016],[.116,.016,.014],[.121,.024,.02]],16);for(let t=0;t<21;t++){let n=-.068+t*.009,r=.022-t*22e-5;e.shape(t%10==0?tT:5714466,[[n,r,.017],[n+.004,r+7e-4,.0177],[n+.007,r-.001,.016]],12,.08)}e.shape(tT,[[.113,.018,.015],[.122,.026,.021],[.139,.034,.023],[.156,.031,.022],[.174,.012,.01],[.177,0,0]],12);for(let t of cT)e.egg(iT,0,.145,.021*t,.017,.017,.005,12),e.egg(nT,0,.145,.026*t,.01,.01,.004,8),e.egg(nT,0,-.094,.023*t,.018,.018,.005,10);t.shape(oT,[[-1.04,.006,.006],[-.95,.03,.02],[-.134,.043,.021],[-.124,.043,.021]],14);for(let e of[-.995,-.933,-.857,-.588,-.56,-.343,-.316,-.154,-.139]){let n=e<-.97?.022:.047+e*.014;t.shape(e<-.98||e>-.156?tT:0x9c7141,[[e-.012,n,.022],[e,n+.001,.022],[e+.003,n,.022]],16)}for(let e of cT)t.cord(sT,.0017,[[-.026*e,-.154,-.017],[-.019*e,-.929,-.016]]);let n=new wi;n.position.set(-.273,1.522,-.131),n.quaternion.setFromUnitVectors(eT,new K(-.57,.82,.157).normalize()),n.add(mT(t,pT));let r=mT(e,fT),i=new Ci;return n.add(i),{holster:n,grip:i,sword:r}}function bT(e,t,n,r={}){let{spec:i}=r,a=r.sex===`female`,o=!!uw[i]&&i!==`tank`&&i!==`dagger`,{holster:s,grip:c,sword:l}=o?Cw(i,a):yT(),u=i===`tank`?gw(a,r.race===`kas`):null,d=o&&i!==`bow`,f=d?[]:gT(),p=_T(),m=vT(n,i);if(a){for(let e of f)e.scale.set(.78,.827,.722),e.position.set(0,.132,.025);for(let e of p)e.scale.set(.745,.908,.62),e.position.set(0,.036,.05);m.scale.set(.9,.918,.81),o||s.position.set(-.214,1.405,-.123)}d&&(l.scale.setScalar(.91),m.scale.multiplyScalar(.96),m.position.y=.069),i===`dagger`&&(l.scale.set(.69,.52,.89),s.scale.set(.69,.52,.89),s.position.set(a?-.131:-.162,a?1.03:1.081,a?-.073:-.12),s.rotation.z=1.15);let h=[...f.map(e=>[`spine_03`,e]),[`spine_03`,m],[`spine_03`,s],...p.map(e=>[`spine_01`,e]),...uw[i]?Sw(r):[]];for(let[n,r]of h)e.add(r),t[n].attach(r);return e.add(l),u&&e.add(u),{sword:l,grip:c,shield:u,dispose(){for(let[,e]of h)e.traverse(e=>e.geometry?.dispose());u?.traverse(e=>e.geometry?.dispose()),l.traverse(e=>{e.geometry?.dispose(),e.userData.uniqueMaterial&&e.material.dispose()})}}}var xT;function ST(e){if(!xT){xT=e.geometry.clone();let t=xT.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r>.933)continue;let a=Math.atan2(n,i-.027),o=15*a+.53*ww(5*a)+1.31*r,s=(ww(o)-.27*Tw(2*o))*.012*Math.min(1,(.933-r)/.35);t.setXYZ(e,n+s*ww(a),r+.0025*ww(o),i+s*Tw(a))}xT.computeVertexNormals()}e.geometry=xT}function CT(e,t,n){e.color.setHex(uw[n]?.[0]??[2509143,6565419,3622453,3420228][t]).multiplyScalar(n===`heal`?1.38:2.1),e.roughness=.69,e.onBeforeCompile=t=>{t.uniforms.hideGrain={value:dT},t.uniforms.skirt={value:e.name===`Cloth_dress`},t.uniforms.silk={value:new J(uw[n]?.[1]??7491642)},t.vertexShader=`varying vec3 garmentBind;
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
    `)}}function wT(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function TT(e){let t=new Map,n=new Map,r=e.clone();return ET(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ET(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ET(e.children[r],t.children[r],n)}var eE=class extends dh{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new sE(e)}),this.register(function(e){return new cE(e)}),this.register(function(e){return new lE(e)}),this.register(function(e){return new vE(e)}),this.register(function(e){return new yE(e)}),this.register(function(e){return new bE(e)}),this.register(function(e){return new dE(e)}),this.register(function(e){return new fE(e)}),this.register(function(e){return new pE(e)}),this.register(function(e){return new mE(e)}),this.register(function(e){return new oE(e)}),this.register(function(e){return new hE(e)}),this.register(function(e){return new uE(e)}),this.register(function(e){return new _E(e)}),this.register(function(e){return new gE(e)}),this.register(function(e){return new iE(e)}),this.register(function(e){return new xE(e,rE.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new xE(e,rE.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new SE(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=pg.extractUrlBase(e);a=pg.resolveURL(t,this.path)}else a=pg.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new mh(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===CE){try{a[rE.KHR_BINARY_GLTF]=new EE(e)}catch(e){r&&r(e);return}i=JSON.parse(a[rE.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new TD(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case rE.KHR_MATERIALS_UNLIT:a[t]=new aE;break;case rE.KHR_DRACO_MESH_COMPRESSION:a[t]=new eD(i,this.dracoLoader);break;case rE.KHR_TEXTURE_TRANSFORM:a[t]=new tD;break;case rE.KHR_MESH_QUANTIZATION:a[t]=new nD;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function tE(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function nE(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var rE={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},iE=class{constructor(e){this.parser=e,this.name=rE.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],St);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new fg(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new lg(s),o.distance=c;break;case`spot`:o=new sg(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),_D(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},aE=class{constructor(){this.name=rE.KHR_MATERIALS_UNLIT}getMaterialType(){return uc}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],St),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,xt))}return Promise.all(r)}},oE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(e,e)}return Promise.all(r)}},cE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},lE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},uE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},dE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_SHEEN}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],St)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},fE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},pE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_VOLUME}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],St),Promise.all(r)}},mE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_IOR}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hE=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],St),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,xt)),Promise.all(r)}},gE=class{constructor(e){this.parser=e,this.name=rE.EXT_MATERIALS_BUMP}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},_E=class{constructor(e){this.parser=e,this.name=rE.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nE(this.parser,e,this.name)===null?null:am}extendMaterialParams(e,t){let n=nE(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},vE=class{constructor(e){this.parser=e,this.name=rE.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},yE=class{constructor(e){this.parser=e,this.name=rE.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},bE=class{constructor(e){this.parser=e,this.name=rE.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},xE=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},SE=class{constructor(e){this.name=rE.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==oD.TRIANGLES&&e.mode!==oD.TRIANGLE_STRIP&&e.mode!==oD.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new K,a=new tr,s=new K(1,1,1),c=new xl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new pl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new as,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new pl(t.array,t.itemSize,t.normalized))}Ci.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},CE=`glTF`,wE=12,TE={JSON:0x4e4f534a,BIN:5130562},EE=class{constructor(e){this.name=rE.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wE),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==CE)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-wE,i=new DataView(e,wE),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===TE.JSON){let r=new Uint8Array(e,wE+a,t);this.content=n.decode(r)}else if(r===TE.BIN){let n=wE+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},eD=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=rE.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=dD[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=dD[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=sD[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,St,n)})})}},tD=class{constructor(){this.name=rE.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},nD=class{constructor(){this.name=rE.KHR_MESH_QUANTIZATION}},rD=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},iD=new tr,aD=class extends rD{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return iD.fromArray(i).normalize().toArray(i),i}},oD={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sD={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cD={9728:h,9729:v,9984:g,9985:y,9986:_,9987:b},lD={33071:p,33648:m,10497:f},uD={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dD={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},fD={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},pD={CUBICSPLINE:void 0,LINEAR:ft,STEP:dt},mD={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function hD(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new im({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function gD(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function _D(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function vD(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function yD(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function bD(e){let t,n=e.extensions&&e.extensions[rE.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+xD(n.attributes):e.indices+`:`+xD(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+xD(e.targets[n]);return t}function xD(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function SD(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function CD(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var wD=new q,TD=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new vh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new hg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return gD(i,a,r),_D(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rE.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(pg.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=uD[r.type],t=sD[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new _o(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=uD[r.type],o=sD[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new os(f,u/s),t.cache.add(n,c)),p=new ls(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new _o(f,a,d);if(r.sparse!==void 0){let t=uD.SCALAR,n=sD[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new _o(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=cD[n.magFilter]||1006,t.minFilter=cD[n.minFilter]||1008,t.wrapS=lD[n.wrapS]||1e3,t.wrapT=lD[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new vr(e);t.needsUpdate=!0,n(t)}),t.load(pg.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),_D(e,a),e.userData.mimeType=a.mimeType||CD(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[rE.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[rE.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[rE.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hu,hs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tu,hs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return im}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[rE.KHR_MATERIALS_UNLIT]){let e=r[rE.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],St),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,xt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||mD.OPAQUE;if(l===mD.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===mD.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==uc&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new G(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==uc&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==uc){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],St)}return i.emissiveTexture!==void 0&&a!==uc&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,xt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),_D(n,i),t.associations.set(n,{materials:e}),i.extensions&&gD(r,n,i),n})}createUniqueName(e){let t=n_.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[rE.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return eO(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=bD(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[rE.KHR_DRACO_MESH_COMPRESSION]?i(o):eO(new as,o,t),o.mode===oD.TRIANGLE_STRIP?e=e.then(e=>wT(e,1)):o.mode===oD.TRIANGLE_FAN&&(e=e.then(e=>wT(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?hD(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===oD.TRIANGLES||u.mode===oD.TRIANGLE_STRIP||u.mode===oD.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new sl(l,f):new Sc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===oD.LINES)d=new pu(l,f);else if(u.mode===oD.LINE_STRIP)d=new lu(l,f);else if(u.mode===oD.LINE_LOOP)d=new mu(l,f);else if(u.mode===oD.POINTS)d=new bu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&yD(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),_D(d,i),u.extensions&&gD(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&gD(r,c[0],i),c[0];let l=new wi;i.extensions&&gD(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ag(er.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ug(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_D(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new fl(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ah(i,void 0,l);return _D(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,wD)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new cl:t.length>1?new wi:t.length===1?t[0]:new Ci)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),_D(o,i),i.extensions&&gD(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new wi;n.name&&(i.name=r.createUniqueName(n.name)),_D(i,n),n.extensions&&gD(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(TT(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof hs||e instanceof vr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(fD[i.path]===fD.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),fD[i.path]){case fD.weights:c=eh;break;case fD.rotation:c=nh;break;case fD.translation:case fD.scale:c=ih;break;default:c=n.itemSize===1?eh:ih}let u=r.interpolation===void 0?ft:pD[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+fD[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=SD(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof nh?aD:rD)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ED(e,t,n){let r=t.attributes,i=new xa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=SD(sD[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=SD(sD[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new wo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function eO(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=dD[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return cr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${cr.workingColorSpace}" not supported.`),_D(e,t),ED(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:vD(e,t.targets,n)})}var tO=new Map,nO=new eE;function rO(e){return tO.has(e)||tO.set(e,nO.loadAsync(`./art/people/`+e+`.glb`)),tO.get(e)}async function iO(e,t){let[n,...r]=await Promise.all(e.map(rO)),i=TT(n.scene),a;function o(e){e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e.material=e.material.clone(),e.material.name=e.material.name.split(`.`)[0],aO(e),e.material.alphaTest>0&&(e.material.alphaToCoverage=!0)}i.traverse(e=>{e.isSkinnedMesh&&(a??=e.skeleton,e.bind(a,e.bindMatrix),o(e))});for(let e of r)e.scene.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.clone(!1);t.bind(a,e.bindMatrix),o(t),i.add(t)});return i.updateMatrixWorld(!0),t(i,n.animations),i}function aO(e){let t=e.material;if(t.name===`Cornea`&&(e.visible=!1),(t.name===`Eyelash`||t.name===`Eyebrow`)&&(t.alphaTest=.31,t.color.setHex(4600614)),t.name===`Iris`){let n=e.geometry.attributes.position,r=new xa,i=new K;for(let e=0;e<n.count;e++)n.getX(e)>0&&r.expandByPoint(i.fromBufferAttribute(n,e));let a=r.getCenter(i),o=new K(a.x,a.y+34e-5,(r.max.x-r.min.x)*.5);t.roughness=.47,t.onBeforeCompile=e=>{e.uniforms.pupil={value:o},e.uniforms.irisColor={value:t.userData.kas?new K(.46,.19,.033):new K(.043,.078,.064)},e.vertexShader=`uniform vec3 pupil;varying vec2 irisPoint;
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
        `)})}var oO=new im({vertexColors:!0,roughness:.48,side:2}),sO=new im({vertexColors:!0,roughness:.34,metalness:.73,side:2}),cO=e=>Math.max(0,Math.min(1,e)),lO=e=>Math.exp(-e*e),uO=new WeakMap;function dO(e,t){if(uO.has(e))return uO.get(e);let n=e.clone(),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getY(e),a=r.getZ(e),o=Math.abs(n),s=i-(t?1.425:1.55);if(s<-.06||s>.135)continue;let c=lO((s+.014)/.041)*cO((a-.035)/.052),l=lO((s-.026)/.015)*lO(o/.021)*cO((a-.103)/.026),u=lO((s-.056)/.035)*lO(o/.012)*cO((a-.105)/.023),d=lO((s-.074-o*.27)/.009)*lO((o-.028)/.032)*cO((a-.09)/.029),f=lO((o-.047)/.022)*lO((s-.042)/.017)*cO((a-.079)/.03),p=cO((o-(t?.07:.074))/.01)*cO((s-.013)/.045)*cO((.065-a)/.019)*cO((a-.011)/.014);r.setXYZ(e,n*(1+c*(t?.16:.33)+l*(t?.47:.72)+.095*f)+Math.sign(n)*p*.05,i-c*.003-d*.001+p*.029,a+c*(t?.006:.014)-l*.006+d*(t?.007:.013)+f*.006+u*.006-p*.029)}return n.computeVertexNormals(),uO.set(e,n),n}var fO=[];function pO(e){let t=new o6,n=new o6,r=e?1.425:1.55,i=e?.14:.164,a=e?.84:1.13;for(let o of[-1,1]){t.shape(0xffedc7,[[-.023,.023,-.014,.009,8939586],[-.015,.024,-.001,.0097,0xb69a6c],[-.009,.025,.005,.0084,0xcbb38d],[.001,.027,.008,.0069,0xf4e0b8],[.008,.029,.009,.0052,0xffedc7],[.018,.032,.008,.0026,0xffffe1],[.025,.035,.005,2e-4,0xfff3d8]].map(([e,t,n,s,c])=>[r+e*a,s*a,s*a,o*t*a,i+n*a,c]),16),n.shape(0xe2aa55,[[-.0088,.0087],[-.0075,.0094],[-.0055,.0093],[-.0049,.0085]].map(([e,t])=>[r+e*a,t*a,t*a,o*.0255*a,i+.006*a]),16);let s=o*(e?.074:.078),c=r+.017,l=e?.045:.05,u=[];for(let e=0;e<=24;e++){let t=e*Math.PI/12;u.push([s+o*.006*Math.sin(t),c+.011*Math.cos(t),l+.008*Math.sin(t)])}if(n.cord(0xe4b566,.0019,u),n.egg(0xe3a750,s,c-.012,l,.003,.004,.003),!e){let e=[];for(let t=0;t<9;t++){let n=t/8;e.push([o*(.01+.048*n),1.626+.011*n+.003*Math.sin(n*Math.PI),.163-.012*n-.016*n**4,.001+.0041*Math.sin(Math.PI*n)**.5,.003])}t.lock(2300952,e,[0,0,1],8,.73);for(let n=0;n<7;n++){let[r,i,a]=e[n+1];t.lock(n%2?3090725:4404008,[[r-o*.004,i-.001,a+.002,.002],[r+o*.003,i+.002,a+.003,.0027],[r+o*.009,i+.006,a,1e-4]])}}}if(!e){let e=[];for(let t=0;t<=26;t++){let n=Math.PI*t/13;e.push([.008*Math.sin(n),1.569+.008*Math.cos(n),.165-.005*Math.cos(n)])}n.cord(0xcb9b51,.0021,e)}return[t.build(),n.build()]}function mO(e,t,n){e.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.material;t.name===`Skin`&&(e.geometry=dO(e.geometry,n),t.userData.kas=!0,t.userData.beard=n?0:.61,t.userData.mouthY=n?1.425:1.55,t.color.setHex(0xffffff)),t.name===`Iris`&&(t.userData.kas=!0),t.name===`Eyebrow`&&t.color.setHex(2169876),t.name.startsWith(`Hair_`)&&t.color.setHex(n?4795683:2301727)});let[r,i]=fO[Number(n)]??=pO(n);for(let[n,a]of[[r,oO],[i,sO]]){let r=new Sc(n,a);r.castShadow=r.receiveShadow=!0,e.add(r),t.attach(r)}}var hO=[`male`,`boots`,`jeans`,`undershirt`,`trenchcoat`,`short02`],gO=[`female`,`boots-f`,`dress`,`braid01`],_O=e=>Math.max(0,Math.min(1,e)),vO;function yO(e){if(!vO){vO=e.geometry.clone();let t=vO.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),r=_O((1.434-n)/.139)*_O((n-.967)/.099);t.setZ(e,t.getZ(e)-.094*r)}vO.computeVertexNormals()}e.geometry=vO}var bO;function xO(e){if(!bO){bO=e.geometry.clone();let t=bO.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r>.22)continue;let a=Math.sign(n)*(.206-r*.1),o=.45+.48*_O((r-.116)/.104);t.setXYZ(e,a+o*(n-a),Math.max(.096,r),.018+o*(i-.018))}bO.computeVertexNormals()}e.geometry=bO}function SO(e=0,t={}){let n=t.sex===`female`,r=t.race===`kas`,i=n?gO:r?[...hO.slice(0,-1),`short04`]:hO,a=new wi,o=()=>{},s=!1,l;return{root:a,ready:iO(i,function(i,u){if(s){CO(i);return}let d=new a_(i),f=e=>d.clipAction(ah.findByName(u,e)).play(),p=f(`idle`),m=f(`walk`),h=f(`run`),g={},_=[];i.traverse(i=>{i.material?.name===`Skin`&&(i.material.userData.beard=n?0:.92,i.material.userData.mouthY=n?1.425:1.55,i.material.color.multiply(new J(0xf1dbce))),i.isBone&&(g[i.name]=i),i.morphTargetInfluences?.length&&_.push(i),i.isMesh&&i.material.name===`Cloth_dress`&&ST(i),i.isMesh&&[`Cloth_trenchcoat`,`Cloth_dress`].includes(i.material.name)&&(CT(i.material,e,t.spec),r&&t.spec===`tank`&&i.material.color.setHex(5712164).multiplyScalar(1.58)),i.isMesh&&i.material.name===`Hair_braid01`&&(i.material.color.setHex(7618088),fC(t.spec)&&yO(i)),i.isMesh&&i.material.name===`Cloth_jeans`&&(i.material.color.setHex(4539200),r&&t.spec&&xO(i)),i.isMesh&&i.material.name===`Cloth_shirt`&&i.material.color.setHex(0xdfcdaa)}),r?mO(i,g.head,n):n||function(e,t){wC??=TC();let n=new Sc(wC,CC);n.receiveShadow=!0,e.add(n),t.attach(n)}(i,g.head);let v=bT(i,g,e,t);i.rotation.y=Math.PI;let{width:y,height:b,depth:x}=function(e,t){let n=e?t?1.125:1.071:t?1.078:1.047;return{width:n*(t?e?1.057:1.145:1),height:n,depth:n*(t?e?1.04:1.12:1)}}(n,r);i.scale.setScalar(b),a.add(i);let S=pC(i,g,v,t.spec),C=t.spec===`tank`?bC(i,v.sword):null,w=gC(p,m,h,n,x);o=(t,n,o,s=0,l=0,u=!1,f=o,p=!1)=>{let m=w.update(n,o,l,f);S.reset(),d.update(n),r&&i.scale.setScalar(b),S.apply(n,s,l,m,c(a.position.z)<-6||u,w,p),C?.update(n,s),r&&i.scale.set(y,b,x);let h=_O(1.5-16*Math.abs((t+e)%4.43-2.1));for(let e of _)e.morphTargetInfluences[0]=h;return w.step},o(0,0,0),l=()=>{d.stopAllAction(),d.uncacheRoot(i),C?.dispose(),v.dispose(),CO(i)}}).catch(t=>{if(console.warn(`Character failed to load`,t),s)return;let n=C6(e);a.clear(),a.add(n.root),o=n.update,l=()=>n.root.traverse(e=>{e.geometry?.attributes.position.usage===35048&&e.geometry.dispose()})}),update(...e){return o(...e)},dispose(){s||(s=!0,l?.(),a.clear(),o=()=>{})}}}function CO(e){let t=new Set;e.traverse(e=>{e.isSkinnedMesh&&(t.add(e.skeleton),e.material.dispose())});for(let e of t)e.dispose()}var{sin:wO,cos:TO,min:EO,max:ek,PI:tk,random:nk}=Math,rk=tk*2,ik=e=>EO(1,ek(0,e)),ak=e=>1-(1-ik(e))**3,ok=6619132,sk=0xd4ffff,ck=1164506,lk=0xffc64c,uk=0xfff4ad,dk=0xffffff,fk=0xff3724,pk={worm:{height:.54,reach:.21},slime:{height:.7},spider:{height:.54,width:1.36,leap:.139},wolf:{height:.92,leap:.15},bird:{height:1.17,skin:.29,width:1.72,length:1.19,reach:.67},druid:{height:1.29,skin:.29,width:1.41,length:1.37,reach:.04},troll:{height:1.38,skin:.7,width:2.2,length:1.74,reach:.11,weight:.68,step:_b},titan:{height:1.78,skin:1.06,width:3.45,length:2.64,reach:.14,weight:.34,step:_b}},mk={fire:[0xff6422,0xffeb99],ice:[6021119,0xe7fffe],storm:[0x9f83ff,0xf8e8ff],bow:[0xf6c276,0xfffbd4],dagger:[0xd34398,0xffddfc],heal:[4255129,0xe4ffaf],tank:[0xffb947,0xfffdc4]},hk=e=>new uc({vertexColors:!0,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1,...e});function gk(){let e=new o6,t=new o6,n=661026,r=3499373,i=[[.018,0,0,n],[.063,.388,.386,1455421],[.11,.508,.453,2315865],[.173,.56,.496,1853526],[.24,.541,.51,2848375],[.319,.53,.527,1259329],[.417,.505,.505,1585216],[.5,.472,.469,1058097],[.617,.434,.421,2380383],[.701,.383,.36,1723989],[.75,.307,.323,1723220],[.788,.196,.195,3175548],[.808,0,0,1521984]];for(let[t,n,r,a]of i)for(let i=0;i<52;i++){let o=i*rk/52,s=(.011+.032*(1-t))*(wO(7*o+t*5)+.61*TO(12*o-9*t)+.47*wO(19*o+t*7));e.vertex(n*wO(o)*(1+s),t+.47*n*s,r*TO(o)*(1+s),a,1+s*6)}e.grid(52,i.length,!0);let a=[];for(let i of[-1,1]){let o=[i*.4,0,-1],s=[[i*.043,-.041,-.491,.008],[i*.107,-.014,-.514,.051],[i*.194,.022,-.486,.058],[i*.274,.06,-.434,.042],[i*.377,.123,-.355,.002]];e.lock(n,s.map(([e,t,n,r])=>[e,t+.442,n,r*1.34,r*.91]),o,12),t.lock(5630170,s.map(([e,t,n,r],i)=>[e,t,n-r*.87,.39*r,.29*r,i===2?0xf7fffc:2938052]),o,10),e.lock(r,[[0,.393,-.497,.007],[i*.112,.488,-.512,.032,.066],[i*.23,.552,-.454,.046,.061],[i*.351,.612,-.36,.064,.073],[i*.492,.71,-.194,.004]],o,7);for(let t=0;t<4;t++){let n=.184+t*.066,a=-.456+t*.054,s=.363+t*.038;e.lock(1651258,[[i*n,s+.017,a,.011],[i*(n+.062),s,a-.034,.049,.045,r],[i*(n+.131),s-.121,a-.045,.065,.075],[i*(n+.114),s-.19,a-.108,.037,.048,4557704],[i*(n+.062),s-.232,a-.163,.001,.001,0xb8dcd3]],o,6)}let c=e.positions.length/3;for(let t=0;t<4;t++){let n=.217+.038*t;e.lock(2711916,[[0,n,-.5,.004],[i*.114,n-.023,-.521,.015],[i*.204,n+.027,-.46,.009],[i*.224,n+.05,-.409,.002]],o,6)}a.push([c,e.positions.length/3])}let o=e.positions.length/3,s=51899,c=()=>(s=Math.imul(s,1664525)+0x3c6ef35f>>>0)/4294967296;function l(t,r,i,a,o,s,l,u=!1){let d=new K(o,s,l).normalize(),f=new K(0,0,1).cross(d).normalize(),p=new K().crossVectors(d,f),m=c()*rk,h=c()*.23,g=5+Math.floor(2*c()),_=u?[1123378,3034193,2110521,1518904]:[0xf4760,2326405,1790824,1531735,3766133,2385037],v=[[0,.62,n],[.29,1,null],[.7,.85,null],[.74,.81,null],[1,0,u?6656395:0xb0f5e4]];for(let n=0;n<g;n++){let u=_[Math.floor(_.length*c())],d=.66+.67*c();for(let[c,_,y]of v)for(let v of[n,n+1]){let n=v*rk/g+m+c*h,b=c+(c>.6?.1:0)*_*TO(n),x=a*_*(1+.171*TO(3*n)),S=x*wO(n),C=x*TO(n);e.vertex(t+o*b+f.x*S+p.x*C,r+s*b+f.y*S+p.y*C,i+l*b+f.z*S+p.z*C,y||u,d*(c===.7?1.76:c===.29?.56:1))}e.grid(2,v.length,!1,!0)}}l(.025,.64,.09,.168,.085,.647,.171),l(-.105,.65,.067,.124,-.242,.49,.138),l(.179,.61,.047,.104,.23,.37,.038),l(0,.449,-.486,.086,-.014,.326,.07,!0);for(let e of[-1,1])for(let t=1;t<5;t++){let n=.35*t;l(e*.31*wO(n),.561,-.413*TO(n),.049,e*.137*wO(n),.156+.118*c(),.011-.058*TO(n),!0)}for(let e=0;e<15;e++){let t=(e/14-.5)*4.63,n=wO(t),r=TO(t),i=.243+.158*(r+1);l(.386*n,.394,.398*r,.093+.061*c(),n*(.159+.17*c()),.82*i*c()+.132,r*.376),l(.414*n,.291,.413*r,.113,n*.248,.108+.154*c(),r*.233,!0);for(let e=0;e<3;e++){let e=t+c()*.23;l(.485*wO(e),.141+.196*c(),.46*TO(e),.052+.071*c(),wO(e)*(.12+.102*c()),.013+.186*c(),.17*TO(e),c()>.23)}}let u=e.build(),d=new Float32Array(u.attributes.position.count);d.fill(1,o);for(let[e,t]of a)d.fill(-1,e,t);return u.setAttribute(`prism`,new _o(d,1)),[u,t.build()]}var _k=class{positions=[];rgba=[];index=[];point(e,t,n,r,i){this.positions.push(e,t,n);let a=new J(r);this.rgba.push(a.r,a.g,a.b,i)}arc(e,t=0,n=rk,r=72,i=!1){let a=e.length;for(let o=0;o<=r;o++){let s=o/r,c=t+s*(n-t),l=i?wO(s*tk)**.67:1,u=e.at(-1)[0];for(let t=0;t<a;t++){let[n,r,i,s]=e[t],d=u+(n-u)*l;if(this.point(wO(c)*d,r*l,-TO(c)*d,i,s*l),o&&t){let e=this.positions.length/3-1;this.index.push(e-a-1,e-a,e,e,e-1,e-a-1)}}}return this}diamond(e,t,n,r,i,a=1){let o=this.positions.length/3;for(let[o,s]of[[0,-r],[n,0],[0,r],[-n,0],[0,0]])this.point(wO(e)*(t+s)+TO(e)*o,.017,-TO(e)*(t+s)+wO(e)*o,s||o?i:dk,a);for(let e=0;e<4;e++)this.index.push(o+e,o+(e+1)%4,o+4);return this}build(){let e=new as;return e.setAttribute(`position`,new Y(this.positions,3)),e.setAttribute(`color`,new Y(this.rgba,4)),e.setIndex(this.index),e}};function vk(){let e=new _k;e.arc([[.72,.01,dk,0],[.956,.026,dk,.27],[.981,.047,dk,1],[1,.051,dk,.03]]),e.arc([[.928,.045,dk,.42],[.963,.52,dk,0]]);let t=new _k,n=new _k;for(let r=0;r<6;r++){let i=r*tk/3;e.diamond(i,.897,.028,.088,dk),t.arc([[.93,.061,dk,0],[.978,.095,dk,.96],[1,.144,dk,.26],[1.02,.68,dk,0]],i,i+.99,24),t.arc([[.985,.091,dk,.22],[.982,.113,dk,.84],[.95,.15,dk,0]],i+.05,i+.94,24),t.diamond(i,.67,.071,.321,dk,.75),r%2==0&&n.arc([[.29,-.29,dk,0],[.794,-.16,dk,.16],[.97,.07,dk,.93],[1,.14,dk,.22]],i,i+1.98,28,!0)}let r=new o6;r.shape(0xffdda2,[[-.65,.006],[-.49,.017],[.22,.017],[.261,.021]],7),r.shape(7756898,[[.19,.007],[.177,.081],[.48,0,0,0,0,dk]],4);for(let e of[-1,1])r.lock(0xffffdd,[[e*.035,-.352,0,.014],[e*.027,-.533,0,.066],[e*.087,-.626,0,.001]],[0,0,1],4);let i=new o6;i.shape(0xd0efff,[[-.72,0],[-.38,.039],[.07,.096],[.138,.071],[.311,0]],6);let a=new _k;for(let e=0;e<25;e++){let t=e*2.39996,n=.22+e%11*.63/11,r=n*wO(t),i=n*TO(t),o=.77+.59*TO(e*1.52);for(let e=0;e<5;e++){let n=a.positions.length/3;for(let n of[e,e+1]){let e=t+rk*n/5;a.point(r+.051*wO(e),0,i+.051*TO(e),3376589,.81)}a.point(r*1.15,o,i*1.15,e%2?dk:0xb7fcff,.9),a.index.push(n,n+1,n+2)}}let o=new _k;for(let e=0;e<6;e++){let t=e*2.39996;for(let n of[0,tk*.5])for(let r=0;r<15;r++){let i=r/14,a=(e?1-i:.11)*(.68+.18*wO(4.13*r+e)),s=a*wO(t)+.094*wO(r*3.8+e),c=a*TO(t)+.063*TO(r*4.4+e),l=.08+i*(e?2.61:4.18),u=o.positions.length/3;for(let e of[-.011,.011])o.point(s+e*wO(n),l,c+e*TO(n),dk,1-.53*i);r&&o.index.push(u-2,u-1,u,u-1,u,u+1)}}let s=new o6;for(let e=0;e<26;e++){let t=e*2.39996,n=wO(t),r=TO(t),i=.29+e%11*.59/11,a=.48+.63*(.5+.5*wO(e*3.42));s.lock(4418602,[[i*n,-.08,i*r,.052],[i*n*.86,.27*a,i*r*.86,.039],[i*n*.81,.57*a,i*r*.81,.021,.021,9226822],[i*n*.68,a,i*r*.68,.002,.002,0xfaffb5]],[r,0,-n],6)}return{halo:t.build(),edge:e.build(),blades:n.build(),arrow:r.build(),thorns:s.build(),lance:i.build(),shards:a.build(),lightning:o.build()}}function yk(){let e=new _k().arc([[0,0,1053996,.63],[.36,0,1513011,.52],[.52,0,725039,.31],[.74,0,1056830,0]],0,rk,32).build(),t=new _k().arc([[0,0,fk,.11],[1.68,0,fk,.23],[2.02,0,fk,.54],[2.04,0,0xff4540,.99],[2.1,0,0xff5d32,.93]]);for(let e=0;e<16;e++)t.diamond(rk*e/16,1.903,.047,.107,uk,.94);let n=new _k().arc([[.78,0,fk,0],[.977,0,fk,.55],[.985,0,0xffac50,1],[1,0,0xfff6bd,1]]).build(),r=new _k;r.arc([[1.27,0,ck,0],[1.91,.03,ck,.3],[2.27,.05,ok,.66],[2.44,.07,sk,.96],[2.51,.082,dk,1],[2.555,.085,uk,1],[2.64,.09,lk,0]],1.85,-2.13,70,!0),r.arc([[2.68,.04,lk,.02],[2.72,.055,uk,1],[2.754,.065,lk,.16]],1.66,-1.76,64,!0),r.arc([[1.75,-.011,ck,0],[1.91,.001,ok,.91],[1.95,.003,dk,.8]],2.12,-1.55,54,!0);let i=new _k().arc([[.28,0,ok,0],[.78,0,ok,.16],[.8,0,sk,.83],[.808,0,ok,0]]);i.arc([[.906,0,lk,.04],[.91,0,uk,.88],[.917,0,lk,.05]]),i.arc([[.96,0,ck,.1],[.983,0,ok,.58],[.99,0,dk,1],[1,0,ok,.1]]);for(let e=0;e<12;e++){let t=e*tk/6;i.diamond(t,.862,.023,.096,uk),i.diamond(t,.578,.036,e%3==0?.351:.22,ok,.54);for(let e=1;e<5;e++)i.diamond(t+e*tk/30,.86,.005,.018,sk)}let a=new _k().arc([[.47,.02,ck,0],[.82,.04,ck,.16],[.91,.08,ok,.74],[.959,.12,sk,.99],[.971,.13,dk,.96],[.979,.14,lk,.96],[1,.145,ck,0]]);a.arc([[.93,.07,ok,.9],[.97,1.4,ok,0]]);let o=new _k().arc([[.4,.03,lk,0],[.89,.05,uk,.6],[.95,.08,dk,.96],[1,.1,lk,.04]]).build(),s=new _k;for(let e=0;e<3;e++){let t=e*rk/3;s.arc([[.74,.2,ok,0],[.97,.04,ok,.83],[1,.02,sk,1],[1.07,0,ok,0]],t,t+1.94,24,!0)}return{...vk(),shadow:e,charge:n,danger:t.build(),blade:r.build(),emblem:i.build(),wave:a.build(),burst:o,dash:s.build()}}function bk(e){let t=new xl(new _p(1),new uc({toneMapped:!1}),512);t.frustumCulled=!1,t.instanceMatrix.setUsage(en),t.count=0,e.add(t);let n=[],r=new Ci,i=new K(0,1,0),a=new K;function o(e,t,r,i,a,o,s,c,l,u,d,f=0){n.length>=512&&n.shift(),n.push({x:e,y:t,z:r,vx:i,vy:a,vz:o,size:s,length:c,tint:new J(l),life:u,gravity:d,age:-f})}return{add:o,spray:function(e,t,n,r,i,a,s,c,l){for(let u=0;u<r;u++){let r=nk()*rk,d=(.23+.77*nk())*a;o(e,t,n,d*wO(r),a*(nk()-.12),d*TO(r),s*(.25+nk()*.8),l,i[u%i.length],c*(.52+nk()*.69),a*1.44)}},update:function(e){let o=0;for(let s=n.length-1;s>=0;s--){let c=n[s];if(c.age+=e,c.age>c.life){n[s]=n[n.length-1],n.pop();continue}if(c.age<0)continue;let{age:l,vx:u,vy:d,vz:f,gravity:p}=c,m=c.size*(1-(c.age/c.life)**2);r.position.set(c.x+l*u,c.y+l*(d-.5*p*l),c.z+l*f),r.quaternion.setFromUnitVectors(i,a.set(u,d-p*l,f).normalize()),r.scale.set(m,m*c.length,m),r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o++,c.tint)}t.count=o,o&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}}}function xk(e){let t=yk(),[n,r]=gk(),i={value:0},a=bk(e),o=new Map,s=[],c=[],l,u=0,d=e=>l&&(e.x-l.x)**2+(e.z-l.z)**2>3364;function f(e,{x:t,z:n,hp:r},i){let o=t===i.x&&n===i.z?i.yaw??0:Math.atan2(i.x-t,i.z-n),s=-wO(o),c=-TO(o),l=pk[e]?.height??.54,u=pk[e]?.skin??.55;for(let e=0;e<10;e++){let r=(e%2?1:-1)*(1+nk()*3),i=nk()*2.4;a.add(t-s*u,l,n-c*u,s*i+c*r,nk()*3.6-.95,c*i-s*r,.014+nk()*.011,5.2,e%3?uk:dk,.13+nk()*.09,10)}for(let e=0;e<5;e++){let r=nk()-.5;a.add(t+c*r,.045,n-s*r,s*1.3+c*r,1+nk()*.45,c*1.3-s*r,.028,1.5,e%2?9859662:0xb8a27b,.23,10,.04)}return{dx:s,dz:c,age:0,lethal:r===0}}function p(e,t,n=hk()){let r=new Sc(t,n);return e.add(r),r}function m(o){let s=new wi,c=o.kind||`slime`;e.add(s);let l=pk[c]??pk.slime,u=fS[c]?.radius??2.1,d,f,m,_;if(p8(c)){let e=h8(c);d=e.body,m=e.pose,_=e.staff,s.add(d)}else d=p(s,n,new im({vertexColors:!0,roughness:.225,metalness:.24,side:2})),d.material.onBeforeCompile=e=>function(e,t){e.uniforms.tide=t;let n=`varying vec3 vShell; varying float vPrism; uniform float tide;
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
    `)}(e,i),d.castShadow=!0,f=p(d,r,new uc({vertexColors:!0,toneMapped:!1})),f.position.y=.442;let b=p(s,t.shadow);b.position.y=.033;let x=p(s,t.danger);x.position.y=.044,x.scale.setScalar(u/2.1);let S=p(s,t.charge);S.position.y=.052;let C=_?p(s,t.lance):null;C&&C.material.color.setHex(5767063);let w=nk()*rk,T=0,E=0,D=0,O=0,k=w,A;return s.position.set(o.x,0,o.z),{kind:c,update:function(n,r,i){let{x:o,z:p,yaw:ee,hp:j,attack:M}=i;if(s.parent||(s.position.set(o,0,p),O=M,e.add(s)),A&&(A.age+=r,A.age>=.29||A.lethal!==(j===0))&&(A=null),s.visible=j>0||!!A,!s.visible){s.position.set(o,0,p),E=O=0,T=0;return}let N=Math.hypot(o-s.position.x,p-s.position.z),P=ik(N/(r*1.7+1e-4));T+=(P-T)*(1-Math.exp(-17*r)),i.frozen||(D+=l.step?EO(N,.36)*tk/(l.step*d.scale.x):r*(m?1.8+8*T:4.4+6*T),k+=r);let F=M/.52,I=wO(tk*ik((M-.31)/.42));E=ek(0,E-r),s.position.set(o,0,p);let te=A?.lethal?ak(A.age/.2):A?wO(tk*ak(A.age/.29)):0,L=A?.lethal?ik((A.age-.07)/.22)**2:0,R=.125*te*(l.weight??1)+.4*L;if(A?d.rotation.set(R*A.dz,ee,-R*A.dx,`XZY`):d.rotation.set(0,ee,0),d.material.emissive.setHex(E?0xffe4b0:M?0xff5729:m?0:14963),d.material.emissiveIntensity=E?E*6:M?.136:.18,i.frozen&&!E&&(d.material.emissive.setHex(2137087),d.material.emissiveIntensity=.53),m){let e=I*(l.leap??0),t=I*(l.reach??.35)-(A?0:E*.32);d.position.set(-wO(ee)*t,e,-TO(ee)*t),m(k,D+w,T,M),b.rotation.y=ee,b.scale.set(l.width??.85,1,l.length??1.62),b.material.opacity=c===`bird`?.48+.18*I:.92-e}else{let e=.5+.5*wO(w+D),t=1-.057*TO(w+D)+.08*T*(e-.5)-.33*ik(F*3)*(1-ik((F-.59)*2.8))+.13*I-E*.57,r=(.025+.266*T)*e**2+.415*I;d.position.set(-wO(ee)*I*.42,r,-TO(ee)*I*.42),d.scale.set(1.43-t*.43,t,1.43-t*.43),f.scale.y=.09+.91*ik(138*(1+wO(n*1.87+w))),f.material.color.setRGB(M?4:1,M?.15:1.14,M?.057:1.16),b.scale.setScalar(1+r*.25),b.material.opacity=1-.88*r}if(A){let e=(.11*te+.22*L)*(l.weight??1);d.position.x+=A.dx*e,d.position.z+=A.dz*e,d.position.y-=L*ek(1.25,l.height*2.46),b.material.opacity*=1-L}let z=i.tx??o,B=i.tz??p;if(x.position.set(z-o,.044,B-p),S.position.set(z-o,.052,B-p),x.visible=S.visible=j>0&&M>0&&M<.64,x.rotation.y=-M*1.6,x.material.opacity=EO(1,.62+F*.61)*ik((.64-M)*8.4),S.scale.setScalar(u*ik(F)),C&&(C.visible=j>0&&M>.235&&M<.52,C.visible)){let e=ik((M-.235)/.285),t=s.worldToLocal(_.getWorldPosition(C.position));v.set(z-o-t.x,.12-t.y,B-p-t.z),t.addScaledVector(v,e),t.y+=3.3*e*(1-e),v.y+=3.3*(1-2*e),C.quaternion.setFromUnitVectors(y,v.normalize()),C.scale.set(1.46,.91,1.46)}if(O<.52&&M>=.52){if(c===`titan`||c===`troll`||c===`druid`){let e=c===`druid`,n=e?0xbef786:sk;g(t.edge,z,B,.41,u,n),h(e?t.thorns:t.shards,z,.034,B,.79,(e,t)=>{e.scale.set(u,ak(t*4.4)*(1-t**3)*(c===`titan`?1.47:1),u),e.material.opacity=ik((1-t)*2)}),a.spray(z,.32,B,22,e?mk.heal:mk.ice,4.1,.059,.53,3.9)}else g(t.burst,z,B,.27,u,0xff4a27),a.spray(z,.32,B,8,[fk,lk],3.2,.044,.34,3.2)}O=M},hide(){s.parent&&(s.removeFromParent(),s.visible=!1,A=null,T=E=O=0)},hit(e){A=e,E=e?.12:.19},dispose(){s.removeFromParent(),d.skeleton?.dispose(),s.traverse(e=>e.material?.dispose())}}}function h(t,n,r,i,a,o,l=dk){s.length>=96&&c.push(s.shift().mesh);let u=c.pop()||p(e,t);return u.geometry=t,u.visible=!0,u.position.set(n,r,i),u.rotation.set(0,0,0,`YXZ`),u.scale.setScalar(1),u.material.opacity=1,u.material.color.setHex(l),s.push({mesh:u,duration:a,animate:o,time:0}),u}function g(e,t,n,r,i,a){h(e,t,.066,n,r,(e,t)=>{let n=i*(.08+.92*ak(t));e.scale.set(n,1-t,n),e.material.opacity=1-t*t},a)}function _(e,n){h(t.emblem,e,.072,n,.89,(e,t)=>{let n=.85+.15*ak(t*3);e.scale.set(6*n,1,6*n),e.rotation.y=.48*t,e.material.opacity=ik(t*8)*(1-ik((t-.45)*1.82))}),g(t.wave,e,n,.58,6),g(t.burst,e,n,.75,5.32),a.spray(e,.66,n,45,[sk,ok,uk],7,.052,.61,5);for(let t=0;t<72;t++){let r=t*rk/72,i=2.1+nk()*3.82;a.add(e+i*wO(r),.09,n+i*TO(r),wO(r)*.29,2+nk()*2,TO(r)*.29,nk()*.061+.023,2+t%4,t%3?ok:uk,.45+nk()*.35,4,i*.045)}}let v=new K,y=new K(0,1,0);function b(e,n,r,i,o,s=1.28,c=0){let[l,u]=mk[e],d=e===`bow`,f=i-n,p=o-r,m=.75-s,g=EO(.265,.094+Math.hypot(f,p)*.019),_=s>2?0:d?.49:.24;h(d?t.arrow:t.lance,n,s,r,g+c,(e,t)=>{let i=ik((t*(g+c)-c)/g);e.visible=i>0,e.visible&&(e.position.set(n+f*i,s+m*i+4*i*(1-i)*_,r+p*i),e.quaternion.setFromUnitVectors(y,v.set(f,m+4*(1-2*i)*_,p).normalize()),e.material.opacity=ik((1-i)*7))},d?dk:l);for(let e=0;e<12;e++){let t=e/12;a.add(n+f*t,s+m*t+4*t*(1-t)*_,r+p*t,.2*(nk()-.5),.14,.2*(nk()-.5),d?.018:.046,1.4,e%3?l:u,.15,2,c+g*t)}}function x({spec:e,kind:n,x:r,z:i,tx:o=r,tz:s=i,radius:c}){if(!Object.hasOwn(mk,e))return;if(n===`slash`){e!==`dagger`&&e!==`tank`&&b(e,r,i,o,s);return}let[l,u]=mk[e],d=c||dS[e].radius;if(g(t.edge,o,s,.66,d,l),g(t.edge,o,s,.49,d*.9,u),e===`heal`)h(t.halo,o,.101,s,1.22,(e,t)=>{let n=1.65+ak(t);e.rotation.y=t*3,e.scale.set(n,2.23+wO(t*tk*6)*.37,n),e.material.opacity=ik((1-t)*5)},l);else if(e===`ice`)h(t.shards,o,.032,s,1.23,(e,t)=>{e.scale.set(d,ak(t*3.4)*(1-t**6),d),e.material.opacity=ik(3-3*t)});else if(e===`storm`)h(t.lightning,o,.07,s,.42,(e,t)=>{e.rotation.y=Math.floor(t*4)*.72,e.scale.set(d,1,d),e.material.opacity=(.8+.2*TO(t*tk*6))*(1-t**3)},u);else if(e===`bow`)for(let t=0;t<10;t++){let n=t*2.39996,r=d*(.1+.8*t/10),i=o+r*wO(n),a=s+r*TO(n);b(e,i+.96,a+.94,i,a,4.45,.029*t)}else if(e===`dagger`)for(let e of[-1,1])h(t.blades,o,.84,s,.425,(t,n)=>{t.rotation.set(.11*e,e*n*3,.23*e);let r=d*(.4+.6*ak(n*2));t.scale.set(r,1,r),t.material.opacity=1-n*n},e>0?u:l);let f=e===`fire`,p=f?95:40;for(let e=0;e<p;e++){let t=e*2.39996,n=d*(.14+.8*nk()),r=wO(t),i=TO(t);a.add(o+r*n,.071,s+i*n,f?1.49*i:.07*r,(f?3.68:2.21)*(.57+.8*nk()),f?-1.49*r:.07*i,(f?.131:.054)*(.4+nk()),f?4.4:2.65,e%3?l:u,.46+nk()*.22,f?4.7:3,.24*n/d)}}let S=[],C=0;function w(n,r){if(!n.hp||!n.guard&&!n.frozen)return;let i=n.frozen,a=S[C]??(S[C]=p(e,t.halo));C++,a.visible=!0,a.geometry=i?t.shards:t.halo,a.position.set(n.x,.085,n.z),a.material.color.setHex(i?dk:mk.tank[0]),a.rotation.y=i?0:r*2,a.scale.set(.84,i?.66:2.3+.31*wO(r*5),.84)}return{update:function(e,t,n,r=[],f){l=f,u++,i.value=e,C=0;for(let t of r)d(t)||w(t,e);for(let r of n){let n=o.get(r.id),i=d(r);(n||!i)&&(n?.kind!==(r.kind||`slime`)&&(n?.dispose(),o.set(r.id,n=m(r))),n.frame=u,i?n.hide():(w(r,e),n.update(e,t,r)))}for(let e=C;e<S.length;e++)S[e].visible=!1;for(let[e,t]of o)t.frame!==u&&(t.dispose(),o.delete(e));for(let e=s.length-1;e>=0;e--){let n=s[e];n.time+=t,n.time>=n.duration?(n.mesh.visible=!1,c.push(n.mesh),s.splice(e,1)):n.animate(n.mesh,n.time/n.duration)}a.update(t)},event:function(e,n=[]){if(d(e))return;let{type:r,x:i,z:s,id:c,target:l}=e;if(r===`cast`&&x(e),r===`heal`&&(g(t.halo,i,s,.63,.81,mk.heal[0]),a.spray(i,.64,s,17,mk.heal,1.94,.047,.67,2.1)),(r===`nova`||r===`revive`)&&_(i,s),r===`damage`){let t=l===`mob`;if(t){let t=o.get(c),r=n.find(t=>t.id===e.source);if(r?.spec===`tank`){let n=f(t?.kind,e,r);t?.hit(n);return}t?.hit()}let r=t?pk[o.get(c)?.kind]?.height??.62:1;a.spray(i,r,s,17,t?[dk,uk,lk]:[fk,lk],4.4,.046,.29,4.1)}r===`kill`&&(g(t.burst,i,s,.43,1.48,sk),a.spray(i,.56,s,32,[ok,sk,ck,6002687],3.4,.117,.67,1.72),a.spray(i,.63,s,14,[lk,uk],2.46,.041,.78,2.61))},slash:function(e,n,r=0){h(t.blade,e,.96,n,.37,(e,t)=>{e.rotation.set(.066,r,.27,`YXZ`),e.rotateY(-.14-.83*ak(t));let n=.54+.51*ak(t);e.scale.set(n,1,n),e.material.opacity=EO(1,t*8)*(1-ik((t-.43)*1.75))});for(let t=0;t<16;t++){let i=1.7-r-3.73*t/16;a.add(e+2*wO(i),.75+nk()*.42,n-2*TO(i),-2.4*TO(i),nk()*1.6,-2.4*wO(i),.014+nk()*.024,3,t%3?uk:ok,.18+.14*nk(),3,t*.01)}},dodge:function(e,n,r=0){for(let i=0;i<2;i++)h(t.dash,e,.88,n,.32,(t,a)=>{let o=2.5*a+i*.56;t.position.set(e-wO(r)*o,.87,n-TO(r)*o),t.rotation.set(tk*.5,r,a*1.62+i*1.8),t.scale.setScalar(.53+.42*a+i*.13),t.material.opacity=1-a});for(let t=0;t<22;t++){let i=3*nk(),o=nk()-.5;a.add(e-i*wO(r)+o*TO(r),nk()*1.37+.09,n-i*TO(r)-o*wO(r),4*wO(r),.65,4*TO(r),.023,11,t%5?ok:uk,.27,1.2,i*.061)}}}}var{sin:Sk,cos:Ck,abs:wk,PI:Tk,max:Ek}=Math,eA=0xc19556,tA=8806460,nA=5255977,rA=3416859,iA=0xd6c5a1,aA=3428441,oA=function(){let e=19,t=()=>(e=1664525*e+0x3c6ef35f>>>0)/4294967296-.5,n=new Uint8Array(262144),r=Array.from({length:256},()=>t());for(let e=0;e<65536;e++){let i=e%256,a=e/256|0,o=196+34*t()+21*r[i]+16*r[a]+9*Sk(i*.123+a*.049)+25*Sk(i*Tk*.5)*Ck(a*Tk*.5)+8*Sk(.074*i)*Ck(.025*a);n.set([o,o,o,255],e*4)}let i=new ll(n,256,256);return i.generateMipmaps=!0,i.wrapS=i.wrapT=f,i.magFilter=v,i.minFilter=b,i.needsUpdate=!0,i}(),sA=new im({vertexColors:!0,roughness:.81,map:oA,bumpMap:oA,bumpScale:.045,side:2}),cA=class{pos=[];colors=[];uv=[];index=[];tone=new J;fabric(e,t,n){let r=this.pos.length/3;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){let[o,s,c,l,u=1]=n(a/e,i/t,a,i);if(this.pos.push(o,s,c),this.uv.push((o+.56*c)*4.3,(s-.47*c)*4.3),this.colors.push(...this.tone.setHex(l).multiplyScalar(u).toArray()),!a||!i)continue;let d=r+i*(e+1)+a;this.index.push(d-e-2,d-e-1,d,d-e-2,d,d-1)}}gather(e,t=()=>0,n=-Tk,r=Tk,i=0,a=36){this.fabric(a,e.length-1,(a,o,s,c)=>{let[l,u,d,f,p,m=0]=e[c],h=n+(r-n)*a,g=Sk(h*18+o*.55)+.36*Ck(h*36-o),_=i*g;return[m+Sk(h)*(u+_),l+t(h,o),f+Ck(h)*(d+_),p,1+.13*g*(i>0?1:.13)]})}stud(e,t,n,r,i,a,o){this.fabric(10,7,(s,c)=>{let l=s*2*Tk,u=(c-.5)*Tk;return[e+r*Sk(l)*Ck(u),t+i*Sk(u),n+a*Ck(l)*Ck(u),o,.8+.5*c]})}bind(e,t){let n=new as;n.setAttribute(`position`,new Y(this.pos,3)),n.setAttribute(`color`,new Y(this.colors,3)),n.setAttribute(`uv`,new Y(this.uv,2)),n.setIndex(this.index),n.computeVertexNormals();let r=new Sc(n,sA);r.castShadow=r.receiveShadow=!0,e.add(r),e.getObjectByName(t).attach(r)}};function lA(e,t){let n=new cA,r=t===3;if(r||t===0){let e=r?iA:0xbca17f,t=r?9064771:7424054,i=r?.52:.606,a=r?.89:.82;n.gather([[i,.25,.203,.048,e],[i+.008,.25,.203,.048,t],[i+.013,.25,.203,.048,e],[i+.026,.25,.203,.048,e],[i+.029,.25,.203,.048,t],[i+.034,.25,.203,.048,e],[.71,.223,.191,.044,e],[.81,.205,.175,.045,e],[.88,.19,.149,.035,e],[.932,.168,.119,.049,e],[.964,.145,.103,.05,e],[1.003,.128,.089,.05,e]],(e,t)=>(1-t)*(.018*Sk(2*e)+.026*e*e),-a,a,.0042,40),n.gather([[.946,.167,.122,.053,rA],[.958,.166,.122,.053,nA],[.966,.16,.12,.052,tA],[.973,.15,.116,.054,nA],[1.009,.135,.108,.06,nA],[1.015,.135,.108,.06,tA],[1.019,.135,.108,.06,nA],[1.026,.128,.104,.06,rA]],e=>.005*Ck(3*e)),n.stud(.027,.994,.166,.027,.021,.008,tA),n.stud(.027,.994,.172,.021,.016,.005,eA),n.stud(.027,.994,.176,.015,.011,.004,nA)}else{n.gather([[.975,.179,.144,.025,rA],[.984,.185,.148,.024,tA],[.989,.185,.148,.024,rA],[1.004,.184,.148,.025,nA],[1.031,.18,.146,.026,nA],[1.035,.179,.146,.026,tA],[1.042,.177,.144,.027,nA],[1.046,.165,.125,.025,rA]],e=>.019*Sk(e));for(let e=-4;e<=4;e++){let t=e*.25;n.stud(.185*Sk(t),1.012+.019*Sk(t),.026+.148*Ck(t),.005,.005,.005,eA)}for(let e of[-1,1])n.stud(.039*e,1.013,.175,.005,.029,.007,eA),n.stud(0,1.013+.026*e,.177,.04,.005,.006,eA);n.stud(.019,1.014,.18,.025,.005,.006,tA),n.gather([[.797,.058,.021,.126,rA,-.136],[.811,.078,.047,.126,nA,-.132],[.895,.084,.045,.127,nA,-.131],[.898,.086,.049,.127,tA,-.131],[.904,.087,.049,.127,rA,-.131],[.953,.079,.048,.128,6702130,-.127],[.968,.075,.025,.129,nA,-.123],[.979,.059,.017,.129,rA,-.122],[1.01,.04,.015,.114,nA,-.119]],(e,t)=>-.027*Ck(e)*(1-t)+.013*Sk(e),-Tk,Tk,4e-4,20),n.stud(-.126,.893,.177,.011,.011,.005,eA)}n.bind(e,`spine_01`)}function uA(e,t){let n=new cA;if(t===0||t===3){let e=t===0?3689800:6501418;n.gather([[1.233,.218,.156,.013,e],[1.238,.221,.159,.013,iA],[1.244,.221,.159,.013,e],[1.254,.22,.156,.013,e],[1.26,.219,.154,.013,iA],[1.264,.219,.154,.013,e],[1.293,.21,.143,.012,e],[1.333,.18,.116,.004,e],[1.353,.124,.092,.008,e],[1.358,.086,.085,.011,iA],[1.358,.074,.082,.012,e],[1.332,.06,.066,.012,e]],(e,t)=>-.094*(1-t)*Ek(Ck(e),0)**4+.007*Sk(e*2),-Tk,Tk,.0036,64),n.stud(0,1.207,.168,.022,.025,.009,eA),n.stud(0,1.207,.176,.014,.017,.006,t===0?9650998:aA)}else{let e=t===2,r=e?4147520:5322803,i=e?6772804:7359031;n.gather([[1.253,.282,.168,.018,rA],[1.255,.286,.174,.018,tA],[1.261,.286,.174,.018,eA],[1.265,.286,.174,.018,i],[1.285,.285,.173,.018,r],[1.293,.284,.172,.018,tA],[1.298,.284,.172,.018,eA],[1.304,.284,.172,.018,r],[1.371,.272,.162,.013,r],[1.432,.24,.143,.009,r],[1.471,.18,.119,.009,r],[1.485,.135,.105,.013,i],[1.483,.136,.1,.013,r],[1.502,.122,.096,.014,i],[1.511,.103,.093,.016,r],[1.512,.087,.082,.018,r],[1.479,.068,.072,.02,rA]],(e,t)=>-(1-t)*(.036*Ck(2*e)+.015*Sk(e)+.02*Ek(Ck(e),0)**8),-Tk,Tk,.005,72),n.stud(-.057,1.365,.178,.031,.031,.012,tA),n.stud(-.057,1.365,.184,.026,.026,.011,eA),n.stud(-.057,1.365,.19,.021,.021,.008,e?aA:7480867),n.stud(-.057,1.365,.196,.009,.009,.005,eA)}n.bind(e,`spine_03`)}function dA(e,t){let n=new cA;if(t===0){n.gather([[1.524,.092,.11,.041,6506799],[1.532,.093,.11,.041,4545067]],e=>.011*Sk(e*2)-.01*Ck(e));for(let e=0;e<20;e++){let t=2*Tk*e/20,r=.092*Sk(t),i=.041+.109*Ck(t),a=1.534+.011*Sk(t*2)-.01*Ck(t);if(n.stud(r*.955,a-.003,.041+(i-.041)*.946,.014,.007,.013,5465143),e%2&&wk(t-Tk)<2.1)continue;let o=[0xd19278,0xffebcf,0xbca9b6][e%3];for(let e=0;e<5;e++){let s=e*2*Tk/5+t,c=Sk(t),l=Ck(t);n.fabric(4,3,(e,t)=>{let n=s+(e-.5)*1.36,u=.001+.014*t,d=u*Ck(n),f=u*Sk(n),p=.003+.004*t+.002*Ck(e*Tk*2);return[r+c*p+l*d,a+f,i+l*p-c*d,o,.45+t*.73]})}n.stud(r+.007*Sk(t),a,i+.007*Ck(t),.005,.005,.005,0xbf8525)}}else if(t===1){let e=3681832;n.gather([[1.66,.078,.099,.048,e],[1.658,.163,.175,.05,rA],[1.66,.165,.18,.05,6508610],[1.662,.165,.178,.05,e],[1.659,.107,.123,.05,e],[1.66,.102,.121,.05,nA],[1.68,.099,.119,.05,6637111],[1.682,.099,.119,.05,tA],[1.684,.098,.116,.05,e],[1.743,.089,.109,.05,e],[1.758,.082,.098,.05,5587512],[1.762,.072,.093,.05,e],[1.749,.044,.064,.05,e],[1.749,0,0,.05,e]],(e,t)=>(1-t)*(.008*Sk(e)-.011*Ck(2*e)),-Tk,Tk,8e-4,48),n.stud(-.085,1.668,.126,.018,.014,.012,eA)}else if(t===3)n.gather([[1.532,.09,.109,.042,0xb9a88c],[1.542,.096,.114,.043,iA],[1.558,.096,.112,.043,0xc9b69a],[1.56,.098,.113,.043,0xf3e5c6],[1.58,.104,.111,.038,iA],[1.596,.094,.102,.032,iA],[1.608,.069,.081,.03,iA],[1.616,.032,.044,.028,iA],[1.617,0,0,.028,iA]],(e,t)=>(1-t)*(.012*Sk(2*e)+.018*Ck(e)),-Tk,Tk,.002);else return;n.bind(e,`head`)}var fA=[`female`,`dress`,`boots-f`,`braid01`],pA=[{outfit:fA,height:1.02,garment:8270140,hair:6565404,idle:`idle_look`,smile:.006,cheek:-.04,skin:1},{outfit:[`male`,`shirt`,`jeans`,`boots`,`short04`],height:1.02,garment:4347509,hair:0xb3ac9d,idle:`idle`,smile:.004,cheek:.125,skin:.95,beard:.48},{outfit:[`male`,`shirt`,`jeans`,`boots`,`short02`],height:1.06,garment:3294785,hair:3678998,idle:`idle_look`,smile:.001,cheek:-.015,skin:.82,beard:.53},{outfit:fA,height:.993,garment:4349032,hair:3875615,idle:`idle`,smile:.005,cheek:.06,skin:.9}];function mA(e,t){let n=t.outfit[0]===`female`?1.425:1.548,r=(e.geometry=e.geometry.clone()).attributes.position;for(let e=0;e<r.count;e++){let i=r.getX(e),a=r.getY(e),o=r.getZ(e),s=a-n;if(o<.05||Math.abs(s)>.06||Math.abs(i)>.09)continue;let c=Math.exp(-(((s+.007)/.033)**2+((o-.093)/.055)**2)),l=Math.exp(-(((Math.abs(i)-.024)/.014)**2+(s/.017)**2+((o-.14)/.032)**2));r.setXYZ(e,i*(1+c*t.cheek+l*.075),a+t.smile*l,o-l*.0017)}}function hA(e,t){let n=pA[t],r=[];return e.traverse(e=>{if(!e.isSkinnedMesh)return;let i=e.material;(i.name===`Cloth_shirt`||i.name===`Cloth_dress`)&&i.color.setHex(n.garment).multiplyScalar(1.84),i.name===`Cloth_jeans`&&i.color.setHex(t===1?2696746:4470058).multiplyScalar(1.78),i.name.startsWith(`Hair_`)&&i.color.setHex(n.hair).multiplyScalar(2.1),i.name===`Eyebrow`&&i.color.setHex(t===1?9865079:7622456),i.name===`Skin`&&(i.color.multiplyScalar(n.skin),i.userData.beard=n.beard??0,mA(e,n)),e.morphTargetDictionary?.blink!==void 0&&r.push(e)}),function(e,t){dA(e,t),lA(e,t),uA(e,t)}(e,t),r}function gA(e=0){let t=new wi,n=pA[e],r,i=[];return{root:t,update:function(t,n=0){if(!r)return;r.update(n*(.91+e*.037));let a=(t+e*2.2)%(3.55+e*.53),o=Math.max(0,1-Math.abs(a-2.92)*11);for(let e of i)e.morphTargetInfluences[e.morphTargetDictionary.blink]=o},ready:iO(n.outfit,(a,o)=>{i=hA(a,e),a.rotation.y=Math.PI,a.scale.setScalar(n.height),t.add(a),r=new a_(a);let s=o.find(e=>e.name===n.idle)??o[0],c=r.clipAction(s);c.time=s.duration*.23*e,c.play(),r.update(0)})}}var _A=[[0,-14,`worm`],[5,-18,`slime`],[-6,-21,`worm`],[10,-24,`wolf`],[-9,-27,`spider`]],vA=[[-39,-58],[-60,-84],[-60,-116],[-39,-142]],yA=[..._A,..._A.map(([e,t,n])=>{let r=a(`kas`,e,t);return[r.x,r.z,n]}),...vA.flatMap(([e,t])=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([n,r])=>[e+n*1.05,t+r*1.05,`bird`])),[-5,-62,`troll`],[13,-80,`troll`],[13,-120,`troll`],[-5,-138,`troll`],[6,-105,`titan`],[36,-58,`druid`],[60,-79,`druid`],[40,-91,`druid`],[40,-109,`druid`],[60,-121,`druid`],[36,-142,`druid`]],bA=(e,t,n,r=0)=>Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,xA={worm:`worms`,wolf:`wolves`,spider:`spiders`};function SA(e,n){if(r(n.z))e.z=bA(e.z,t+.5,-40.5),e.x=n.x<-24?bA(e.x,-77.5,-24.5):n.x>24?bA(e.x,24.5,77.5):bA(e.x,-23.5,23.5);else{let t=n.z<-100?`kas`:`el`,r=a(t,e.x,e.z),i=bA(r.z,-39.5,-10),o=l(i)-.5;Object.assign(e,a(t,bA(r.x,-o,o),i))}}function CA(e=()=>{}){let t=[],a=yA.map(([e,t,n],r)=>({id:`m`+r,x:e,z:t,kind:n,yaw:t<-100?0:Math.PI,hp:fS[n].hp,maxHp:fS[n].hp,attack:0})),s=new Map,c=a.map(({x:e,z:t})=>({home:{x:e,z:t},contributors:new Set,target:null,ready:0,respawn:0,frozen:0})),l=0;function d(t,r){if(!t.hp||t.frozen)return;Number.isFinite(r.x)&&(t.x=r.x),Number.isFinite(r.z)&&(t.z=r.z),u(t,t.race),!t.scouted&&pS(t,n)<4&&(t.scouted=!0,e({type:`scout`,id:t.id})),t.yaw=Number.isFinite(r.yaw)?r.yaw%(2*Math.PI):t.yaw,t.speed=bA(r.speed,0,20),t.attack=bA(r.attack,0,1);let i=bA(r.dodge,0,1),a=s.get(t);i>0&&!t.dodge&&l>=a.roll&&(a.invulnerable=l+.35,a.roll=l+.8),t.dodge=i}function f(t,n,r,i=0){let a=s.get(t);if(!t.hp||l<a.invulnerable||(n.race?!yS(t,n):!bS(t,n)))return;let o=Math.min(t.hp,Math.round(r*(t.guard?.35:1)));if(t.hp-=o,a.heal=l+5,t.hp)i&&!t.guard&&(t.frozen=!0,t.speed=0,a.frozen=l+i);else if(a.revive=l+3,t.speed=t.dodge=t.attack=0,t.guard=t.frozen=!1,a.guard=a.frozen=0,n.race){let r=Math.floor(t.gold/10);t.gold-=r,n.gold+=r,e({type:`duel`,id:t.id,source:n.id,gold:r})}e({type:`damage`,target:`player`,id:t.id,source:n.id,amount:o,x:t.x,z:t.z,hp:t.hp})}function p(n,r,i,a,o){i.contributors.add(n.id),o&&(i.frozen=l+o);let s=Math.min(r.hp,a);r.hp-=s;let{id:c,x:u,z:d,hp:f,kind:p}=r;if(e({type:`damage`,target:`mob`,id:c,source:n.id,amount:s,x:u,z:d,hp:f}),f)return;i.respawn=l+(fS[p].respawn??13),r.attack=0,i.target=null,i.taunt=null,i.frozen=0,delete r.tx,delete r.tz;let m=fS[p].gold;for(let e of t)i.contributors.has(e.id)&&(e.kills++,e.gold+=m,xA[p]&&e[xA[p]]++);e({type:`kill`,id:c,x:u,z:d,kind:p,gold:m,contributors:[...i.contributors]}),i.contributors.clear()}function m(e,n,r){let i=c[n],o=fS[e.kind];if(!e.hp){l>=i.respawn&&Object.assign(e,i.home,{hp:e.maxHp,yaw:i.home.z<-100?0:Math.PI,frozen:!1});return}if(e.frozen=l<i.frozen,e.frozen)return;if(e.attack>0){let n=e.attack;if(e.attack+=r/(o.duration??.85),n<.52&&e.attack>=.52){let n=o.ranged?{x:e.tx,z:e.tz}:e,r=o.radius??2.1;if(o.area)for(let i of t)!i.bot&&pS(n,i)<=r&&f(i,e,o.damage,o.freeze);else i.target&&pS(n,i.target)<=r&&f(i.target,e,o.damage)}e.attack>=1&&(e.attack=0,i.target=null,delete e.tx,delete e.tz);return}let s=null,u=o.ranged?11:o.boss?10:6.5;for(let n of t){if(!n.hp||n.bot||!bS(n,e)||pS(i.home,n)>=16)continue;let t=pS(e,n);if(n.id===i.taunt&&l<i.until){s=n;break}(t<u||!s&&t<=13&&i.contributors.has(n.id))&&(s=n,u=t)}let d=s||i.home,p=pS(e,d);if(!s&&p<.001)return;p>.01&&(e.yaw=Math.atan2(e.x-d.x,e.z-d.z));let m=o.range??1.55;if(s&&p<=m&&l>=i.ready){i.target=s,i.ready=l+(o.rate??1.9),e.attack=.001,o.ranged&&(e.tx=s.x,e.tz=s.z);return}let h=Math.min(r*o.speed,Math.max(0,p-(s?m*.74:0)));p>0&&(e.x+=(d.x-e.x)*h/p,e.z+=(d.z-e.z)*h/p);for(let t of a){let n=pS(e,t);if(!t.hp||n>=1.15||!n)continue;let i=(1.15-n)*Math.min(r*5,.5)/n;e.x+=(e.x-t.x)*i,e.z+=(e.z-t.z)*i}SA(e,i.home)}return{players:t,mobs:a,add:function(e,n,r={}){let i=mS(r),a=o(i.race),c=dS[i.spec].hp,l={id:e,name:n,...i,...a,maxHp:c,hp:c,...gS(r.save||{}),frozen:!1,guard:!1};if(s.set(l,{slash:0,nova:0,invulnerable:0,roll:0,heal:0,revive:0,frozen:0,guard:0}),d(l,r),pS(l,a)<.5){for(let e of[0,1.5,-1.5,3,-3])if(t.every(t=>pS(t,{x:e+a.x,z:l.z})>1)){l.x=e+a.x;break}}return t.push(l),l},remove:function(e){if(s.delete(e)){t.splice(t.indexOf(e),1);for(let t of c)t.contributors.delete(e.id),t.target===e&&(t.target=null)}},move:d,hit:function(n,o){if(!n.hp||n.frozen||o!==`slash`&&o!==`nova`)return!1;let u=s.get(n),d=dS[n.spec],m=o===`nova`;if(l+1e-6<u[o])return!1;let h=d.range>4,g=xS(n,t,a,d.range);if(h&&!g&&!(m&&n.spec===`heal`))return!1;let _=m&&(!h||n.spec===`heal`)?n:g||n,v=m?d.radius:d.range;if(u[o]=l+(m?d.cd:d.rate),(m||h)&&e({type:`cast`,id:n.id,spec:n.spec,kind:o,x:n.x,z:n.z,tx:_.x,tz:_.z,radius:v}),m&&n.spec===`heal`){for(let i of t){if(!i.hp||i.race!==n.race||r(n.z)!==r(i.z)||pS(n,i)>v||i.hp===i.maxHp)continue;let t=Math.min(d.power,i.maxHp-i.hp);i.hp+=t,e({type:`heal`,id:i.id,source:n.id,amount:t,x:i.x,z:i.z}),c.forEach((e,t)=>{e.contributors.has(i.id)&&bS(n,a[t])&&pS(n,a[t])<=15&&e.contributors.add(n.id)})}return!0}if(m&&n.spec===`tank`&&(u.guard=l+3,n.guard=!0),m&&n.spec===`dagger`&&(u.invulnerable=l+.55),!i(n.z))return!0;let y=m?n.spec===`ice`?1.6:n.spec===`storm`?.65:0:0,b=m?d.power:d.damage,x=e=>e.hp&&(m?pS(e,_)<=v:e===g);for(let e of t)e.race!==n.race&&x(e)&&f(e,n,b,y);return a.forEach((e,t)=>{if(!x(e)||!bS(n,e))return;let r=c[t];m&&n.spec===`tank`&&(r.taunt=n.id,r.until=l+3),p(n,e,r,b,y)}),!0},claim:function(t,n){if(!Number.isInteger(n)||n<0||n>=4||!t.hp)return!1;let r=vS(t)[n];return r.done||!r.ready||pS(t,r)>2.65?!1:(t.claims|=1<<n,t.gold+=r.reward,e({type:`reward`,id:t.id,i:n,amount:r.reward}),!0)},tick:function(n){l+=n;for(let n of t){let t=s.get(n);!n.hp&&l>=t.revive?(Object.assign(n,o(n.race),{hp:n.maxHp}),Object.assign(t,{slash:0,nova:0,roll:0,invulnerable:0}),e({type:`revive`,id:n.id,x:n.x,z:n.z})):n.hp&&n.hp<n.maxHp&&l>=t.heal&&(n.hp=Math.min(n.maxHp,n.hp+4),t.heal=l+.5),n.guard=l<t.guard,n.frozen=l<t.frozen}a.forEach((e,t)=>m(e,t,n))},checkpoint:function(){return{now:l,players:t,mobs:a,timers:t.map(e=>s.get(e)),ai:c.map(e=>({...e,contributors:[...e.contributors],target:e.target?.id}))}},restore:function(e){l=e.now,t.splice(0,t.length,...e.players),a.splice(0,a.length,...e.mobs),s.clear(),t.forEach((t,n)=>s.set(t,e.timers[n])),e.ai.forEach((e,n)=>Object.assign(c[n],e,{contributors:new Set(e.contributors),target:t.find(t=>t.id===e.target)??null}))}}}var wA=`https://windbell-world-cs1086.turfyalpaca256.chatgpt.site/world`;function TA(e,t,n,r){let a=!1,o,s,c=0,l=0,d=0,f=!1,p,m,h,g=new Map,_=new Map,v=[],y=0,b=0,x=``,S=new AbortController,C=new Map,w={...e};delete w.name,delete w.type;let T=e=>fetch(wA,{method:`POST`,body:JSON.stringify({type:`leave`,token:e}),credentials:`omit`,keepalive:!0}).catch(()=>{});function E(e){try{h=new WebSocket(`wss://itty.ws/c/windbell-`+e+`?announce=true`),h.onmessage=e=>{if(a||typeof e.data!=`string`||e.data.length>600)return;let t;try{t=JSON.parse(e.data)}catch{return}if(t?.type===`join`&&t.self){s=t.uid;return}let r=g.get(t?.uid),i=t?.message;if(!r||!Array.isArray(i)||i.length!==6||!i.every(Number.isFinite))return;let[o,c,l,d,f,p]=i;if(!C.has(r)||Math.abs(l)>6.29||d<0||d>20||f<0||f>1||p<0||p>1)return;let m=u({x:o,z:c,yaw:l,speed:d,attack:f,dodge:p},C.get(r));_.set(r,{time:performance.now(),pose:m}),n(r,m)},h.onclose=()=>{s=void 0,_.clear()}}catch{}}function D(e){if(!s||h?.readyState!==1||h.bufferedAmount>2048||g.size<2)return;let t=performance.now();if(t-b<60)return;let n=JSON.stringify([e.x,e.z,e.yaw%(Math.PI*2),e.speed,e.attack,e.dodge].map(e=>Math.round(e*1e3)/1e3));x===n&&t-b<650||(h.send(n),x=n,b=t)}function O(e){a||f||(clearTimeout(m),m=setTimeout(k,e))}async function k(){if(f||a)return;f=!0;let n=performance.now();p??=o?{...w,type:`step`,uid:s,token:o,ack:c,seq:++l,actions:v.slice(0,3)}:e;let u=120;try{let e=await fetch(wA,{method:`POST`,credentials:`omit`,body:JSON.stringify(p),signal:S.signal});if(!e.ok){if([400,401,403,426,429].includes(e.status))return r();throw Error(`Retry world sync`)}let s=await e.json();if(a){s.token&&T(s.token);return}s.token&&(o=s.token,E(s.channel)),y=0,c=s.serial,p.actions&&v.splice(0,p.actions.length),p=null,g=new Map(s.roster.filter(([e])=>e));for(let[e,t]of _){let n=s.players.find(t=>t.id===e);!n?.hp||C.get(e)!==n.race||performance.now()-t.time>850?_.delete(e):Object.assign(n,t.pose)}C.clear();for(let e of s.players)C.set(e.id,e.race);t(s);let l=!i(w.z)&&!w.speed&&!v.length?s.players.length===1?850:390:155;u=Math.max(12,l-(performance.now()-n))}catch{if(!a&&++y>5)return r();u=80+Math.random()*130}finally{f=!1,O(u)}}function A(){a||(a=!0,clearTimeout(m),S.abort(),h?.close(),o&&T(o),window.removeEventListener(`pagehide`,A))}return window.addEventListener(`pagehide`,A),k(),{close:A,position(e){a||(e.speed&&!w.speed&&O(10),w=e,D(e))},hit(e){return a||v.length>=3?!1:(v.push({kind:e,n:++d}),O(0),!0)}}}var EA=({x:e,z:t,yaw:n,attack:r,dodge:i,speed:a})=>({x:e,z:t,yaw:n,attack:r,dodge:i,speed:a});function ej(e=0){let t={online:!1,connecting:!1,tick:function(e,r){if(t.connecting)return;if(!t.online){n.move(i,r),e>0&&a?.(e),n.tick(e);return}if(performance.now()-d>1e4)return v(!0);s.hp&&!s.frozen&&Object.assign(s,EA(r)),f-=e,l?l.position(EA(s)):f<=0&&c.readyState===WebSocket.OPEN&&(c.send(JSON.stringify({type:`move`,...EA(s)})),f=.05);let o=1-Math.exp(-(l?10:22)*e);for(let[e,t]of p){e.x+=(t.x-e.x)*o,e.z+=(t.z-e.z)*o;let n=t.yaw-e.yaw;e.yaw+=Math.atan2(Math.sin(n),Math.cos(n))*o}},hit:m,claim:function(e){return m(`quest`+e)},connect:_,disconnect:v,changeRace:function(e){if(t.connecting||!s.hp||e===s.race||e!==`el`&&e!==`kas`)return!1;let{online:r}=t,o=s.name;r&&v(!1,!0);let{id:c,name:l,hp:u}=i,d={...mS(i),race:e,save:gS(i)};return n.remove(i),i=n.add(c,l,d),i.hp=u,s=i,a&&=(n.remove(n.players.find(e=>e.bot)),tj(n,i)),r&&_(o),!0},onEvent(){}},n=CA(e=>t.onEvent(e)),r=typeof e==`number`?{kills:e}:e,i=n.add(`solo`,r.name||`旅人`,{...mS(r),save:gS(r)}),a=typeof e==`object`?tj(n,i):null,s=i,c,l,u,d,f=0,p=new Map;Object.assign(t,{id:i.id,players:n.players,mobs:n.mobs});function m(e){return t.connecting||!s.hp?!1:t.online?l?l.hit(e):c.readyState===WebSocket.OPEN&&(c.send(JSON.stringify({type:`hit`,kind:e,...EA(s)})),!0):e.startsWith(`quest`)?n.claim(i,Number(e.slice(5))):n.hit(i,e)}function h(e,n){return n.map(n=>{let r=e.find(e=>e.id===n.id);if(!n.hp||!r?.hp||n.id===t.id||Math.hypot(n.x-r.x,n.z-r.z)>4)return n;let i={...n,x:r.x,z:r.z,yaw:r.yaw};return p.set(i,n),i})}function g(e){d=performance.now();let n=t.connecting;if(n){if(clearTimeout(u),!e.players.some(t=>t.id===e.id&&t.race===i.race))return v(!0);t.id=e.id,t.connecting=!1,t.online=!0}p.clear(),t.mobs=n?e.mobs:h(t.mobs,e.mobs),t.players=h(t.players,e.players);let r=t.players.find(e=>e.id===t.id),a=e.events.some(e=>e.type===`revive`&&e.id===t.id);!n&&r.hp&&s.hp&&!r.frozen&&!s.frozen&&!a&&Object.assign(r,EA(s)),s=r,n&&t.onEvent({type:`connected`,x:s.x,z:s.z});for(let n of e.events)t.onEvent(n)}function _(e){if(c||l||!i.hp)return;let n={type:`join`,version:3,name:e,...EA(i),...mS(i),save:gS(i)};t.connecting=!0;try{{let e=TA(n,t=>{l===e&&g(t)},(n,r)=>{if(l!==e)return;let i=t.players.find(e=>e.id===n&&e.id!==t.id);if(!i?.hp)return;let{speed:a,attack:o,dodge:s}=r;Object.assign(i,{speed:a,attack:o,dodge:s}),p.set(i,r)},()=>{l===e&&v(!0)});l=e,u=setTimeout(()=>v(!0),12e3)}}catch{v(!0)}}function v(e=!1,r=!1){if(!t.online&&!t.connecting)return;clearTimeout(u);let a=c;c=null,l?.close(),l=null,a?.close(),p.clear();let d=t.online&&!s.hp;t.online&&(Object.assign(i,gS(s),d?o(i.race):EA(s),{hp:s.hp||i.maxHp}),s=i),Object.assign(t,{id:i.id,players:n.players,mobs:n.mobs,online:!1,connecting:!1}),d&&t.onEvent({type:`revive`,id:i.id,x:i.x,z:i.z}),r||t.onEvent({type:e===!0?`error`:`disconnected`})}return t}function tj(e,t){let i=t.race===`el`,a=e.add(`scout`,i?`斥候・札克`:`斥候・里昂`,{x:-7,z:n.z+(i?-4:4),race:i?`kas`:`el`,job:`warrior`,spec:`tank`});a.bot=!0;let o=0,s=0,c=0;return i=>{if(o+=i,!a.hp||a.frozen)return;let l=r(a.z)&&t.hp&&r(t.z)&&pS(t,a)<10,u=l?t:r(a.z)?{x:-6+Math.sin(o*.24)*4,z:n.z+Math.cos(o*.12)*12}:n,d=pS(u,a),f=d>(l?2:1)?l?3.6:2.6:0,p=Math.atan2(a.x-u.x,a.z-u.z),m=l&&d<2.4;c-=i,m?c<=0&&(s+=i):s=0,e.move(a,{x:a.x-Math.sin(p)*f*i,z:a.z-Math.cos(p)*f*i,yaw:p,speed:f,attack:s/.5}),s>.37&&(e.hit(a,`slash`),s=0,c=1.6)}}var{cos:nj,sin:rj,min:ij,max:aj,random:oj}=Math,sj=(e,t)=>e+(t-e)*oj(),cj=a(`el`,-4.6,3.7),lj=a(`kas`,-4.83,3.75),uj={el:[[270,.071],[2380,.033],[810,.023]],kas:[[190,.095],[1320,.036],[405,.044]],meadow:[[335,.087],[1860,.038],[705,.031]],heath:[[230,.104],[1020,.044],[480,.045]],desert:[[158,.111],[3400,.019],[641,.061]],ice:[[117,.121],[1540,.047],[391,.102]],jungle:[[370,.105],[2820,.029],[950,.042]]};function dj(e,t,n,r){let a=e.createBuffer(1,e.sampleRate*4,e.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=sj(-1,1);let s,c,l=1,u=0,d=0,f=0,p=0,m=[],h=new Set,g=new Map,_=new Map,v=e.createGain();v.gain.value=.34,r&&v.connect(r);function y(e,t=23){if(!e)return{pan:0,gain:1};if(!s)return null;let n=e.x-s.x,r=e.z-s.z,i=Math.hypot(n,r);if(!Number.isFinite(i)||i>=t)return null;let a=s.cameraYaw??s.yaw??0;return{pan:.86*(n*nj(a)-r*rj(a))/aj(2,i),gain:(1-(i/t)**2)**2/(1+.095*aj(0,i-2))}}function b(i,o,s,c,l,u=!1,d=23){let f=e.currentTime;if(f-(_.get(i)??-10)<o)return;let p=typeof s==`number`?{pan:s,gain:1}:y(s,d);if(!p||p.gain<.012||h.size>=(u?9:s&&typeof s==`object`?13:18))return;_.set(i,f);let m=e.createGain(),g=e.createStereoPanner(),b=sj(.951,1.045),x=new Set;m.gain.value=c*p.gain*sj(.9,1),g.pan.value=p.pan,m.connect(g).connect(u?n:t),r&&g.connect(v);function S(){let t=e.currentTime;m.gain.setTargetAtTime(0,t,.006);for(let e of x)e.stop(t+.035)}h.add(S);function C(t,n,r,i,a,o,s=0){let c=f+r,l=c+i,u=e.createGain();u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(a,c+o),s&&u.gain.linearRampToValueAtTime(a*.81,c+o+s),u.gain.exponentialRampToValueAtTime(4e-5,l),n.connect(u).connect(m),x.add(t),t.onended=()=>{x.delete(t),t.disconnect(),t!==n&&n.disconnect(),u.disconnect(),x.size||(m.disconnect(),g.disconnect(),h.delete(S))},t.buffer?t.start(c,sj(0,1.25)):t.start(c),t.stop(l+.005)}function w(t,n,r,i,a,o=.004,s=`sine`,c=0){let l=e.createOscillator();l.type=s,l.frequency.setValueAtTime(n*b,f+t),l.frequency.exponentialRampToValueAtTime(r*b,f+t+i*.68),C(l,l,t,i,a,o,c)}function T(t,n,r,i,o,s=.008,c=.94,l=0){let u=e.createBufferSource(),d=e.createBiquadFilter();u.buffer=a,d.type=`bandpass`,d.Q.value=c,d.frequency.setValueAtTime(n*b,f+t),d.frequency.exponentialRampToValueAtTime(r*b,f+t+i*.76),u.connect(d),C(u,d,t,i,o,s,l)}l({tone:w,air:T,bell:function(e,t,n,r=.65){w(e,t,t*.997,r,n),w(e,t*2.69,t*2.68,r*.62,n*.27),w(e,t*4.14,t*4.11,r*.32,n*.11)},thud:function(e,t,n,r=.32){w(e,t,t*.31,r,n,.006,`triangle`),T(e,930,126,.21,n*2.1,.003)},grit:function(e,t,n,r,i){for(let a=0;a<t;a++){let t=n*sj(.62,1.38);T(e+a*i*sj(.72,1),t,t*.51,sj(.049,.119),r*sj(.54,1),.002,1.43)}},growl:function(t,n,r,i){for(let a of[1,1.037]){let o=e.createOscillator(),s=e.createBiquadFilter();o.type=`sawtooth`;let c=f+t;o.frequency.setValueAtTime(n*a*b,c);for(let e=1;e<=12;e++)o.frequency.linearRampToValueAtTime(n*a*b*(1.09+.24*rj(e*.44)-e*.033+sj(-.07,.07)),c+i*e/12);s.type=`bandpass`,s.Q.value=2.9,s.frequency.setValueAtTime(n*6.4*a,c),s.frequency.exponentialRampToValueAtTime(n*2.6,c+i),o.connect(s),C(o,s,t,i,r,.054,i*.29)}T(t,1130,240,i,r,.075,1.21,i*.22)}})}function x(e,t,n){let{tone:r,air:i,bell:a,thud:o,grit:s}=n;e===`sword`?(i(0,387,4700,.22,.43,.069,.82,.022),r(.014,192,58,.22,.112,.051,`triangle`),a(.065,1307,.019,.34)):t===`bow`?(r(0,249,149,.29,.103,.002,`triangle`),r(.004,532,325,.125,.048),i(.025,3370,744,.31,.26,.028)):t===`dagger`||t===`tank`?(i(0,1110,6570,.19,.32,.035,.72,.018),r(.029,1376,310,.15,.037,.022),i(.063,3910,1120,.15,.21)):t===`fire`?(i(0,653,209,.43,.54,.029,.63,.057),o(.025,164,.103,.32),s(.034,4,2820,.104,.026)):t===`storm`?(s(0,5,4820,.179,.016),r(.01,733,119,.19,.063,.003,`triangle`),i(.042,1830,273,.36,.24)):t===`ice`||t===`heal`?(a(0,t===`ice`?1244:587,.044,.52),r(.023,t===`ice`?686:439,t===`ice`?245:882,.3,.07,.028),i(0,669,2950,.37,.28,.05)):i(0,680,5200,.24,.35,.05)}function S(e,{tone:t,air:n,bell:r,thud:i,grit:a}){switch(e){case`fire`:n(0,730,3650,.27,.39,.043,.74,.041),i(.051,148,.229,.79),n(.056,1200,85,1.52,.66,.015,.66,.14),n(.153,255,90,1.25,.64,.081,.82,.17),a(.083,8,3460,.174,.098);break;case`ice`:n(0,399,3370,.54,.28,.083,1.21,.09),a(.084,5,5820,.156,.041);for(let e=0;e<5;e++){let n=[776,1560,1164,2095,3148][e];t(e*.039,n*1.046,n,.96,.061-e*.007,.003)}i(.11,169,.13,.47);break;case`storm`:for(let e of[0,.071,.178])n(e,6170,130,.24,.38,.003,.7,.015),t(e,1420,71,.147,.102,.003,`triangle`);n(.19,355,81,1.46,.72,.05,.87,.21),i(.22,103,.174,.95);break;case`bow`:t(0,287,103,.31,.116,.002,`triangle`);for(let e=0;e<5;e++){let t=e*.059;n(t,sj(3800,6100),553,.28,.19,.022,1.95,.021),i(t+.154,sj(173,278),.091,.186)}break;case`dagger`:for(let e of[0,.088,.207])n(e,610,7250,.24,.296,.047,.86,.017),r(e+.041,sj(1490,2290),.027,.36);i(.148,209,.142,.24);break;case`heal`:n(0,438,2430,1.52,.18,.27,1.23,.19);for(let[e,n]of[392,588,784,988,1176].entries())t(e*.078,n*.992,n,1.52,.071-e*.009,.11),t(e*.078+.009,n*2.004,n*2,.81,.028-e*.004,.067);break;default:i(0,141,.254,.87),n(.017,743,105,.81,.58,.024,.72,.083),r(.005,393,.097,1.21),r(.026,697,.054,.85),a(.071,4,1510,.153,.057)}}function C(e){l=-l,b(`step`,.104,.117*l,sj(.87,1.04),({thud:t,air:n,tone:r,grit:i})=>{let a=e===`el`,o=e===`ice`,s=e===`desert`;t(0,a?178:o?132:111,a?.079:s?.044:.058,.127),a?(r(.019,481,215,.085,.029,.002,`triangle`),n(.042,1267,398,.113,.138,.005)):e===`kas`?(r(.012,259,142,.131,.033,.003,`triangle`),i(.03,3,1480,.093,.021)):o||s?(n(.009,o?3550:1890,587,.287,.165,.032,1.23,.039),i(.014,3,o?4140:2120,.094,.036)):(n(.01,1950,720,.25,.148,.031,.91,.021),i(.023,3,e===`jungle`?3370:1530,.078,.041))})}function w(e,t,{air:n,tone:r,grit:i,growl:a,bell:o,thud:s}){let c=t===`strike`,l=t===`end`;if(t===`call`){if(e===`wolf`)r(0,318,572,.73,.057,.14,`triangle`,.22),r(.362,539,372,1.17,.064,.148,`triangle`,.18),n(.1,771,510,1.31,.072,.17,3.2,.17);else if(e===`bird`){for(let e=0;e<3;e++)n(e*.168,521,1270,.22,.193,.055,.73,.033);r(.121,1110,1541,.205,.047,.041,`sine`,.031),r(.312,1518,968,.263,.037,.026,`sine`,.048)}else e===`druid`?(n(0,1270,479,.923,.154,.171,1.96,.163),o(.095,1153,.026,1.2)):e===`troll`||e===`titan`?(a(0,e===`titan`?54:83,.134,.573),n(.27,210,530,.53,.24,.091)):i(0,4,e===`spider`?2380:1126,.128,.067)}else switch(e){case`titan`:case`troll`:{let t=e===`titan`;if(c){s(0,t?107:142,t?.27:.19,t?1.16:.64),n(.024,531,72,.94,.616,.023,.68,.117),i(.012,6,2820,.197,.055);for(let e=0;e<3;e++)o(.063*e,sj(1280,2040),.022,.62)}else a(0,t?64:91,t?.267:.204,t?1.07:.74),t&&n(0,167,424,.963,.36,.19,.67,.19),l&&s(.439,94,.194,.82);break}case`bird`:n(0,c?2280:435,1334,.228,.22,.039),c?i(.014,3,2510,.157,.039):(r(0,1597,2435,.14,.039,.025,`triangle`,.026),r(.075,2270,l?537:1355,.37,.053,.032,`triangle`,.063),n(.037,3410,1190,.39,.125,.047,4.6,.079));break;case`druid`:c?(i(0,6,1991,.21,.05),n(0,435,2330,.69,.306,.049,.74,.062),s(.037,224,.123,.35)):(n(0,381,1760,.925,.26,.179,1.65,.127),r(.012,265,l?82:531,.91,.062,.164,`triangle`,.138),o(.073,881,.031,.94),o(.192,1327,.032,.63));break;case`wolf`:c?(n(0,2360,403,.22,.34),s(.024,211,.087,.14)):a(0,142,.211,l?.63:.415);break;case`slime`:for(let e=0;e<3;e++){let t=sj(205,416);r(e*.056,c?t*2:t,c?t*.46:t*2.8,.16,.073,.012)}n(0,2022,265,.25,.127);break;case`spider`:n(0,c?3620:1830,c?340:4570,.375,.191,.035,1.65,.043),i(.018,5,3830,.134,.039);break;default:i(0,3,1066,.224,.05),n(.011,950,202,.26,.25),r(.024,c?318:125,c?86:285,.203,.052,.015,`triangle`)}}function T(){for(let t of[-.68,.74,-.22,0]){let r=e.createBufferSource(),i=e.createBiquadFilter(),o=e.createGain(),s=e.createStereoPanner();r.buffer=a,r.loop=!0,r.playbackRate.value=sj(.871,1.13),i.type=`bandpass`,i.Q.value=m.length===2?4.25:.86,o.gain.value=0,s.pan.value=t,r.connect(i).connect(o).connect(s).connect(n),r.onended=()=>{r.disconnect(),i.disconnect(),o.disconnect(),s.disconnect()},r.start(e.currentTime,sj(0,3)),m.push({src:r,filter:i,gain:o,stereo:s})}}function E(e,t){m.length||T();let n=uj[t]??uj.meadow;for(let t=0;t<3;t++){let[r,i]=n[t],{filter:a,gain:o}=m[t],s=rj(e*(.41+.173*t)+t*2)+.53*nj(e*.27+1.9*t);a.frequency.setTargetAtTime(r*(1+.166*s),e,.54),o.gain.setTargetAtTime(i*(1+.187*s),e,.47)}let r=t===`el`?cj:t===`kas`?lj:null,i=r&&y(r,14),{filter:a,gain:o,stereo:s}=m[3],c=t===`el`;o.gain.setTargetAtTime(i?i.gain*(c?.085:.115):0,e,.21),i&&(s.pan.setTargetAtTime(i.pan,e,.12),a.frequency.setTargetAtTime((c?2380:527)*sj(.86,1.14),e,.3),e>=p&&(p=e+sj(.41,1.72),b(`landmark`,.36,r,.62,({tone:e,grit:t})=>{if(c){let t=sj(478,1263);e(0,t,1.82*t,.093,.031,.009),e(.096,t*.69,1.32*t,.128,.019,.008)}else t(0,4,2780,.112,.073)},!0,14)))}function D(e){b(`nature`,1.25,sj(-.82,.82),.55,({tone:t,air:n,grit:r})=>{if(e===`desert`)n(0,766,3027,1.51,.118,.353,1.33,.205),r(.329,6,2781,.046,.094);else if(e===`ice`)n(0,192,113,1.73,.182,.216,.89,.127),r(.14,3,1104,.082,.082),t(.066,587,352,1.32,.019,.178,`sine`,.128);else if(e===`kas`||e===`heath`){n(0,352,728,1.35,.139,.34,1.64,.14);for(let e=0;e<2;e++)n(.17+e*.31,1480,786,.33,.097,.062,6.1,.073)}else if(e===`jungle`&&oj()<.47){let e=sj(2970,3940);for(let n=0;n<7;n++)t(n*.089,e,e*1.045,.074,.014,.012,`sine`,.011)}else{let n=e===`jungle`?sj(714,1241):sj(1360,2060);t(0,n*.85,n*1.37,.229,.023,.032,`sine`,.059),t(.163,n*1.34,n*.96,.21,.019,.022,`sine`,.048),oj()>.33&&t(.401,n*.97,n*1.21,.157,.017,.029,`sine`,.032)}},!0)}return{update:function(t,n,r,a,o){let l=e.currentTime;if(s=t,i(t.z)&&(a===`el`&&(a=`meadow`),a===`kas`&&(a=`heath`)),a!==c&&(u=0,f=l+sj(1.7,4.3),d=l+sj(.7,2.48),c=a),l>=u&&(E(l,a),u=l+.182),l>=d&&(D(a),d=l+(a===`jungle`?sj(2.5,6):sj(5,12))),r<=0)return;o&&C(a);let p,m=400;for(let e of n){let n=(e.x-t.x)**2+(e.z-t.z)**2;if(!e.hp||n>1024){g.delete(e.id);continue}let r=g.get(e.id)??0,i=e.attack||0;if(!i&&!e.frozen&&n<m&&(p=e,m=n),i>0&&(r===0||i<r)&&i<.52&&b(`warn-`+e.kind,.185,e,.96,t=>w(e.kind,`warn`,t),!1,31),r<.52&&i>=.52){let t=Number.isFinite(e.tx)?{x:e.tx,z:e.tz}:e;b(`strike-`+e.kind,.126,t,.89,t=>w(e.kind,`strike`,t),!1,28)}g.set(e.id,i)}if(l>=f&&p){f=l+sj(6,13);let{kind:e}=p;b(`call`,4,p,.42,t=>w(e,`call`,t),!0,27)}},play:function(e,t){if(e===`nova`||e===`slash`||e===`sword`)b(e,.097,0,1,n=>e===`nova`?S(t,n):x(e,t,n));else if(e===`click`)b(e,.044,0,.86,({bell:e,air:t})=>{e(0,895,.052,.162),t(0,2680,1120,.069,.112,.002)});else if(e===`hit`||e===`hurt`){let t=e===`hurt`;b(e,.088,0,1,({thud:e,grit:n,air:r})=>{e(0,t?141:197,t?.206:.16,t?.51:.28),r(.008,t?622:1940,134,.33,.38,.005,.81,.019),t||n(.005,2,2920,.147,.032)})}else if(e===`dodge`)b(e,.144,l*.2,1,({air:e,grit:t})=>{e(0,2480,188,.45,.287,.059,.63,.081),t(.13,3,1260,.105,.06)});else if(e===`kill`||e===`quest`){let t=e===`quest`;b(e,.195,0,1,({bell:e})=>{(t?[392,587,784,988,1175]:[1134,1511]).forEach((n,r)=>e(.035+r*(t?.114:.071),n,t?.063:.036,t?.996:.48))})}},event:function(e,t=[],n){if(e.type===`cast`&&e.id!==n){let t=e.kind===`nova`&&Number.isFinite(e.tx)?{x:e.tx,z:e.tz}:e;b(`remote-`+e.kind,.106,t,.64,t=>{e.kind===`nova`?S(e.spec,t):x(e.kind,e.spec,t)})}else if(e.type===`damage`&&e.id!==n&&e.source!==n){let n=t.find(t=>t.id===e.source);n&&b(`remote-hit`,.094,e,.57,({thud:e,air:t})=>{e(0,176,.121,.23),t(.02,n.spec===`tank`?3080:1670,271,.226,.29)})}else e.type===`kill`?b(`vanish`,.193,e,.65,t=>w(e.kind,`end`,t)):e.type===`revive`?b(`revive`,.73,e.id===n?0:e,.83,e=>S(`heal`,e)):e.type===`duel`&&(e.id===n||e.source===n)&&b(`duel`,.73,0,.82,({bell:t,thud:r})=>{let i=e.source===n;r(0,114,.132,.68),t(.082,i?586:302,.068,.91),t(.217,i?881:154,.073,1.37)})},reset:function(){let t=e.currentTime;for(let e of h)e();h.clear();for(let{src:e,gain:n}of m)n.gain.setTargetAtTime(0,t,.009),e.stop(t+.055);m.length=0,_.clear(),g.clear(),c=s=void 0,u=d=f=p=0}}}var fj={el:82,kas:92,desert:108,ice:68,jungle:94,battle:130,titan:104};function pj(){let e=0,t=!1,n=``;return{engage(t){e=t+6},select(a,o,c){let l=s(o.x,o.z),u=c.find(e=>e.kind===`titan`);return t=!!(u?.hp&&r(o.z)&&Math.hypot(u.x-o.x,u.z-o.z)<(t?23:15)),i(o.z)&&o.hp||(e=0,t=!1),(!r(o.z)||![`desert`,`ice`,`jungle`].includes(n)||Math.abs(Math.abs(o.x)-24)>2)&&(n=l),t?`titan`:a<e?`battle`:n}}}function mj(e,t){let n=new Map,r=new Map,i=new Map,a=new Map,o,s=``,c=``,l=0;async function u(t){let r=await fetch(`./music/`+t+`.mp3`);if(!r.ok)throw Error(`Music download failed: `+t);let i=await e.decodeAudioData(await r.arrayBuffer());if(s===t)for(n.set(t,i);n.size>2;)n.delete(n.keys().next().value);return i}function d(n,i){let a=e.currentTime,s=a+.02;if(o){let{source:e,gain:t,name:i,origin:c}=o,l=60/fj[i],u=Math.max(0,a-c);s+=l-u%l;let d=n===`titan`||n===`battle`?.85:1.72;t.gain.setValueAtTime(1,s),t.gain.linearRampToValueAtTime(0,s+d),e.stop(s+d+.04),r.set(i,(s+d-c)%e.buffer.duration)}let c=e.createBufferSource(),l=e.createGain();c.buffer=i,c.loop=!0;let u=n===`titan`||n===`battle`?0:r.get(n)||0;l.gain.value=0,l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(1,s+(n===`battle`||n===`titan`?.68:1.38)),c.connect(l).connect(t),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(s,u),o={source:c,gain:l,name:n,origin:s-u,ready:s+1.4}}return{update:function(t){let r=e.currentTime;if(c!==t&&(c=t,l=r),o&&r-l<.3||(s=t,t===o?.name||i.has(t)||r<(a.get(t)||0)))return;if(!n.has(t)){i.set(t,u(t).catch(n=>{a.set(t,e.currentTime+12),console.warn(n.message)}).finally(()=>i.delete(t)));return}if(o&&r<o.ready)return;let f=n.get(t);n.delete(t),n.set(t,f),d(t,f)},get track(){return o?.name}}}var hj=`maoge.sound.v1`;function gj(){let e={music:79,effects:92,ambience:82},t=pj(),n={},r=!1,a=!1,o,c,l,u,d,f,p=0;try{let t=JSON.parse(localStorage.getItem(hj));a=t?.muted===!0;for(let n of Object.keys(e)){let r=t?.[n];Number.isInteger(r)&&r>=0&&r<=100&&(e[n]=r)}}catch{}function m(){try{localStorage.setItem(hj,JSON.stringify({...e,muted:a}))}catch{}}function h(){o=new AudioContext,c=o.createGain(),c.gain.value=0;let t=o.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=14,t.knee.value=4,t.attack.value=.003,t.release.value=.18,c.connect(t).connect(o.destination);for(let t of Object.keys(e)){let r=n[t]=o.createGain();r.gain.value=(e[t]/100)**2,r.connect(c)}l=o.createGain(),l.connect(n.music);let r=o.createConvolver(),i=o.createBuffer(2,Math.floor(o.sampleRate*1.22),o.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3}r.buffer=i;let a=o.createGain();a.gain.value=.13,r.connect(a).connect(c),n.effects.connect(r),d=dj(o,n.effects,n.ambience,null),u=mj(o,l),document.addEventListener(`visibilitychange`,_),window.addEventListener(`pagehide`,g),window.addEventListener(`pageshow`,_)}function g(){clearTimeout(f),c.gain.setTargetAtTime(0,o.currentTime,.012),d.reset(),f=setTimeout(()=>o.suspend().catch(()=>{}),100)}function _(){!r||document.hidden?g():(clearTimeout(f),o.resume().catch(()=>{r=!1}),c.gain.setTargetAtTime(.86,o.currentTime,.04))}return{enable:function(){return typeof AudioContext>`u`?!1:(o||h(),a=!1,r=!0,_(),m(),!0)},disable:function(){r=!1,a=!0,o&&g(),m()},play:function(t,n){r&&!document.hidden&&e.effects&&(d.play(t,n),[`nova`,`hurt`,`quest`].includes(t)&&(p=o.currentTime+(t===`hurt`?.24:.55),l.gain.setTargetAtTime(.57,o.currentTime,.04)))},event:function(n,i,a){r&&!document.hidden&&(n.type===`damage`&&(n.id===a||n.source===a)&&t.engage(o.currentTime),e.effects&&d.event(n,i,a))},update:function(n,a,c,f,m,h){if(!r||document.hidden||o.state!==`running`)return;let g=o.currentTime;p&&g>=p&&(p=0,l.gain.setTargetAtTime(1,g,.23));let _={x:a.x,z:a.z,yaw:a.yaw,cameraYaw:m,hp:h},v=s(a.x,a.z);a.attack>0&&i(a.z)&&t.engage(g),e.music>0&&u.update(t.select(g,_,c)),d.update(_,c,f,v,n)},setLevel:function(t,r){if(Object.hasOwn(e,t)&&Number.isFinite(r)){if(e[t]=Math.round(Math.min(100,Math.max(0,r))),o){let r=n[t].gain,i=o.currentTime,a=r.value;r.cancelScheduledValues(i),r.setValueAtTime(a,i),r.linearRampToValueAtTime((e[t]/100)**2,i+.038)}m()}},levels:e,get enabled(){return r},get muted(){return a},get track(){return u?.track}}}var _j=class extends _h{constructor(e){super(e),this.type=O}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=po.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=po.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=po.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=po.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case D:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=D;break;case O:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=O;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:St,minFilter:v,magFilter:v,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},vj=`
varying vec2 screenUV;
void main(){
  screenUV=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,yj=`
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
}`,bj=`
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
}`;function xj(e,t){if(!e.extensions.has(`EXT_color_buffer_float`))return null;let n=new xr(1,1,{type:O,samples:Math.min(4,e.capabilities.maxSamples),depthTexture:new wu(1,1,E)}),r=new xr(1,1,{depthBuffer:!1,type:O}),i=new G,a=new G,o=new G,s={depths:{value:n.depthTexture},radiance:{value:n.texture},focus:{value:5},clip:{value:new G(t.near,t.far)},tangent:{value:a},pixel:{value:i}},c=new nm({uniforms:s,vertexShader:vj,fragmentShader:yj,depthTest:!1,depthWrite:!1}),l=new nm({uniforms:{...s,lightBuffer:{value:r.texture}},vertexShader:vj,fragmentShader:bj,depthTest:!1,depthWrite:!1}),u=new Sc(new vp(2,2),c);u.frustumCulled=!1;let d=new ug(-1,1,1,-1,0,1);return(f,p=5)=>{if(s.focus.value=p,e.getDrawingBufferSize(o),n.width!==o.x||n.height!==o.y){n.setSize(o.x,o.y),r.setSize(Math.ceil(o.x/2),Math.ceil(o.y/2)),i.set(1/o.x,1/o.y);let e=Math.tan(t.fov*Math.PI/360);a.set(e*t.aspect,e)}e.setRenderTarget(n),e.render(f,t),u.material=c,e.setRenderTarget(r),e.render(u,d),u.material=l,e.setRenderTarget(null),e.render(u,d)}}var Sj=e=>`<svg viewBox="0 0 90 86" aria-hidden="true" class="seal" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linejoin="round">
  <path d="M45 3 68 15l-1 28Q64 59 45 72 26 59 23 43L22 15Z" fill="#10191e" fill-opacity=".8"/>
  <path d="M45 8 64 18l-1 24Q60 56 45 67 30 56 27 42L26 18Z" opacity=".7"/>
  <g id="wing-${e}"><path d="M22 24Q10 20 3 12q3 17 20 22M22 37Q12 33 7 28q5 13 17 17M24 49l-11-5q7 11 17 14M16 55l17 10"/></g>
  <use href="#wing-${e}" transform="translate(90 0) scale(-1 1)"/>
  ${e===`el`?`<path d="M45 15 50 29 45 39 40 29Z M36 34l9 9 9-9 2 13-7-1-4 14-4-14-7 1Z" fill="currentColor"/><path d="M30 23l5 7 3-8M60 23l-5 7-3-8"/>`:`<path d="M32 30l7 12 6-9 6 9 7-12-2 17-6 6-5 6-5-6-6-6Z" fill="currentColor"/><path d="M31 18q3 20 13 11L39 17l6 6 6-6-5 12q10 9 13-11"/><path d="m40 45 4 2m6-2-4 2" stroke="#13151a" stroke-width="3"/>`}
  <path d="m45 74 3 4-3 4-3-4Z" fill="currentColor"/>
</svg>`;function Cj({renderer:e,scene:t,camera:n,world:r,lens:i,resize:a}){let{active:s,slots:c,chooseRace:l}=wS(),u=location.hash===`#characters`,d=l&&!u;if(s&&!u&&!d)return Promise.resolve(s);let f=document.createElement(`main`);f.id=`creation`;let p=e=>f.querySelector(e),m=document.querySelector(`#arrival`);m.hidden=!0,document.body.append(f);let h=[`el`,`kas`].map(e=>{let t=lS[e];return`<button class="banner ${e}" data-race="${e}" aria-label="選擇${t.title}${t.folk}"><span class="oath">
      ${Sj(e)}<strong>${t.title}</strong><span class="origin">${t.folk}　·　${t.home}</span>
      <span class="swear"><i></i>選擇${t.title}<i></i></span></span></button>`}).join(``);f.innerHTML=`<section class="sides">
    <header class="brand"><h1>貓哥傳奇</h1><div class="filigree">選擇種族</div>
      ${d?`<p id="legacyChoice">沿用「`+s.name+`」的等級、金幣與任務進度</p>`:``}</header>
    ${h}<div class="boundary"></div>
    ${c.length&&!d?`<button id="archives">已建立的角色</button>`:``}
  </section>
  <section id="forge" hidden>
    <button class="back">${_8(`back`)} 重選種族</button>
    <div class="spin" aria-label="拖曳旋轉角色"><small>${_8(`turn`)} 拖曳旋轉</small></div>
    <div class="choices"><form>
      <div class="filigree" id="ancestry"></div><h2>建立角色</h2>
      <div class="entry"><label for="heroName">角色名稱</label><input id="heroName" required maxlength="12" autocomplete="off"></div>
      <fieldset><legend>性別</legend><div class="pair"><button type="button" data-sex="male">男性</button><button type="button" data-sex="female">女性</button></div></fieldset>
      <fieldset><legend>職業</legend><div class="jobs">${Object.entries(uS).map(([e,t])=>`<button type="button" data-job="${e}">${_8(e)}${t.title}</button>`).join(``)}</div></fieldset>
      <fieldset><legend>專精</legend><div class="pair" id="specs"></div></fieldset>
      <div class="discipline"><strong></strong><p></p></div>
      <button class="enter" type="submit">進入遊戲</button>
    </form></div>
  </section>
  <section id="archivesList" hidden>
    <div><h2>選擇角色</h2>${c.map((e,t)=>`<button data-slot="${t}">${_8(e.job)}<span>${e.name}<small>${lS[e.race].title}　·　${dS[e.spec].title}${uS[e.job].title}</small></span>Lv. ${1+Math.floor(e.kills/3)}</button>`).join(``)}<button class="enter" id="fresh">建立新角色</button></div>
  </section>`;let g,_=0,v=.16,y,b=performance.now(),x=0,S=new fg(0xffe0be,1.32);S.position.set(-3,4,6),t.add(S);let C=mS(),w=p(`#heroName`),T=r=>{for(let e of f.children)e.hidden=e!==p(r);r!==`#forge`&&(_++,g&&=(t.remove(g.root),g.dispose(),null),e.setAnimationLoop(null),n.clearViewOffset(),a())},E=(e,n=!1)=>{y&&=(T(`.sides`),history.replaceState(null,``,location.pathname+location.search),e.stored=n||eC(e,e,void 0,!0),m.hidden=!1,f.remove(),t.remove(S),y(e),null)};p(`#archives`)?.addEventListener(`click`,()=>T(`#archivesList`)),p(`#fresh`).onclick=()=>T(`.sides`);for(let e of f.querySelectorAll(`[data-slot]`))e.onclick=()=>{let t=c[Number(e.dataset.slot)].id,n=wS().slots.find(e=>e.id===t);if(!n)return location.reload();E(n)};c.length&&u&&T(`#archivesList`);function D(a){let s=Math.min((a-b)/1e3,.08);x+=s,b=a;let{x:c,z:l,yaw:u}=o(C.race),d=C.race===`kas`?-1:1,f=p(`.spin`).getBoundingClientRect(),m=innerWidth,h=innerHeight,_=f.left+f.width*.5,y=f.top+f.height*.5;n.fov=35,n.setViewOffset(m,h,m*.5-_,h*.5-y,m,h);let S=1.27/Math.tan(35*Math.PI/360)*Math.max(h/f.height,(C.spec===`bow`?.91:.8)*h/f.width);n.position.set(c+(C.race===`kas`?-.18:0)*S,1.57,l+d*S),n.lookAt(c,1.015,l),n.updateMatrixWorld(),g&&(g.root.position.set(c,0,l),g.root.rotation.y=Math.PI+u+v,g.update(x,s,0,0,0,!0)),r.update(x,n,{x:c,z:l}),i?i(t,S):e.render(t,n)}async function O(){let e=++_,{sex:n,job:r,spec:i,race:a}=C,o=dS[i];p(`#ancestry`).textContent=lS[a].title+`　·　`+lS[a].home;for(let[e,t]of Object.entries({sex:n,job:r,spec:i}))for(let n of f.querySelectorAll(`[data-`+e+`]`))n.setAttribute(`aria-pressed`,n.dataset[e]===t);p(`.discipline strong`).textContent=o.special+`　·　`+o.cd+` 秒`,p(`.discipline p`).textContent=o.hint;let s=SO(0,{...C});await s.ready,e===_?(g&&(t.remove(g.root),g.dispose()),g=s,t.add(g.root)):s.dispose()}function k(e){C.job=e;let t=uS[e].specs;C.spec=t[0],p(`#specs`).innerHTML=t.map(e=>`<button type="button" data-spec="${e}">${dS[e].title}</button>`).join(``);for(let e of f.querySelectorAll(`[data-spec]`))e.onclick=()=>{C.spec=e.dataset.spec,O()};O()}for(let e of f.querySelectorAll(`[data-job]`))e.onclick=()=>k(e.dataset.job);for(let e of f.querySelectorAll(`[data-sex]`))e.onclick=()=>{C.sex=e.dataset.sex,O()};for(let t of f.querySelectorAll(`[data-race]`))t.onclick=()=>{if(C.race=t.dataset.race,d){if(!rC(s,C.race)){p(`#legacyChoice`).textContent=`無法更新舊存檔，請重新整理後再試。`;return}return E({...s,race:C.race},!0)}f.dataset.race=C.race,w.value=C.race===`kas`?`卡洛`:`艾洛`,w.setCustomValidity(``),T(`#forge`),k(C.job),e.setAnimationLoop(D)};p(`.back`).onclick=()=>T(`.sides`),w.oninput=()=>w.setCustomValidity(``),w.onfocus=()=>w.select(),p(`form`).onsubmit=e=>{e.preventDefault();let t=TS(w.value);if(!t||t!==w.value.trim())return w.setCustomValidity(`請使用文字、數字、空格、·、- 或底線`),w.reportValidity();let n=Array.from(crypto.getRandomValues(new Uint32Array(4))).join(`-`);E({id:n,name:t,...C,...gS()})};let A=p(`.spin`),ee;return A.onpointerdown=e=>{A.setPointerCapture(e.pointerId),ee=e.clientX},A.onpointermove=e=>{A.hasPointerCapture(e.pointerId)&&(v+=(e.clientX-ee)*.012,ee=e.clientX)},new Promise(e=>{y=e})}var wj=e=>[`worm`,`wolf`,`spider`,`slime`].includes(e?.kind);(async function(){let e=document.querySelector(`#game`),t=!0,n=new u4({canvas:e,antialias:!0,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new oa,i=new ag(52,1,.065,180),s=xj(n,i);{let e=r;new _j().load(`./art/meadow.hdr`,t=>{t.mapping=303,e.environment=t}),e.environmentRotation.y=.72,e.environmentIntensity=.38}function l(){i.aspect=innerWidth/innerHeight,i.fov=i.aspect<1?65:52,i.updateProjectionMatrix();let e=matchMedia(`(pointer: coarse)`).matches?12e5:245e4;n.setPixelRatio(t?Math.min(devicePixelRatio,1.65,Math.sqrt(e/(innerWidth*innerHeight))):Math.min(1,1280/innerWidth)),n.setSize(innerWidth,innerHeight)}window.addEventListener(`resize`,l),l();let u=rS(r),d=document.querySelector(`#arrival progress`);uh.onProgress=(e,t,n)=>{d.value=Math.max(d.value,.94*t/n)};let f=await Cj({renderer:n,scene:r,camera:i,world:u,lens:s,resize:l}),p=dS[f.spec],m=gj(),h=ej(f),g=xk(r),_={...o(f.race),race:f.race},v=SO(0,f);r.add(v.root),u.actorShadow(v.root);let y=[`el`,`kas`].flatMap(e=>_S.map((t,n)=>{let i=[1,0,2,3][n],{x:o,z:s}=a(e,t.x,t.z),c=[3.62,1.92,-2.43,2.8][n]+(e===`kas`?Math.PI:0),l=t[e],d=e===`el`?gA(i):SO(i,{race:e,sex:n%2?`female`:`male`,job:[`warrior`,`priest`,`assassin`,`mage`][n],spec:[`tank`,`heal`,`bow`,`fire`][n]});return d.root.position.set(o,0,s),d.root.rotation.y=c,u.block(o,s,.18,0,0,1.8),u.actorShadow(d.root),r.add(d.root),d.ready.catch(e=>console.warn(`Unable to load resident`,l,e)),{npc:d,x:o,z:s,name:l,race:e,i:n,yaw:c}})),b=_.yaw,x=.087,S=4.45,C=0,w=0;function T(e){let t=C9((-c(_.z)-5)/7,0,1),n=h.mobs.find(e=>e.kind===`titan`&&e.hp),r=n?1-er.smoothstep(L(n.x-_.x,n.z-_.z),5,16):0;w+=(r-w)*(1-Math.exp(-e*4));let a=x+.32*t-.09*w,o=t*Math.min(1.05,i.aspect*.69)+(1-t)*C9((S-3)/1.45,0,1)*.26,s=S+t*(1.08+R(0,3.55-S)+2.05*w),l=new K(_.x+te(b)*o,1.64-.34*t+.47*w,_.z-I(b)*o),d=new K(I(b)*te(a),I(a),te(b)*te(a));function f(){for(let e=.42;e<=s;e+=.17)if(u.blocked(l.x+d.x*e,l.z+d.z*e,l.y+d.y*e,.19))return R(.42,e-.2);return s}let p=f();return p<s*.69&&(l.x=_.x,l.z=_.z,p=f()),i.position.copy(l).addScaledVector(d,p),i.lookAt(l),i.updateMatrixWorld(),p}let E=new Set,D=new Map,O={slash:0,nova:0,dodge:0},k=_C(),A=100,ee=!1,j=null,M=null,N=0,P=0,F=performance.now(),{sin:I,cos:te,hypot:L,max:R,atan2:z}=Math,B=()=>h.players.find(e=>e.id===h.id);function ne(){eC(f,B())||V.toast(`瀏覽器無法儲存進度`)}let V=cC({session:h,camera:i,p:_,audio:m,trigger:ie,home:re,profile:f,save:ne,transfer:function(e){if(h.connecting||!B().hp||e===f.race||!lS[e]||!nC(f,B()))return!1;if(f.race=e,!h.changeRace(e))return location.reload(),!1;re(),E.clear(),pe(),le.clear();for(let e of D.values())r.remove(e.root),e.dispose();D.clear(),r.remove(v.root),v.dispose();let t=v=SO(0,f);return u.actorShadow(t.root),document.querySelector(`.portrait`).replaceChildren(),t.ready.then(()=>{v===t&&(t.root.position.set(0,0,0),t.root.rotation.y=0,r.add(t.root),xe())}),!0},light:u.light,quality(e){t=e,n.shadowMap.enabled=e,r.traverse(e=>{e.material&&(e.material.needsUpdate=!0)}),l()}});function re(){Object.assign(_,o(f.race),{race:f.race}),w=0,b=_.yaw,x=.087,S=4.45,N=0,k.reset(),j=M=null}function ie(e){if(!(V.active||h.connecting||!B().hp||B().frozen||O[e]>0||N>0)){if(e===`dodge`){if(A<15)return V.toast(`體力不足`);k.reset(),j=M=null,N=.32,O.dodge=.84,A-=15,P=ge()??_.yaw,g.dodge(_.x,_.z,P),m.play(e,f.spec)}else{if(j){(e===`nova`||_.attack>.7)&&(M=e);return}let t=xS(B(),h.players,h.mobs,p.range);if(p.range>4&&!t&&(e!==`nova`||f.spec!==`heal`)){E.has(`KeyJ`)||V.toast(`射程內沒有目標`);return}let n=e===`slash`?Math.min(.56,p.rate):.64;_.lowTarget=wj(t),j={kind:e,duration:n,elapsed:0,released:!1,aim:t?z(_.x-t.x,_.z-t.z):null}}}}function ae(e){if(j){j.elapsed+=e;let{kind:t,elapsed:n,duration:r}=j,i=n/r;!j.whoosh&&f.spec===`tank`&&t===`slash`&&i>=.27&&(j.whoosh=!0,m.play(`sword`,f.spec)),!j.released&&i>=(f.spec===`bow`?.5:f.spec===`tank`?.47:.44)&&(j.released=!0,h.hit(t)?(O[t]=R(0,(t===`slash`?p.rate:p.cd)-n),t===`slash`&&f.spec===`dagger`&&g.slash(_.x,_.z,_.yaw),j.whoosh||m.play(t,f.spec)):E.has(`KeyJ`)||V.toast(`未能命中目標`)),i>=1&&(j=null)}if(!j){let e=M;M=null,e&&ie(e),!j&&E.has(`KeyJ`)&&ie(`slash`)}_.attack=j?j.elapsed/j.duration:0}h.onEvent=e=>{if(e.type===`connected`||e.type===`revive`&&e.id===h.id){if(e.type===`revive`){re();for(let e in O)O[e]=0;A=100}_.x=e.x,_.z=e.z}e.type===`damage`&&(e.source===h.id&&m.play(`hit`),e.id===h.id&&m.play(`hurt`)),e.type===`kill`&&e.contributors.includes(h.id)&&(m.play(B().kills===3?`quest`:`kill`),ne()),e.type===`reward`&&e.id===h.id&&m.play(`quest`),(e.type===`duel`&&(e.source===h.id||e.id===h.id)||[`reward`,`scout`].includes(e.type)&&e.id===h.id)&&ne(),m.event(e,h.players,h.id),g.event(e,h.players),V.event(e)};let oe=null,se=0,ce=0,le=new Map,ue=e=>{S=C9(e,.78,8)},de=document.querySelector(`#stick`),fe=e=>{let t=de.getBoundingClientRect(),n=e.clientX-t.x-t.width/2,r=e.clientY-t.y-t.height/2,i=R(t.width*.32,L(n,r));se=n/i,ce=r/i,de.firstChild.style.transform=`translate(`+se*t.width*.32+`px,`+ce*t.height*.32+`px)`};function pe(){oe=null,se=ce=0,de.firstChild.style.transform=``}de.onpointerdown=e=>{oe=e.pointerId,de.setPointerCapture(oe),fe(e)},de.onpointermove=e=>{e.pointerId===oe&&fe(e)},de.onlostpointercapture=pe,e.onpointerdown=t=>{if(!(le.size>=2||V.active)){if(le.set(t.pointerId,{button:t.button,x:t.clientX,y:t.clientY,d:0}),le.size===2)for(let e of le.values())e.d=5;e.setPointerCapture(t.pointerId)}},e.onpointermove=e=>{let t=le.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(le.size===2){let n=[...le.values()].find(e=>e!==t),r=R(12,L(t.x-n.x,t.y-n.y)),i=R(12,L(e.clientX-n.x,e.clientY-n.y));ue(S*r/i),t.x=e.clientX,t.y=e.clientY}else t.x=e.clientX,t.y=e.clientY,t.d+=L(n,r),b-=n*.0055,x=C9(x+r*.004,-.11,1.08)},e.onpointerup=e=>{let t=le.get(e.pointerId);t?.button===0&&t.d<5&&ie(`slash`),le.delete(e.pointerId)},e.onpointercancel=e.onlostpointercapture=e=>le.delete(e.pointerId),e.oncontextmenu=e=>e.preventDefault(),e.onwheel=e=>{ue(S+e.deltaY*.004)};let me={KeyH:`help`,KeyF:`talk`,KeyM:`map`,KeyB:`bag`,Escape:`settings`};window.addEventListener(`keydown`,e=>{if(!(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)){if(V.active)e.target.tagName!==`INPUT`&&me[e.code]&&!e.repeat&&(e.preventDefault(),V.close());else if((e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat){if(E.add(e.code),me[e.code]&&(e.preventDefault(),V.open(me[e.code])),e.code===`Space`&&ie(`dodge`),e.code===`KeyE`&&ie(`nova`),e.code===`KeyT`&&V.toast(u.light.cycle()),e.code===`KeyP`){let e=document.getElementById(`hud`);e.hidden=!e.hidden}e.code===`KeyJ`&&ie(`slash`)}}}),window.addEventListener(`keyup`,e=>E.delete(e.code)),window.addEventListener(`blur`,()=>{E.clear(),le.clear(),pe()});let he=(e,t)=>E.has(e)||E.has(t)?1:0;function ge(){let e=he(`KeyD`,`ArrowRight`)-he(`KeyA`,`ArrowLeft`)+se,t=he(`KeyS`,`ArrowDown`)-he(`KeyW`,`ArrowUp`)+ce;return L(e,t)<.1?null:b+z(-e,-t)}function _e(e){for(let t in O)O[t]=R(0,O[t]-e);if(V.active&&(E.clear(),pe(),k.reset(),M=null),h.connecting||B().frozen||!B().hp){B().frozen&&(_.x=B().x,_.z=B().z),k.reset(),j=M=null,N=_.attack=_.dodge=_.speed=0;return}if(e<=0)return;ae(e);let t=ge(),n=j?.aim!=null&&_.attack<.75,r=N?P:n?j.aim:t;r!==null&&(_.yaw=vC(_.yaw,r,e,n)),A>25&&(ee=!1);let i=!ee&&t!==null&&(E.has(`ShiftLeft`)||E.has(`ShiftRight`)||L(se,ce)>.95);(A=C9(A+e*(i?-16:N?0:17),0,100))||(ee=!0);let a=oe===null?1:C9(L(se,ce)*1.25,0,1);_.intent=t===null?0:a*(j?2.45:i?6.15:4.1);let o=n?_.intent:function(e,t,n){return e*(.08+.92*Math.max(0,Math.cos(t-n)))}(_.intent,t??_.yaw,_.yaw),s=_.x,c=_.z;if(N){let t=10*Math.min(e,N);k.x=-I(P)*t,k.z=-te(P)*t,N=R(0,N-e)}else k.update(e,t??0,o);_.dodge=N?1-N/.32:0;let l=Math.ceil(L(k.x,k.z)/.15);for(let e=0;e<l;e++)u.move(_,k.x/l,k.z/l);_.speed=L(_.x-s,_.z-c)/R(.001,e)}function ve(e,t,n){return e.root.position.set(t.x,0,t.z),e.root.rotation.y=t.yaw,e.root.visible=t.hp!==0,e.update(C,n,t.speed,t.attack,t.dodge,!1,t.intent,t.lowTarget)}function ye(e){for(let[e,t]of D)h.players.some(t=>t.id===e)||(r.remove(t.root),t.dispose(),t.root.traverse(e=>{e.geometry?.attributes.position.usage===35048&&e.geometry.dispose()}),D.delete(e));for(let t of h.players){if(t.id===h.id)continue;if(!D.has(t.id)){let e=SO(0,t);e.attackPhase=yC(Math.min(.56,dS[t.spec].rate)),e.dodgePhase=yC(.32),D.set(t.id,e),u.actorShadow(e.root),r.add(e.root)}let n=D.get(t.id);if(L(_.x-t.x,_.z-t.z)>38){n.root.visible=!1;continue}let i=n.attackPhase(t.attack,e),a=n.dodgePhase(t.dodge,e);t.spec===`tank`&&i>0&&(!n.lastAttack||i<n.lastAttack)&&(n.lowTarget=wj(xS(t,h.players,h.mobs,dS.tank.range))),n.lastAttack=i,i>=.44&&!n.striking&&t.spec===`dagger`&&g.slash(t.x,t.z,t.yaw),a>0&&!n.dodging&&g.dodge(t.x,t.z,t.yaw),n.striking=i>=.44,n.dodging=a>0,ve(n,{...t,attack:i,dodge:a,lowTarget:n.lowTarget},e)}}function be(e){let a=C9((e-F)/1e3,0,.1);F=e,C+=a;let o=V.active&&!h.online?0:a;_e(o),h.tick(o,_);let c=ve(v,{..._,hp:B().hp},o);ye(a);let l,d=2.45;for(let[e,t]of y.entries()){let n=L(_.x-t.x,_.z-t.z);if(n<d&&t.race===f.race&&(l=t,d=n),t.npc.root.visible=n<35,!t.npc.root.visible)continue;let r=(n<2.6?z(t.x-_.x,t.z-_.z):t.yaw)-t.npc.root.rotation.y;t.npc.root.rotation.y+=z(I(r),te(r))*(1-Math.exp(-a*5)),t.npc.update(C+e*1.7,a,0)}g.update(C,a,h.mobs,h.players,_);let p=T(a);u.update(C,i,_),m.update(c,_,h.mobs,o,b,B().hp),V.update(C,a,l,O,A),t&&s?s(r,p):n.render(r,i)}await Promise.allSettled([v.ready,...y.map(e=>e.npc.ready)]),uh.onProgress=void 0,d.value=1,F=performance.now(),xe(),be(F),document.querySelector(`#hud`).hidden=!1,n.setAnimationLoop(be);function xe(){let t=v.root.getObjectByName(`head`);if(!t)return;v.update(1,.01,0);let i=t.getWorldPosition(new K);i.y-=.046;let a=new oa;a.background=new J(f.race===`kas`?7946023:3432817);let o=new fg(0xffedda,2.3);o.position.set(3,4,-5);let s=new fg(0xffdfa0,3.1);s.position.set(-3,4,3),a.add(v.root,o,s,new bh(0xc7e6ff,0xfac4b0,1.06));let c=new ag(21,1,.01,5);c.position.copy(i).add(new K(.46,.11,-1.24)),c.lookAt(i);let l=document.createElement(`canvas`);l.width=l.height=144;let u=n.getViewport(new yr);n.setViewport(0,0,144/n.getPixelRatio(),144/n.getPixelRatio()),n.render(a,c),l.getContext(`2d`).drawImage(e,0,e.height-144,144,144,0,0,144,144),n.setViewport(u),r.add(v.root),document.querySelector(`.portrait`).replaceChildren(l)}document.getElementById(`arrival`).remove(),!f.stored&&f.stored!==void 0&&V.toast(`瀏覽器無法儲存角色，本次進度僅限這次遊玩`)})().catch(e=>{console.error(e);let t=document.querySelector(`#arrival`);t&&(t.hidden=!1,t.textContent=`未能載入遊戲，請重新整理頁面`)});
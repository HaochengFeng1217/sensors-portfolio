(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();class pn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);const n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new pn);const n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],p=n[7],g=n[8],_=i[0],m=i[1],f=i[2],v=i[3],y=i[4],x=i[5],T=i[6],A=i[7],C=i[8];return r[0]=o*_+a*v+l*T,r[1]=o*m+a*y+l*A,r[2]=o*f+a*x+l*C,r[3]=c*_+h*v+u*T,r[4]=c*m+h*y+u*A,r[5]=c*f+h*x+u*C,r[6]=d*_+p*v+g*T,r[7]=d*m+p*y+g*A,r[8]=d*f+p*x+g*C,e}scale(t,e){e===void 0&&(e=new pn);const n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new M);const n=3,i=4,r=[];let o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3;const c=l;let h;const u=4;let d;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){const p=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*p;while(--h)}}while(--l);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new pn);const e=3,n=6,i=Yh;let r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const h=n;let u;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=h;do u=h-c,i[u+n*r]+=i[u+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){const d=i[r+n*o]/i[r+n*r];c=h;do u=h-c,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--c)}}while(--a);r=2;do{o=r-1;do{const d=i[r+n*o]/i[r+n*r];c=n;do u=n-c,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--c)}while(o--)}while(--r);r=2;do{const d=1/i[r+n*r];c=n;do u=n-c,i[u+n*r]=i[u+n*r]*d;while(--c)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,u=e*l,d=n*a,p=n*l,g=i*l,_=r*o,m=r*a,f=r*l,v=this.elements;return v[0]=1-(d+g),v[1]=h-f,v[2]=u+m,v[3]=h+f,v[4]=1-(c+g),v[5]=p-_,v[6]=u-m,v[7]=p+_,v[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new pn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const Yh=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class M{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new M);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*i,e.y=l*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new M(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new M(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new pn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new M);const e=this.x,n=this.y,i=this.z;let r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new M);const n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new M),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new M),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new M),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=jh,r=1/n;i.set(this.x*r,this.y*r,this.z*r);const o=Kh;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(B0),B0.almostEquals(t,e)}clone(){return new M(this.x,this.y,this.z)}}M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);const jh=new M,Kh=new M,B0=new M;class Je{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,k0),c=k0),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Je().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=z0,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){const p=n[d];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=z0,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){const p=n[d];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(g<0||p>g)}}const k0=new M,z0=[new M,new M,new M,new M,new M,new M,new M,new M];class H0{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){const o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Uc{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}}let $e=class xi{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=Zh,i=$h;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new xi);const n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-r*l,e.y=i*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-r*c,e}inverse(t){t===void 0&&(t=new xi);const e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new xi),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*i,u=c*i+l*n-o*r,d=c*r+o*i-a*n,p=-o*n-a*i-l*r;return e.x=h*c+p*-o+u*-l-d*-a,e.y=u*c+p*-a+d*-o-h*-l,e.z=d*c+p*-l+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){const u=o*o,d=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*d-2*p),i=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new xi(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new xi);const i=this.x,r=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,u=t.w,d,p,g,_,m;return p=i*l+r*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(d=Math.acos(p),g=Math.sin(d),_=Math.sin((1-e)*d)/g,m=Math.sin(e*d)/g):(_=1-e,m=e),n.x=_*i+m*l,n.y=_*r+m*c,n.z=_*o+m*h,n.w=_*a+m*u,n}integrate(t,e,n,i){i===void 0&&(i=new xi);const r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*c),i.y+=d*(o*u+a*l-r*h),i.z+=d*(a*u+r*c-o*l),i.w+=d*(-r*l-o*c-a*h),i}};const Zh=new M,$h=new M,Jh={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};let _t=class Fc{constructor(t){t===void 0&&(t={}),this.id=Fc.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};_t.idCounter=0;_t.types=Jh;class Jt{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new $e,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return Jt.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return Jt.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),n.vsub(t,i),e.conjugate(G0),G0.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new M),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const G0=new $e;class Is extends _t{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:_t.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new M;for(let r=0;r!==t.length;r++){const o=t[r],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];Is.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){const r=new M,o=new M;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,l,c){const h=new M;let u=-1,d=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),r.vmult(h,h);const _=h.dot(o);_>d&&(d=_,u=g)}const p=[];for(let g=0;g<n.faces[u].length;g++){const _=n.vertices[n.faces[u][g]],m=new M;m.copy(_),r.vmult(m,m),i.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,r,o,a,l){const c=new M,h=new M,u=new M,d=new M,p=new M,g=new M;let _=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let f=0;f!==m.uniqueAxes.length;f++){n.vmult(m.uniqueAxes[f],c);const v=m.testSepAxis(c,t,e,n,i,r);if(v===!1)return!1;v<_&&(_=v,o.copy(c))}else{const f=a?a.length:m.faces.length;for(let v=0;v<f;v++){const y=a?a[v]:v;c.copy(m.faceNormals[y]),n.vmult(c,c);const x=m.testSepAxis(c,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(c))}}if(t.uniqueAxes)for(let f=0;f!==t.uniqueAxes.length;f++){r.vmult(t.uniqueAxes[f],h);const v=m.testSepAxis(h,t,e,n,i,r);if(v===!1)return!1;v<_&&(_=v,o.copy(h))}else{const f=l?l.length:t.faces.length;for(let v=0;v<f;v++){const y=l?l[v]:v;h.copy(t.faceNormals[y]),r.vmult(h,h);const x=m.testSepAxis(h,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(h))}}for(let f=0;f!==m.uniqueEdges.length;f++){n.vmult(m.uniqueEdges[f],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],p),d.cross(p,g),!g.almostZero()){g.normalize();const y=m.testSepAxis(g,t,e,n,i,r);if(y===!1)return!1;y<_&&(_=y,o.copy(g))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){const a=this;Is.project(a,t,n,i,yo),Is.project(e,t,r,o,Mo);const l=yo[0],c=yo[1],h=Mo[0],u=Mo[1];if(l<u||h<c)return!1;const d=l-u,p=h-c;return d<p?d:p}calculateLocalInertia(t,e){const n=new M,i=new M;this.computeLocalAABB(i,n);const r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){const l=new M,c=new M,h=new M,u=new M,d=new M,p=new M,g=new M,_=new M,m=this,f=[],v=i,y=f;let x=-1,T=Number.MAX_VALUE;for(let S=0;S<m.faces.length;S++){l.copy(m.faceNormals[S]),n.vmult(l,l);const P=l.dot(t);P<T&&(T=P,x=S)}if(x<0)return;const A=m.faces[x];A.connectedFaces=[];for(let S=0;S<m.faces.length;S++)for(let P=0;P<m.faces[S].length;P++)A.indexOf(m.faces[S][P])!==-1&&S!==x&&A.connectedFaces.indexOf(S)===-1&&A.connectedFaces.push(S);const C=A.length;for(let S=0;S<C;S++){const P=m.vertices[A[S]],B=m.vertices[A[(S+1)%C]];P.vsub(B,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),p.copy(P),n.vmult(p,p),e.vadd(p,p);const I=A.connectedFaces[S];g.copy(this.faceNormals[I]);const k=this.getPlaneConstantOfFace(I);_.copy(g),n.vmult(_,_);const F=k-_.dot(e);for(this.clipFaceAgainstPlane(v,y,_,F);v.length;)v.shift();for(;y.length;)v.push(y.shift())}g.copy(this.faceNormals[x]);const L=this.getPlaneConstantOfFace(x);_.copy(g),n.vmult(_,_);const E=L-_.dot(e);for(let S=0;S<v.length;S++){let P=_.dot(v[S])+E;if(P<=r&&(console.log(`clamped: depth=${P} to minDist=${r}`),P=r),P<=o){const B=v[S];if(P<=1e-6){const I={point:B,normal:_,depth:P};a.push(I)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,r<0)if(o<0){const u=new M;u.copy(c),e.push(u)}else{const u=new M;l.lerp(c,r/(r-o),u),e.push(u)}else if(o<0){const u=new M;l.lerp(c,r/(r-o),u),e.push(u),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);const n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);const n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const r=this.vertices;let o,a,l,c,h,u,d=new M;for(let p=0;p<r.length;p++){d.copy(r[p]),e.vmult(d,d),t.vadd(d,d);const g=d;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(u===void 0||g.z>u)&&(u=g.z)}n.set(o,a,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){const o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){const o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){const o=i[r];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,r=new M;this.getAveragePointLocal(r);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new M;t.vsub(l,c);const h=a.dot(c),u=new M;r.vsub(l,u);const d=a.dot(u);if(h<0&&d>0||h>0&&d<0)return!1}return-1}static project(t,e,n,i,r){const o=t.vertices.length,a=Qh;let l=0,c=0;const h=tu,u=t.vertices;h.setZero(),Jt.vectorToLocalFrame(n,i,e,a),Jt.pointToLocalFrame(n,i,h,h);const d=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){const g=u[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=d,l-=d,c>l){const p=c;c=l,l=p}r[0]=l,r[1]=c}}const yo=[],Mo=[];new M;const Qh=new M,tu=new M;class mo extends _t{constructor(t){super({type:_t.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=M,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Is({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),mo.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)jn.set(r[o][0],r[o][1],r[o][2]),e.vmult(jn,jn),t.vadd(jn,jn),n(jn.x,jn.y,jn.z)}calculateWorldAABB(t,e,n,i){const r=this.halfExtents;xn[0].set(r.x,r.y,r.z),xn[1].set(-r.x,r.y,r.z),xn[2].set(-r.x,-r.y,r.z),xn[3].set(-r.x,-r.y,-r.z),xn[4].set(r.x,-r.y,-r.z),xn[5].set(r.x,r.y,-r.z),xn[6].set(-r.x,r.y,-r.z),xn[7].set(r.x,-r.y,r.z);const o=xn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=xn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}}const jn=new M,xn=[new M,new M,new M,new M,new M,new M,new M,new M],o0={DYNAMIC:1,STATIC:2,KINEMATIC:4},a0={AWAKE:0,SLEEPY:1,SLEEPING:2};class mt extends Uc{constructor(t){t===void 0&&(t={}),super(),this.id=mt.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?mt.STATIC:mt.DYNAMIC,typeof t.type==typeof mt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=mt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new $e,this.initQuaternion=new $e,this.previousQuaternion=new $e,this.interpolatedQuaternion=new $e,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new pn,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new pn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Je,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=mt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===mt.SLEEPING&&this.dispatchEvent(mt.wakeupEvent)}sleep(){this.sleepState=mt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===mt.AWAKE&&n<i?(this.sleepState=mt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(mt.sleepyEvent)):e===mt.SLEEPY&&n>i?this.wakeUp():e===mt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(mt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===mt.SLEEPING||this.type===mt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new M,r=new $e;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let r=0;r!==n;r++){const o=t[r];o.updateBoundingSphereRadius();const a=e[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=eu,o=nu,a=this.quaternion,l=this.aabb,c=iu;for(let h=0;h!==i;h++){const u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=su,i=ru;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==mt.DYNAMIC)return;this.sleepState===mt.SLEEPING&&this.wakeUp();const n=ou;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==mt.DYNAMIC)return;const n=au,i=lu;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===mt.DYNAMIC&&(this.sleepState===mt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==mt.DYNAMIC)return;this.sleepState===mt.SLEEPING&&this.wakeUp();const n=e,i=cu;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const r=hu;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==mt.DYNAMIC)return;const n=uu,i=du;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=fu;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),mo.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===mt.DYNAMIC||this.type===mt.KINEMATIC)||this.sleepState===mt.SLEEPING)return;const i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,p=h*t;i.x+=a.x*p*d.x,i.y+=a.y*p*d.y,i.z+=a.z*p*d.z;const g=u.elements,_=this.angularFactor,m=l.x*_.x,f=l.y*_.y,v=l.z*_.z;r.x+=t*(g[0]*m+g[1]*f+g[2]*v),r.y+=t*(g[3]*m+g[4]*f+g[5]*v),r.z+=t*(g[6]*m+g[7]*f+g[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}mt.idCounter=0;mt.COLLIDE_EVENT_NAME="collide";mt.DYNAMIC=o0.DYNAMIC;mt.STATIC=o0.STATIC;mt.KINEMATIC=o0.KINEMATIC;mt.AWAKE=a0.AWAKE;mt.SLEEPY=a0.SLEEPY;mt.SLEEPING=a0.SLEEPING;mt.wakeupEvent={type:"wakeup"};mt.sleepyEvent={type:"sleepy"};mt.sleepEvent={type:"sleep"};const eu=new M,nu=new $e,iu=new Je,su=new pn,ru=new pn;new pn;const ou=new M,au=new M,lu=new M,cu=new M,hu=new M,uu=new M,du=new M,fu=new M;class Oc{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&mt.STATIC)!==0||t.sleepState===mt.SLEEPING)&&((e.type&mt.STATIC)!==0||e.sleepState===mt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const r=pu;e.position.vsub(t.position,r);const o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=mu,i=gu,r=_u,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new M;t.position.vsub(e.position,n);const i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const pu=new M;new M;new $e;new M;const mu={keys:[]},gu=[],_u=[];new M;new M;new M;class vu extends Oc{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,r=i.length;let o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}}class to{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}}let Bc,kc,zc,Hc,Gc,Vc,Wc;const l0={CLOSEST:1,ANY:2,ALL:4};Bc=_t.types.SPHERE;kc=_t.types.PLANE;zc=_t.types.BOX;Hc=_t.types.CYLINDER;Gc=_t.types.CONVEXPOLYHEDRON;Vc=_t.types.HEIGHTFIELD;Wc=_t.types.TRIMESH;let Cn=class Sn{get[Bc](){return this._intersectSphere}get[kc](){return this._intersectPlane}get[zc](){return this._intersectBox}get[Hc](){return this._intersectConvex}get[Gc](){return this._intersectConvex}get[Vc](){return this._intersectHeightfield}get[Wc](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Sn.ANY,this.result=new to,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Sn.ANY,this.result=e.result||new to,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(V0),So.length=0,t.broadphase.aabbQuery(t,V0,So),this.intersectBodies(So),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=xu,r=yu;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const r=this.from;if(Nu(r,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){const o=this.from,a=this.to,l=this.direction,c=new M(0,0,1);e.vmult(c,c);const h=new M;o.vsub(n,h);const u=h.dot(c);a.vsub(n,h);const d=h.dot(c);if(u*d>0||o.distanceTo(a)<u)return;const p=c.dot(l);if(Math.abs(p)<this.precision)return;const g=new M,_=new M,m=new M;o.vsub(n,g);const f=-c.dot(g)/p;l.scale(f,_),o.vadd(_,m),this.reportIntersection(c,m,r,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;const o=Mu;o.from.copy(this.from),o.to.copy(this.to),Jt.pointToLocalFrame(n,e,o.from,o.from),Jt.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=Su;let l,c,h,u;l=c=0,h=u=t.data.length-1;const d=new Je;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<u;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),Jt.pointToWorldFrame(n,e,t.pillarOffset,lr),this._intersectConvex(t.pillarConvex,e,lr,i,r,W0),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),Jt.pointToWorldFrame(n,e,t.pillarOffset,lr),this._intersectConvex(t.pillarConvex,e,lr,i,r,W0)}}}_intersectSphere(t,e,n,i,r){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,d=h**2-4*c*u,p=bu,g=Eu;if(!(d<0))if(d===0)o.lerp(a,d,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,i,-1);else{const _=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){const a=wu,l=X0,c=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,p=this.direction,g=this.from,_=this.to,m=g.distanceTo(_),f=c?c.length:h.length,v=this.result;for(let y=0;!v.shouldStop&&y<f;y++){const x=c?c[y]:y,T=h[x],A=d[x],C=e,L=n;l.copy(u[T[0]]),C.vmult(l,l),l.vadd(L,l),l.vsub(g,l),C.vmult(A,a);const E=p.dot(a);if(Math.abs(E)<this.precision)continue;const S=a.dot(l)/E;if(!(S<0)){p.scale(S,We),We.vadd(g,We),an.copy(u[T[0]]),C.vmult(an,an),L.vadd(an,an);for(let P=1;!v.shouldStop&&P<T.length-1;P++){yn.copy(u[T[P]]),Mn.copy(u[T[P+1]]),C.vmult(yn,yn),C.vmult(Mn,Mn),L.vadd(yn,yn),L.vadd(Mn,Mn);const B=We.distanceTo(g);!(Sn.pointInTriangle(We,an,yn,Mn)||Sn.pointInTriangle(We,yn,an,Mn))||B>m||this.reportIntersection(a,We,r,i,x)}}}}_intersectTrimesh(t,e,n,i,r,o){const a=Tu,l=Iu,c=Du,h=X0,u=Au,d=Cu,p=Ru,g=Lu,_=Pu,m=t.indices;t.vertices;const f=this.from,v=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),Jt.vectorToLocalFrame(n,e,y,u),Jt.pointToLocalFrame(n,e,f,d),Jt.pointToLocalFrame(n,e,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,p.vsub(d,u),u.normalize();const x=d.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let T=0,A=l.length;!this.result.shouldStop&&T!==A;T++){const C=l[T];t.getNormal(C,a),t.getVertex(m[C*3],an),an.vsub(d,h);const L=u.dot(a),E=a.dot(h)/L;if(E<0)continue;u.scale(E,We),We.vadd(d,We),t.getVertex(m[C*3+1],yn),t.getVertex(m[C*3+2],Mn);const S=We.distanceSquared(d);!(Sn.pointInTriangle(We,yn,an,Mn)||Sn.pointInTriangle(We,an,yn,Mn))||S>x||(Jt.vectorToWorldFrame(e,a,_),Jt.pointToWorldFrame(n,e,We,g),this.reportIntersection(_,g,r,i,C))}l.length=0}reportIntersection(t,e,n,i,r){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case Sn.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Sn.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case Sn.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Mi),n.vsub(e,vs),t.vsub(e,bo);const r=Mi.dot(Mi),o=Mi.dot(vs),a=Mi.dot(bo),l=vs.dot(vs),c=vs.dot(bo);let h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};Cn.CLOSEST=l0.CLOSEST;Cn.ANY=l0.ANY;Cn.ALL=l0.ALL;const V0=new Je,So=[],vs=new M,bo=new M,xu=new M,yu=new $e,We=new M,an=new M,yn=new M,Mn=new M;new M;new to;const W0={faceList:[0]},lr=new M,Mu=new Cn,Su=[],bu=new M,Eu=new M,wu=new M;new M;new M;const X0=new M,Tu=new M,Au=new M,Cu=new M,Ru=new M,Pu=new M,Lu=new M;new Je;const Iu=[],Du=new Jt,Mi=new M,cr=new M;function Nu(s,t,e){e.vsub(s,Mi);const n=Mi.dot(t);return t.scale(n,cr),cr.vadd(s,cr),e.distanceTo(cr)}class es extends Oc{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=i+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,r=i.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){const c=i[a];for(l=a+1;l<r;l++){const h=i[l];if(this.needBroadphaseCollision(c,h)){if(!es.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?es.insertionSortX(t):e===1?es.insertionSortY(t):e===2&&es.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){const g=a[p],_=g.position.x;t+=_,e+=_*_;const m=g.position.y;n+=m,i+=m*m;const f=g.position.z;r+=f,o+=f*f}const h=e-t*t*c,u=i-n*n*c,d=o-r*r*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let r="x";i===1&&(r="y"),i===2&&(r="z");const o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class Uu{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class q0{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Qs{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Qs.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new q0,this.jacobianElementB=new q0,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,Y0),a.scale(h,j0),n.invInertiaWorldSolve.vmult(o,K0),i.invInertiaWorldSolve.vmult(l,Z0),t.multiplyVectors(Y0,K0)+e.multiplyVectors(j0,Z0)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=r+o;return a.vmult(t.rotational,hr),c+=hr.dot(t.rotational),l.vmult(e.rotational,hr),c+=hr.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=Fu;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Qs.idCounter=0;const Y0=new M,j0=new M,K0=new M,Z0=new M,hr=new M,Fu=new M;class Ou extends Qs{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){const e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Bu,c=ku,h=i.velocity,u=i.angularVelocity;i.force,i.torque;const d=r.velocity,p=r.angularVelocity;r.force,r.torque;const g=zu,_=this.jacobianElementA,m=this.jacobianElementB,f=this.ni;o.cross(f,l),a.cross(f,c),f.negate(_.spatial),l.negate(_.rotational),m.spatial.copy(f),m.rotational.copy(c),g.copy(r.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);const v=f.dot(g),y=this.restitution+1,x=y*d.dot(f)-y*h.dot(f)+p.dot(c)-u.dot(l),T=this.computeGiMf();return-v*e-x*n-t*T}getImpactVelocityAlongNormal(){const t=Hu,e=Gu,n=Vu,i=Wu,r=Xu;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}}const Bu=new M,ku=new M,zu=new M,Hu=new M,Gu=new M,Vu=new M,Wu=new M,Xu=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class $0 extends Qs{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,r=qu,o=Yu,a=this.t;n.cross(a,r),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}}const qu=new M,Yu=new M;class ls{constructor(t,e,n){n=Uu.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=ls.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}ls.idCounter=0;let eo=class Xc{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Xc.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};eo.idCounter=0;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new Cn;new M;new M;new M;new M(1,0,0),new M(0,1,0),new M(0,0,1);new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;let ju=class extends _t{constructor(t){if(super({type:_t.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new M);const n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){const r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){const l=o[a];n[l]=t[l]-r,i[l]=t[l]+r}}};new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new Je;new M;new Je;new M;new M;new M;new M;new M;new M;new M;new Je;new M;new Jt;new Je;class Ku{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class Zu extends Ku{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t;let u,d,p,g,_,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const f=Ju,v=Qu,y=$u;f.length=a,v.length=a,y.length=a;for(let x=0;x!==a;x++){const T=o[x];y[x]=0,v[x]=T.computeB(h),f[x]=1/T.computeC()}if(a!==0){for(let A=0;A!==c;A++){const C=l[A],L=C.vlambda,E=C.wlambda;L.set(0,0,0),E.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let A=0;A!==a;A++){const C=o[A];u=v[A],d=f[A],m=y[A],_=C.computeGWlambda(),p=d*(u-_-C.eps*m),m+p<C.minForce?p=C.minForce-m:m+p>C.maxForce&&(p=C.maxForce-m),y[A]+=p,g+=p>0?p:-p,C.addToWlambda(p)}if(g*g<r)break}for(let A=0;A!==c;A++){const C=l[A],L=C.velocity,E=C.angularVelocity;C.vlambda.vmul(C.linearFactor,C.vlambda),L.vadd(C.vlambda,L),C.wlambda.vmul(C.angularFactor,C.wlambda),E.vadd(C.wlambda,E)}let x=o.length;const T=1/h;for(;x--;)o[x].multiplier=y[x]*T}return n}}const $u=[],Ju=[],Qu=[];class td{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class ed extends td{constructor(){super(...arguments),this.type=M}constructObject(){return new M}}const de={sphereSphere:_t.types.SPHERE,spherePlane:_t.types.SPHERE|_t.types.PLANE,boxBox:_t.types.BOX|_t.types.BOX,sphereBox:_t.types.SPHERE|_t.types.BOX,planeBox:_t.types.PLANE|_t.types.BOX,convexConvex:_t.types.CONVEXPOLYHEDRON,sphereConvex:_t.types.SPHERE|_t.types.CONVEXPOLYHEDRON,planeConvex:_t.types.PLANE|_t.types.CONVEXPOLYHEDRON,boxConvex:_t.types.BOX|_t.types.CONVEXPOLYHEDRON,sphereHeightfield:_t.types.SPHERE|_t.types.HEIGHTFIELD,boxHeightfield:_t.types.BOX|_t.types.HEIGHTFIELD,convexHeightfield:_t.types.CONVEXPOLYHEDRON|_t.types.HEIGHTFIELD,sphereParticle:_t.types.PARTICLE|_t.types.SPHERE,planeParticle:_t.types.PLANE|_t.types.PARTICLE,boxParticle:_t.types.BOX|_t.types.PARTICLE,convexParticle:_t.types.PARTICLE|_t.types.CONVEXPOLYHEDRON,cylinderCylinder:_t.types.CYLINDER,sphereCylinder:_t.types.SPHERE|_t.types.CYLINDER,planeCylinder:_t.types.PLANE|_t.types.CYLINDER,boxCylinder:_t.types.BOX|_t.types.CYLINDER,convexCylinder:_t.types.CONVEXPOLYHEDRON|_t.types.CYLINDER,heightfieldCylinder:_t.types.HEIGHTFIELD|_t.types.CYLINDER,particleCylinder:_t.types.PARTICLE|_t.types.CYLINDER,sphereTrimesh:_t.types.SPHERE|_t.types.TRIMESH,planeTrimesh:_t.types.PLANE|_t.types.TRIMESH};class nd{get[de.sphereSphere](){return this.sphereSphere}get[de.spherePlane](){return this.spherePlane}get[de.boxBox](){return this.boxBox}get[de.sphereBox](){return this.sphereBox}get[de.planeBox](){return this.planeBox}get[de.convexConvex](){return this.convexConvex}get[de.sphereConvex](){return this.sphereConvex}get[de.planeConvex](){return this.planeConvex}get[de.boxConvex](){return this.boxConvex}get[de.sphereHeightfield](){return this.sphereHeightfield}get[de.boxHeightfield](){return this.boxHeightfield}get[de.convexHeightfield](){return this.convexHeightfield}get[de.sphereParticle](){return this.sphereParticle}get[de.planeParticle](){return this.planeParticle}get[de.boxParticle](){return this.boxParticle}get[de.convexParticle](){return this.convexParticle}get[de.cylinderCylinder](){return this.convexConvex}get[de.sphereCylinder](){return this.sphereConvex}get[de.planeCylinder](){return this.planeConvex}get[de.boxCylinder](){return this.boxConvex}get[de.convexCylinder](){return this.convexConvex}get[de.heightfieldCylinder](){return this.heightfieldCylinder}get[de.particleCylinder](){return this.particleCylinder}get[de.sphereTrimesh](){return this.sphereTrimesh}get[de.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ed,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Ou(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){const d=c*(a.frictionGravity||a.gravity).length();let p=n.invMass+i.invMass;p>0&&(p=1/p);const g=this.frictionEquationPool,_=g.length?g.pop():new $0(n,i,d*p),m=g.length?g.pop():new $0(n,i,d*p);return _.bi=m.bi=n,_.bj=m.bj=i,_.minForce=m.minForce=-d*p,_.maxForce=m.maxForce=d*p,_.ri.copy(t.ri),_.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(_.t,m.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=m.enabled=t.enabled,e.push(_,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];di.setZero(),Ui.setZero(),Fi.setZero();const r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(di.vadd(e.ni,di),Ui.vadd(e.ri,Ui),Fi.vadd(e.rj,Fi)):(di.vsub(e.ni,di),Ui.vadd(e.rj,Ui),Fi.vadd(e.ri,Fi));const o=1/t;Ui.scale(o,n.ri),Fi.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),di.normalize(),di.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=rd,c=od,h=id,u=sd;for(let d=0,p=t.length;d!==p;d++){const g=t[d],_=e[d];let m=null;g.material&&_.material&&(m=n.getContactMaterial(g.material,_.material)||null);const f=g.type&mt.KINEMATIC&&_.type&mt.STATIC||g.type&mt.STATIC&&_.type&mt.KINEMATIC||g.type&mt.KINEMATIC&&_.type&mt.KINEMATIC;for(let v=0;v<g.shapes.length;v++){g.quaternion.mult(g.shapeOrientations[v],l),g.quaternion.vmult(g.shapeOffsets[v],h),h.vadd(g.position,h);const y=g.shapes[v];for(let x=0;x<_.shapes.length;x++){_.quaternion.mult(_.shapeOrientations[x],c),_.quaternion.vmult(_.shapeOffsets[x],u),u.vadd(_.position,u);const T=_.shapes[x];if(!(y.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+T.boundingSphereRadius)continue;let A=null;y.material&&T.material&&(A=n.getContactMaterial(y.material,T.material)||null),this.currentContactMaterial=A||m||n.defaultContactMaterial;const C=y.type|T.type,L=this[C];if(L){let E=!1;y.type<T.type?E=L.call(this,y,T,h,u,l,c,g,_,y,T,f):E=L.call(this,T,y,u,h,c,l,_,g,y,T,f),E&&f&&(n.shapeOverlapKeeper.set(y.id,T.id),n.bodyOverlapKeeper.set(g.id,_.id))}}}}}sphereSphere(t,e,n,i,r,o,a,l,c,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;const d=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,l,c,h,u){const d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,ur),d.ni.scale(d.ni.dot(ur),J0),ur.vsub(J0,d.rj),-ur.dot(d.ni)<=t.radius){if(u)return!0;const p=d.ri,g=d.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(i,g),g.vsub(l.position,g),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,u)}sphereBox(t,e,n,i,r,o,a,l,c,h,u){const d=this.v3pool,p=Id;n.vsub(i,dr),e.getSideNormals(p,o);const g=t.radius;let _=!1;const m=Nd,f=Ud,v=Fd;let y=null,x=0,T=0,A=0,C=null;for(let U=0,Y=p.length;U!==Y&&_===!1;U++){const G=Rd;G.copy(p[U]);const Z=G.length();G.normalize();const ot=dr.dot(G);if(ot<Z+g&&ot>0){const dt=Pd,st=Ld;dt.copy(p[(U+1)%3]),st.copy(p[(U+2)%3]);const Yt=dt.length(),ne=st.length();dt.normalize(),st.normalize();const Xt=dr.dot(dt),K=dr.dot(st);if(Xt<Yt&&Xt>-Yt&&K<ne&&K>-ne){const J=Math.abs(ot-Z-g);if((C===null||J<C)&&(C=J,T=Xt,A=K,y=Z,m.copy(G),f.copy(dt),v.copy(st),x++,u))return!0}}}if(x){_=!0;const U=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,U.ri),U.ni.copy(m),U.ni.negate(U.ni),m.scale(y,m),f.scale(T,f),m.vadd(f,m),v.scale(A,v),m.vadd(v,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(i,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let L=d.get();const E=Dd;for(let U=0;U!==2&&!_;U++)for(let Y=0;Y!==2&&!_;Y++)for(let G=0;G!==2&&!_;G++)if(L.set(0,0,0),U?L.vadd(p[0],L):L.vsub(p[0],L),Y?L.vadd(p[1],L):L.vsub(p[1],L),G?L.vadd(p[2],L):L.vsub(p[2],L),i.vadd(L,E),E.vsub(n,E),E.lengthSquared()<g*g){if(u)return!0;_=!0;const Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(E),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(g,Z.ri),Z.rj.copy(L),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}d.release(L),L=null;const S=d.get(),P=d.get(),B=d.get(),I=d.get(),k=d.get(),F=p.length;for(let U=0;U!==F&&!_;U++)for(let Y=0;Y!==F&&!_;Y++)if(U%3!==Y%3){p[Y].cross(p[U],S),S.normalize(),p[U].vadd(p[Y],P),B.copy(n),B.vsub(P,B),B.vsub(i,B);const G=B.dot(S);S.scale(G,I);let Z=0;for(;Z===U%3||Z===Y%3;)Z++;k.copy(n),k.vsub(I,k),k.vsub(P,k),k.vsub(i,k);const ot=Math.abs(G),dt=k.length();if(ot<p[Z].length()&&dt<g){if(u)return!0;_=!0;const st=this.createContactEquation(a,l,t,e,c,h);P.vadd(I,st.rj),st.rj.copy(st.rj),k.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(i,st.ri),st.ri.vsub(n,st.ri),st.ri.normalize(),st.ri.scale(g,st.ri),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(l.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}d.release(S,P,B,I,k)}planeBox(t,e,n,i,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,u)}convexConvex(t,e,n,i,r,o,a,l,c,h,u,d,p){const g=$d;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,g,d,p)){const _=[],m=Jd;t.clipAgainstHull(n,r,e,i,o,g,-100,100,_);let f=0;for(let v=0;v!==_.length;v++){if(u)return!0;const y=this.createContactEquation(a,l,t,e,c,h),x=y.ri,T=y.rj;g.negate(y.ni),_[v].normal.negate(m),m.scale(_[v].depth,m),_[v].point.vadd(m,x),T.copy(_[v].point),x.vsub(n,x),T.vsub(i,T),x.vadd(n,x),x.vsub(a.position,x),T.vadd(i,T),T.vsub(l.position,T),this.result.push(y),f++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&f&&this.createFrictionFromAverage(f)}}sphereConvex(t,e,n,i,r,o,a,l,c,h,u){const d=this.v3pool;n.vsub(i,Od);const p=e.faceNormals,g=e.faces,_=e.vertices,m=t.radius;let f=!1;for(let v=0;v!==_.length;v++){const y=_[v],x=Hd;o.vmult(y,x),i.vadd(x,x);const T=zd;if(x.vsub(n,T),T.lengthSquared()<m*m){if(u)return!0;f=!0;const A=this.createContactEquation(a,l,t,e,c,h);A.ri.copy(T),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(m,A.ri),x.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let v=0,y=g.length;v!==y&&f===!1;v++){const x=p[v],T=g[v],A=Gd;o.vmult(x,A);const C=Vd;o.vmult(_[T[0]],C),C.vadd(i,C);const L=Wd;A.scale(-m,L),n.vadd(L,L);const E=Xd;L.vsub(C,E);const S=E.dot(A),P=qd;if(n.vsub(C,P),S<0&&P.dot(A)>0){const B=[];for(let I=0,k=T.length;I!==k;I++){const F=d.get();o.vmult(_[T[I]],F),i.vadd(F,F),B.push(F)}if(Cd(B,A,n)){if(u)return!0;f=!0;const I=this.createContactEquation(a,l,t,e,c,h);A.scale(-m,I.ri),A.negate(I.ni);const k=d.get();A.scale(-S,k);const F=d.get();A.scale(-m,F),n.vsub(i,I.rj),I.rj.vadd(F,I.rj),I.rj.vadd(k,I.rj),I.rj.vadd(i,I.rj),I.rj.vsub(l.position,I.rj),I.ri.vadd(n,I.ri),I.ri.vsub(a.position,I.ri),d.release(k),d.release(F),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult);for(let U=0,Y=B.length;U!==Y;U++)d.release(B[U]);return}else for(let I=0;I!==T.length;I++){const k=d.get(),F=d.get();o.vmult(_[T[(I+1)%T.length]],k),o.vmult(_[T[(I+2)%T.length]],F),i.vadd(k,k),i.vadd(F,F);const U=Bd;F.vsub(k,U);const Y=kd;U.unit(Y);const G=d.get(),Z=d.get();n.vsub(k,Z);const ot=Z.dot(Y);Y.scale(ot,G),G.vadd(k,G);const dt=d.get();if(G.vsub(n,dt),ot>0&&ot*ot<U.lengthSquared()&&dt.lengthSquared()<m*m){if(u)return!0;const st=this.createContactEquation(a,l,t,e,c,h);G.vsub(i,st.rj),G.vsub(n,st.ni),st.ni.normalize(),st.ni.scale(m,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(l.position,st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Yt=0,ne=B.length;Yt!==ne;Yt++)d.release(B[Yt]);d.release(k),d.release(F),d.release(G),d.release(dt),d.release(Z);return}d.release(k),d.release(F),d.release(G),d.release(dt),d.release(Z)}for(let I=0,k=B.length;I!==k;I++)d.release(B[I])}}}planeConvex(t,e,n,i,r,o,a,l,c,h,u){const d=Yd,p=jd;p.set(0,0,1),r.vmult(p,p);let g=0;const _=Kd;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,_),p.dot(_)<=0){if(u)return!0;const v=this.createContactEquation(a,l,t,e,c,h),y=Zd;p.scale(p.dot(_),y),d.vsub(y,y),y.vsub(n,v.ri),v.ni.copy(p),d.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,l,c,h,u){const d=e.data,p=t.radius,g=e.elementSize,_=h1,m=c1;Jt.pointToLocalFrame(i,o,n,m);let f=Math.floor((m.x-p)/g)-1,v=Math.ceil((m.x+p)/g)+1,y=Math.floor((m.y-p)/g)-1,x=Math.ceil((m.y+p)/g)+1;if(v<0||x<0||f>d.length||y>d[0].length)return;f<0&&(f=0),v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),f>=d.length&&(f=d.length-1),v>=d.length&&(v=d.length-1),x>=d[0].length&&(x=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);const T=[];e.getRectMinMax(f,y,v,x,T);const A=T[0],C=T[1];if(m.z-p>C||m.z+p<A)return;const L=this.result;for(let E=f;E<v;E++)for(let S=y;S<x;S++){const P=L.length;let B=!1;if(e.getConvexTrianglePillar(E,S,!1),Jt.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,u)),u&&B||(e.getConvexTrianglePillar(E,S,!0),Jt.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,u)),u&&B))return!0;if(L.length-P>2)return}}boxHeightfield(t,e,n,i,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,l,c,h,u){const d=e.data,p=e.elementSize,g=t.boundingSphereRadius,_=a1,m=l1,f=o1;Jt.pointToLocalFrame(i,o,n,f);let v=Math.floor((f.x-g)/p)-1,y=Math.ceil((f.x+g)/p)+1,x=Math.floor((f.y-g)/p)-1,T=Math.ceil((f.y+g)/p)+1;if(y<0||T<0||v>d.length||x>d[0].length)return;v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),T<0&&(T=0),v>=d.length&&(v=d.length-1),y>=d.length&&(y=d.length-1),T>=d[0].length&&(T=d[0].length-1),x>=d[0].length&&(x=d[0].length-1);const A=[];e.getRectMinMax(v,x,y,T,A);const C=A[0],L=A[1];if(!(f.z-g>L||f.z+g<C))for(let E=v;E<y;E++)for(let S=x;S<T;S++){let P=!1;if(e.getConvexTrianglePillar(E,S,!1),Jt.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,u,m,null)),u&&P||(e.getConvexTrianglePillar(E,S,!0),Jt.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,u,m,null)),u&&P))return!0}}sphereParticle(t,e,n,i,r,o,a,l,c,h,u){const d=n1;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;const g=this.createContactEquation(l,a,e,t,c,h);d.normalize(),g.rj.copy(d),g.rj.scale(t.radius,g.rj),g.ni.copy(d),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,l,c,h,u){const d=Qd;d.set(0,0,1),a.quaternion.vmult(d,d);const p=t1;if(i.vsub(a.position,p),d.dot(p)<=0){if(u)return!0;const _=this.createContactEquation(l,a,e,t,c,h);_.ni.copy(d),_.ni.negate(_.ni),_.ri.set(0,0,0);const m=e1;d.scale(d.dot(i),m),i.vsub(m,m),_.rj.copy(m),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}convexParticle(t,e,n,i,r,o,a,l,c,h,u){let d=-1;const p=s1,g=r1;let _=null;const m=i1;if(m.copy(i),m.vsub(n,m),r.conjugate(Q0),Q0.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let f=0,v=t.faces.length;f!==v;f++){const y=[t.worldVertices[t.faces[f][0]]],x=t.worldFaceNormals[f];i.vsub(y[0],tl);const T=-x.dot(tl);if(_===null||Math.abs(T)<Math.abs(_)){if(u)return!0;_=T,d=f,p.copy(x)}}if(d!==-1){const f=this.createContactEquation(l,a,e,t,c,h);p.scale(_,g),g.vadd(i,g),g.vsub(n,g),f.rj.copy(g),p.negate(f.ni),f.ri.set(0,0,0);const v=f.ri,y=f.rj;v.vadd(i,v),v.vsub(l.position,v),y.vadd(n,y),y.vsub(a.position,y),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,l,c,h,u){return this.convexHeightfield(e,t,i,n,o,r,l,a,c,h,u)}particleCylinder(t,e,n,i,r,o,a,l,c,h,u){return this.convexParticle(e,t,i,n,o,r,l,a,c,h,u)}sphereTrimesh(t,e,n,i,r,o,a,l,c,h,u){const d=pd,p=md,g=gd,_=_d,m=vd,f=xd,v=bd,y=fd,x=ud,T=Ed;Jt.pointToLocalFrame(i,o,n,m);const A=t.radius;v.lowerBound.set(m.x-A,m.y-A,m.z-A),v.upperBound.set(m.x+A,m.y+A,m.z+A),e.getTrianglesInAABB(v,T);const C=dd,L=t.radius*t.radius;for(let I=0;I<T.length;I++)for(let k=0;k<3;k++)if(e.getVertex(e.indices[T[I]*3+k],C),C.vsub(m,x),x.lengthSquared()<=L){if(y.copy(C),Jt.pointToWorldFrame(i,o,y,C),C.vsub(n,x),u)return!0;let F=this.createContactEquation(a,l,t,e,c,h);F.ni.copy(x),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(C),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let I=0;I<T.length;I++)for(let k=0;k<3;k++){e.getVertex(e.indices[T[I]*3+k],d),e.getVertex(e.indices[T[I]*3+(k+1)%3],p),p.vsub(d,g),m.vsub(p,f);const F=f.dot(g);m.vsub(d,f);let U=f.dot(g);if(U>0&&F<0&&(m.vsub(d,f),_.copy(g),_.normalize(),U=f.dot(_),_.scale(U,f),f.vadd(d,f),f.distanceTo(m)<t.radius)){if(u)return!0;const G=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,G.ni),G.ni.normalize(),G.ni.scale(t.radius,G.ri),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),Jt.pointToWorldFrame(i,o,f,f),f.vsub(l.position,G.rj),Jt.vectorToWorldFrame(o,G.ni,G.ni),Jt.vectorToWorldFrame(o,G.ri,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}const E=yd,S=Md,P=Sd,B=hd;for(let I=0,k=T.length;I!==k;I++){e.getTriangleVertices(T[I],E,S,P),e.getNormal(T[I],B),m.vsub(E,f);let F=f.dot(B);if(B.scale(F,f),m.vsub(f,f),F=f.distanceTo(m),Cn.pointInTriangle(f,E,S,P)&&F<t.radius){if(u)return!0;let U=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,U.ni),U.ni.normalize(),U.ni.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),Jt.pointToWorldFrame(i,o,f,f),f.vsub(l.position,U.rj),Jt.vectorToWorldFrame(o,U.ni,U.ni),Jt.vectorToWorldFrame(o,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,i,r,o,a,l,c,h,u){const d=new M,p=ad;p.set(0,0,1),r.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,d);const _=new M;_.copy(d),Jt.pointToWorldFrame(i,o,_,d);const m=ld;if(d.vsub(n,m),p.dot(m)<=0){if(u)return!0;const v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(p);const y=cd;p.scale(m.dot(p),y),d.vsub(y,y),v.ri.copy(y),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const di=new M,Ui=new M,Fi=new M,id=new M,sd=new M,rd=new $e,od=new $e,ad=new M,ld=new M,cd=new M,hd=new M,ud=new M;new M;const dd=new M,fd=new M,pd=new M,md=new M,gd=new M,_d=new M,vd=new M,xd=new M,yd=new M,Md=new M,Sd=new M,bd=new Je,Ed=[],ur=new M,J0=new M,wd=new M,Td=new M,Ad=new M;function Cd(s,t,e){let n=null;const i=s.length;for(let r=0;r!==i;r++){const o=s[r],a=wd;s[(r+1)%i].vsub(o,a);const l=Td;a.cross(t,l);const c=Ad;e.vsub(o,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const dr=new M,Rd=new M,Pd=new M,Ld=new M,Id=[new M,new M,new M,new M,new M,new M],Dd=new M,Nd=new M,Ud=new M,Fd=new M,Od=new M,Bd=new M,kd=new M,zd=new M,Hd=new M,Gd=new M,Vd=new M,Wd=new M,Xd=new M,qd=new M;new M;new M;const Yd=new M,jd=new M,Kd=new M,Zd=new M,$d=new M,Jd=new M,Qd=new M,t1=new M,e1=new M,n1=new M,Q0=new $e,i1=new M;new M;const s1=new M,tl=new M,r1=new M,o1=new M,a1=new M,l1=[0],c1=new M,h1=new M;class el{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,r=n.length,o=i.length;let a=0;for(let l=0;l<r;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=h===i[a],c||nl(t,h)}a=0;for(let l=0;l<o;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||nl(e,h)}}}function nl(s,t){s.push((t&4294901760)>>16,t&65535)}const Eo=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`;class u1{constructor(){this.data={keys:[]}}get(t,e){const n=Eo(t,e);return this.data[n]}set(t,e,n){const i=Eo(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Eo(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class d1 extends Uc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new vu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Zu,this.constraints=[],this.narrowphase=new nd(this),this.collisionMatrix=new H0,this.collisionMatrixPrevious=new H0,this.bodyOverlapKeeper=new el,this.shapeOverlapKeeper=new el,this.contactmaterials=[],this.contactMaterialTable=new u1,this.defaultMaterial=new eo("default"),this.defaultContactMaterial=new ls(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof to?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Cn.ALL,n.from=t,n.to=e,n.callback=i,wo.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Cn.ANY,n.from=t,n.to=e,n.result=i,wo.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Cn.CLOSEST,n.from=t,n.to=e,n.result=i,wo.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof mt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let r=0;r<i.length;r++){const o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Ae.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Ae.now();let r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ae.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=_1,i=v1,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=mt.DYNAMIC;let d=-1/0;const p=this.constraints,g=g1;l.length();const _=l.x,m=l.y,f=l.z;let v=0;for(c&&(d=Ae.now()),v=0;v!==r;v++){const I=o[v];if(I.type===u){const k=I.force,F=I.mass;k.x+=F*_,k.y+=F*m,k.z+=F*f}}for(let I=0,k=this.subsystems.length;I!==k;I++)this.subsystems[I].update();c&&(d=Ae.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Ae.now()-d);let y=p.length;for(v=0;v!==y;v++){const I=p[v];if(!I.collideConnected)for(let k=n.length-1;k>=0;k-=1)(I.bodyA===n[k]&&I.bodyB===i[k]||I.bodyB===n[k]&&I.bodyA===i[k])&&(n.splice(k,1),i.splice(k,1))}this.collisionMatrixTick(),c&&(d=Ae.now());const x=m1,T=e.length;for(v=0;v!==T;v++)x.push(e[v]);e.length=0;const A=this.frictionEquations.length;for(v=0;v!==A;v++)g.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,g),c&&(h.narrowphase=Ae.now()-d),c&&(d=Ae.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);const C=e.length;for(let I=0;I!==C;I++){const k=e[I],F=k.bi,U=k.bj,Y=k.si,G=k.sj;let Z;if(F.material&&U.material?Z=this.getContactMaterial(F.material,U.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,F.material&&U.material&&(F.material.friction>=0&&U.material.friction>=0&&F.material.friction*U.material.friction,F.material.restitution>=0&&U.material.restitution>=0&&(k.restitution=F.material.restitution*U.material.restitution)),a.addEquation(k),F.allowSleep&&F.type===mt.DYNAMIC&&F.sleepState===mt.SLEEPING&&U.sleepState===mt.AWAKE&&U.type!==mt.STATIC){const ot=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),dt=U.sleepSpeedLimit**2;ot>=dt*2&&(F.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===mt.DYNAMIC&&U.sleepState===mt.SLEEPING&&F.sleepState===mt.AWAKE&&F.type!==mt.STATIC){const ot=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),dt=F.sleepSpeedLimit**2;ot>=dt*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,U,!0),this.collisionMatrixPrevious.get(F,U)||(xs.body=U,xs.contact=k,F.dispatchEvent(xs),xs.body=F,U.dispatchEvent(xs)),this.bodyOverlapKeeper.set(F.id,U.id),this.shapeOverlapKeeper.set(Y.id,G.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ae.now()-d,d=Ae.now()),v=0;v!==r;v++){const I=o[v];I.wakeUpAfterNarrowphase&&(I.wakeUp(),I.wakeUpAfterNarrowphase=!1)}for(y=p.length,v=0;v!==y;v++){const I=p[v];I.update();for(let k=0,F=I.equations.length;k!==F;k++){const U=I.equations[k];a.addEquation(U)}}a.solve(t,this),c&&(h.solve=Ae.now()-d),a.removeAllEquations();const L=Math.pow;for(v=0;v!==r;v++){const I=o[v];if(I.type&u){const k=L(1-I.linearDamping,t),F=I.velocity;F.scale(k,F);const U=I.angularVelocity;if(U){const Y=L(1-I.angularDamping,t);U.scale(Y,U)}}}this.dispatchEvent(p1),c&&(d=Ae.now());const S=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,S,P);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ae.now()-d),this.stepnumber+=1,this.dispatchEvent(f1);let B=!0;if(this.allowSleep)for(B=!1,v=0;v!==r;v++){const I=o[v];I.sleepTick(this.time),I.sleepState!==mt.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Dn,Nn),t){for(let r=0,o=Dn.length;r<o;r+=2)ys.bodyA=this.getBodyById(Dn[r]),ys.bodyB=this.getBodyById(Dn[r+1]),this.dispatchEvent(ys);ys.bodyA=ys.bodyB=null}if(e){for(let r=0,o=Nn.length;r<o;r+=2)Ms.bodyA=this.getBodyById(Nn[r]),Ms.bodyB=this.getBodyById(Nn[r+1]),this.dispatchEvent(Ms);Ms.bodyA=Ms.bodyB=null}Dn.length=Nn.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Dn,Nn),n){for(let r=0,o=Dn.length;r<o;r+=2){const a=this.getShapeById(Dn[r]),l=this.getShapeById(Dn[r+1]);Un.shapeA=a,Un.shapeB=l,a&&(Un.bodyA=a.body),l&&(Un.bodyB=l.body),this.dispatchEvent(Un)}Un.bodyA=Un.bodyB=Un.shapeA=Un.shapeB=null}if(i){for(let r=0,o=Nn.length;r<o;r+=2){const a=this.getShapeById(Nn[r]),l=this.getShapeById(Nn[r+1]);Fn.shapeA=a,Fn.shapeB=l,a&&(Fn.bodyA=a.body),l&&(Fn.bodyB=l.body),this.dispatchEvent(Fn)}Fn.bodyA=Fn.bodyB=Fn.shapeA=Fn.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Je;const wo=new Cn,Ae=globalThis.performance||{};if(!Ae.now){let s=Date.now();Ae.timing&&Ae.timing.navigationStart&&(s=Ae.timing.navigationStart),Ae.now=()=>Date.now()-s}new M;const f1={type:"postStep"},p1={type:"preStep"},xs={type:mt.COLLIDE_EVENT_NAME,body:null,contact:null},m1=[],g1=[],_1=[],v1=[],Dn=[],Nn=[],ys={type:"beginContact",bodyA:null,bodyB:null},Ms={type:"endContact",bodyA:null,bodyB:null},Un={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Fn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},qr=2.54,Yr=1.27,ce=qr/2,ee=Yr/2,ye=.05715/2,To=.17,qc=.088,fr=.105,il=.108,Ds=.055,ns=.085,Oi=1/360,sl=36,Cs=4.7,x1=.32,y1=.055,M1=.018,pr=.2,S1=.94,rl=.82,Yc=250,zs=[[-ce,-ee],[0,-ee],[ce,-ee],[-ce,ee],[0,ee],[ce,ee]].map(([s,t],e)=>({id:e,x:s,z:t,radius:qc})),Hs=[];for(const s of[-1,1]){for(const[t,e]of[[-ce+fr,-il],[il,ce-fr]])Hs.push({axis:"x",from:t,to:e,edge:s*ee,sign:s});Hs.push({axis:"z",from:-ee+fr,to:ee-fr,edge:s*ce,sign:s})}function b1(){const s=ye*2+8e-4,t=[1,9,2,3,8,10,11,4,12,5,6,13,7,14,15],e=[{number:0,x:-ce/2,z:0}];let n=0;for(let i=0;i<5;i++)for(let r=0;r<=i;r++)e.push({number:t[n++],x:.535+i*s*Math.sqrt(3)/2,z:(r-i/2)*s});return e}function E1(s){return Cs*Math.pow(Math.max(0,Math.min(100,s))/100,.88)}function tr(s){const t=s*Math.PI/180;return{x:Math.cos(t),z:Math.sin(t)}}class w1{constructor(t=()=>{}){this.onEvent=t,this.world=new d1({gravity:new M(0,0,0)}),this.world.allowSleep=!1,this.world.solver.iterations=30,this.world.solver.tolerance=1e-8,this.world.broadphase=new es(this.world),this.world.defaultContactMaterial.friction=0,this.ballMaterial=new eo("ball"),this.railMaterial=new eo("cushion");const e={friction:0,contactEquationStiffness:1e8,contactEquationRelaxation:3};this.world.addContactMaterial(new ls(this.ballMaterial,this.ballMaterial,{...e,restitution:S1})),this.world.addContactMaterial(new ls(this.ballMaterial,this.railMaterial,{...e,restitution:rl})),this.rails=Hs.map(n=>this.createRail(n)),this.balls=[],this.accumulator=0,this.restElapsed=pr,this.reset()}createRail(t){const e=(t.to-t.from)/2,n=(t.from+t.to)/2,i=t.edge+t.sign*Ds/2,r=t.axis==="x"?new M(e,ns/2,Ds/2):new M(Ds/2,ns/2,e),o=t.axis==="x"?new M(n,ns/2,i):new M(i,ns/2,n),a=new mt({mass:0,material:this.railMaterial,position:o,shape:new mo(r)});return a.isRail=!0,this.world.addBody(a),a}createBall(t){const e=new mt({mass:To,material:this.ballMaterial,position:new M(t.x,ye,t.z),shape:new ju(ye),linearDamping:0,angularDamping:0,fixedRotation:!0,linearFactor:new M(1,0,1),angularFactor:new M(0,0,0)}),n={number:t.number,body:e,pocketed:!1,lastX:t.x,lastZ:t.z};return e.ballNumber=t.number,e.addEventListener("collide",({body:i,contact:r})=>{const o=Math.abs(r.getImpactVelocityAlongNormal());t.number===0&&Number.isInteger(i.ballNumber)&&i.ballNumber>0&&this.firstContactPending&&this.recordContact(i.ballNumber),!(o<.12||!i.isRail&&e.id>i.id)&&this.onEvent({type:i.isRail?"rail":"collision",speed:o,number:t.number})}),this.world.addBody(e),n}recordContact(t){this.firstContactPending=!1,this.onEvent({type:"cue_contact",number:t})}reset(){this.firstContactPending=!1;for(const t of this.balls)t.pocketed||this.world.removeBody(t.body);this.balls=b1().map(t=>this.createBall(t)),this.accumulator=0,this.restElapsed=pr}get cue(){return this.balls[0]}get remaining(){return this.balls.slice(1).filter(t=>!t.pocketed).length}get atRest(){return this.restElapsed>=pr}get active(){return this.balls.filter(t=>!t.pocketed)}canStrike(){return this.atRest&&!this.cue.pocketed}strike(t,e){if(!this.canStrike()||!Number.isFinite(e)||e<=0)return!1;const n=tr(t),i=E1(e);return this.restElapsed=0,this.firstContactPending=!0,this.cue.body.applyImpulse(new M(To*i*n.x,0,To*i*n.z)),!0}update(t){this.accumulator+=Math.min(Math.max(t,0),Oi*sl);let e=0;for(;this.accumulator+1e-10>=Oi&&e<sl;)this.step(),this.accumulator-=Oi,e++;return e}step(){if(this.firstContactPending&&!this.cue.pocketed){const{position:e,velocity:n}=this.cue.body;for(const i of this.active){if(!i.number)continue;const r=i.body.position.x-e.x,o=i.body.position.z-e.z;if(r*n.x+o*n.z>0&&Math.hypot(r,o)<=2*ye+1e-6){this.recordContact(i.number);break}}}this.world.step(Oi);let t=!1;for(const e of this.active){const n=e.body;if(n.position.y=ye,n.velocity.y=0,n.angularVelocity.setZero(),this.checkPocket(e))continue;let i=Math.hypot(n.velocity.x,n.velocity.z);i>Cs&&(n.velocity.x*=Cs/i,n.velocity.z*=Cs/i,i=Cs);const r=i-(x1+y1*i)*Oi;if(r<=M1)n.velocity.setZero();else{const a=r/i;n.velocity.x*=a,n.velocity.z*=a,t=!0}const o=[["x",ce],["z",ee]];for(const[a,l]of o)if(Math.abs(n.position[a])>l+ye*1.5){const c=Math.sign(n.position[a]);n.position[a]=c*(l-ye),c*n.velocity[a]>0&&(n.velocity[a]*=-rl),n.aabbNeedsUpdate=!0,this.onEvent({type:"boundary_guard",number:e.number})}}this.restElapsed=t?0:Math.min(pr,this.restElapsed+Oi)}checkPocket(t){const{x:e,z:n}=t.body.position,i=zs.find(r=>Math.hypot(e-r.x,n-r.z)<=r.radius);return i?(t.pocketed=!0,t.body.velocity.setZero(),this.world.removeBody(t.body),this.onEvent({type:"pocket",number:t.number,pocket:i.id}),!0):!1}respotCue(){return this.respotBall(0)}respotBall(t){const e=this.balls.findIndex(r=>r.number===t);if(e<0||!this.balls[e].pocketed||!this.atRest)return!1;const n=(r,o)=>Math.abs(r)<ce-.12&&Math.abs(o)<ee-.12&&this.active.every(({body:a})=>Math.hypot(r-a.position.x,o-a.position.z)>ye*2+.005);let i=null;for(let r=0;r<=8&&!i;r++)for(const o of[1,-1]){const a=o*r*.07;for(let l=0;l<15;l++){const c=(t===0?-ce/2:.535)+(l%2?1:-1)*Math.ceil(l/2)*.07;if(n(c,a)){i={number:t,x:c,z:a};break}}if(i)break}return i?(this.balls[e]=this.createBall(i),!0):!1}}const bn=Object.freeze({PRACTICE:"practice",VERSUS:"eight-ball"}),mr=s=>s>=1&&s<=7?"solids":s>=9&&s<=15?"stripes":null,T1=s=>s==="solids"?"stripes":"solids",ol=(s,t)=>String(s??"").trim().slice(0,24)||`Player ${t+1}`,al=s=>s.filter(t=>Number.isInteger(t)&&t>=1&&t<=15);class A1{constructor(t=["Player 1","Player 2"]){this.names=t.map(ol),this.reset()}reset(){this.players=this.names.map(t=>({name:t,group:null,shots:0,fouls:0})),this.active=0,this.turn=1,this.breakPending=!0,this.shot=null,this.last=null,this.winner=null}rename(t,e){return[0,1].includes(t)?(this.names[t]=ol(e,t),this.players[t].name=this.names[t],!0):!1}begin(t,e){if(this.shot||this.winner!==null)return!1;const n=this.active,i=this.players[n].group;return this.shot={uid:e,player:n,group:i,breakShot:this.breakPending,remaining:al(t),onEight:i!==null&&!t.some(r=>mr(r)===i),first:null,pockets:[]},this.players[n].shots++,!0}event(t){this.shot&&(t.type==="cue_contact"&&this.shot.first===null&&Number.isInteger(t.number)&&t.number>=1&&t.number<=15&&(this.shot.first=t.number),t.type==="pocket"&&Number.isInteger(t.number)&&t.number>=0&&t.number<=15&&!this.shot.pockets.includes(t.number)&&this.shot.pockets.push(t.number))}complete(){const t=this.shot;if(!t)return null;this.shot=null,this.breakPending=!1;const e=t.pockets.includes(0),n=t.pockets.includes(8);let i=e?"Scratch · cue ball pocketed":t.first===null?"Foul · no object ball contacted":null;!i&&!t.breakShot&&(t.onEight&&t.first!==8?i="Foul · contact the 8-ball first":!t.onEight&&(t.first===8||t.group&&mr(t.first)!==t.group)&&(i="Foul · wrong first contact")),i&&this.players[t.player].fouls++;let r=null,o=!1,a=!1;if(n&&!t.breakShot)this.winner=!i&&t.onEight&&t.first===8?t.player:1-t.player;else{a=n&&t.breakShot;const c=t.pockets.map(mr).filter(Boolean);!i&&!t.breakShot&&!t.group&&c.length&&(r=c[0],this.players[t.player].group=r,this.players[1-t.player].group=T1(r));const h=this.players[t.player].group;o=!i&&(h?c.includes(h):c.length>0||a),o||(this.active=1-t.player,this.turn++)}const l=this.winner!==null?this.winner===t.player?"Legal 8-ball · match won":"Illegal 8-ball · match lost":i??(r?`Groups assigned · ${r}`:o?"Legal pocket · continue":"No legal pocket · change player");return this.last={uid:t.uid,player:t.player,firstContact:t.first,pockets:[...t.pockets],breakShot:t.breakShot,foul:i,assigned:r,keepTurn:o,respotEight:a,winner:this.winner,active:this.active,message:l},this.last}snapshot(t){var n;const e=al(t);return{active:this.active,turn:this.turn,breakPending:this.breakPending,winner:this.winner,players:this.players.map(i=>{const r=i.group?e.filter(o=>mr(o)===i.group).length:null;return{...i,remaining:r,cleared:r===null?null:7-r,onEight:r===0}}),last:this.last?{...this.last,pockets:[...this.last.pockets]}:null,shotPlayer:((n=this.shot)==null?void 0:n.player)??null}}}const te=Object.freeze({AIMING:"AIMING",READY:"READY",BACKSWING:"BACKSWING",STRIKING:"STRIKING",BALLS_MOVING:"BALLS_MOVING",FINISHED:"FINISHED",FAULT:"FAULT"}),Ht=Object.freeze({KEYBOARD:"keyboard",HARDWARE:"sticks3",SIMULATION:"simulation"}),Ei=s=>(s%360+360)%360,ll=s=>Number.isFinite(s)&&s>=0&&s<=100,C1=new Set([te.AIMING,te.READY,te.BACKSWING]),cl=(s,t,e)=>Math.max(t,Math.min(e,s));class R1{constructor(t=()=>{}){this.onEvent=t,this.physics=new w1(e=>this.handlePhysicsEvent(e)),this.mode=Ht.KEYBOARD,this.gameType=bn.PRACTICE,this.match=new A1,this.shotSerial=0,this.connections={hardware:!1,simulation:!1},this.resetGame()}resetGame(){return this.physics.reset(),this.match.reset(),this.angle=0,this.power=65,this.pullbackMm=65,this.locked=!1,this.shots=0,this.scratch=!1,this.strikeAnimation=null,this.lastShotId=null,this.lastShotUid=null,this.state=this.readyState(),this.onEvent({type:"reset"}),!0}get remainingNumbers(){return this.physics.active.map(t=>t.number).filter(t=>t>0)}setGameType(t){return!Object.values(bn).includes(t)||this.strikeAnimation||this.state===te.BALLS_MOVING?!1:t===this.gameType?!0:(this.gameType=t,this.resetGame())}setPlayerName(t,e){return this.match.rename(t,e)}get connectionSource(){return this.mode===Ht.SIMULATION?"simulation":"hardware"}get remoteConnected(){return this.connections[this.connectionSource]}readyState(){return this.mode!==Ht.KEYBOARD&&!this.remoteConnected?te.FAULT:te.AIMING}get canAim(){return C1.has(this.state)&&!this.strikeAnimation}setAimAngle(t){return!this.canAim||this.locked||!Number.isFinite(t)?!1:(this.angle=Ei(t),!0)}setShotPower(t){return!this.canAim||!ll(t)?!1:(this.power=t,!0)}setPullback(t){return!this.canAim||!Number.isFinite(t)||t<0||t>Yc?!1:(this.pullbackMm=t,this.locked&&(this.state=t>0?te.BACKSWING:te.READY),!0)}lockAim(){return this.canAim?(this.locked=!0,this.state=te.READY,!0):!1}unlockAim(){return this.canAim?(this.locked=!1,this.state=te.AIMING,!0):!1}strike(t=this.power,{source:e="keyboard",shotId:n=null,angle:i=this.angle}={}){if(!this.canAim||!this.physics.canStrike()||!ll(t)||t<=0||!Number.isFinite(i)||(e==="keyboard"?this.mode!==Ht.KEYBOARD:e!==this.connectionSource||this.mode===Ht.KEYBOARD||!this.remoteConnected))return!1;const r=Ei(i),o=Math.abs((r-this.angle+540)%360-180);if(this.locked&&o>1)return!1;this.locked||(this.angle=r),this.power=t,this.lockAim();const a=this.pullbackMm;return this.pullbackMm=Math.max(this.pullbackMm,Math.min(220,25+t*1.7)),this.state=te.BACKSWING,this.strikeAnimation={source:e,shotId:n,time:0,initialPullbackMm:a,pullbackMm:this.pullbackMm,duration:.27,angle:this.angle,power:t,player:this.gameType===bn.VERSUS?this.match.active:null},!0}setConnectionStatus(t,e="hardware"){return Object.hasOwn(this.connections,e)?(this.connections[e]=!!t,this.mode!==Ht.KEYBOARD&&e===this.connectionSource&&(!t&&this.state!==te.BALLS_MOVING&&this.state!==te.FINISHED?(this.strikeAnimation=null,this.locked=!1,this.state=te.FAULT):t&&this.state===te.FAULT&&(this.state=te.AIMING)),!0):!1}setControlMode(t){return Object.values(Ht).includes(t)?(t===this.mode||(this.mode=t,this.state!==te.BALLS_MOVING&&this.state!==te.FINISHED&&(this.strikeAnimation=null,this.locked=!1,this.state=this.readyState())),!0):!1}get cuePullbackMm(){const t=this.strikeAnimation;if(!t)return this.pullbackMm;if(t.time<.11)return t.initialPullbackMm+(t.pullbackMm-t.initialPullbackMm)*t.time/.11;const e=cl((t.time-.11)/(t.duration-.11),0,1);return t.pullbackMm*(1-e*e)}update(t){const e=cl(t,0,.1);let n=e;if(this.strikeAnimation){const i=this.strikeAnimation;if(i.time+=e,n=0,i.time>=.11&&(this.state=te.STRIKING),i.time>=i.duration){const r=this.physics.strike(i.angle,i.power);this.strikeAnimation=null,r?(this.shots++,this.lastShotUid=++this.shotSerial,this.lastShotId=i.shotId,this.gameType===bn.VERSUS&&this.match.begin(this.remainingNumbers,this.lastShotUid),this.scratch=!1,this.state=te.BALLS_MOVING,this.onEvent({type:"strike",speed:i.power/100,shotId:i.shotId,shotUid:this.lastShotUid,player:i.player}),n=Math.max(0,i.time-i.duration)):(this.locked=!1,this.state=this.readyState())}}if(this.state===te.BALLS_MOVING&&(this.physics.update(n),this.physics.atRest)){this.physics.cue.pocketed&&(this.physics.respotCue(),this.onEvent({type:"respot"}));const i=this.gameType===bn.VERSUS?this.match.complete():null;i!=null&&i.respotEight&&(this.physics.respotBall(8)?this.onEvent({type:"respot",number:8}):(this.match.winner=1-i.player,i.winner=this.match.winner,i.message="Unable to re-spot 8-ball · rack ended")),this.locked=!1;const r=this.gameType===bn.VERSUS?this.match.winner!==null:this.physics.remaining===0;this.state=r?te.FINISHED:this.readyState(),i&&this.onEvent({type:"turn_complete",...i}),this.onEvent({type:"shot_end",shotUid:this.lastShotUid}),r&&this.onEvent({type:"finished",winner:this.match.winner})}}handlePhysicsEvent(t){t.type==="pocket"&&t.number===0&&(this.scratch=!0),this.gameType===bn.VERSUS&&this.match.event(t),this.onEvent(t)}getGameState(){return{state:this.state,angle_deg:this.angle,power:this.power,pullback_mm:this.pullbackMm,locked:this.locked,shots:this.shots,score:15-this.physics.remaining,remaining_balls:this.physics.remaining,shot_id:this.lastShotId,shot_uid:this.lastShotUid,game_type:this.gameType,match:this.gameType===bn.VERSUS?this.match.snapshot(this.remainingNumbers):null,scratch:this.scratch,mode:this.mode,connected:this.connections.hardware,simulation_connected:this.connections.simulation}}}const jc=Math.PI/180,P1=1.5,L1=.65,I1=1600,D1=.055,hl=["ax","ay","az","gx","gy","gz"],jr=s=>Math.hypot(...s),no=s=>{const t=jr(s);return s.map(e=>e/t)},ha=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],ul=s=>(s+540)%360-180,N1=(s,t,e)=>Math.max(t,Math.min(e,s));function ua(s,t){const[e,n,i,r]=s,o=ha([n,i,r],t).map(l=>2*l),a=ha([n,i,r],o);return t.map((l,c)=>l+e*o[c]+a[c])}function Ao(s){const[t,e]=ua(s,[-1,0,0]);return Math.hypot(t,e)>.25?Math.atan2(e,t)/jc:null}function U1(s){const[t,e,n]=no(s);return n<-.9999?[0,1,0,0]:no([1+n,e,-t,0])}function F1(s,t,e){const[n,i,r,o]=s,[a,l,c]=t;return no([n+(-i*a-r*l-o*c)*e/2,i+(n*a+r*c-o*l)*e/2,r+(n*l+o*a-i*c)*e/2,o+(n*c+i*l-r*a)*e/2])}class O1{constructor(){this.reset()}reset(){this.state="uncalibrated",this.angle=null,this.bias=null,this.q=null,this.lastMs=null,this.calStart=null,this.samples=[],this.progress=0,this.reason="Calibrate with cue held still"}start(t){this.reset(),this.origin=Ei(t),this.state="calibrating",this.reason="Keep StickS3 still for 1.6 seconds"}get status(){var t;return{state:this.state,progress:this.progress,angle:this.angle,bias:((t=this.bias)==null?void 0:t.slice())??null,reason:this.reason}}reanchor(t){if(this.state!=="tracking"||!this.q)return!1;const e=Ao(this.q);return e===null?(this.reset(),this.reason="Cue near vertical · recalibrate aim",!1):(this.reference=e,this.origin=Ei(t),this.angle=this.origin,!0)}linearAcceleration(t){if(this.state!=="tracking"||!this.q||!hl.every(o=>Number.isFinite(t[o]))||!Number.isFinite(t.sensor_timestamp_ms))return null;const e=ua([this.q[0],-this.q[1],-this.q[2],-this.q[3]],[0,0,1]),n=t.ax-e[0],i=t.ay-e[1],r=t.az-e[2];return{timestamp_ms:t.sensor_timestamp_ms,axial_g:-n,lateral_g:Math.hypot(i,r),gyro_dps:Math.hypot(t.gx,t.gy,t.gz)}}update(t){if(this.state==="uncalibrated"||!hl.every(h=>Number.isFinite(t[h]))||!Number.isFinite(t.sensor_timestamp_ms))return null;const e=t.sensor_timestamp_ms,n=[t.ax,t.ay,t.az],i=[t.gx,t.gy,t.gz],r=jr(n),o=this.lastMs===null?0:(e-this.lastMs)/1e3;if(this.lastMs=e,o<0||o>.15)return this.reset(),this.reason="Sensor timing interrupted; recalibrate",null;if(this.state==="calibrating"){if(r<.94||r>1.06||jr(i)>3)return this.calStart=null,this.samples=[],this.progress=0,this.reason="Movement detected; hold still",null;if(this.calStart===null&&(this.calStart=e),this.samples.push({a:n,g:i}),this.progress=N1((e-this.calStart)/I1,0,1),this.progress<1||this.samples.length<40)return null;const h=_=>[0,1,2].map(m=>this.samples.reduce((f,v)=>f+v[_][m],0)/this.samples.length),u=h("g"),d=h("a"),p=Math.max(...[0,1,2].map(_=>Math.sqrt(this.samples.reduce((m,f)=>m+(f.g[_]-u[_])**2,0)/this.samples.length))),g=Math.max(...[0,1,2].map(_=>Math.sqrt(this.samples.reduce((m,f)=>m+(f.a[_]-d[_])**2,0)/this.samples.length)));return p>.7||g>.025?(this.calStart=null,this.samples=[],this.progress=0,this.reason="Hold still until calibration completes",null):(this.q=U1(d),this.reference=Ao(this.q),this.reference===null?(this.reset(),this.reason="Cue too vertical; hold it nearer horizontal",null):(this.bias=u,this.angle=this.origin,this.state="tracking",this.reason="Relative aim active",this.samples=[],this.angle))}if(o<=0)return this.angle;let a=i.map((h,u)=>h-this.bias[u]).map(h=>Math.abs(h)<L1?0:h).map(h=>h*jc);if(r>.92&&r<1.08&&jr(i)<150){const h=ua([this.q[0],-this.q[1],-this.q[2],-this.q[3]],[0,0,1]),u=ha(no(n),h);a=a.map((d,p)=>d+P1*u[p])}this.q=F1(this.q,a,o);const l=Ao(this.q);if(l===null)return this.reason="Cue near vertical; horizontal aim held",this.angle;this.reason="Relative aim active";const c=Ei(this.origin-ul(l-this.reference));return this.angle=Ei(this.angle+o/(D1+o)*ul(c-this.angle)),this.angle}}const Qi=(s,t,e)=>Math.max(t,Math.min(e,s)),wi=["light","medium","strong"],io=3,so=Object.freeze({low:{threshold:1.18,gain:.91},normal:{threshold:1,gain:1},high:{threshold:.82,gain:1.09}}),Ns=(s,t)=>.75*Math.max(0,t)/.231+.25*Math.max(0,s)/3.494,B1=[Ns(.351,.0512),Ns(1.741,.1643),Ns(3.494,.231)],oi=Object.freeze({version:3,source:"default",baseline:0,noise:.004,minPeak:.12,minImpulse:.012,minDuration:.045,anchors:Object.freeze(B1)}),ii=s=>{const t=[...s].sort((n,i)=>n-i),e=Math.floor(t.length/2);return t.length?t.length%2?t[e]:(t[e-1]+t[e])/2:NaN};function cs(s){return!!s&&s.version===3&&["default","personal"].includes(s.source)&&Number.isFinite(s.baseline)&&Math.abs(s.baseline)<=.15&&Number.isFinite(s.noise)&&s.noise>=0&&s.noise<=.04&&Number.isFinite(s.minPeak)&&s.minPeak>=.075&&s.minPeak<=.26&&Number.isFinite(s.minImpulse)&&s.minImpulse>=.006&&s.minImpulse<=.045&&Number.isFinite(s.minDuration)&&s.minDuration>=.035&&s.minDuration<=.085&&Array.isArray(s.anchors)&&s.anchors.length===3&&s.anchors.every((t,e,n)=>Number.isFinite(t)&&t>.025&&t<=20&&(!e||t>n[e-1]*1.1))}function da(s){const t=cs(s)?s:oi;return{...t,anchors:[...t.anchors]}}function k1(s,t,e=oi,n="normal"){var u;const i=cs(e)?e:oi,r=Ns(s,t)*(((u=so[n])==null?void 0:u.gain)??1),[o,a,l]=i.anchors,c=[0,o,a,l,l*1.36],h=[0,18,53,85,100];for(let d=1;d<c.length;d++)if(r<=c[d])return Math.round(Qi(h[d-1]+(h[d]-h[d-1])*(r-c[d-1])/(c[d]-c[d-1]),4,100));return 100}function z1(s,t){if(!t||!Number.isFinite(t.offset)||!Number.isFinite(t.noise))return{ok:!1,reason:"A stationary baseline is required"};const e=wi.map(a=>s[a]??[]);if(e.some(a=>a.length<io))return{ok:!1,reason:"Capture three trials at each strength"};if(e.some(a=>a.some(l=>![l.peak_g,l.impulse_gs,l.positive_seconds].every(c=>Number.isFinite(c)&&c>0))))return{ok:!1,reason:"Invalid trial features"};const n=e.map(a=>a.map(l=>Ns(l.peak_g,l.impulse_gs))),i=n.map(ii);if(i[1]<i[0]*1.2||i[2]<i[1]*1.2)return{ok:!1,reason:"Strength groups overlap; repeat with three distinct comfortable speeds"};const r=n.map((a,l)=>(Math.max(...a)-Math.min(...a))/i[l]),o={version:3,source:"personal",baseline:Qi(t.offset,-.15,.15),noise:Qi(t.noise,.001,.04),minPeak:Qi(Math.max(t.noise*5,ii(e[0].map(a=>a.peak_g))*.3),.075,.26),minImpulse:Qi(ii(e[0].map(a=>a.impulse_gs))*.24,.006,.045),minDuration:Qi(ii(e[0].map(a=>a.positive_seconds))*.36,.035,.085),anchors:i};return cs(o)?{ok:!0,profile:o,warning:r.some(a=>a>.65)?"Trials vary widely; repeat for more consistent strength.":""}:{ok:!1,reason:"Calibration outside supported bounds; retry"}}const Bi=(s,t,e)=>Math.max(t,Math.min(e,s));class c0{constructor(t=oi,e="normal"){this.configure(t,e)}configure(t,e="normal"){this.profile=da(t),this.sensitivity=Object.hasOwn(so,e)?e:"normal",this.reset()}reset(){this.phase="WAIT_STILL",this.lastMs=null,this.filtered=0,this.raw=0,this.quiet=0,this.quietSamples=[],this.baseline=this.profile.baseline,this.noise=this.profile.noise,this.backImpulse=0,this.backAt=null,this.candidate=[],this.forward=null,this.pullback=0,this.reason="Hold still after locking aim",this.lastDecision=null}get thresholds(){const t=so[this.sensitivity].threshold;return{start:Bi(Math.max(this.profile.minPeak*.46,this.noise*5)*t,.04,.16),peak:Bi(Math.max(this.profile.minPeak,this.noise*7)*t,.065,.32),impulse:Bi(this.profile.minImpulse*t,.006,.06),duration:this.profile.minDuration,brake:Bi(Math.max(.045,this.noise*3.5)*t,.03,.11)}}get status(){const t=this.forward;return{phase:this.phase,reason:this.reason,pullback:this.pullback,filtered:this.filtered,raw:this.raw,baseline:this.baseline,noise:this.noise,metrics:t?this.features(t):null,lastDecision:this.lastDecision,thresholds:this.thresholds}}features(t){const e=t.axialEnergy/(t.axialEnergy+t.lateralEnergy+1e-9);return{power:k1(t.peak,t.impulse,this.profile,this.sensitivity),peak_g:t.peak,impulse_gs:t.impulse,velocity_proxy_ms:t.impulse*9.80665,axial_share:e,positive_seconds:t.positiveTime,braking_gs:t.braking,mean_gyro_dps:t.gyroTime/(t.positiveTime||1),rear_evidence:t.rearEvidence}}abort(t){this.lastDecision={accepted:!1,reason:t,features:this.forward?this.features(this.forward):null},this.phase="WAIT_STILL",this.quiet=0,this.quietSamples=[],this.candidate=[],this.forward=null,this.pullback=0,this.backAt=null,this.backImpulse=0,this.reason=t}beginForward(){this.phase="FORWARD",this.reason="Forward stroke · waiting for braking",this.pullback=Math.max(this.pullback,35),this.forward={elapsed:0,positiveTime:0,impulse:0,peak:0,axialEnergy:0,lateralEnergy:0,gyroTime:0,braking:0,brakeTime:0,negative:0,rawPositive:0,stopTime:0,rearEvidence:this.backImpulse>.007};for(const t of this.candidate)this.accumulate(t);this.candidate=[]}accumulate(t){const e=this.forward,n=this.thresholds;e.elapsed+=t.dt,t.axial>n.start&&e.rawPositive++,t.filtered>n.start?(e.positiveTime+=t.dt,e.impulse+=t.filtered*t.dt,e.peak=Math.max(e.peak,t.filtered),e.axialEnergy+=t.axial*t.axial*t.dt,e.lateralEnergy+=t.lateral*t.lateral*t.dt,e.gyroTime+=t.gyro*t.dt,e.negative=0,e.brakeTime=0,e.braking=0,e.stopTime=0):t.filtered<-n.brake?(e.brakeTime+=t.dt,e.braking+=-t.filtered*t.dt,e.negative++,e.stopTime=0):t.quiet?e.stopTime+=t.dt:e.stopTime=0}update({timestamp_ms:t,axial_g:e,lateral_g:n,gyro_dps:i}){if(this.phase==="FIRED"||![t,e,n,i].every(Number.isFinite)||n<0||i<0)return null;const r=this.lastMs===null?0:(t-this.lastMs)/1e3;if(this.lastMs=t,r<=0)return r<0&&this.reset(),null;if(r>.15)return this.reset(),this.reason="Sample gap · re-arm while still",null;this.raw=e-this.baseline;const o=Math.abs(this.raw-this.filtered)>.09?.023:.035;this.filtered+=r/(o+r)*(this.raw-this.filtered);const a=this.filtered,l=this.thresholds,c=Math.abs(a)<Math.max(.06,this.noise*4)&&n<.14&&i<35;if(this.phase==="WAIT_STILL"){if(c?(this.quiet+=r,this.quietSamples.push(e)):(this.quiet=0,this.quietSamples=[]),this.quiet>=.2&&this.quietSamples.length>=6){const u=ii(this.quietSamples),d=ii(this.quietSamples.map(p=>Math.abs(p-u)));Math.abs(u-this.profile.baseline)<.1&&(this.baseline=u,this.noise=Bi(Math.max(this.profile.noise,1.4826*d),.001,.04)),this.filtered=0,this.phase="READY",this.reason="Ready · short straight thrust, then stop"}return null}const h={dt:r,filtered:a,axial:this.raw,lateral:n,gyro:i,quiet:c};if(this.phase==="READY"||this.phase==="BACKSWING")return this.backAt!==null&&t-this.backAt>2800&&(this.phase="READY",this.pullback=0,this.backImpulse=0,this.backAt=null),a<-l.start&&this.raw<-.035&&(this.backImpulse+=-a*r,this.backAt=t,this.backImpulse>.007&&(this.phase="BACKSWING",this.reason="Rear motion detected",this.pullback=Bi(20+this.backImpulse*900,20,100))),a>l.start?(this.candidate.push(h),this.candidate.length>=2&&this.beginForward()):this.candidate=[],null;if(this.phase==="FORWARD"){this.accumulate(h);const u=this.forward,d=this.features(u),p=d.mean_gyro_dps>180?.57:.52,g=u.peak>=l.peak&&u.impulse>=l.impulse&&u.positiveTime>=l.duration&&u.rawPositive>=2&&u.elapsed<=.85&&d.axial_share>=p,_=u.negative>=2&&u.brakeTime>=.03&&u.braking>=Math.max(.0018,l.brake*.04),m=u.rearEvidence&&u.stopTime>=.105&&u.positiveTime>=Math.max(.075,l.duration)&&u.impulse>=l.impulse*1.22&&d.axial_share>=.64;if(_||m){if(!g)return u.peak<l.peak*.9||u.impulse<l.impulse*.75?(this.lastDecision={accepted:!1,reason:"Small preparatory pulse ignored",features:d},this.phase=this.backImpulse>.007?"BACKSWING":"READY",this.forward=null,this.candidate=[],this.reason="Ready · small preparatory pulse ignored",this.pullback=0):this.abort(d.axial_share<p?"Rejected · lateral/rotational motion":"Rejected · incomplete stroke"),null;const f={...d,completion:_?"signed_brake":"rear_thrust_stop"};return this.phase="FIRED",this.reason="Stroke recognized",this.lastDecision={accepted:!0,reason:this.reason,features:f},f}(u.elapsed>.85||u.elapsed>.25&&u.positiveTime<.04)&&this.abort("Rejected · no valid forward/brake sequence")}return null}}const H1=()=>Object.fromEntries(wi.map(s=>[s,[]]));class G1{constructor(){this.cancel()}get active(){return["baseline","ready","capturing","complete","review"].includes(this.phase)}get level(){return wi.find(t=>this.trials[t].length<io)??null}get total(){return wi.reduce((t,e)=>t+this.trials[e].length,0)}get status(){var t,e,n;return{phase:this.phase,reason:this.reason,level:this.level,total:this.total,trials:structuredClone(this.trials),baseline:this.baseline,progress:this.progress,profile:((t=this.result)==null?void 0:t.profile)??null,warning:((e=this.result)==null?void 0:e.warning)??"",detector:((n=this.detector)==null?void 0:n.status)??null}}cancel(t="Start with a still, calibrated StickS3; no shots will be fired."){this.phase="idle",this.reason=t,this.baseline=null,this.baselineSamples=[],this.lastMs=null,this.baselineSince=null,this.trials=H1(),this.detector=null,this.progress=0,this.result=null,this.trialStart=null}start(){this.cancel(),this.phase="baseline",this.reason="Hold still for 1.2 seconds to measure residual noise"}capture(){return this.phase!=="ready"||!this.level?!1:(this.phase="capturing",this.trialStart=null,this.detector=new c0({...oi,baseline:this.baseline.offset,noise:this.baseline.noise},"high"),this.reason=`Hold still briefly, then make one ${this.level} stroke`,!0)}retryLast(){if(!["ready","complete","review"].includes(this.phase)||this.total===0)return!1;const t=[...wi].reverse().find(e=>this.trials[e].length);return this.trials[t].pop(),this.result=null,this.detector=null,this.phase="ready",this.reason=`Retake a ${t} trial`,!0}update(t){if(!this.active||!t||![t.timestamp_ms,t.axial_g,t.lateral_g,t.gyro_dps].every(Number.isFinite))return;const e=t.timestamp_ms,n=this.lastMs===null?0:e-this.lastMs;if(this.lastMs=e,n<0||n>150){this.phase==="baseline"?(this.baselineSamples=[],this.baselineSince=null,this.progress=0):this.phase==="capturing"&&(this.phase="ready",this.detector=null,this.reason="Sample gap · capture again");return}if(this.phase==="baseline"){if(Math.abs(t.axial_g)>.14||t.lateral_g>.09||t.gyro_dps>5){this.baselineSamples=[],this.baselineSince=null,this.progress=0,this.reason="Movement detected · hold still";return}if(this.baselineSince===null&&(this.baselineSince=e),this.baselineSamples.push(t.axial_g),this.progress=Math.min(1,(e-this.baselineSince)/1200),this.progress>=1&&this.baselineSamples.length>=35){const i=ii(this.baselineSamples),r=Math.max(.001,1.4826*ii(this.baselineSamples.map(o=>Math.abs(o-i))));if(r>.04){this.baselineSamples=[],this.baselineSince=null,this.progress=0,this.reason="Noisy baseline · keep the cue still";return}this.baseline={offset:i,noise:r},this.phase="ready",this.reason="Baseline recorded · capture light trial 1"}}else if(this.phase==="capturing"){this.trialStart===null&&(this.trialStart=e);const i=this.detector.update(t);this.reason=this.detector.reason,i?(this.trials[this.level].push(i),this.total===wi.length*io?(this.result=z1(this.trials,this.baseline),this.phase=this.result.ok?"complete":"review",this.reason=this.result.ok?"Personal profile ready · Apply to use it":this.result.reason):(this.phase="ready",this.reason=`Trial recorded · capture next ${this.level} stroke`)):e-this.trialStart>8e3&&(this.phase="ready",this.reason="No accepted stroke in 8 seconds · retry",this.detector=null)}}}const ei=(s,t,e)=>typeof s=="number"&&Number.isFinite(s)&&s>=t&&s<=e,Co=s=>ei(s,-360,360),V1=s=>s==="simulation"?Ht.SIMULATION:Ht.HARDWARE;class W1{constructor(t){this.game=t,this.latestIds={hardware:-1,simulation:-1},this.telemetry={hardware:null,simulation:null},this.lastResult=null,this.motionAim=new O1,this.hardwareTrim=0,this.strokeProfile=da(oi),this.sensitivity="normal",this.stroke=new c0(this.strokeProfile,this.sensitivity),this.strokeCalibration=new G1,this.strokeTrace=[],this.lastStrokeSample=null,this.lastAimShotUid=t.lastShotUid,this.lastHardwareMs=null,this.strokeArmed=!1,this.lastStroke=null,this.buttonCounter=null,this.buttonFeedback="Waiting for MP2 button sample"}result(t,e){return this.lastResult={ok:t,reason:e,type:"game_state",...this.game.getGameState()}}resetMotionAim(){this.motionAim.reset(),this.hardwareTrim=0,this.stroke.reset(),this.strokeArmed=!1,this.lastStroke=null,this.strokeCalibration.cancel(),this.strokeTrace=[],this.lastStrokeSample=null,this.lastAimShotUid=this.game.lastShotUid}configureStroke(t,e="normal"){return!cs(t)||!Object.hasOwn(so,e)||this.game.locked||this.game.strikeAnimation||this.game.state==="BALLS_MOVING"||this.strokeCalibration.active?!1:(this.strokeProfile=da(t),this.sensitivity=e,this.stroke.configure(this.strokeProfile,e),this.strokeArmed=!1,!0)}startStrokeCalibration(){return this.game.mode!==Ht.HARDWARE||!this.game.connections.hardware||!this.game.canAim||this.game.locked||this.motionAim.state!=="tracking"?!1:(this.strokeCalibration.start(),this.strokeArmed=!1,this.stroke.reset(),this.strokeTrace=[],!0)}endStrokeCalibration(t){this.strokeCalibration.cancel(t),this.motionAim.reanchor(this.game.angle)&&(this.hardwareTrim=0),this.stroke.reset(),this.strokeArmed=!1}applyStrokeCalibration(){const t=this.strokeCalibration.status.profile;return!cs(t)||this.game.locked||!this.game.canAim?!1:(this.endStrokeCalibration("Personal profile applied"),this.configureStroke(t,this.sensitivity))}toggleHardwareLock(){return this.game.mode!==Ht.HARDWARE||!this.game.connections.hardware?{ok:!1,reason:"Select connected StickS3 Controller"}:this.game.canAim?this.strokeCalibration.active?{ok:!1,reason:"Ignored: stroke calibration in progress"}:this.motionAim.state!=="tracking"?{ok:!1,reason:"Calibrate aim first"}:(this.game.locked?(this.game.unlockAim(),this.motionAim.reanchor(this.game.angle)&&(this.hardwareTrim=0)):this.game.lockAim(),this.stroke.reset(),this.strokeArmed=!1,this.game.setPullback(0),{ok:!0,reason:this.game.locked?"Button: aim locked":"Button: aim unlocked"}):{ok:!1,reason:"Ignored: balls moving"}}startMotionCalibration(){return this.strokeCalibration.active||this.game.mode!==Ht.HARDWARE||!this.game.connections.hardware||!this.game.canAim||this.game.locked?!1:(this.strokeCalibration.cancel(),this.lastAimShotUid=this.game.lastShotUid,this.hardwareTrim=0,this.motionAim.start(this.game.angle),!0)}fineAim(t){return this.strokeCalibration.active||!this.game.canAim||this.game.locked||!Number.isFinite(t)?!1:this.game.mode===Ht.HARDWARE&&this.game.connections.hardware?this.game.setAimAngle(this.game.angle+t)?(["tracking","calibrating"].includes(this.motionAim.state)&&(this.hardwareTrim+=t),!0):!1:this.game.mode===Ht.KEYBOARD&&this.game.setAimAngle(this.game.angle+t)}get strokeStatus(){return this.game.mode!==Ht.HARDWARE?null:this.strokeCalibration.active?{phase:"CALIBRATION",reason:"Stroke Lab active · gameplay strikes disabled"}:this.game.canAim?this.game.locked?this.stroke.status:{phase:"AIMING",reason:"Lock aim to arm the next stroke"}:{phase:"BUSY",reason:"Wait until all balls stop"}}processStroke(t,e=this.motionAim.linearAcceleration(t)){if(!this.game.connections.hardware||this.strokeCalibration.active)return null;if(this.game.mode!==Ht.HARDWARE||!this.game.canAim||!this.game.locked||this.motionAim.state!=="tracking")return this.strokeArmed&&(this.stroke.reset(),this.strokeArmed=!1),null;if(this.strokeArmed||(this.stroke.reset(),this.strokeArmed=!0,this.game.setPullback(0)),!e)return null;const n=this.stroke.update(e);return this.game.pullbackMm!==this.stroke.pullback&&this.game.setPullback(this.stroke.pullback),n?(this.lastStroke=n,this.receive({type:"strike",shot_id:this.latestIds.hardware+1,angle_deg:this.game.angle,power:n.power},"hardware")):null}receive(t,e){if(!["hardware","simulation"].includes(e))return this.result(!1,"unknown_source");if(!t||typeof t!="object"||Array.isArray(t))return this.result(!1,"invalid_message");if(t.type==="connection")return typeof t.connected!="boolean"?this.result(!1,"invalid_connection"):(this.game.setConnectionStatus(t.connected,e),t.connected||(this.telemetry[e]=null,e==="hardware"&&(this.resetMotionAim(),this.buttonCounter=null,this.lastHardwareMs=null,this.buttonFeedback="Disconnected")),this.result(!0,"connection"));if(!this.game.connections[e])return this.result(!1,"disconnected");if(t.type==="telemetry"){const n={};for(const a of["ax","ay","az","gx","gy","gz","tof_mm","hz","angle_deg","power"])typeof t[a]=="number"&&Number.isFinite(t[a])&&(n[a]=t[a]);if(ei(t.sensor_timestamp_ms,0,Number.MAX_SAFE_INTEGER)&&(n.sensor_timestamp_ms=t.sensor_timestamp_ms),ei(t.received_at_ms,0,864e13)&&(n.received_at_ms=t.received_at_ms),typeof t.esp_now_connected=="boolean"&&(n.esp_now_connected=t.esp_now_connected),e==="hardware"&&Number.isFinite(n.sensor_timestamp_ms)){const a=this.lastHardwareMs===null?0:n.sensor_timestamp_ms-this.lastHardwareMs;this.lastHardwareMs=n.sensor_timestamp_ms,(a<0||a>150)&&(this.buttonCounter=null,this.buttonFeedback="Timing gap · recalibrate aim",this.resetMotionAim(),this.motionAim.reason="Sensor timing interrupted; recalibrate",this.game.mode===Ht.HARDWARE&&this.game.canAim&&this.game.locked&&(this.game.unlockAim(),this.game.setPullback(0)))}let i=null;const r=this.strokeCalibration.phase==="capturing",o=r?this.strokeCalibration.total:0;if(e==="hardware"&&this.game.mode===Ht.HARDWARE&&(this.motionAim.update(n)!==null&&(this.game.canAim&&!this.game.locked&&this.game.lastShotUid!==this.lastAimShotUid&&(this.lastAimShotUid=this.game.lastShotUid,this.motionAim.reanchor(this.game.angle)&&(this.hardwareTrim=0)),this.motionAim.state==="tracking"&&Number.isFinite(this.motionAim.angle)&&(n.angle_deg=this.motionAim.angle,this.game.canAim&&!this.game.locked&&!this.strokeCalibration.active&&this.game.setAimAngle(this.motionAim.angle+this.hardwareTrim))),i=this.motionAim.linearAcceleration(n),i?(this.lastStrokeSample={...i},this.strokeCalibration.active&&this.strokeCalibration.update(i)):this.strokeCalibration.active&&this.motionAim.state!=="tracking"&&this.strokeCalibration.cancel("Aim calibration lost · recalibrate aim first")),e==="hardware"&&Number.isInteger(t.button_presses)&&ei(t.button_presses,0,4294967295)){const a=t.button_presses,l=this.buttonCounter;this.buttonCounter=a,n.button_presses=a,l===null?this.buttonFeedback="Button connected":a!==l&&(a-l>>>0!==1?this.buttonFeedback="Skipped counter jump; press again":this.buttonFeedback=this.toggleHardwareLock().reason),n.button_feedback=this.buttonFeedback}if(this.telemetry[e]=n,e==="hardware"){const a=this.processStroke(n,i);if(i){const l=this.strokeCalibration.active?this.strokeCalibration.detector:this.stroke;this.strokeTrace.push({ms:i.timestamp_ms,raw:i.axial_g,filtered:r?(l==null?void 0:l.filtered)??null:this.strokeArmed?l.filtered:null,fired:!!(a!=null&&a.ok)||r&&this.strokeCalibration.total>o}),this.strokeTrace.length>170&&this.strokeTrace.splice(0,this.strokeTrace.length-170)}if(this.lastStroke&&(n.power=this.lastStroke.power),a)return a}return this.result(!0,"telemetry")}if(this.strokeCalibration.active&&e==="hardware"&&["aim","ready","strike","calibration"].includes(t.type))return t.type==="strike"&&Number.isSafeInteger(t.shot_id)&&t.shot_id>=0&&Co(t.angle_deg)&&ei(t.power,1,100)&&(this.latestIds.hardware=Math.max(this.latestIds.hardware,t.shot_id)),this.result(!1,"stroke_calibration_active");if(this.game.mode!==V1(e))return this.result(!1,"inactive_mode");if(t.type==="aim")return!Co(t.angle_deg)||t.power!==void 0&&!ei(t.power,0,100)||t.pullback_mm!==void 0&&!ei(t.pullback_mm,0,Yc)?this.result(!1,"invalid_aim"):this.game.canAim?(this.game.locked||this.game.setAimAngle(t.angle_deg),t.power!==void 0&&this.game.setShotPower(t.power),t.pullback_mm!==void 0&&this.game.setPullback(t.pullback_mm),this.result(!0,"aim")):this.result(!1,"state_rejected");if(t.type==="ready")return this.result(this.game.lockAim(),"ready");if(t.type==="calibration")return this.game.unlockAim()?(this.game.setAimAngle(0),this.game.setPullback(0),this.result(!0,"calibration")):this.result(!1,"state_rejected");if(t.type==="strike"){if(!Number.isSafeInteger(t.shot_id)||t.shot_id<0||!Co(t.angle_deg)||!ei(t.power,1,100))return this.result(!1,"invalid_strike");if(t.shot_id<=this.latestIds[e])return this.result(!1,"duplicate_or_stale_shot");this.latestIds[e]=t.shot_id;const n=this.game.strike(t.power,{source:e,shotId:t.shot_id,angle:Ei(t.angle_deg)});return this.result(n,n?"strike_accepted":"strike_rejected")}return this.result(!1,"unknown_message")}}class X1{constructor(t,e){this.protocol=t,this.bridgeStatus=e,this.socket=null,this.closed=!1,this.reconnect=null,this.connect()}url(t){return`${location.protocol==="https:"?"wss":"ws"}://${location.host}/motion-pool?role=${t}`}connect(){if(this.closed)return;const t=new WebSocket(this.url("game"));this.socket=t,t.onopen=()=>this.bridgeStatus(!0),t.onmessage=e=>{try{const n=JSON.parse(e.data),i=this.protocol.receive(n.message,n.source);this.send(i)}catch{this.send({type:"game_state",ok:!1,reason:"invalid_json",...this.protocol.game.getGameState()})}},t.onclose=()=>{this.bridgeStatus(!1),this.protocol.receive({type:"connection",connected:!1},"hardware"),this.protocol.receive({type:"connection",connected:!1},"simulation"),this.closed||(this.reconnect=setTimeout(()=>this.connect(),1500))},t.onerror=()=>this.bridgeStatus(!1)}send(t){var e;((e=this.socket)==null?void 0:e.readyState)===WebSocket.OPEN&&this.socket.send(JSON.stringify(t))}stop(){var t;this.closed=!0,clearTimeout(this.reconnect),(t=this.socket)==null||t.close()}}class q1{constructor(t,e=()=>{}){this.gameSocket=t,this.onStatus=e,this.socket=null,this.shotId=0}connect(){this.socket&&this.socket.readyState<WebSocket.CLOSING||(this.socket=new WebSocket(this.gameSocket.url("simulator")),this.socket.onopen=()=>{this.send({type:"connection",connected:!0}),this.onStatus(!0)},this.socket.onclose=()=>this.onStatus(!1),this.socket.onerror=()=>this.onStatus(!1))}send(t){var e;return((e=this.socket)==null?void 0:e.readyState)!==WebSocket.OPEN?!1:(this.socket.send(JSON.stringify(t)),!0)}disconnect(){var t;this.send({type:"connection",connected:!1}),(t=this.socket)==null||t.close()}aim(t,e,n){return this.send({type:"aim",angle_deg:t,power:e,pullback_mm:n})}strike(t,e){return this.send({type:"strike",shot_id:++this.shotId,angle_deg:t,power:e})}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const h0="180",rs={ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Y1=0,dl=1,j1=2,Kc=1,Zc=2,Gn=3,ai=0,qe=1,rn=2,si=0,os=1,fa=2,fl=3,pl=4,K1=5,Si=100,Z1=101,$1=102,J1=103,Q1=104,tf=200,ef=201,nf=202,sf=203,pa=204,ma=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,df=213,ff=214,ga=0,_a=1,va=2,hs=3,xa=4,ya=5,Ma=6,Sa=7,$c=0,pf=1,mf=2,ri=0,gf=1,_f=2,vf=3,Jc=4,xf=5,yf=6,Mf=7,Qc=300,us=301,ds=302,ba=303,Ea=304,go=306,Gs=1e3,Ti=1001,wa=1002,_n=1003,Sf=1004,gr=1005,wn=1006,Ro=1007,Ai=1008,Rn=1009,th=1010,eh=1011,Vs=1012,u0=1013,Ci=1014,Xn=1015,er=1016,d0=1017,f0=1018,Ws=1020,nh=35902,ih=35899,sh=1021,rh=1022,mn=1023,Xs=1026,qs=1027,oh=1028,p0=1029,ah=1030,m0=1031,g0=1033,Kr=33776,Zr=33777,$r=33778,Jr=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,La=37492,Ia=37496,Da=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,ka=37814,za=37815,Ha=37816,Ga=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,ja=36494,Ka=36495,Za=36283,$a=36284,Ja=36285,Qa=36286,bf=3200,Ef=3201,lh=0,wf=1,ni="",Ne="srgb",fs="srgb-linear",ro="linear",oe="srgb",ki=7680,ml=519,Tf=512,Af=513,Cf=514,ch=515,Rf=516,Pf=517,Lf=518,If=519,gl=35044,_l=35048,vl="300 es",Tn=2e3,oo=2001;class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const Us=Math.PI/180,Ys=180/Math.PI;function Ii(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Gt(s,t,e){return Math.max(t,Math.min(e,s))}function _0(s,t){return(s%t+t)%t}function Df(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Nf(s,t,e){return s!==t?(e-s)/(t-s):0}function Fs(s,t,e){return(1-e)*s+e*t}function Uf(s,t,e,n){return Fs(s,t,1-Math.exp(-e*n))}function Ff(s,t=1){return t-Math.abs(_0(s,t*2)-t)}function Of(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Bf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function kf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function zf(s,t){return s+Math.random()*(t-s)}function Hf(s){return s*(.5-Math.random())}function Gf(s){s!==void 0&&(xl=s);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vf(s){return s*Us}function Wf(s){return s*Ys}function Xf(s){return(s&s-1)===0&&s!==0}function qf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jf(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ts(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Rs={DEG2RAD:Us,RAD2DEG:Ys,generateUUID:Ii,clamp:Gt,euclideanModulo:_0,mapLinear:Df,inverseLerp:Nf,lerp:Fs,damp:Uf,pingpong:Ff,smoothstep:Of,smootherstep:Bf,randInt:kf,randFloat:zf,randFloatSpread:Hf,seededRandom:Gf,degToRad:Vf,radToDeg:Wf,isPowerOfTwo:Xf,ceilPowerOfTwo:qf,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:jf,normalize:ze,denormalize:ts};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class li{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*_,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,f*v);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}const x=a*v;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new N,yl=new li;class Bt{constructor(t,e,n,i,r,o,a,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],y=i[4],x=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*_+a*v+l*T,r[3]=o*m+a*y+l*A,r[6]=o*f+a*x+l*C,r[1]=c*_+h*v+u*T,r[4]=c*m+h*y+u*A,r[7]=c*f+h*x+u*C,r[2]=d*_+p*v+g*T,r[5]=d*m+p*y+g*A,r[8]=d*f+p*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new Bt;function hh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kf(){const s=ao("canvas");return s.style.display="block",s}const Ml={};function js(s){s in Ml||(Ml[s]=!0,console.warn(s))}function Zf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Sl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const s={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fs]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}const $t=$f();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function as(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zi;class Jf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=ao("canvas")),zi.width=t.width,zi.height=t.height;const i=zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ao("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qf=0;class v0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Io(i[o].image)):r.push(Io(i[o]))}else r=Io(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tp=0;const Do=new N;class Ge extends Li{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Ti,i=Ti,r=wn,o=Ai,a=mn,l=Rn,c=Ge.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ii(),this.name="",this.source=new v0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Qc;Ge.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,T=(f+1)/2,A=(h+d)/4,C=(u+_)/4,L=(g+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=C/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=L/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=L/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ep extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ge(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new v0(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends ep{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uh extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),vr.subVectors(this.max,Ss),Hi.subVectors(t.a,Ss),Gi.subVectors(t.b,Ss),Vi.subVectors(t.c,Ss),Kn.subVectors(Gi,Hi),Zn.subVectors(Vi,Gi),fi.subVectors(Hi,Vi);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-fi.z,fi.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,fi.z,0,-fi.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-fi.y,fi.x,0];return!No(e,Hi,Gi,Vi,vr)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Hi,Gi,Vi,vr))?!1:(xr.crossVectors(Kn,Zn),e=[xr.x,xr.y,xr.z],No(e,Hi,Gi,Vi,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new N,new N,new N,new N,new N,new N,new N,new N],ln=new N,_r=new nr,Hi=new N,Gi=new N,Vi=new N,Kn=new N,Zn=new N,fi=new N,Ss=new N,vr=new N,xr=new N,pi=new N;function No(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){pi.fromArray(s,r);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ip=new nr,bs=new N,Uo=new N;class ir{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Uo)),this.expandByPoint(bs.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bn=new N,Fo=new N,yr=new N,$n=new N,Oo=new N,Mr=new N,Bo=new N;class sr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Fo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=$n.dot(this.direction),l=-$n.dot(yr),c=$n.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Fo).addScaledVector(yr,d),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Oo.subVectors(e,t),Mr.subVectors(n,t),Bo.crossVectors(Oo,Mr);let o=this.direction.dot(Bo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,t);const l=a*this.direction.dot(Mr.crossVectors($n,Mr));if(l<0)return null;const c=a*this.direction.dot(Oo.cross($n));if(c<0||l+c>o)return null;const h=-a*$n.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),o=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Jn.crossVectors(n,Ke),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Jn.crossVectors(n,Ke)),Jn.normalize(),Sr.crossVectors(Ke,Jn),i[0]=Jn.x,i[4]=Sr.x,i[8]=Ke.x,i[1]=Jn.y,i[5]=Sr.y,i[9]=Ke.y,i[2]=Jn.z,i[6]=Sr.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],y=n[7],x=n[11],T=n[15],A=i[0],C=i[4],L=i[8],E=i[12],S=i[1],P=i[5],B=i[9],I=i[13],k=i[2],F=i[6],U=i[10],Y=i[14],G=i[3],Z=i[7],ot=i[11],dt=i[15];return r[0]=o*A+a*S+l*k+c*G,r[4]=o*C+a*P+l*F+c*Z,r[8]=o*L+a*B+l*U+c*ot,r[12]=o*E+a*I+l*Y+c*dt,r[1]=h*A+u*S+d*k+p*G,r[5]=h*C+u*P+d*F+p*Z,r[9]=h*L+u*B+d*U+p*ot,r[13]=h*E+u*I+d*Y+p*dt,r[2]=g*A+_*S+m*k+f*G,r[6]=g*C+_*P+m*F+f*Z,r[10]=g*L+_*B+m*U+f*ot,r[14]=g*E+_*I+m*Y+f*dt,r[3]=v*A+y*S+x*k+T*G,r[7]=v*C+y*P+x*F+T*Z,r[11]=v*L+y*B+x*U+T*ot,r[15]=v*E+y*I+x*Y+T*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+_*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,y=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,x=h*_*c-g*u*c+g*a*p-o*_*p-h*a*f+o*u*f,T=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,A=e*v+n*y+i*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=v*C,t[1]=(_*d*r-u*m*r-_*i*p+n*m*p+u*i*f-n*d*f)*C,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*f+n*l*f)*C,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*C,t[4]=y*C,t[5]=(h*m*r-g*d*r+g*i*p-e*m*p-h*i*f+e*d*f)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*f-e*l*f)*C,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*C,t[12]=T*C,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,v=l*c,y=l*h,x=l*u,T=n.x,A=n.y,C=n.z;return i[0]=(1-(_+f))*T,i[1]=(p+x)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(p-x)*A,i[5]=(1-(d+f))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(g+y)*C,i[9]=(m-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Wi.set(i[0],i[1],i[2]).length();const o=Wi.set(i[4],i[5],i[6]).length(),a=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const c=1/r,h=1/o,u=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Tn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Tn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Tn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new N,cn=new fe,sp=new N(0,0,0),rp=new N(1,1,1),Jn=new N,Sr=new N,Ke=new N,El=new fe,wl=new li;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class x0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let op=0;const Tl=new N,Xi=new li,kn=new fe,br=new N,Es=new N,ap=new N,lp=new li,Al=new N(1,0,0),Cl=new N(0,1,0),Rl=new N(0,0,1),Pl={type:"added"},cp={type:"removed"},qi={type:"childadded",child:null},ko={type:"childremoved",child:null};class Ce extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new N,e=new Pn,n=new li,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Bt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new x0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?br.copy(t):br.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Es,br,this.up):kn.lookAt(br,Es,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(kn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new N,zn=new N,zo=new N,Hn=new N,Yi=new N,ji=new N,Ll=new N,Ho=new N,Go=new N,Vo=new N,Wo=new Me,Xo=new Me,qo=new Me;class dn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hn.subVectors(i,e),zn.subVectors(n,e),zo.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(zn),l=hn.dot(zo),c=zn.dot(zn),h=zn.dot(zo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,n),qo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),zn.subVectors(t,e),hn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),hn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Yi.subVectors(i,n),ji.subVectors(r,n),Ho.subVectors(t,n);const l=Yi.dot(Ho),c=ji.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,i);const h=Yi.dot(Go),u=ji.dot(Go);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Yi,o);Vo.subVectors(t,r);const p=Yi.dot(Vo),g=ji.dot(Vo);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ji,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ll.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Ll,a);const f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Yi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=_0(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yo(o,r,t+1/3),this.g=Yo(o,r,t),this.b=Yo(o,r,t-1/3)}return $t.colorSpaceToWorking(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return $t.workingToColorSpace(Be.copy(this),t),Math.round(Gt(Be.r*255,0,255))*65536+Math.round(Gt(Be.g*255,0,255))*256+Math.round(Gt(Be.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ne){$t.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Er);const n=Fs(Qn.h,Er.h,e),i=Fs(Qn.s,Er.s,e),r=Fs(Qn.l,Er.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Vt;Vt.NAMES=dh;let hp=0;class Di extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=os,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new N,wr=new ht;let up=0;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gl&&(t.usage=this.usage),t}}class fh extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ph extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const en=new fe,jo=new Ce,Ki=new N,Ze=new nr,ws=new nr,Ie=new N;class we extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?ph:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Ze.min,ws.min),Ze.expandByPoint(Ie),Ie.addVectors(Ze.max,ws.max),Ze.expandByPoint(Ie)):(Ze.expandByPoint(ws.min),Ze.expandByPoint(ws.max))}Ze.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Ie.add(Ki)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;const c=new N,h=new N,u=new N,d=new ht,p=new ht,g=new ht,_=new N,m=new N;function f(L,E,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(_),a[E].add(_),a[S].add(_),l[L].add(m),l[E].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,E=v.length;L<E;++L){const S=v[L],P=S.start,B=S.count;for(let I=P,k=P+B;I<k;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new N,x=new N,T=new N,A=new N;function C(L){T.fromBufferAttribute(i,L),A.copy(T);const E=a[L];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(A,E);const P=x.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,E=v.length;L<E;++L){const S=v[L],P=S.start,B=S.count;for(let I=P,k=P+B;I<k;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new on(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new fe,mi=new sr,Tr=new ir,Dl=new N,Ar=new N,Cr=new N,Rr=new N,Ko=new N,Pr=new N,Nl=new N,Lr=new N;class ie extends Ce{constructor(t=new we,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ko.fromBufferAttribute(u,t),o?Pr.addScaledVector(Ko,h):Pr.addScaledVector(Ko.sub(e),h))}e.add(Pr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(Tr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Tr,Dl)===null||mi.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,T=y;x<T;x+=3){const A=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);i=Ir(this,f,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=Ir(this,o,t,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,T=y;x<T;x+=3){const A=x,C=x+1,L=x+2;i=Ir(this,f,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,y=m+1,x=m+2;i=Ir(this,o,t,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function fp(s,t,e,n,i,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ai,a),l===null)return null;Lr.copy(a),Lr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:s}}function Ir(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ar),s.getVertexPosition(l,Cr),s.getVertexPosition(c,Rr);const h=fp(s,t,e,n,Ar,Cr,Rr,Nl);if(h){const u=new N;dn.getBarycoord(Nl,Ar,Cr,Rr,u),i&&(h.uv=dn.getInterpolatedAttribute(i,a,l,c,u,new ht)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};dn.getNormal(Ar,Cr,Rr,d.normal),h.face=d,h.barycoord=u}return h}class gn extends we{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(_,m,f,v,y,x,T,A,C,L,E){const S=x/C,P=T/L,B=x/2,I=T/2,k=A/2,F=C+1,U=L+1;let Y=0,G=0;const Z=new N;for(let ot=0;ot<U;ot++){const dt=ot*P-I;for(let st=0;st<F;st++){const Yt=st*S-B;Z[_]=Yt*v,Z[m]=dt*y,Z[f]=k,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[f]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(st/C),u.push(1-ot/L),Y+=1}}for(let ot=0;ot<L;ot++)for(let dt=0;dt<C;dt++){const st=d+dt+F*ot,Yt=d+dt+F*(ot+1),ne=d+(dt+1)+F*(ot+1),Xt=d+(dt+1)+F*ot;l.push(st,Yt,Xt),l.push(Yt,ne,Xt),G+=6}a.addGroup(p,G,E),p+=G,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ps(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(s){const t={};for(let e=0;e<s.length;e++){const n=ps(s[e]);for(const i in n)t[i]=n[i]}return t}function pp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const mp={clone:ps,merge:He};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gh extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new N,Ul=new ht,Fl=new ht;class sn extends gh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Fl),e.subVectors(Fl,Ul)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,$i=1;class vp extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Zi,$i,t,e);i.layers=this.layers,this.add(i);const r=new sn(Zi,$i,t,e);r.layers=this.layers,this.add(r);const o=new sn(Zi,$i,t,e);o.layers=this.layers,this.add(o);const a=new sn(Zi,$i,t,e);a.layers=this.layers,this.add(a);const l=new sn(Zi,$i,t,e);l.layers=this.layers,this.add(l);const c=new sn(Zi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class _h extends Ge{constructor(t=[],e=us,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xp extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _h(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:si});r.uniforms.tEquirect.value=e;const o=new ie(i,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=wn),new vp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class qn extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yp={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class y0{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new y0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mp extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const $o=new N,Sp=new N,bp=new Bt;class Vn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$o.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bp.getNormalMatrix(t),i=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new ir,Ep=new ht(.5,.5),Dr=new N;class M0{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],y=r[13],x=r[14],T=r[15];if(i[0].setComponents(c-o,p-h,f-g,T-v).normalize(),i[1].setComponents(c+o,p+h,f+g,T+v).normalize(),i[2].setComponents(c+a,p+u,f+_,T+y).normalize(),i[3].setComponents(c-a,p-u,f-_,T-y).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,p-d,f-m,T-x).normalize();else if(i[4].setComponents(c-l,p-d,f-m,T-x).normalize(),e===Tn)i[5].setComponents(c+l,p+d,f+m,T+x).normalize();else if(e===oo)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=Ep.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Dr.x=i.normal.x>0?t.max.x:t.min.x,Dr.y=i.normal.y>0?t.max.y:t.min.y,Dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rr extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lo=new N,co=new N,Ol=new fe,Ts=new sr,Nr=new ir,Jo=new N,Bl=new N;class ho extends Ce{constructor(t=new we,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)lo.fromBufferAttribute(e,i-1),co.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=lo.distanceTo(co);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;Ol.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Ol);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),v=h.getX(_+1),y=Ur(this,t,Ts,l,f,v,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Ur(this,t,Ts,l,_,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=Ur(this,t,Ts,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=Ur(this,t,Ts,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ur(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(lo.fromBufferAttribute(a,i),co.fromBufferAttribute(a,r),e.distanceSqToSegment(lo,co,Jo,Bl)>n)return;Jo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Jo);if(!(c<t.near||c>t.far))return{distance:c,point:Bl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const kl=new N,zl=new N;class wp extends ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)kl.fromBufferAttribute(e,i),zl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kl.distanceTo(zl);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tp extends ho{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class vh extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new fe,t0=new sr,Fr=new ir,Or=new N;class Ap extends Ce{constructor(t=new we,e=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;Hl.copy(i).invert(),t0.copy(t.ray).applyMatrix4(Hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);Or.fromBufferAttribute(u,m),Gl(Or,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Or.fromBufferAttribute(u,g),Gl(Or,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gl(s,t,e,n,i,r,o){const a=t0.distanceSqToPoint(s);if(a<e){const l=new N;t0.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class uo extends Ge{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xh extends Ge{constructor(t,e,n=Ci,i,r,o,a=_n,l=_n,c,h=Xs,u=1){if(h!==Xs&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new v0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yh extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class S0 extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new S0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ks extends we{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function v(){const x=new N,T=new N;let A=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const E=[],S=L/r,P=S*(e-t)+t;for(let B=0;B<=i;B++){const I=B/i,k=I*l+a,F=Math.sin(k),U=Math.cos(k);T.x=P*F,T.y=-S*n+m,T.z=P*U,u.push(T.x,T.y,T.z),x.set(F,C,U).normalize(),d.push(x.x,x.y,x.z),p.push(I,1-S),E.push(g++)}_.push(E)}for(let L=0;L<i;L++)for(let E=0;E<r;E++){const S=_[E][L],P=_[E+1][L],B=_[E+1][L+1],I=_[E][L+1];(t>0||E!==0)&&(h.push(S,P,I),A+=3),(e>0||E!==r-1)&&(h.push(P,B,I),A+=3)}c.addGroup(f,A,0),f+=A}function y(x){const T=g,A=new ht,C=new N;let L=0;const E=x===!0?t:e,S=x===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;const P=g;for(let B=0;B<=i;B++){const k=B/i*l+a,F=Math.cos(k),U=Math.sin(k);C.x=E*U,C.y=m*S,C.z=E*F,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=F*.5+.5,A.y=U*.5*S+.5,p.push(A.x,A.y),g++}for(let B=0;B<i;B++){const I=T+B,k=P+B;x===!0?h.push(k,k+1,I):h.push(k+1,k,I),L+=3}c.addGroup(f,L,x===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],r=[],o=[],a=new N,l=new fe;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Gt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Gt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class b0 extends Ln{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cp extends b0{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function E0(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Br=new N,Qo=new E0,ta=new E0,ea=new E0;class Rp extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Br.subVectors(i[0],i[1]).add(i[0]),c=Br);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Br.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ta.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),ea.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ta.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ea.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Qo.calc(l),ta.calc(l),ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Pp(s,t){const e=1-s;return e*e*t}function Lp(s,t){return 2*(1-s)*s*t}function Ip(s,t){return s*s*t}function Os(s,t,e,n){return Pp(s,t)+Lp(s,e)+Ip(s,n)}function Dp(s,t){const e=1-s;return e*e*e*t}function Np(s,t){const e=1-s;return 3*e*e*s*t}function Up(s,t){return 3*(1-s)*s*s*t}function Fp(s,t){return s*s*s*t}function Bs(s,t,e,n,i){return Dp(s,t)+Np(s,e)+Up(s,n)+Fp(s,i)}class Mh extends Ln{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,i.x,r.x,o.x,a.x),Bs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Op extends Ln{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,i.x,r.x,o.x,a.x),Bs(t,i.y,r.y,o.y,a.y),Bs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sh extends Ln{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bp extends Ln{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends Ln{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kp extends Ln{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y),Os(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Vl(a,l.x,c.x,h.x,u.x),Vl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Wl=Object.freeze({__proto__:null,ArcCurve:Cp,CatmullRomCurve3:Rp,CubicBezierCurve:Mh,CubicBezierCurve3:Op,EllipseCurve:b0,LineCurve:Sh,LineCurve3:Bp,QuadraticBezierCurve:bh,QuadraticBezierCurve3:kp,SplineCurve:Eh});class zp extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Wl[i.type]().fromJSON(i))}return this}}class Xl extends zp{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new bh(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Mh(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new b0(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wh extends Xl{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Xl().fromJSON(i))}return this}}function Hp(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Th(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qp(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const p=s[d],g=s[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zs(r,o,e,a,l,c,0),o}function Th(s,t,e,n,i){let r;if(i===i2(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ql(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ql(o/n|0,s[o],s[o+1],r);return r&&ms(r,r.next)&&(Js(r),r=r.next),r}function Pi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||ve(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&$p(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Vp(s,n,i,r):Gp(s)){t.push(l.i,s.i,c.i),Js(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Wp(Pi(s),t),Zs(s,t,e,n,i,r,2)):o===2&&Xp(s,t,e,n,i,r):Zs(Pi(s),t,e,n,i,r,1);break}}}function Gp(s){const t=s.prev,e=s,n=s.next;if(ve(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),p=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ps(i,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vp(s,t,e,n){const i=s.prev,r=s,o=s.next;if(ve(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),f=e0(p,g,t,e,n),v=e0(_,m,t,e,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=f&&x&&x.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ps(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ps(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ms(n,i)&&Ch(n,e,e.next,i)&&$s(n,i)&&$s(i,n)&&(t.push(n.i,e.i,i.i),Js(e),Js(e.next),e=s=i),e=e.next}while(e!==s);return Pi(e)}function Xp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t2(o,a)){let l=Rh(o,a);o=Pi(o,o.next),l=Pi(l,l.next),Zs(o,t,e,n,i,r,0),Zs(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function qp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Th(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Qp(c))}i.sort(Yp);for(let r=0;r<i.length;r++)e=jp(i[r],e);return e}function Yp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jp(s,t){const e=Kp(s,t);if(!e)return t;const n=Rh(e,s);return Pi(n,n.next),Pi(e,e.next)}function Kp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(ms(s,e))return e;do{if(ms(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ah(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);$s(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Zp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Zp(s,t){return ve(s.prev,s,t.prev)<0&&ve(t.next,s,s.next)<0}function $p(s,t,e,n){let i=s;do i.z===0&&(i.z=e0(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jp(i)}function Jp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function e0(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Qp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ah(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ps(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ah(s,t,e,n,i,r,o,a)}function t2(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!e2(s,t)&&($s(s,t)&&$s(t,s)&&n2(s,t)&&(ve(s.prev,s,t.prev)||ve(s,t.prev,t))||ms(s,t)&&ve(s.prev,s,s.next)>0&&ve(t.prev,t,t.next)>0)}function ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ms(s,t){return s.x===t.x&&s.y===t.y}function Ch(s,t,e,n){const i=zr(ve(s,t,e)),r=zr(ve(s,t,n)),o=zr(ve(e,n,s)),a=zr(ve(e,n,t));return!!(i!==r&&o!==a||i===0&&kr(s,e,t)||r===0&&kr(s,n,t)||o===0&&kr(e,s,n)||a===0&&kr(e,t,n))}function kr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zr(s){return s>0?1:s<0?-1:0}function e2(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function $s(s,t){return ve(s.prev,s,s.next)<0?ve(s,t,s.next)>=0&&ve(s,s.prev,t)>=0:ve(s,t,s.prev)<0||ve(s,s.next,t)<0}function n2(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rh(s,t){const e=n0(s.i,s.x,s.y),n=n0(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ql(s,t,e,n){const i=n0(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Js(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function n0(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i2(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class s2{static triangulate(t,e,n=2){return Hp(t,e,n)}}class ks{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ks.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Yl(t),jl(n,t);let o=t.length;e.forEach(Yl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,jl(n,e[l]);const a=s2.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Wn extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*d-o;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const y=v+c*f,x=v+c*(f+1),T=v+1+c*(f+1),A=v+1+c*f;p.push(y,x,A),p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class w0 extends we{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,p=new N,g=new ht;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const v=f+m,y=v,x=v+n+1,T=v+n+2,A=v+1;a.push(y,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new w0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class T0 extends we{constructor(t=new wh([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(i,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let p=d.shape;const g=d.holes;ks.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const v=g[m];ks.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=ks.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){const v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=_.length;m<f;m++){const v=_[m],y=v[0]+u,x=v[1]+u,T=v[2]+u;n.push(y,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return r2(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new T0(n,t.curveSegments)}}function r2(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class A0 extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,d=new N,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const v=[],y=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const y=h[f][v+1],x=h[f][v],T=h[f+1][v],A=h[f+1][v+1];(f!==0||o>0)&&p.push(y,x,A),(f!==n-1||l<Math.PI)&&p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fo extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ee extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class o2 extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class a2 extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class l2 extends rr{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class Ph extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class c2 extends Ph{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const na=new fe,Kl=new N,Zl=new N;class h2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new M0,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Lh extends gh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class u2 extends h2{constructor(){super(new Lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $l extends Ph{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new u2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class d2 extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Jl=new fe;class f2{constructor(t,e,n=0,i=1/0){this.ray=new sr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new x0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,n=[]){return i0(t,this,n,e),n.sort(Ql),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)i0(t[i],this,n,e);return n.sort(Ql),n}}function Ql(s,t){return s.distance-t.distance}function i0(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)i0(r[o],t,e,!0)}}class tc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class p2 extends wp{constructor(t=10,e=10,n=4473924,i=8947848){n=new Vt(n),i=new Vt(i);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const _=d===r?n:i;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new we;h.setAttribute("position",new se(l,3)),h.setAttribute("color",new se(c,3));const u=new rr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class m2 extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ec(s,t,e,n){const i=g2(n);switch(e){case sh:return s*t;case oh:return s*t/i.components*i.byteLength;case p0:return s*t/i.components*i.byteLength;case ah:return s*t*2/i.components*i.byteLength;case m0:return s*t*2/i.components*i.byteLength;case rh:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case g0:return s*t*4/i.components*i.byteLength;case Kr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(s,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(s,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ya:case ja:case Ka:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Za:case $a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ja:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g2(s){switch(s){case Rn:case th:return{byteLength:1,components:1};case Vs:case eh:case er:return{byteLength:2,components:1};case d0:case f0:return{byteLength:2,components:4};case Ci:case u0:case Xn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:h0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=h0);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ih(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _2(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var v2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,w2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T2=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L2=`#ifdef USE_IRIDESCENCE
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
#endif`,I2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,H2=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,G2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V2=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j2="gl_FragColor = linearToOutputTexel( gl_FragColor );",K2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_m=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,t3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,e3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,n3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,i3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s3=`#ifdef USE_SKINNING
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
#endif`,r3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,a3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u3=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d3=`#ifdef USE_TRANSMISSION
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
#endif`,f3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v3=`uniform sampler2D t2D;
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
}`,x3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b3=`#include <common>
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
}`,E3=`#if DEPTH_PACKING == 3200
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
}`,w3=`#define DISTANCE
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
}`,T3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,A3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`uniform float scale;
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
}`,P3=`uniform vec3 diffuse;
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
}`,L3=`#include <common>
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
}`,I3=`uniform vec3 diffuse;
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
}`,D3=`#define LAMBERT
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
}`,N3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U3=`#define MATCAP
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
}`,F3=`#define MATCAP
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
}`,O3=`#define NORMAL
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
}`,B3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k3=`#define PHONG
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
}`,z3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,H3=`#define STANDARD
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
}`,G3=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,V3=`#define TOON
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
}`,W3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X3=`uniform float size;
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
}`,q3=`uniform vec3 diffuse;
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
}`,Y3=`#include <common>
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
}`,j3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K3=`uniform float rotation;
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
}`,Z3=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:v2,alphahash_pars_fragment:x2,alphamap_fragment:y2,alphamap_pars_fragment:M2,alphatest_fragment:S2,alphatest_pars_fragment:b2,aomap_fragment:E2,aomap_pars_fragment:w2,batching_pars_vertex:T2,batching_vertex:A2,begin_vertex:C2,beginnormal_vertex:R2,bsdfs:P2,iridescence_fragment:L2,bumpmap_pars_fragment:I2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:N2,clipping_planes_pars_vertex:U2,clipping_planes_vertex:F2,color_fragment:O2,color_pars_fragment:B2,color_pars_vertex:k2,color_vertex:z2,common:H2,cube_uv_reflection_fragment:G2,defaultnormal_vertex:V2,displacementmap_pars_vertex:W2,displacementmap_vertex:X2,emissivemap_fragment:q2,emissivemap_pars_fragment:Y2,colorspace_fragment:j2,colorspace_pars_fragment:K2,envmap_fragment:Z2,envmap_common_pars_fragment:$2,envmap_pars_fragment:J2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:_m,lights_fragment_maps:vm,lights_fragment_end:xm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Em,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Im,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:km,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:jm,dithering_fragment:Km,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t3,shadowmap_vertex:e3,shadowmask_pars_fragment:n3,skinbase_vertex:i3,skinning_pars_vertex:s3,skinning_vertex:r3,skinnormal_vertex:o3,specularmap_fragment:a3,specularmap_pars_fragment:l3,tonemapping_fragment:c3,tonemapping_pars_fragment:h3,transmission_fragment:u3,transmission_pars_fragment:d3,uv_pars_fragment:f3,uv_pars_vertex:p3,uv_vertex:m3,worldpos_vertex:g3,background_vert:_3,background_frag:v3,backgroundCube_vert:x3,backgroundCube_frag:y3,cube_vert:M3,cube_frag:S3,depth_vert:b3,depth_frag:E3,distanceRGBA_vert:w3,distanceRGBA_frag:T3,equirect_vert:A3,equirect_frag:C3,linedashed_vert:R3,linedashed_frag:P3,meshbasic_vert:L3,meshbasic_frag:I3,meshlambert_vert:D3,meshlambert_frag:N3,meshmatcap_vert:U3,meshmatcap_frag:F3,meshnormal_vert:O3,meshnormal_frag:B3,meshphong_vert:k3,meshphong_frag:z3,meshphysical_vert:H3,meshphysical_frag:G3,meshtoon_vert:V3,meshtoon_frag:W3,points_vert:X3,points_frag:q3,shadow_vert:Y3,shadow_frag:j3,sprite_vert:K3,sprite_frag:Z3},lt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},En={basic:{uniforms:He([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:He([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:He([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:He([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:He([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:He([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:He([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:He([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:He([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:He([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:He([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:He([lt.common,lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:He([lt.lights,lt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};En.physical={uniforms:He([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Hr={r:0,b:0,g:0},_i=new Pn,$3=new fe;function J3(s,t,e,n,i,r,o){const a=new Vt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?f(a,l):T&&T.isColor&&(f(T,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===go)?(h===void 0&&(h=new ie(new gn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ps(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($3.makeRotationFromEuler(_i)),h.material.toneMapped=$t.getTransfer(T.colorSpace)!==oe,(u!==T||d!==T.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ie(new Wn(2,2),new ci({name:"BackgroundMaterial",uniforms:ps(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$t.getTransfer(T.colorSpace)!==oe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Hr,mh(s)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:_,addToRenderList:m,dispose:v}}function Q3(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,P,B,I,k){let F=!1;const U=u(I,B,P);r!==U&&(r=U,c(r.object)),F=p(S,I,B,k),F&&g(S,I,B,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,P,B,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,B){const I=B.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let F=k[P.id];F===void 0&&(F={},k[P.id]=F);let U=F[I];return U===void 0&&(U=d(l()),F[I]=U),U}function d(S){const P=[],B=[],I=[];for(let k=0;k<e;k++)P[k]=0,B[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,P,B,I){const k=r.attributes,F=P.attributes;let U=0;const Y=B.getAttributes();for(const G in Y)if(Y[G].location>=0){const ot=k[G];let dt=F[G];if(dt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function g(S,P,B,I){const k={},F=P.attributes;let U=0;const Y=B.getAttributes();for(const G in Y)if(Y[G].location>=0){let ot=F[G];ot===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),k[G]=dt,U++}r.attributes=k,r.attributesNum=U,r.index=I}function _(){const S=r.newAttributes;for(let P=0,B=S.length;P<B;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const B=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;B[S]=1,I[S]===0&&(s.enableVertexAttribArray(S),I[S]=1),k[S]!==P&&(s.vertexAttribDivisor(S,P),k[S]=P)}function v(){const S=r.newAttributes,P=r.enabledAttributes;for(let B=0,I=P.length;B<I;B++)P[B]!==S[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function y(S,P,B,I,k,F,U){U===!0?s.vertexAttribIPointer(S,P,B,k,F):s.vertexAttribPointer(S,P,B,I,k,F)}function x(S,P,B,I){_();const k=I.attributes,F=B.getAttributes(),U=P.defaultAttributeValues;for(const Y in F){const G=F[Y];if(G.location>=0){let Z=k[Y];if(Z===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const ot=Z.normalized,dt=Z.itemSize,st=t.get(Z);if(st===void 0)continue;const Yt=st.buffer,ne=st.type,Xt=st.bytesPerElement,K=ne===s.INT||ne===s.UNSIGNED_INT||Z.gpuType===u0;if(Z.isInterleavedBufferAttribute){const J=Z.data,vt=J.stride,Nt=Z.offset;if(J.isInstancedInterleavedBuffer){for(let At=0;At<G.locationSize;At++)f(G.location+At,J.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<G.locationSize;At++)m(G.location+At);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let At=0;At<G.locationSize;At++)y(G.location+At,dt/G.locationSize,ne,ot,vt*Xt,(Nt+dt/G.locationSize*At)*Xt,K)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)f(G.location+J,Z.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let J=0;J<G.locationSize;J++)y(G.location+J,dt/G.locationSize,ne,ot,dt*Xt,dt/G.locationSize*J*Xt,K)}}else if(U!==void 0){const ot=U[Y];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(G.location,ot);break;case 3:s.vertexAttrib3fv(G.location,ot);break;case 4:s.vertexAttrib4fv(G.location,ot);break;default:s.vertexAttrib1fv(G.location,ot)}}}}v()}function T(){L();for(const S in n){const P=n[S];for(const B in P){const I=P[B];for(const k in I)h(I[k].object),delete I[k];delete P[B]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const B in P){const I=P[B];for(const k in I)h(I[k].object),delete I[k];delete P[B]}delete n[S.id]}function C(S){for(const P in n){const B=n[P];if(B[S.id]===void 0)continue;const I=B[S.id];for(const k in I)h(I[k].object),delete I[k];delete B[S.id]}}function L(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function t4(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e4(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==mn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Rn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function n4(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Vn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let x=f.clippingState||null;l.value=x,x=h(g,d,y,p);for(let T=0;T!==y;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function i4(s){let t=new WeakMap;function e(o,a){return a===ba?o.mapping=us:a===Ea&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ba||a===Ea)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ss=4,nc=[.125,.215,.35,.446,.526,.582],bi=20,ia=new Lh,ic=new Vt;let sa=null,ra=0,oa=0,aa=!1;const yi=(1+Math.sqrt(5))/2,Ji=1/yi,sc=[new N(-yi,Ji,0),new N(yi,Ji,0),new N(-Ji,0,yi),new N(Ji,0,yi),new N(0,yi,-Ji),new N(0,yi,Ji),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],s4=new N;class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=s4}=r;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:er,format:mn,colorSpace:fs,depthBuffer:!1},i=oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r4(r)),this._blurMaterial=o4(r,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,i,r){const l=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ic),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new fn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new ie(new gn,_);let f=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,f=!0):(_.color.copy(ic),f=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;Gr(i,x*T,y>2?T:0,T,T),u.setRenderTarget(i),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===us||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ac());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sc[(i-r-1)%sc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const f=[];let v=0;for(let C=0;C<bi;++C){const L=C/_,E=Math.exp(-L*L/2);f.push(E),C===0?v+=E:C<m&&(v+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-ss?i-y+ss:0),A=4*(this._cubeSize-x);Gr(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ia)}}function r4(s){const t=[],e=[],n=[];let i=s;const r=s-ss+1+nc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ss?l=nc[o-s+ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,L=A>2?0:-1,E=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(E,_*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,f*g*A)}const T=new we;T.setAttribute("position",new on(v,_)),T.setAttribute("uv",new on(y,m)),T.setAttribute("faceIndex",new on(x,f)),t.push(T),i>ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oc(s,t,e){const n=new Ri(s,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function o4(s,t,e){const n=new Float32Array(bi),i=new N(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:C0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function ac(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:C0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function lc(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:C0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function C0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function a4(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ba||l===Ea,h=l===us||l===ds;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rc(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new rc(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function l4(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function c4(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],A=v[y+1],C=v[y+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,A=y+1,C=y+2;d.push(T,A,A,C,C,T)}}else return;const m=new(hh(d)?ph:fh)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function h4(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u4(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function d4(s,t,e){const n=new WeakMap,i=new Me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*u),L=new uh(C,T,A,u);L.type=Xn,L.needsUpdate=!0;const E=x*4;for(let P=0;P<u;P++){const B=f[P],I=v[P],k=y[P],F=T*A*4*P;for(let U=0;U<B.count;U++){const Y=U*E;g===!0&&(i.fromBufferAttribute(B,U),C[F+Y+0]=i.x,C[F+Y+1]=i.y,C[F+Y+2]=i.z,C[F+Y+3]=0),_===!0&&(i.fromBufferAttribute(I,U),C[F+Y+4]=i.x,C[F+Y+5]=i.y,C[F+Y+6]=i.z,C[F+Y+7]=0),m===!0&&(i.fromBufferAttribute(k,U),C[F+Y+8]=i.x,C[F+Y+9]=i.y,C[F+Y+10]=i.z,C[F+Y+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new ht(T,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function f4(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Dh=new Ge,cc=new xh(1,1),Nh=new uh,Uh=new np,Fh=new _h,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function gs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=hc[i];if(r===void 0&&(r=new Float32Array(i),hc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _o(s,t){let e=uc[t];e===void 0&&(e=new Int32Array(t),uc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function p4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function m4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function g4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function _4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function v4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;pc.set(n),s.uniformMatrix2fv(this.addr,!1,pc),Pe(e,n)}}function x4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;fc.set(n),s.uniformMatrix3fv(this.addr,!1,fc),Pe(e,n)}}function y4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;dc.set(n),s.uniformMatrix4fv(this.addr,!1,dc),Pe(e,n)}}function M4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function S4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function b4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function E4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function w4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function T4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function A4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function C4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function R4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cc.compareFunction=ch,r=cc):r=Dh,e.setTexture2D(t||r,i)}function P4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Uh,i)}function L4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Fh,i)}function I4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nh,i)}function D4(s){switch(s){case 5126:return p4;case 35664:return m4;case 35665:return g4;case 35666:return _4;case 35674:return v4;case 35675:return x4;case 35676:return y4;case 5124:case 35670:return M4;case 35667:case 35671:return S4;case 35668:case 35672:return b4;case 35669:case 35673:return E4;case 5125:return w4;case 36294:return T4;case 36295:return A4;case 36296:return C4;case 35678:case 36198:case 36298:case 36306:case 35682:return R4;case 35679:case 36299:case 36307:return P4;case 35680:case 36300:case 36308:case 36293:return L4;case 36289:case 36303:case 36311:case 36292:return I4}}function N4(s,t){s.uniform1fv(this.addr,t)}function U4(s,t){const e=gs(t,this.size,2);s.uniform2fv(this.addr,e)}function F4(s,t){const e=gs(t,this.size,3);s.uniform3fv(this.addr,e)}function O4(s,t){const e=gs(t,this.size,4);s.uniform4fv(this.addr,e)}function B4(s,t){const e=gs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function k4(s,t){const e=gs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function z4(s,t){const e=gs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function H4(s,t){s.uniform1iv(this.addr,t)}function G4(s,t){s.uniform2iv(this.addr,t)}function V4(s,t){s.uniform3iv(this.addr,t)}function W4(s,t){s.uniform4iv(this.addr,t)}function X4(s,t){s.uniform1uiv(this.addr,t)}function q4(s,t){s.uniform2uiv(this.addr,t)}function Y4(s,t){s.uniform3uiv(this.addr,t)}function j4(s,t){s.uniform4uiv(this.addr,t)}function K4(s,t,e){const n=this.cache,i=t.length,r=_o(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Dh,r[o])}function Z4(s,t,e){const n=this.cache,i=t.length,r=_o(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Uh,r[o])}function $4(s,t,e){const n=this.cache,i=t.length,r=_o(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Fh,r[o])}function J4(s,t,e){const n=this.cache,i=t.length,r=_o(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Nh,r[o])}function Q4(s){switch(s){case 5126:return N4;case 35664:return U4;case 35665:return F4;case 35666:return O4;case 35674:return B4;case 35675:return k4;case 35676:return z4;case 5124:case 35670:return H4;case 35667:case 35671:return G4;case 35668:case 35672:return V4;case 35669:case 35673:return W4;case 5125:return X4;case 36294:return q4;case 36295:return Y4;case 36296:return j4;case 35678:case 36198:case 36298:case 36306:case 35682:return K4;case 35679:case 36299:case 36307:return Z4;case 35680:case 36300:case 36308:case 36293:return $4;case 36289:case 36303:case 36311:case 36292:return J4}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D4(e.type)}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q4(e.type)}}class ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function mc(s,t){s.seq.push(t),s.map[t.id]=t}function ig(s,t,e){const n=s.name,i=n.length;for(la.lastIndex=0;;){const r=la.exec(n),o=la.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){mc(e,c===void 0?new tg(a,s,t):new eg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ng(a),mc(e,u)),e=u}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function gc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const sg=37297;let rg=0;function og(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const _c=new Bt;function ag(s){$t._getMatrix(_c,$t.workingColorSpace,s);const t=`mat3( ${_c.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case ro:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+og(s.getShaderSource(t),a)}else return r}function lg(s,t){const e=ag(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cg(s,t){let e;switch(t){case gf:e="Linear";break;case _f:e="Reinhard";break;case vf:e="Cineon";break;case Jc:e="ACESFilmic";break;case yf:e="AgX";break;case Mf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vr=new N;function hg(){$t.getLuminanceCoefficients(Vr);const s=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function dg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ls(s){return s!==""}function xc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function s0(s){return s.replace(pg,gg)}const mg=new Map;function gg(s,t){let e=zt[t];if(e===void 0){const n=mg.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return s0(e)}const _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(s){return s.replace(_g,vg)}function vg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function yg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case us:case ds:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $c:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function bg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=xg(e),c=yg(e),h=Mg(e),u=Sg(e),d=bg(e),p=ug(e),g=dg(r),_=i.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),f.length>0&&(f+=`
`)):(m=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),f=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?zt.tonemapping_pars_fragment:"",e.toneMapping!==ri?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),o=s0(o),o=xc(o,e),o=yc(o,e),a=s0(a),a=xc(a,e),a=yc(a,e),o=Mc(o),a=Mc(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=v+m+o,x=v+f+a,T=gc(i,i.VERTEX_SHADER,y),A=gc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(_)||"",I=i.getShaderInfoLog(T)||"",k=i.getShaderInfoLog(A)||"",F=B.trim(),U=I.trim(),Y=k.trim();let G=!0,Z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const ot=vc(i,T,"vertex"),dt=vc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+ot+`
`+dt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||Y==="")&&(Z=!1);Z&&(P.diagnostics={runnable:G,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:Y,prefix:f}})}i.deleteShader(T),i.deleteShader(A),L=new Qr(i,_),E=fg(i,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,sg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let wg=0;class Tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ag(t),e.set(t,n)),n}}class Ag{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}}function Cg(s,t,e,n,i,r,o){const a=new x0,l=new Tg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,P,B,I){const k=B.fog,F=I.geometry,U=E.isMeshStandardMaterial?B.environment:null,Y=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),G=Y&&Y.mapping===go?Y.image.height:null,Z=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=ot!==void 0?ot.length:0;let st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let Yt,ne,Xt,K;if(Z){const Qt=En[Z];Yt=Qt.vertexShader,ne=Qt.fragmentShader}else Yt=E.vertexShader,ne=E.fragmentShader,l.update(E),Xt=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);const J=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,qt=!!E.map,Fe=!!E.matcap,D=!!Y,pe=!!E.aoMap,Ft=!!E.lightMap,It=!!E.bumpMap,Mt=!!E.normalMap,me=!!E.displacementMap,St=!!E.emissiveMap,kt=!!E.metalnessMap,Le=!!E.roughnessMap,Se=E.anisotropy>0,R=E.clearcoat>0,b=E.dispersion>0,V=E.iridescence>0,j=E.sheen>0,Q=E.transmission>0,q=Se&&!!E.anisotropyMap,Tt=R&&!!E.clearcoatMap,rt=R&&!!E.clearcoatNormalMap,bt=R&&!!E.clearcoatRoughnessMap,Et=V&&!!E.iridescenceMap,nt=V&&!!E.iridescenceThicknessMap,ft=j&&!!E.sheenColorMap,Lt=j&&!!E.sheenRoughnessMap,wt=!!E.specularMap,ct=!!E.specularColorMap,Ot=!!E.specularIntensityMap,O=Q&&!!E.transmissionMap,it=Q&&!!E.thicknessMap,at=!!E.gradientMap,gt=!!E.alphaMap,tt=E.alphaTest>0,$=!!E.alphaHash,yt=!!E.extensions;let Ut=ri;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ut=s.toneMapping);const he={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:Yt,fragmentShader:ne,defines:E.defines,customVertexShaderID:Xt,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fs,alphaToCoverage:!!E.alphaToCoverage,map:qt,matcap:Fe,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:G,aoMap:pe,lightMap:Ft,bumpMap:It,normalMap:Mt,displacementMap:d&&me,emissiveMap:St,normalMapObjectSpace:Mt&&E.normalMapType===wf,normalMapTangentSpace:Mt&&E.normalMapType===lh,metalnessMap:kt,roughnessMap:Le,anisotropy:Se,anisotropyMap:q,clearcoat:R,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:bt,dispersion:b,iridescence:V,iridescenceMap:Et,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:wt,specularColorMap:ct,specularIntensityMap:Ot,transmission:Q,transmissionMap:O,thicknessMap:it,gradientMap:at,opaque:E.transparent===!1&&E.blending===os&&E.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:$,combine:E.combine,mapUv:qt&&_(E.map.channel),aoMapUv:pe&&_(E.aoMap.channel),lightMapUv:Ft&&_(E.lightMap.channel),bumpMapUv:It&&_(E.bumpMap.channel),normalMapUv:Mt&&_(E.normalMap.channel),displacementMapUv:me&&_(E.displacementMap.channel),emissiveMapUv:St&&_(E.emissiveMap.channel),metalnessMapUv:kt&&_(E.metalnessMap.channel),roughnessMapUv:Le&&_(E.roughnessMap.channel),anisotropyMapUv:q&&_(E.anisotropyMap.channel),clearcoatMapUv:Tt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(E.sheenRoughnessMap.channel),specularMapUv:wt&&_(E.specularMap.channel),specularColorMapUv:ct&&_(E.specularColorMap.channel),specularIntensityMapUv:Ot&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:it&&_(E.thicknessMap.channel),alphaMapUv:gt&&_(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||Se),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(qt||gt),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:qt&&E.map.isVideoTexture===!0&&$t.getTransfer(E.map.colorSpace)===oe,decodeVideoTextureEmissive:St&&E.emissiveMap.isVideoTexture===!0&&$t.getTransfer(E.emissiveMap.colorSpace)===oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:yt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&E.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function f(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(v(S,E),y(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function v(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const S=g[E.type];let P;if(S){const B=En[S];P=mp.clone(B.uniforms)}else P=E.uniforms;return P}function T(E,S){let P;for(let B=0,I=h.length;B<I;B++){const k=h[B];if(k.cacheKey===S){P=k,++P.usedTimes;break}}return P===void 0&&(P=new Eg(s,S,E,r),h.push(P)),P}function A(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Rg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function bc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ec(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,_,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Pg),n.length>1&&n.sort(d||bc),i.length>1&&i.sort(d||bc)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Lg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ec,s.set(n,[o])):i>=r.length?(o=new Ec,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ig(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Dg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ng=0;function Ug(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fg(s){const t=new Ig,e=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,y=0,x=0,T=0,A=0,C=0;c.sort(Ug);for(let E=0,S=c.length;E<S;E++){const P=c[E],B=P.color,I=P.intensity,k=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*I,u+=B.g*I,d+=B.b*I;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],I);C++}else if(P.isDirectionalLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,G=e.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=P.shadow.matrix,v++}n.directional[p]=U,p++}else if(P.isSpotLight){const U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(B).multiplyScalar(I),U.distance=k,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[_]=U;const Y=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=F,x++}_++}else if(P.isRectAreaLight){const U=t.get(P);U.color.copy(B).multiplyScalar(I),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const Y=P.shadow,G=e.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=U,g++}else if(P.isHemisphereLight){const U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(I),U.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[f]=U,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,n.version=Ng++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const y=c[f];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function wc(s){const t=new Fg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Og(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new wc(s),t.set(i,[a])):r>=o.length?(a=new wc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zg(s,t,e){let n=new M0;const i=new ht,r=new ht,o=new Me,a=new o2({depthPacking:Ef}),l=new a2,c={},h=e.maxTextureSize,u={[ai]:qe,[qe]:ai,[rn]:rn},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Bg,fragmentShader:kg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(si),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const I=f!==Gn&&this.type===Gn,k=f===Gn&&this.type!==Gn;for(let F=0,U=A.length;F<U;F++){const Y=A[F],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Z=G.getFrameExtents();if(i.multiply(Z),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||I===!0||k===!0){const dt=this.type!==Gn?{minFilter:_n,magFilter:_n}:{};G.map!==null&&G.map.dispose(),G.map=new Ri(i.x,i.y,dt),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ot=G.getViewportCount();for(let dt=0;dt<ot;dt++){const st=G.getViewport(dt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),B.viewport(o),G.updateMatrices(Y,dt),n=G.getFrustum(),x(C,L,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&v(G,L),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(E,S,P)};function v(A,C){const L=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ri(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,L,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,L,p,_,null)}function y(A,C,L,E){let S=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=L.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=S.uuid,I=C.uuid;let k=c[B];k===void 0&&(k={},c[B]=k);let F=k[I];F===void 0&&(F=S.clone(),k[I]=F,C.addEventListener("dispose",T)),S=F}if(S.visible=C.visible,S.wireframe=C.wireframe,E===Gn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=s.properties.get(S);B.light=L}return S}function x(A,C,L,E,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const I=t.update(A),k=A.material;if(Array.isArray(k)){const F=I.groups;for(let U=0,Y=F.length;U<Y;U++){const G=F[U],Z=k[G.materialIndex];if(Z&&Z.visible){const ot=y(A,Z,E,S);A.onBeforeShadow(s,A,C,L,I,ot,G),s.renderBufferDirect(L,null,I,ot,A,G),A.onAfterShadow(s,A,C,L,I,ot,G)}}}else if(k.visible){const F=y(A,k,E,S);A.onBeforeShadow(s,A,C,L,I,F,null),s.renderBufferDirect(L,null,I,F,A,null),A.onAfterShadow(s,A,C,L,I,F,null)}}const B=A.children;for(let I=0,k=B.length;I<k;I++)x(B[I],C,L,E,S)}function T(A){A.target.removeEventListener("dispose",T);for(const L in c){const E=c[L],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Hg={[ga]:_a,[va]:Ma,[xa]:Sa,[hs]:ya,[_a]:ga,[Ma]:va,[Sa]:xa,[ya]:hs};function Gg(s,t){function e(){let O=!1;const it=new Me;let at=null;const gt=new Me(0,0,0,0);return{setMask:function(tt){at!==tt&&!O&&(s.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){O=tt},setClear:function(tt,$,yt,Ut,he){he===!0&&(tt*=Ut,$*=Ut,yt*=Ut),it.set(tt,$,yt,Ut),gt.equals(it)===!1&&(s.clearColor(tt,$,yt,Ut),gt.copy(it))},reset:function(){O=!1,at=null,gt.set(-1,0,0,0)}}}function n(){let O=!1,it=!1,at=null,gt=null,tt=null;return{setReversed:function($){if(it!==$){const yt=t.get("EXT_clip_control");$?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),it=$;const Ut=tt;tt=null,this.setClear(Ut)}},getReversed:function(){return it},setTest:function($){$?J(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function($){at!==$&&!O&&(s.depthMask($),at=$)},setFunc:function($){if(it&&($=Hg[$]),gt!==$){switch($){case ga:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case va:s.depthFunc(s.LESS);break;case hs:s.depthFunc(s.LEQUAL);break;case xa:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=$}},setLocked:function($){O=$},setClear:function($){tt!==$&&(it&&($=1-$),s.clearDepth($),tt=$)},reset:function(){O=!1,at=null,gt=null,tt=null,it=!1}}}function i(){let O=!1,it=null,at=null,gt=null,tt=null,$=null,yt=null,Ut=null,he=null;return{setTest:function(Qt){O||(Qt?J(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(Qt){it!==Qt&&!O&&(s.stencilMask(Qt),it=Qt)},setFunc:function(Qt,In,vn){(at!==Qt||gt!==In||tt!==vn)&&(s.stencilFunc(Qt,In,vn),at=Qt,gt=In,tt=vn)},setOp:function(Qt,In,vn){($!==Qt||yt!==In||Ut!==vn)&&(s.stencilOp(Qt,In,vn),$=Qt,yt=In,Ut=vn)},setLocked:function(Qt){O=Qt},setClear:function(Qt){he!==Qt&&(s.clearStencil(Qt),he=Qt)},reset:function(){O=!1,it=null,at=null,gt=null,tt=null,$=null,yt=null,Ut=null,he=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,T=null,A=null,C=new Vt(0,0,0),L=0,E=!1,S=null,P=null,B=null,I=null,k=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Y>=2);let Z=null,ot={};const dt=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),Yt=new Me().fromArray(dt),ne=new Me().fromArray(st);function Xt(O,it,at,gt){const tt=new Uint8Array(4),$=s.createTexture();s.bindTexture(O,$),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<at;yt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,tt):s.texImage2D(it+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,tt);return $}const K={};K[s.TEXTURE_2D]=Xt(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(hs),It(!1),Mt(dl),J(s.CULL_FACE),pe(si);function J(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Nt(O,it){return u[O]!==it?(s.bindFramebuffer(O,it),u[O]=it,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function At(O,it){let at=p,gt=!1;if(O){at=d.get(it),at===void 0&&(at=[],d.set(it,at));const tt=O.textures;if(at.length!==tt.length||at[0]!==s.COLOR_ATTACHMENT0){for(let $=0,yt=tt.length;$<yt;$++)at[$]=s.COLOR_ATTACHMENT0+$;at.length=tt.length,gt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,gt=!0);gt&&s.drawBuffers(at)}function qt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Fe={[Si]:s.FUNC_ADD,[Z1]:s.FUNC_SUBTRACT,[$1]:s.FUNC_REVERSE_SUBTRACT};Fe[J1]=s.MIN,Fe[Q1]=s.MAX;const D={[tf]:s.ZERO,[ef]:s.ONE,[nf]:s.SRC_COLOR,[pa]:s.SRC_ALPHA,[cf]:s.SRC_ALPHA_SATURATE,[af]:s.DST_COLOR,[rf]:s.DST_ALPHA,[sf]:s.ONE_MINUS_SRC_COLOR,[ma]:s.ONE_MINUS_SRC_ALPHA,[lf]:s.ONE_MINUS_DST_COLOR,[of]:s.ONE_MINUS_DST_ALPHA,[hf]:s.CONSTANT_COLOR,[uf]:s.ONE_MINUS_CONSTANT_COLOR,[df]:s.CONSTANT_ALPHA,[ff]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(O,it,at,gt,tt,$,yt,Ut,he,Qt){if(O===si){_===!0&&(vt(s.BLEND),_=!1);return}if(_===!1&&(J(s.BLEND),_=!0),O!==K1){if(O!==m||Qt!==E){if((f!==Si||x!==Si)&&(s.blendEquation(s.FUNC_ADD),f=Si,x=Si),Qt)switch(O){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fa:s.blendFunc(s.ONE,s.ONE);break;case fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,T=null,A=null,C.set(0,0,0),L=0,m=O,E=Qt}return}tt=tt||it,$=$||at,yt=yt||gt,(it!==f||tt!==x)&&(s.blendEquationSeparate(Fe[it],Fe[tt]),f=it,x=tt),(at!==v||gt!==y||$!==T||yt!==A)&&(s.blendFuncSeparate(D[at],D[gt],D[$],D[yt]),v=at,y=gt,T=$,A=yt),(Ut.equals(C)===!1||he!==L)&&(s.blendColor(Ut.r,Ut.g,Ut.b,he),C.copy(Ut),L=he),m=O,E=!1}function Ft(O,it){O.side===rn?vt(s.CULL_FACE):J(s.CULL_FACE);let at=O.side===qe;it&&(at=!at),It(at),O.blending===os&&O.transparent===!1?pe(si):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const gt=O.stencilWrite;a.setTest(gt),gt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),St(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function It(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function Mt(O){O!==Y1?(J(s.CULL_FACE),O!==P&&(O===dl?s.cullFace(s.BACK):O===j1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),P=O}function me(O){O!==B&&(U&&s.lineWidth(O),B=O)}function St(O,it,at){O?(J(s.POLYGON_OFFSET_FILL),(I!==it||k!==at)&&(s.polygonOffset(it,at),I=it,k=at)):vt(s.POLYGON_OFFSET_FILL)}function kt(O){O?J(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function Le(O){O===void 0&&(O=s.TEXTURE0+F-1),Z!==O&&(s.activeTexture(O),Z=O)}function Se(O,it,at){at===void 0&&(Z===null?at=s.TEXTURE0+F-1:at=Z);let gt=ot[at];gt===void 0&&(gt={type:void 0,texture:void 0},ot[at]=gt),(gt.type!==O||gt.texture!==it)&&(Z!==at&&(s.activeTexture(at),Z=at),s.bindTexture(O,it||K[O]),gt.type=O,gt.texture=it)}function R(){const O=ot[Z];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(O){Yt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Yt.copy(O))}function Lt(O){ne.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function wt(O,it){let at=c.get(it);at===void 0&&(at=new WeakMap,c.set(it,at));let gt=at.get(O);gt===void 0&&(gt=s.getUniformBlockIndex(it,O.name),at.set(O,gt))}function ct(O,it){const gt=c.get(it).get(O);l.get(it)!==gt&&(s.uniformBlockBinding(it,gt,O.__bindingPointIndex),l.set(it,gt))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,ot={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,T=null,A=null,C=new Vt(0,0,0),L=0,E=!1,S=null,P=null,B=null,I=null,k=null,Yt.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:vt,bindFramebuffer:Nt,drawBuffers:At,useProgram:qt,setBlending:pe,setMaterial:Ft,setFlipSided:It,setCullFace:Mt,setLineWidth:me,setPolygonOffset:St,setScissorTest:kt,activeTexture:Le,bindTexture:Se,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Et,texImage3D:nt,updateUBOMapping:wt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:bt,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:ft,viewport:Lt,reset:Ot}}function Vg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):ao("canvas")}function _(R,b,V){let j=1;const Q=Se(R);if((Q.width>V||Q.height>V)&&(j=V/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(j*Q.width),Tt=Math.floor(j*Q.height);u===void 0&&(u=g(q,Tt));const rt=b?g(q,Tt):u;return rt.width=q,rt.height=Tt,rt.getContext("2d").drawImage(R,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Tt+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,b,V,j,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=b;if(b===s.RED&&(V===s.FLOAT&&(q=s.R32F),V===s.HALF_FLOAT&&(q=s.R16F),V===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.R8UI),V===s.UNSIGNED_SHORT&&(q=s.R16UI),V===s.UNSIGNED_INT&&(q=s.R32UI),V===s.BYTE&&(q=s.R8I),V===s.SHORT&&(q=s.R16I),V===s.INT&&(q=s.R32I)),b===s.RG&&(V===s.FLOAT&&(q=s.RG32F),V===s.HALF_FLOAT&&(q=s.RG16F),V===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RG8UI),V===s.UNSIGNED_SHORT&&(q=s.RG16UI),V===s.UNSIGNED_INT&&(q=s.RG32UI),V===s.BYTE&&(q=s.RG8I),V===s.SHORT&&(q=s.RG16I),V===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(q=s.RGB16UI),V===s.UNSIGNED_INT&&(q=s.RGB32UI),V===s.BYTE&&(q=s.RGB8I),V===s.SHORT&&(q=s.RGB16I),V===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),V===s.UNSIGNED_INT&&(q=s.RGBA32UI),V===s.BYTE&&(q=s.RGBA8I),V===s.SHORT&&(q=s.RGBA16I),V===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){const Tt=Q?ro:$t.getTransfer(j);V===s.FLOAT&&(q=s.RGBA32F),V===s.HALF_FLOAT&&(q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(q=Tt===oe?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(R,b){let V;return R?b===null||b===Ci||b===Ws?V=s.DEPTH24_STENCIL8:b===Xn?V=s.DEPTH32F_STENCIL8:b===Vs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ci||b===Ws?V=s.DEPTH_COMPONENT24:b===Xn?V=s.DEPTH_COMPONENT32F:b===Vs&&(V=s.DEPTH_COMPONENT16),V}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),S(b)}function L(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,j=d.get(V);if(j){const Q=j[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(R),Object.keys(j).length===0&&d.delete(V)}n.remove(R)}function E(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const V=R.source,j=d.get(V);delete j[b.__cacheKey],o.memory.textures--}function S(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Q=0;Q<b.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let j=0,Q=V.length;j<Q;j++){const q=n.get(V[j]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(R)}let P=0;function B(){P=0}function I(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function k(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function F(R,b){const V=n.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function U(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){K(V,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function Y(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){K(V,R,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function G(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const Z={[Gs]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[wa]:s.MIRRORED_REPEAT},ot={[_n]:s.NEAREST,[Sf]:s.NEAREST_MIPMAP_NEAREST,[gr]:s.NEAREST_MIPMAP_LINEAR,[wn]:s.LINEAR,[Ro]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},dt={[Tf]:s.NEVER,[If]:s.ALWAYS,[Af]:s.LESS,[ch]:s.LEQUAL,[Cf]:s.EQUAL,[Lf]:s.GEQUAL,[Rf]:s.GREATER,[Pf]:s.NOTEQUAL};function st(R,b){if(b.type===Xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===Ro||b.magFilter===gr||b.magFilter===Ai||b.minFilter===wn||b.minFilter===Ro||b.minFilter===gr||b.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Z[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Z[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Z[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ot[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==gr&&b.minFilter!==Ai||b.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const j=b.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const q=k(b);if(q!==R.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[q].usedTimes++;const Tt=Q[R.__cacheKey];Tt!==void 0&&(Q[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&E(b)),R.__cacheKey=q,R.__webglTexture=Q[q].texture}return V}function ne(R,b,V){return Math.floor(Math.floor(R/V)/b)}function Xt(R,b,V,j){const q=R.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,V,j,b.data);else{q.sort((nt,ft)=>nt.start-ft.start);let Tt=0;for(let nt=1;nt<q.length;nt++){const ft=q[Tt],Lt=q[nt],wt=ft.start+ft.count,ct=ne(Lt.start,b.width,4),Ot=ne(ft.start,b.width,4);Lt.start<=wt+1&&ct===Ot&&ne(Lt.start+Lt.count-1,b.width,4)===ct?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++Tt,q[Tt]=Lt)}q.length=Tt+1;const rt=s.getParameter(s.UNPACK_ROW_LENGTH),bt=s.getParameter(s.UNPACK_SKIP_PIXELS),Et=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let nt=0,ft=q.length;nt<ft;nt++){const Lt=q[nt],wt=Math.floor(Lt.start/4),ct=Math.ceil(Lt.count/4),Ot=wt%b.width,O=Math.floor(wt/b.width),it=ct,at=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,Ot,O,it,at,V,j,b.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,rt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function K(R,b,V){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const Q=Yt(R,b),q=b.source;e.bindTexture(j,R.__webglTexture,s.TEXTURE0+V);const Tt=n.get(q);if(q.version!==Tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);const rt=$t.getPrimaries($t.workingColorSpace),bt=b.colorSpace===ni?null:$t.getPrimaries(b.colorSpace),Et=b.colorSpace===ni||rt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let nt=_(b.image,!1,i.maxTextureSize);nt=Le(b,nt);const ft=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type);let wt=y(b.internalFormat,ft,Lt,b.colorSpace,b.isVideoTexture);st(j,b);let ct;const Ot=b.mipmaps,O=b.isVideoTexture!==!0,it=Tt.__version===void 0||Q===!0,at=q.dataReady,gt=T(b,nt);if(b.isDepthTexture)wt=x(b.format===qs,b.type),it&&(O?e.texStorage2D(s.TEXTURE_2D,1,wt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,Lt,null));else if(b.isDataTexture)if(Ot.length>0){O&&it&&e.texStorage2D(s.TEXTURE_2D,gt,wt,Ot[0].width,Ot[0].height);for(let tt=0,$=Ot.length;tt<$;tt++)ct=Ot[tt],O?at&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,Lt,ct.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ft,Lt,ct.data);b.generateMipmaps=!1}else O?(it&&e.texStorage2D(s.TEXTURE_2D,gt,wt,nt.width,nt.height),at&&Xt(b,nt,ft,Lt)):e.texImage2D(s.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,Lt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,wt,Ot[0].width,Ot[0].height,nt.depth);for(let tt=0,$=Ot.length;tt<$;tt++)if(ct=Ot[tt],b.format!==mn)if(ft!==null)if(O){if(at)if(b.layerUpdates.size>0){const yt=ec(ct.width,ct.height,b.format,b.type);for(const Ut of b.layerUpdates){const he=ct.data.subarray(Ut*yt/ct.data.BYTES_PER_ELEMENT,(Ut+1)*yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,Ut,ct.width,ct.height,1,ft,he)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ft,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?at&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ft,Lt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ct.width,ct.height,nt.depth,0,ft,Lt,ct.data)}else{O&&it&&e.texStorage2D(s.TEXTURE_2D,gt,wt,Ot[0].width,Ot[0].height);for(let tt=0,$=Ot.length;tt<$;tt++)ct=Ot[tt],b.format!==mn?ft!==null?O?at&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?at&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,Lt,ct.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ft,Lt,ct.data)}else if(b.isDataArrayTexture)if(O){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,wt,nt.width,nt.height,nt.depth),at)if(b.layerUpdates.size>0){const tt=ec(nt.width,nt.height,b.format,b.type);for(const $ of b.layerUpdates){const yt=nt.data.subarray($*tt/nt.data.BYTES_PER_ELEMENT,($+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,ft,Lt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(b.isData3DTexture)O?(it&&e.texStorage3D(s.TEXTURE_3D,gt,wt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,wt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(b.isFramebufferTexture){if(it)if(O)e.texStorage2D(s.TEXTURE_2D,gt,wt,nt.width,nt.height);else{let tt=nt.width,$=nt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(s.TEXTURE_2D,yt,wt,tt,$,0,ft,Lt,null),tt>>=1,$>>=1}}else if(Ot.length>0){if(O&&it){const tt=Se(Ot[0]);e.texStorage2D(s.TEXTURE_2D,gt,wt,tt.width,tt.height)}for(let tt=0,$=Ot.length;tt<$;tt++)ct=Ot[tt],O?at&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ft,Lt,ct):e.texImage2D(s.TEXTURE_2D,tt,wt,ft,Lt,ct);b.generateMipmaps=!1}else if(O){if(it){const tt=Se(nt);e.texStorage2D(s.TEXTURE_2D,gt,wt,tt.width,tt.height)}at&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Lt,nt)}else e.texImage2D(s.TEXTURE_2D,0,wt,ft,Lt,nt);m(b)&&f(j),Tt.__version=q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function J(R,b,V){if(b.image.length!==6)return;const j=Yt(R,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);const q=n.get(Q);if(Q.version!==q.__version||j===!0){e.activeTexture(s.TEXTURE0+V);const Tt=$t.getPrimaries($t.workingColorSpace),rt=b.colorSpace===ni?null:$t.getPrimaries(b.colorSpace),bt=b.colorSpace===ni||Tt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Et=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let $=0;$<6;$++)!Et&&!nt?ft[$]=_(b.image[$],!0,i.maxCubemapSize):ft[$]=nt?b.image[$].image:b.image[$],ft[$]=Le(b,ft[$]);const Lt=ft[0],wt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),Ot=y(b.internalFormat,wt,ct,b.colorSpace),O=b.isVideoTexture!==!0,it=q.__version===void 0||j===!0,at=Q.dataReady;let gt=T(b,Lt);st(s.TEXTURE_CUBE_MAP,b);let tt;if(Et){O&&it&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ot,Lt.width,Lt.height);for(let $=0;$<6;$++){tt=ft[$].mipmaps;for(let yt=0;yt<tt.length;yt++){const Ut=tt[yt];b.format!==mn?wt!==null?O?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Ut.width,Ut.height,wt,Ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Ot,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Ut.width,Ut.height,wt,ct,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Ot,Ut.width,Ut.height,0,wt,ct,Ut.data)}}}else{if(tt=b.mipmaps,O&&it){tt.length>0&&gt++;const $=Se(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ot,$.width,$.height)}for(let $=0;$<6;$++)if(nt){O?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ft[$].width,ft[$].height,wt,ct,ft[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,ft[$].width,ft[$].height,0,wt,ct,ft[$].data);for(let yt=0;yt<tt.length;yt++){const he=tt[yt].image[$].image;O?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,he.width,he.height,wt,ct,he.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Ot,he.width,he.height,0,wt,ct,he.data)}}else{O?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,wt,ct,ft[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,wt,ct,ft[$]);for(let yt=0;yt<tt.length;yt++){const Ut=tt[yt];O?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,wt,ct,Ut.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Ot,wt,ct,Ut.image[$])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),q.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function vt(R,b,V,j,Q,q){const Tt=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),bt=y(V.internalFormat,Tt,rt,V.colorSpace),Et=n.get(b),nt=n.get(V);if(nt.__renderTarget=b,!Et.__hasExternalTextures){const ft=Math.max(1,b.width>>q),Lt=Math.max(1,b.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,bt,ft,Lt,b.depth,0,Tt,rt,null):e.texImage2D(Q,q,bt,ft,Lt,0,Tt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),St(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,nt.__webglTexture,0,me(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,nt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(R,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const j=b.depthTexture,Q=j&&j.isDepthTexture?j.type:null,q=x(b.stencilBuffer,Q),Tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=me(b);St(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,q,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,R)}else{const j=b.textures;for(let Q=0;Q<j.length;Q++){const q=j[Q],Tt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),bt=y(q.internalFormat,Tt,rt,q.colorSpace),Et=me(b);V&&St(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,bt,b.width,b.height):St(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,bt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,bt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const Q=j.__webglTexture,q=me(b);if(b.depthTexture.format===Xs)St(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(b.depthTexture.format===qs)St(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function qt(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?At(b.__webglFramebuffer[0],R):At(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),Nt(b.__webglDepthbuffer[j],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Nt(b.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(R,b,V){const j=n.get(R);b!==void 0&&vt(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&qt(R)}function D(R){const b=R.texture,V=n.get(R),j=n.get(b);R.addEventListener("dispose",C);const Q=R.textures,q=R.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let bt=0;bt<b.mipmaps.length;bt++)V.__webglFramebuffer[rt][bt]=s.createFramebuffer()}else V.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)V.__webglFramebuffer[rt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let rt=0,bt=Q.length;rt<bt;rt++){const Et=n.get(Q[rt]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){const bt=Q[rt];V.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);const Et=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),ft=y(bt.internalFormat,Et,nt,bt.colorSpace,R.isXRRenderTarget===!0),Lt=me(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,ft,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),st(s.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)vt(V.__webglFramebuffer[rt][bt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt);else vt(V.__webglFramebuffer[rt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,bt=Q.length;rt<bt;rt++){const Et=Q[rt],nt=n.get(Et);let ft=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),st(ft,Et),vt(V.__webglFramebuffer,R,Et,s.COLOR_ATTACHMENT0+rt,ft,0),m(Et)&&f(ft)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,j.__webglTexture),st(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)vt(V.__webglFramebuffer[bt],R,b,s.COLOR_ATTACHMENT0,rt,bt);else vt(V.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,rt,0);m(b)&&f(rt),e.unbindTexture()}R.depthBuffer&&qt(R)}function pe(R){const b=R.textures;for(let V=0,j=b.length;V<j;V++){const Q=b[V];if(m(Q)){const q=v(R),Tt=n.get(Q).__webglTexture;e.bindTexture(q,Tt),f(q),e.unbindTexture()}}}const Ft=[],It=[];function Mt(R){if(R.samples>0){if(St(R)===!1){const b=R.textures,V=R.width,j=R.height;let Q=s.COLOR_BUFFER_BIT;const q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(R),rt=b.length>1;if(rt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const bt=R.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);const nt=n.get(b[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,V,j,0,0,V,j,Q,s.NEAREST),l===!0&&(Ft.length=0,It.length=0,Ft.push(s.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ft.push(q),It.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,It)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);const nt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function me(R){return Math.min(i.maxSamples,R.samples)}function St(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Le(R,b){const V=R.colorSpace,j=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==fs&&V!==ni&&($t.getTransfer(V)===oe?(j!==mn||Q!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=B,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=St}function Wg(s,t){function e(n,i=ni){let r;const o=$t.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===d0)return s.UNSIGNED_SHORT_4_4_4_4;if(n===f0)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return s.BYTE;if(n===eh)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===u0)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===er)return s.HALF_FLOAT;if(n===sh)return s.ALPHA;if(n===rh)return s.RGB;if(n===mn)return s.RGBA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===oh)return s.RED;if(n===p0)return s.RED_INTEGER;if(n===ah)return s.RG;if(n===m0)return s.RG_INTEGER;if(n===g0)return s.RGBA_INTEGER;if(n===Kr||n===Zr||n===$r||n===Jr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===ja||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===$a||n===Ja||n===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ci({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends Li{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Yg,f={},v=e.getContextAttributes();let y=null,x=null;const T=[],A=[],C=new ht;let L=null;const E=new sn;E.viewport=new Me;const S=new sn;S.viewport=new Me;const P=[E,S],B=new d2;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=T[K];return J===void 0&&(J=new Zo,T[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=T[K];return J===void 0&&(J=new Zo,T[K]=J),J.getGripSpace()},this.getHand=function(K){let J=T[K];return J===void 0&&(J=new Zo,T[K]=J),J.getHandSpace()};function F(K){const J=A.indexOf(K.inputSource);if(J===-1)return;const vt=T[J];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||o),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<T.length;K++){const J=A[K];J!==null&&(A[K]=null,T[K].disconnect(J))}I=null,k=null,m.reset();for(const K in f)delete f[K];t.setRenderTarget(y),p=null,d=null,u=null,i=null,x=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",U),i.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Nt=null,At=null;v.depth&&(At=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?qs:Xs,Nt=v.stencil?Ws:Ci);const qt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ri(d.textureWidth,d.textureHeight,{format:mn,type:Rn,depthTexture:new xh(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ri(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let J=0;J<K.removed.length;J++){const vt=K.removed[J],Nt=A.indexOf(vt);Nt>=0&&(A[Nt]=null,T[Nt].disconnect(vt))}for(let J=0;J<K.added.length;J++){const vt=K.added[J];let Nt=A.indexOf(vt);if(Nt===-1){for(let qt=0;qt<T.length;qt++)if(qt>=A.length){A.push(vt),Nt=qt;break}else if(A[qt]===null){A[qt]=vt,Nt=qt;break}if(Nt===-1)break}const At=T[Nt];At&&At.connect(vt)}}const G=new N,Z=new N;function ot(K,J,vt){G.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const Nt=G.distanceTo(Z),At=J.projectionMatrix.elements,qt=vt.projectionMatrix.elements,Fe=At[14]/(At[10]-1),D=At[14]/(At[10]+1),pe=(At[9]+1)/At[5],Ft=(At[9]-1)/At[5],It=(At[8]-1)/At[0],Mt=(qt[8]+1)/qt[0],me=Fe*It,St=Fe*Mt,kt=Nt/(-It+Mt),Le=kt*-It;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Le),K.translateZ(kt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Se=Fe+kt,R=D+kt,b=me-Le,V=St+(Nt-Le),j=pe*D/R*Se,Q=Ft*D/R*Se;K.projectionMatrix.makePerspective(b,V,j,Q,Se,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let J=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),B.near=S.near=E.near=J,B.far=S.far=E.far=vt,(I!==B.near||k!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,k=B.far),B.layers.mask=K.layers.mask|6,E.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;const Nt=K.parent,At=B.cameras;dt(B,Nt);for(let qt=0;qt<At.length;qt++)dt(At[qt],Nt);At.length===2?ot(B,E,S):B.projectionMatrix.copy(E.projectionMatrix),st(K,B,Nt)};function st(K,J,vt){vt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ys*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return f[K]};let Yt=null;function ne(K,J){if(h=J.getViewerPose(c||o),g=J,h!==null){const vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Nt=!1;vt.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let D=0;D<vt.length;D++){const pe=vt[D];let Ft=null;if(p!==null)Ft=p.getViewport(pe);else{const Mt=u.getViewSubImage(d,pe);Ft=Mt.viewport,D===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let It=P[D];It===void 0&&(It=new sn,It.layers.enable(D),It.viewport=new Me,P[D]=It),It.matrix.fromArray(pe.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(pe.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),D===0&&(B.matrix.copy(It.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(It)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const D=u.getDepthInformation(vt[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<vt.length;D++){const pe=vt[D].camera;if(pe){let Ft=f[pe];Ft||(Ft=new yh,f[pe]=Ft);const It=u.getCameraImage(pe);Ft.sourceTexture=It}}}}for(let vt=0;vt<T.length;vt++){const Nt=A[vt],At=T[vt];Nt!==null&&At!==void 0&&At.update(Nt,J,c||o)}Yt&&Yt(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Xt=new Ih;Xt.setAnimationLoop(ne),this.setAnimationLoop=function(K){Yt=K},this.dispose=function(){}}}const vi=new Pn,Kg=new fe;function Zg(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,mh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $g(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){const y=u();v.__bindingPointIndex=y;const x=s.createBuffer(),T=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,S=L.length;E<S;E++){const P=L[E];if(p(P,A,E,T)===!0){const B=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let F=0;F<I.length;F++){const U=I[F],Y=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,B+k,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,y,x,T){const A=v.value,C=y+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const L=T[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(v){const y=v.uniforms;let x=0;const T=16;for(let C=0,L=y.length;C<L;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,P=E.length;S<P;S++){const B=E[S],I=Array.isArray(B.value)?B.value:[B.value];for(let k=0,F=I.length;k<F;k++){const U=I[k],Y=_(U),G=x%T,Z=G%Y.boundary,ot=G+Z;x+=Z,ot!==0&&T-ot<Y.storage&&(x+=T-ot),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Y.storage}}}const A=x%T;return A>0&&(x+=T-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}class Jg{constructor(t={}){const{canvas:e=Kf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Ne;let A=0,C=0,L=null,E=-1,S=null;const P=new Me,B=new Me;let I=null;const k=new Vt(0);let F=0,U=e.width,Y=e.height,G=1,Z=null,ot=null;const dt=new Me(0,0,U,Y),st=new Me(0,0,U,Y);let Yt=!1;const ne=new M0;let Xt=!1,K=!1;const J=new fe,vt=new N,Nt=new Me,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Fe(){return L===null?G:1}let D=n;function pe(w,z){return e.getContext(w,z)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${h0}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const z="webgl2";if(D=pe(z,w),D===null)throw pe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ft,It,Mt,me,St,kt,Le,Se,R,b,V,j,Q,q,Tt,rt,bt,Et,nt,ft,Lt,wt,ct,Ot;function O(){Ft=new l4(D),Ft.init(),wt=new Wg(D,Ft),It=new e4(D,Ft,t,wt),Mt=new Gg(D,Ft),It.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),me=new u4(D),St=new Rg,kt=new Vg(D,Ft,Mt,St,It,wt,me),Le=new i4(x),Se=new a4(x),R=new _2(D),ct=new Q3(D,R),b=new c4(D,R,me,ct),V=new f4(D,b,R,me),nt=new d4(D,It,kt),rt=new n4(St),j=new Cg(x,Le,Se,Ft,It,ct,rt),Q=new Zg(x,St),q=new Lg,Tt=new Og(Ft),Et=new J3(x,Le,Se,Mt,V,p,l),bt=new zg(x,V,It),Ot=new $g(D,me,It,Mt),ft=new t4(D,Ft,me),Lt=new h4(D,Ft,me),me.programs=j.programs,x.capabilities=It,x.extensions=Ft,x.properties=St,x.renderLists=q,x.shadowMap=bt,x.state=Mt,x.info=me}O();const it=new jg(x,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(U,Y,!1))},this.getSize=function(w){return w.set(U,Y)},this.setSize=function(w,z,W=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,Y=z,e.width=Math.floor(w*G),e.height=Math.floor(z*G),W===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(U*G,Y*G).floor()},this.setDrawingBufferSize=function(w,z,W){U=w,Y=z,G=W,e.width=Math.floor(w*W),e.height=Math.floor(z*W),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,z,W,X){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,z,W,X),Mt.viewport(P.copy(dt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,z,W,X){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,z,W,X),Mt.scissor(B.copy(st).multiplyScalar(G).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){Mt.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,W=!0){let X=0;if(w){let H=!1;if(L!==null){const et=L.texture.format;H=et===g0||et===m0||et===p0}if(H){const et=L.texture.type,ut=et===Rn||et===Ci||et===Vs||et===Ws||et===d0||et===f0,xt=Et.getClearColor(),pt=Et.getClearAlpha(),Pt=xt.r,Dt=xt.g,Ct=xt.b;ut?(g[0]=Pt,g[1]=Dt,g[2]=Ct,g[3]=pt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Pt,_[1]=Dt,_[2]=Ct,_[3]=pt,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}z&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Et.dispose(),q.dispose(),Tt.dispose(),St.dispose(),Le.dispose(),Se.dispose(),V.dispose(),ct.dispose(),Ot.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",vn),it.removeEventListener("sessionend",I0),hi.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=me.autoReset,z=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,H=bt.type;O(),me.autoReset=w,bt.enabled=z,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=H}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){const z=w.target;z.removeEventListener("dispose",$),yt(z)}function yt(w){Ut(w),St.remove(w)}function Ut(w){const z=St.get(w).programs;z!==void 0&&(z.forEach(function(W){j.releaseProgram(W)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,W,X,H,et){z===null&&(z=At);const ut=H.isMesh&&H.matrixWorld.determinant()<0,xt=Hh(w,z,W,X,H);Mt.setMaterial(X,ut);let pt=W.index,Pt=1;if(X.wireframe===!0){if(pt=b.getWireframeAttribute(W),pt===void 0)return;Pt=2}const Dt=W.drawRange,Ct=W.attributes.position;let Wt=Dt.start*Pt,re=(Dt.start+Dt.count)*Pt;et!==null&&(Wt=Math.max(Wt,et.start*Pt),re=Math.min(re,(et.start+et.count)*Pt)),pt!==null?(Wt=Math.max(Wt,0),re=Math.min(re,pt.count)):Ct!=null&&(Wt=Math.max(Wt,0),re=Math.min(re,Ct.count));const xe=re-Wt;if(xe<0||xe===1/0)return;ct.setup(H,X,xt,W,pt);let ue,le=ft;if(pt!==null&&(ue=R.get(pt),le=Lt,le.setIndex(ue)),H.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*Fe()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(H.isLine){let Rt=X.linewidth;Rt===void 0&&(Rt=1),Mt.setLineWidth(Rt*Fe()),H.isLineSegments?le.setMode(D.LINES):H.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else H.isPoints?le.setMode(D.POINTS):H.isSprite&&le.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))le.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Rt=H._multiDrawStarts,ge=H._multiDrawCounts,Zt=H._multiDrawCount,Ye=pt?R.get(pt).bytesPerElement:1,Ni=St.get(X).currentProgram.getUniforms();for(let je=0;je<Zt;je++)Ni.setValue(D,"_gl_DrawID",je),le.render(Rt[je]/Ye,ge[je])}else if(H.isInstancedMesh)le.renderInstances(Wt,xe,H.count);else if(W.isInstancedBufferGeometry){const Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ge=Math.min(W.instanceCount,Rt);le.renderInstances(Wt,xe,ge)}else le.render(Wt,xe)};function he(w,z,W){w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,ar(w,z,W),w.side=ai,w.needsUpdate=!0,ar(w,z,W),w.side=rn):ar(w,z,W)}this.compile=function(w,z,W=null){W===null&&(W=w),f=Tt.get(W),f.init(z),y.push(f),W.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const X=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const et=H.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){const xt=et[ut];he(xt,W,H),X.add(xt)}else he(et,W,H),X.add(et)}),f=y.pop(),X},this.compileAsync=function(w,z,W=null){const X=this.compile(w,z,W);return new Promise(H=>{function et(){if(X.forEach(function(ut){St.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){H(w);return}setTimeout(et,10)}Ft.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Qt=null;function In(w){Qt&&Qt(w)}function vn(){hi.stop()}function I0(){hi.start()}const hi=new Ih;hi.setAnimationLoop(In),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(w){Qt=w,it.setAnimationLoop(w),w===null?hi.stop():hi.start()},it.addEventListener("sessionstart",vn),it.addEventListener("sessionend",I0),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,z,L),f=Tt.get(w,y.length),f.init(z),y.push(f),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ne.setFromProjectionMatrix(J,Tn,z.reversedDepth),K=this.localClippingEnabled,Xt=rt.init(this.clippingPlanes,K),m=q.get(w,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&vo(et,z,-1/0,x.sortObjects)}vo(w,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,ot),qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,qt&&Et.addToRenderList(m,w),this.info.render.frame++,Xt===!0&&rt.beginShadows();const W=f.state.shadowsArray;bt.render(W,w,z),Xt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(f.setupLights(),z.isArrayCamera){const et=z.cameras;if(H.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){const pt=et[ut];N0(X,H,w,pt)}qt&&Et.render(w);for(let ut=0,xt=et.length;ut<xt;ut++){const pt=et[ut];D0(m,w,pt,pt.viewport)}}else H.length>0&&N0(X,H,w,z),qt&&Et.render(w),D0(m,w,z);L!==null&&C===0&&(kt.updateMultisampleRenderTarget(L),kt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,z),ct.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],Xt===!0&&rt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function vo(w,z,W,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ne.intersectsSprite(w)){X&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);const ut=V.update(w),xt=w.material;xt.visible&&m.push(w,ut,xt,W,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ne.intersectsObject(w))){const ut=V.update(w),xt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(xt)){const pt=ut.groups;for(let Pt=0,Dt=pt.length;Pt<Dt;Pt++){const Ct=pt[Pt],Wt=xt[Ct.materialIndex];Wt&&Wt.visible&&m.push(w,ut,Wt,W,Nt.z,Ct)}}else xt.visible&&m.push(w,ut,xt,W,Nt.z,null)}}const et=w.children;for(let ut=0,xt=et.length;ut<xt;ut++)vo(et[ut],z,W,X)}function D0(w,z,W,X){const H=w.opaque,et=w.transmissive,ut=w.transparent;f.setupLightsView(W),Xt===!0&&rt.setGlobalState(x.clippingPlanes,W),X&&Mt.viewport(P.copy(X)),H.length>0&&or(H,z,W),et.length>0&&or(et,z,W),ut.length>0&&or(ut,z,W),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function N0(w,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Ri(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?er:Rn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const et=f.state.transmissionRenderTarget[X.id],ut=X.viewport||P;et.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const xt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(k),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),qt&&Et.render(W);const Dt=x.toneMapping;x.toneMapping=ri;const Ct=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Xt===!0&&rt.setGlobalState(x.clippingPlanes,X),or(w,W,X),kt.updateMultisampleRenderTarget(et),kt.updateRenderTargetMipmap(et),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let re=0,xe=z.length;re<xe;re++){const ue=z[re],le=ue.object,Rt=ue.geometry,ge=ue.material,Zt=ue.group;if(ge.side===rn&&le.layers.test(X.layers)){const Ye=ge.side;ge.side=qe,ge.needsUpdate=!0,U0(le,W,X,Rt,ge,Zt),ge.side=Ye,ge.needsUpdate=!0,Wt=!0}}Wt===!0&&(kt.updateMultisampleRenderTarget(et),kt.updateRenderTargetMipmap(et))}x.setRenderTarget(xt,pt,Pt),x.setClearColor(k,F),Ct!==void 0&&(X.viewport=Ct),x.toneMapping=Dt}function or(w,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,et=w.length;H<et;H++){const ut=w[H],xt=ut.object,pt=ut.geometry,Pt=ut.group;let Dt=ut.material;Dt.allowOverride===!0&&X!==null&&(Dt=X),xt.layers.test(W.layers)&&U0(xt,z,W,pt,Dt,Pt)}}function U0(w,z,W,X,H,et){w.onBeforeRender(x,z,W,X,H,et),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,z,W,X,w,et),H.transparent===!0&&H.side===rn&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,x.renderBufferDirect(W,z,X,H,w,et),H.side=ai,H.needsUpdate=!0,x.renderBufferDirect(W,z,X,H,w,et),H.side=rn):x.renderBufferDirect(W,z,X,H,w,et),w.onAfterRender(x,z,W,X,H,et)}function ar(w,z,W){z.isScene!==!0&&(z=At);const X=St.get(w),H=f.state.lights,et=f.state.shadowsArray,ut=H.state.version,xt=j.getParameters(w,H.state,et,z,W),pt=j.getProgramCacheKey(xt);let Pt=X.programs;X.environment=w.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(w.isMeshStandardMaterial?Se:Le).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",$),Pt=new Map,X.programs=Pt);let Dt=Pt.get(pt);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===ut)return O0(w,xt),Dt}else xt.uniforms=j.getUniforms(w),w.onBeforeCompile(xt,x),Dt=j.acquireProgram(xt,pt),Pt.set(pt,Dt),X.uniforms=xt.uniforms;const Ct=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),O0(w,xt),X.needsLights=Vh(w),X.lightsStateVersion=ut,X.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMap.value=H.state.directionalShadowMap,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotShadowMap.value=H.state.spotShadowMap,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMap.value=H.state.pointShadowMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Dt,X.uniformsList=null,Dt}function F0(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=Qr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function O0(w,z){const W=St.get(w);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Hh(w,z,W,X,H){z.isScene!==!0&&(z=At),kt.resetTextureUnits();const et=z.fog,ut=X.isMeshStandardMaterial?z.environment:null,xt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:fs,pt=(X.isMeshStandardMaterial?Se:Le).get(X.envMap||ut),Pt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Dt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ct=!!W.morphAttributes.position,Wt=!!W.morphAttributes.normal,re=!!W.morphAttributes.color;let xe=ri;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xe=x.toneMapping);const ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=ue!==void 0?ue.length:0,Rt=St.get(X),ge=f.state.lights;if(Xt===!0&&(K===!0||w!==S)){const ke=w===S&&X.id===E;rt.setState(X,w,ke)}let Zt=!1;X.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ge.state.version||Rt.outputColorSpace!==xt||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==pt||X.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==Dt||Rt.morphTargets!==Ct||Rt.morphNormals!==Wt||Rt.morphColors!==re||Rt.toneMapping!==xe||Rt.morphTargetsCount!==le)&&(Zt=!0):(Zt=!0,Rt.__version=X.version);let Ye=Rt.currentProgram;Zt===!0&&(Ye=ar(X,z,H));let Ni=!1,je=!1,_s=!1;const _e=Ye.getUniforms(),Qe=Rt.uniforms;if(Mt.useProgram(Ye.program)&&(Ni=!0,je=!0,_s=!0),X.id!==E&&(E=X.id,je=!0),Ni||S!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(D,"projectionMatrix",w.projectionMatrix),_e.setValue(D,"viewMatrix",w.matrixWorldInverse);const Ve=_e.map.cameraPosition;Ve!==void 0&&Ve.setValue(D,vt.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,je=!0,_s=!0)}if(H.isSkinnedMesh){_e.setOptional(D,H,"bindMatrix"),_e.setOptional(D,H,"bindMatrixInverse");const ke=H.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(D,"boneTexture",ke.boneTexture,kt))}H.isBatchedMesh&&(_e.setOptional(D,H,"batchingTexture"),_e.setValue(D,"batchingTexture",H._matricesTexture,kt),_e.setOptional(D,H,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",H._indirectTexture,kt),_e.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",H._colorsTexture,kt));const tn=W.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&nt.update(H,W,Ye),(je||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,_e.setValue(D,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Qe.envMap.value=pt,Qe.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),je&&(_e.setValue(D,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&Gh(Qe,_s),et&&X.fog===!0&&Q.refreshFogUniforms(Qe,et),Q.refreshMaterialUniforms(Qe,X,G,Y,f.state.transmissionRenderTarget[w.id]),Qr.upload(D,F0(Rt),Qe,kt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qr.upload(D,F0(Rt),Qe,kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(D,"center",H.center),_e.setValue(D,"modelViewMatrix",H.modelViewMatrix),_e.setValue(D,"normalMatrix",H.normalMatrix),_e.setValue(D,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ke=X.uniformsGroups;for(let Ve=0,xo=ke.length;Ve<xo;Ve++){const ui=ke[Ve];Ot.update(ui,Ye),Ot.bind(ui,Ye)}}return Ye}function Gh(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Vh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,z,W){const X=St.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),St.get(w.texture).__webglTexture=z,St.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const W=St.get(w);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const Wh=D.createFramebuffer();this.setRenderTarget=function(w,z=0,W=0){L=w,A=z,C=W;let X=!0,H=null,et=!1,ut=!1;if(w){const pt=St.get(w);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(pt.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(pt.__hasExternalTextures)kt.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(pt.__boundDepthTexture!==Ct){if(Ct!==null&&St.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}const Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);const Dt=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?H=Dt[z][W]:H=Dt[z],et=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?H=St.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[W]:H=Dt,P.copy(w.viewport),B.copy(w.scissor),I=w.scissorTest}else P.copy(dt).multiplyScalar(G).floor(),B.copy(st).multiplyScalar(G).floor(),I=Yt;if(W!==0&&(H=Wh),Mt.bindFramebuffer(D.FRAMEBUFFER,H)&&X&&Mt.drawBuffers(w,H),Mt.viewport(P),Mt.scissor(B),Mt.setScissorTest(I),et){const pt=St.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,pt.__webglTexture,W)}else if(ut){const pt=z;for(let Pt=0;Pt<w.textures.length;Pt++){const Dt=St.get(w.textures[Pt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pt,Dt.__webglTexture,W,pt)}}else if(w!==null&&W!==0){const pt=St.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(w,z,W,X,H,et,ut,xt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){Mt.bindFramebuffer(D.FRAMEBUFFER,pt);try{const Pt=w.textures[xt],Dt=Pt.format,Ct=Pt.type;if(!It.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&W>=0&&W<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xt),D.readPixels(z,W,X,H,wt.convert(Dt),wt.convert(Ct),et))}finally{const Pt=L!==null?St.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,z,W,X,H,et,ut,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(z>=0&&z<=w.width-X&&W>=0&&W<=w.height-H){Mt.bindFramebuffer(D.FRAMEBUFFER,pt);const Pt=w.textures[xt],Dt=Pt.format,Ct=Pt.type;if(!It.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Wt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xt),D.readPixels(z,W,X,H,wt.convert(Dt),wt.convert(Ct),0);const re=L!==null?St.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,re);const xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zf(D,xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(Wt),D.deleteSync(xe),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,W=0){const X=Math.pow(2,-W),H=Math.floor(w.image.width*X),et=Math.floor(w.image.height*X),ut=z!==null?z.x:0,xt=z!==null?z.y:0;kt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ut,xt,H,et),Mt.unbindTexture()};const Xh=D.createFramebuffer(),qh=D.createFramebuffer();this.copyTextureToTexture=function(w,z,W=null,X=null,H=0,et=null){et===null&&(H!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=H,H=0):et=0);let ut,xt,pt,Pt,Dt,Ct,Wt,re,xe;const ue=w.isCompressedTexture?w.mipmaps[et]:w.image;if(W!==null)ut=W.max.x-W.min.x,xt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Dt=W.min.y,Ct=W.isBox3?W.min.z:0;else{const tn=Math.pow(2,-H);ut=Math.floor(ue.width*tn),xt=Math.floor(ue.height*tn),w.isDataArrayTexture?pt=ue.depth:w.isData3DTexture?pt=Math.floor(ue.depth*tn):pt=1,Pt=0,Dt=0,Ct=0}X!==null?(Wt=X.x,re=X.y,xe=X.z):(Wt=0,re=0,xe=0);const le=wt.convert(z.format),Rt=wt.convert(z.type);let ge;z.isData3DTexture?(kt.setTexture3D(z,0),ge=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(kt.setTexture2DArray(z,0),ge=D.TEXTURE_2D_ARRAY):(kt.setTexture2D(z,0),ge=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const Zt=D.getParameter(D.UNPACK_ROW_LENGTH),Ye=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ni=D.getParameter(D.UNPACK_SKIP_PIXELS),je=D.getParameter(D.UNPACK_SKIP_ROWS),_s=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ct);const _e=w.isDataArrayTexture||w.isData3DTexture,Qe=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const tn=St.get(w),ke=St.get(z),Ve=St.get(tn.__renderTarget),xo=St.get(ke.__renderTarget);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let ui=0;ui<pt;ui++)_e&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(w).__webglTexture,H,Ct+ui),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(z).__webglTexture,et,xe+ui)),D.blitFramebuffer(Pt,Dt,ut,xt,Wt,re,ut,xt,D.DEPTH_BUFFER_BIT,D.NEAREST);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||St.has(w)){const tn=St.get(w),ke=St.get(z);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,Xh),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,qh);for(let Ve=0;Ve<pt;Ve++)_e?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,H,Ct+Ve):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,H),Qe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,et,xe+Ve):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,et),H!==0?D.blitFramebuffer(Pt,Dt,ut,xt,Wt,re,ut,xt,D.COLOR_BUFFER_BIT,D.NEAREST):Qe?D.copyTexSubImage3D(ge,et,Wt,re,xe+Ve,Pt,Dt,ut,xt):D.copyTexSubImage2D(ge,et,Wt,re,Pt,Dt,ut,xt);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qe?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ge,et,Wt,re,xe,ut,xt,pt,le,Rt,ue.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(ge,et,Wt,re,xe,ut,xt,pt,le,ue.data):D.texSubImage3D(ge,et,Wt,re,xe,ut,xt,pt,le,Rt,ue):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,Wt,re,ut,xt,le,Rt,ue.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,Wt,re,ue.width,ue.height,le,ue.data):D.texSubImage2D(D.TEXTURE_2D,et,Wt,re,ut,xt,le,Rt,ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ye),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ni),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),et===0&&z.generateMipmaps&&D.generateMipmap(ge),Mt.unbindTexture()},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,Mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}function Oh(s,t=512,e=512){const n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);const i=new uo(n);return i.colorSpace=Ne,i.wrapS=i.wrapT=Gs,i.anisotropy=8,i}function Bh(s){return()=>(s=s*1664525+1013904223>>>0)/4294967296}function Qg(){return Oh((s,t,e)=>{const n=Bh(73);s.fillStyle="#533420",s.fillRect(0,0,t,e);for(let i=0;i<t;i++){const r=55+Math.round(n()*28+10*Math.sin(i*.15));s.strokeStyle=`rgb(${r+20},${Math.round(r*.63)},${Math.round(r*.38)})`,s.lineWidth=1,s.beginPath(),s.moveTo(i,0);for(let o=0;o<=e;o+=18)s.lineTo(i+2.5*Math.sin(o*.025+i*.11),o);s.stroke()}})}function Tc(s=[28,105,76]){return Oh((t,e,n)=>{const i=Bh(5),r=t.createImageData(e,n);for(let o=0;o<r.data.length;o+=4){const a=Math.round(i()*17-8);r.data[o]=s[0]+a,r.data[o+1]=s[1]+a,r.data[o+2]=s[2]+a,r.data[o+3]=255}t.putImageData(r,0,0)},256,256)}function t5(){const s=new wh,t=qc,e=(i,r)=>s.lineTo(i,-r),n=(i,r,o,a)=>{for(let l=0;l<=16;l++){const c=o+(a-o)*l/16;e(i+t*Math.cos(c),r+t*Math.sin(c))}};return s.moveTo(-ce+t,ee),e(-t,-ee),n(0,-ee,Math.PI,0),e(ce-t,-ee),n(ce,-ee,Math.PI,Math.PI/2),e(ce,ee-t),n(ce,ee,-Math.PI/2,-Math.PI),e(t,ee),n(0,ee,0,-Math.PI),e(-ce+t,ee),n(-ce,ee,0,-Math.PI/2),e(-ce,-ee+t),n(-ce,-ee,Math.PI/2,0),s.closePath(),s}function nn(s,t,e,n){const i=new ie(new gn(...t),n);return i.position.set(...e),i.castShadow=!0,i.receiveShadow=!0,s.add(i),i}function e5(){const s=new qn;s.name="9-foot pool table";const t=Qg();t.repeat.set(1,2);const e=new Ee({map:t,color:16777215,roughness:.36,metalness:.05}),n=new Ee({color:3153432,roughness:.48}),i=new Ee({color:10318928,roughness:.38,metalness:.12}),r=new Ee({color:1461815,roughness:.96}),o=new Ee({color:461321,roughness:1}),a=new Ee({color:2237733,roughness:.71}),l=new Ee({color:14996915,roughness:.4}),c=Tc();c.repeat.set(6,6);const h=Tc([22,50,73]);h.repeat.copy(c.repeat);const u=new qn;u.name="Cyberpunk cabinet illumination",s.add(u);const d=new Ee({color:3661039,emissive:443623,emissiveIntensity:1.6,roughness:.3}),p=new Ee({color:15089085,emissive:11082641,emissiveIntensity:1.6,roughness:.3}),g=new fn({color:3726066}),_=new fn({color:15424200}),m=new ie(new T0(t5()),new Ee({map:c,roughness:.97,side:rn}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m),nn(s,[qr+.23,.16,Yr+.23],[0,-.185,0],n),nn(s,[qr+.16,.05,Yr+.16],[0,-.295,0],e),nn(s,[qr-.02,.065,Yr-.02],[0,-.075,0],n);for(const f of Hs){const v=f.to-f.from,y=(f.from+f.to)/2,x=(E,S)=>f.axis==="x"?[y,S,f.edge+f.sign*E]:[f.edge+f.sign*E,S,y],T=(E,S)=>f.axis==="x"?[v,S,E]:[E,S,v];nn(s,T(Ds,ns),x(Ds/2,ns/2),r),nn(s,T(.095,.105),x(.1025,.033),e),nn(s,T(.009,.016),x(.1515,.041),i),nn(s,T(.008,.008),x(.059,.088),n);const A=f.sign>0?d:p,C=f.sign>0?g:_;nn(u,T(.013,.012),x(.159,.055),A),nn(u,T(.006,.006),x(.158,-.22),C);for(let E=1;E<=4;E++){const S=x(.163,-.15);S[f.axis==="x"?0:2]=f.from+v*E/5;const P=f.axis==="x"?[.034,.025,.005]:[.005,.025,.034];nn(u,P,S,C)}const L=f.axis==="x"?3:2;for(let E=1;E<=L;E++){const S=f.from+v*E/(L+1),P=new ie(new gn(.015,.003,.015),l);P.rotation.y=Math.PI/4,P.position.set(...f.axis==="x"?[S,.087,f.edge+f.sign*.106]:[f.edge+f.sign*.106,.087,S]),s.add(P)}}for(const f of zs){const v=new ie(new Ks(f.radius*.99,f.radius*.73,.07,40),o);v.position.set(f.x,-.04,f.z),s.add(v);const y=new ie(new fo(f.radius+.012,.012,10,40),a);y.rotation.x=-Math.PI/2,y.position.set(f.x,.005,f.z),y.castShadow=!0,s.add(y);const x=new ie(new fo(f.radius+.019,.0034,6,40),f.id<3?_:g);x.rotation.x=-Math.PI/2,x.position.set(f.x,.021,f.z),u.add(x)}for(const f of[-ce+.23,ce-.23])for(const v of[-ee+.14,ee-.14]){const y=new ie(new Ks(.065,.041,.58,8),e);y.position.set(f,-.54,v),y.castShadow=!0,s.add(y),nn(s,[.15,.075,.15],[f,-.28,v],n),nn(s,[.104,.035,.104],[f,-.835,v],n)}for(const f of[-ce/2,.535]){const v=new ie(new S0(.007,20),new fn({color:10793370,transparent:!0,opacity:.62}));v.rotation.x=-Math.PI/2,v.position.set(f,.0015,0),s.add(v)}return s.userData.setTheme=(f,v=!0)=>{u.visible=f,m.material.map=f?h:c,m.material.needsUpdate=!0,e.map=f?null:t,e.color.setHex(f?1516337:16777215),e.roughness=f?.29:.36,e.metalness=f?.48:.05,e.needsUpdate=!0,n.color.setHex(f?726048:3153432),i.color.setHex(f?3432056:10318928),i.metalness=f?.65:.12,r.color.setHex(f?2178142:1461815),a.color.setHex(f?2433340:2237733),l.color.setHex(f?10272229:14996915),d.emissiveIntensity=p.emissiveIntensity=v?1.6:.65},s.userData.setTheme(!1),s}const Ac=["#f5eddc","#edb735","#2166c9","#d73936","#764ba2","#e88a27","#13835c","#a32739","#161922"],n5=new A0(ye,40,26);function i5(s){const n=document.createElement("canvas");n.width=1024,n.height=512;const i=n.getContext("2d"),r=s>=9,o=Ac[r?s-8:s];if(i.fillStyle=r?Ac[0]:o,i.fillRect(0,0,1024,512),r&&(i.fillStyle=o,i.fillRect(0,512*.31,1024,512*.38)),s)for(const l of[1024*.25,1024*.75])i.fillStyle="#f7f0dd",i.beginPath(),i.ellipse(l,512*.5,512*.113,512*.113,0,0,Math.PI*2),i.fill(),i.fillStyle="#171a1c",i.font=`bold ${s>=10?76:89}px Arial`,i.textAlign="center",i.textBaseline="middle",i.fillText(s,l,512*.5+3);const a=new uo(n);return a.colorSpace=Ne,a.anisotropy=8,a}class s5{constructor(t){this.meshes=new Map,this.previous=new Map,this.bodyRefs=new Map;for(let e=0;e<=15;e++){const n=new ie(n5,new Ee({map:i5(e),roughness:.22,metalness:.02}));n.castShadow=!0,n.receiveShadow=!0,n.name=`Ball ${e}`,n.quaternion.setFromAxisAngle(new N(1,0,0),-Math.PI/2),this.meshes.set(e,n),t.add(n)}this.axis=new N,this.rotation=new li}reset(){this.previous.clear(),this.bodyRefs.clear()}sync(t){for(const e of t){const n=this.meshes.get(e.number),i=e.body;if(n.visible=!e.pocketed,e.pocketed){this.previous.delete(e.number);continue}const r=i.position;this.bodyRefs.get(e.number)!==i&&(this.previous.delete(e.number),this.bodyRefs.set(e.number,i),n.quaternion.setFromAxisAngle(new N(1,0,0),-Math.PI/2));const o=this.previous.get(e.number);if(o){const a=r.x-o.x,l=r.z-o.z,c=Math.hypot(a,l);c>1e-7&&c<.35&&(this.axis.set(l/c,0,-a/c),this.rotation.setFromAxisAngle(this.axis,c/ye),n.quaternion.premultiply(this.rotation).normalize())}n.position.set(r.x,r.y,r.z),this.previous.set(e.number,{x:r.x,z:r.z})}}}class r5{constructor(t){this.group=new qn,this.group.name="Cue",t.add(this.group);const e=new Ee({color:13609331,roughness:.32}),n=new Ee({color:2698025,roughness:.6}),i=new Ee({color:6571309,roughness:.3}),r=new Ee({color:15657433,roughness:.38}),o=new Ee({color:7186389,roughness:.76}),a=new Ee({color:14008979,metalness:.65,roughness:.3}),l=(c,h,u,d,p)=>{const g=new ie(new Ks(d,u,h-c,24),p);g.rotation.z=-Math.PI/2,g.position.x=(c+h)/2,g.castShadow=!0,this.group.add(g)};this.setTheme=c=>{e.color.setHex(c?10140371:13609331),n.color.setHex(c?1647411:2698025),i.color.setHex(c?4014696:6571309),a.color.setHex(c?2615023:14008979),a.emissive.setHex(c?1202542:0),o.color.setHex(c?6878207:7186389)},l(-1.46,-1.42,.014,.014,r),l(-1.42,-1.13,.014,.013,i),l(-1.13,-.79,.013,.0117,n),l(-.79,-.77,.012,.012,a),l(-.77,-.018,.0117,.0064,e),l(-.018,-.006,.0064,.0064,r),l(-.006,0,.0064,.0061,o)}sync(t){const e=[te.BALLS_MOVING,te.FINISHED,te.FAULT].includes(t.state)||t.physics.cue.pocketed;if(this.group.visible=!e,e)return;const n=t.physics.cue.body.position,i=tr(t.angle),r=ye+.004+t.cuePullbackMm/1e3;this.group.position.set(n.x-i.x*r,ye,n.z-i.z*r),this.group.rotation.order="YXZ",this.group.rotation.set(0,-t.angle*Math.PI/180,-5*Math.PI/180)}}function o5(s,t,e){const n=tr(t);let i={distance:1/0,kind:"none"};for(const r of e){if(r.number===0||r.pocketed)continue;const o=r.body.position,a=o.x-s.x,l=o.z-s.z,c=a*n.x+l*n.z,h=(2*ye)**2-(a*a+l*l-c*c);if(c<=0||h<0)continue;const u=c-Math.sqrt(Math.max(0,h));u>=0&&u<i.distance&&(i={distance:u,kind:"ball",number:r.number,target:{x:o.x,z:o.z}})}for(const r of Hs){const o=r.axis,a=o==="x"?"z":"x",l=r.edge-r.sign*ye;if(Math.abs(n[a])>1e-10){const c=(l-s[a])/n[a],h=s[o]+n[o]*c;c>=0&&h>=r.from&&h<=r.to&&c<i.distance&&(i={distance:c,kind:"rail"})}for(const c of[r.from,r.to]){const h=o==="x"?c:r.edge,u=o==="z"?c:r.edge,d=h-s.x,p=u-s.z,g=d*n.x+p*n.z,_=ye**2-(d*d+p*p-g*g);if(g>0&&_>=0){const m=g-Math.sqrt(_);m>=0&&m<i.distance&&(i={distance:m,kind:"rail"})}}}for(const r of zs){const o=r.x-s.x,a=r.z-s.z,l=o*n.x+a*n.z,c=r.radius**2-(o*o+a*a-l*l);if(l>0&&c>=0){const h=l-Math.sqrt(c);h>=0&&h<i.distance&&(i={distance:h,kind:"pocket"})}}if(!Number.isFinite(i.distance)){const r=[Math.abs(n.x)>1e-10?((n.x>0?ce:-ce)-s.x)/n.x:1/0,Math.abs(n.z)>1e-10?((n.z>0?ee:-ee)-s.z)/n.z:1/0];i.distance=Math.min(...r.filter(o=>o>=0))}return i.point={x:s.x+i.distance*n.x,z:s.z+i.distance*n.z},i}class a5{constructor(t){this.group=new qn,t.add(this.group),this.line=new ho(new we().setFromPoints([new N,new N]),new l2({color:15267044,transparent:!0,opacity:.8,dashSize:.032,gapSize:.02,depthTest:!1})),this.line.renderOrder=3,this.line.frustumCulled=!1,this.group.add(this.line),this.ghost=new ie(new w0(ye-.002,ye+.0015,48),new fn({color:14937828,transparent:!0,opacity:.83,side:rn,depthTest:!1})),this.ghost.rotation.x=-Math.PI/2,this.ghost.renderOrder=4,this.group.add(this.ghost),this.direction=new ho(new we().setFromPoints([new N,new N]),new rr({color:16173420,transparent:!0,opacity:.8,depthTest:!1})),this.group.add(this.direction),this.direction.renderOrder=4,this.direction.frustumCulled=!1}setTheme(t){this.line.material.color.setHex(t?10222591:15267044),this.ghost.material.color.setHex(t?4320760:14937828),this.direction.material.color.setHex(t?16426220:16173420)}sync(t,e){if(this.group.visible=e&&[te.AIMING,te.READY,te.BACKSWING].includes(t.state)&&!t.strikeAnimation&&!t.physics.cue.pocketed,!this.group.visible)return;const n=t.physics.cue.body.position,i=o5(n,t.angle,t.physics.balls),r=tr(t.angle),o=this.line.geometry.attributes.position;if(o.setXYZ(0,n.x+r.x*ye,.005,n.z+r.z*ye),o.setXYZ(1,i.point.x,.005,i.point.z),o.needsUpdate=!0,this.line.computeLineDistances(),this.ghost.position.set(i.point.x,.007,i.point.z),this.ghost.visible=i.distance>=ye,this.direction.visible=i.kind==="ball",this.direction.visible){const a=i.target.x-i.point.x,l=i.target.z-i.point.z,c=Math.hypot(a,l)||1,h=this.direction.geometry.attributes.position;h.setXYZ(0,i.target.x+a/c*ye,.009,i.target.z+l/c*ye),h.setXYZ(1,i.target.x+a/c*.25,.009,i.target.z+l/c*.25),h.needsUpdate=!0}}}const As=96;class l5{constructor(t){this.enabled=!1,this.positions=new Float32Array(As*3),this.colors=new Float32Array(As*3),this.particles=Array.from({length:As},()=>({life:0,vx:0,vy:0,vz:0,duration:1})),this.geometry=new we,this.geometry.setAttribute("position",new on(this.positions,3).setUsage(_l)),this.geometry.setAttribute("color",new on(this.colors,3).setUsage(_l));const e=new vh({vertexColors:!0,size:.022,transparent:!0,opacity:.86,depthWrite:!1,blending:fa});this.points=new Ap(this.geometry,e),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points),this.cursor=0}setEnabled(t){if(this.enabled=!!t,!this.enabled){for(const e of this.particles)e.life=0;this.points.visible=!1}}burst(t,e,n=18){if(this.enabled){for(let i=0;i<n;i++){const r=this.cursor++%As,o=this.particles[r],a=Math.random()*Math.PI*2,l=.09+Math.random()*.32;o.life=o.duration=.32+Math.random()*.46,o.vx=Math.cos(a)*l,o.vz=Math.sin(a)*l,o.vy=.2+Math.random()*.26,this.positions.set([t,.045,e],r*3),this.colors.set(r%2?[.95,.25,.75]:[.12,.84,1],r*3)}this.points.visible=!0}}update(t){if(!this.enabled)return;let e=!1;for(let n=0;n<As;n++){const i=this.particles[n],r=n*3;if(i.life-=t,i.life<=0){this.positions[r+1]=-10;continue}e=!0,this.positions[r]+=i.vx*t,this.positions[r+1]+=i.vy*t,this.positions[r+2]+=i.vz*t,i.vy-=.7*t;const o=i.life/i.duration;this.colors.set(n%2?[.95*o,.25*o,.75*o]:[.12*o,.84*o,o],r)}this.points.visible=e,this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}}const Cc={type:"change"},R0={type:"start"},kh={type:"end"},Wr=new sr,Rc=new Vn,c5=Math.cos(70*Rs.DEG2RAD),Te=new N,Xe=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ca=1e-6;class h5 extends m2{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new li,this._lastTargetPosition=new N,this._quat=new li().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tc,this._sphericalDelta=new tc,this._scale=1,this._panOffset=new N,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new N,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d5.bind(this),this._onPointerDown=u5.bind(this),this._onPointerUp=f5.bind(this),this._onContextMenu=y5.bind(this),this._onMouseWheel=g5.bind(this),this._onKeyDown=_5.bind(this),this._onTouchStart=v5.bind(this),this._onTouchMove=x5.bind(this),this._onMouseDown=p5.bind(this),this._onMouseMove=m5.bind(this),this._interceptControlDown=M5.bind(this),this._interceptControlUp=S5.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cc),this.update(),this.state=ae.NONE}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Xe:n>Math.PI&&(n-=Xe),i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Te.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<c5?this.object.lookAt(this.target):(Rc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(Rc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ca||this._lastTargetPosition.distanceToSquared(this.target)>ca?(this.dispatchEvent(Cc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Te.copy(i).sub(this.target);let r=Te.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function u5(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function d5(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function f5(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kh),this.state=ae.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function p5(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ae.DOLLY;break;case rs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ae.ROTATE}break;case rs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(R0)}function m5(s){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function g5(s){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(s.preventDefault(),this.dispatchEvent(R0),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(kh))}function _5(s){this.enabled!==!1&&this._handleKeyDown(s)}function v5(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ae.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ae.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(R0)}function x5(s){switch(this._trackPointer(s),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ae.NONE}}function y5(s){this.enabled!==!1&&s.preventDefault()}function M5(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S5(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Xr=["overhead","cue","orbit"];class b5{constructor(t,e){this.camera=t,this.canvas=e,this.mode="overhead",this.target=new N,this.goalPos=new N,this.goalTarget=new N,this.goalUp=new N(0,1,0),this.transition=0,t.position.set(-.12,3.45,1.25),t.lookAt(0,0,0),this.controls=new h5(t,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.minDistance=1.35,this.controls.maxDistance=7,this.controls.minPolarAngle=.18,this.controls.maxPolarAngle=1.23,this.controls.enablePan=!0,this.controls.panSpeed=.5,this.controls.enabled=!1,this.zoom=1,e.addEventListener("wheel",n=>{this.mode!=="orbit"&&(n.preventDefault(),this.zoom=Rs.clamp(this.zoom*Math.exp(n.deltaY*8e-4),.75,1.65))},{passive:!1})}setMode(t){return!Xr.includes(t)||t===this.mode?!1:(this.mode=t,this.zoom=1,this.transition=.65,this.controls.enabled=!1,!0)}cycle(){this.setMode(Xr[(Xr.indexOf(this.mode)+1)%Xr.length])}update(t,e){const{camera:n}=this;if(this.mode==="orbit"&&this.transition<=0){this.controls.enabled=!0,this.controls.update(),this.controls.target.x=Rs.clamp(this.controls.target.x,-ce,ce),this.controls.target.z=Rs.clamp(this.controls.target.z,-ee,ee),this.controls.target.y=Rs.clamp(this.controls.target.y,-.2,.35),n.position.y=Math.max(n.position.y,.25);return}if(this.mode==="overhead"){const r=Math.max(1,1.4/n.aspect);this.goalPos.set(0,3.18*this.zoom*r,.035),this.goalTarget.set(0,0,0),this.goalUp.set(0,0,-1)}else if(this.mode==="cue"){const r=t.physics.cue.body.position,o=tr(t.angle),a=1.52*this.zoom;this.goalPos.set(r.x-o.x*a,.53,r.z-o.z*a),this.goalTarget.set(r.x+o.x*.62,.04,r.z+o.z*.62),this.goalUp.set(0,1,0)}else this.goalPos.set(-2.55,2.5,2.5),this.goalTarget.set(0,0,0),this.goalUp.set(0,1,0);const i=1-Math.exp(-e*(this.transition>0?8:11));n.position.lerp(this.goalPos,i),this.target.lerp(this.goalTarget,i),n.up.lerp(this.goalUp,i).normalize(),n.lookAt(this.target),this.transition>0&&(this.transition=Math.max(0,this.transition-e),this.mode==="orbit"&&this.transition===0&&(n.up.set(0,1,0),this.controls.target.copy(this.target),this.controls.update()))}}function E5(s){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#202a2a",e.fillRect(0,0,512,512);for(let x=0;x<512;x+=64)for(let T=0;T<512;T+=128){const A=29+(x*7+T*3)%15;e.fillStyle=`rgb(${A},${A+7},${A+6})`,e.fillRect(x+1,T+1,62,126)}const n=new uo(t);n.colorSpace=Ne,n.wrapS=n.wrapT=Gs,n.repeat.set(9,9);const i=new ie(new Wn(17,17),new Ee({map:n,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.y=-.86,i.receiveShadow=!0,s.add(i);const r=new ie(new Wn(4.7,3.1),new Ee({color:1516323,roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=-.857,r.receiveShadow=!0,s.add(r);const o=new Tp(new we().setFromPoints([new N(-2.25,-.854,-1.45),new N(2.25,-.854,-1.45),new N(2.25,-.854,1.45),new N(-2.25,-.854,1.45)]),new rr({color:6639928,transparent:!0,opacity:.7}));s.add(o);const a=new Ee({color:1581859,roughness:.94,side:rn}),l=new ie(new Wn(12,3.5),a);l.position.set(0,.89,-4.6),s.add(l);const c=new ie(new Wn(12,3.5),a);c.rotation.y=Math.PI/2,c.position.set(-5.4,.89,0),s.add(c);const h=new fn({color:9994852});for(const x of[-2,0,2]){const T=new ie(new gn(.82,.035,.035),h);T.position.set(x,1.65,-4.57),s.add(T)}const u=new qn;u.name="Night Grid arcade environment",s.add(u);const d=new fn({color:2341336}),p=new fn({color:12271516}),g=new p2(16,32,1476253,1654355);g.position.y=-.85,g.material.transparent=!0,g.material.opacity=.46,u.add(g);const _=new fn({color:857898});for(let x=0;x<16;x++){const T=-5.6+x*.74,A=.45+x*29%17*.105,C=new ie(new gn(.55,A,.12),_);C.position.set(T,-.82+A/2,-4.45),u.add(C);for(let L=.2;L<A-.08;L+=.23){const E=new ie(new gn(.26,.028,.02),x%3===0?p:d);E.position.set(T,-.82+L,-4.37),u.add(E)}}for(const x of[-4.1,-2.7,2.7,4.1]){const T=new ie(new gn(.028,2.15,.035),x<0?p:d);T.position.set(x,.48,-4.34),u.add(T)}const m=document.createElement("canvas");m.width=768,m.height=240;const f=m.getContext("2d");f.fillStyle="#0b1325",f.fillRect(0,0,768,240),f.strokeStyle="#307d9a",f.lineWidth=5,f.strokeRect(9,9,750,222),f.font="bold 78px Arial",f.fillStyle="#91f9ff",f.textAlign="center",f.fillText("NIGHT GRID",384,110),f.font="bold 30px Arial",f.fillStyle="#e78bda",f.fillText("MOTION POOL  /  SECTOR 08",384,170);const v=new uo(m);v.colorSpace=Ne;const y=new ie(new Wn(2.1,.656),new fn({map:v}));return y.position.set(0,1.93,-4.31),u.add(y),u.visible=!1,{cyber:u,setTheme(x){u.visible=x,i.material.map=x?null:n,i.material.color.setHex(x?1319733:16777215),i.material.needsUpdate=!0,r.material.color.setHex(x?858411:1516323),o.material.color.setHex(x?12008605:6639928),a.color.setHex(x?725796:1581859),h.color.setHex(x?6473956:9994852)}}}class w5{constructor(t){this.container=t,this.scene=new Mp,this.scene.background=new Vt(1120538),this.scene.fog=new y0(1120538,6,15),this.renderer=new Jg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zc,this.renderer.outputColorSpace=Ne,this.renderer.toneMapping=Jc,this.renderer.toneMappingExposure=1.12,this.renderer.domElement.setAttribute("aria-label","Interactive 3D pool table"),this.renderer.domElement.tabIndex=0,t.append(this.renderer.domElement),this.camera=new sn(44,1,.035,25),this.rig=new b5(this.camera,this.renderer.domElement),this.hemi=new c2(15135999,4214860,1.7),this.scene.add(this.hemi);const e=new $l(16771013,2.7);e.position.set(-1.4,3.8,1.7),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:9}),e.shadow.normalBias=.009,e.shadow.bias=-25e-5,e.shadow.radius=4,this.scene.add(e);const n=new $l(12311016,.95);n.position.set(1.8,2,-2),this.scene.add(n),this.key=e,this.fill=n,this.room=E5(this.scene),this.table=e5(),this.scene.add(this.table),this.balls=new s5(this.scene),this.cue=new r5(this.scene),this.guide=new a5(this.scene),this.effects=new l5(this.scene),this.theme="classic",this.effectsEnabled=!0,this.raycaster=new f2,this.plane=new Vn(new N(0,1,0),0),this.pointer=new ht,this.intersection=new N,this.resize=()=>{const i=Math.max(1,t.clientWidth),r=Math.max(1,t.clientHeight);this.renderer.setSize(i,r,!1),this.camera.aspect=i/r,this.camera.updateProjectionMatrix()},this.observer=new ResizeObserver(this.resize),this.observer.observe(t),this.resize()}setTheme(t,e=this.effectsEnabled){this.theme=t==="cyberpunk"?"cyberpunk":"classic",this.effectsEnabled=!!e;const n=this.theme==="cyberpunk";this.scene.background.setHex(n?528157:1120538),this.scene.fog.color.copy(this.scene.background),this.hemi.color.setHex(n?13430015:15135999),this.hemi.groundColor.setHex(n?3224140:4214860),this.key.color.setHex(n?15332607:16771013),this.fill.color.setHex(n?13019625:12311016),this.room.setTheme(n),this.table.userData.setTheme(n,e),this.cue.setTheme(n),this.guide.setTheme(n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.7:1)),this.renderer.shadowMap.enabled=!!e,this.effects.setEnabled(n&&e),this.resize()}event(t,e){if(t.type==="pocket"&&zs[t.pocket]){const n=zs[t.pocket];this.effects.burst(n.x,n.z,22)}if(t.type==="strike"){const n=e.physics.cue.body.position;this.effects.burst(n.x,n.z,10)}t.type==="finished"&&this.effects.burst(0,0,48)}aimFromPointer(t,e){const n=this.renderer.domElement.getBoundingClientRect();if(this.pointer.set((t.clientX-n.left)/n.width*2-1,-(t.clientY-n.top)/n.height*2+1),this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.plane,this.intersection))return!1;const i=e.physics.cue.body.position,r=this.intersection.x-i.x,o=this.intersection.z-i.z;return Math.hypot(r,o)<.045?!1:e.setAimAngle(Math.atan2(o,r)*180/Math.PI)}render(t,e,n){this.balls.sync(t.physics.balls),this.cue.sync(t),this.guide.sync(t,n),this.rig.update(t,e),this.effects.update(e),this.renderer.render(this.scene,this.camera)}}const T5=.25,A5=8,Pc=.18;function C5(s,t){return A5*(Math.max(0,s+t-Pc)-Math.max(0,s-Pc))}class R5{constructor(t,e,n,i,r,o=a=>t.setAimAngle(t.angle+a)){this.game=t,this.scene=e,this.sound=n,this.mouseAim=i,this.onReset=r,this.fineAim=o,this.pressed=new Set,this.dragging=!1,this.aimHeldSeconds=0;const a=c=>c instanceof HTMLElement&&(["INPUT","SELECT","TEXTAREA"].includes(c.tagName)||c.isContentEditable);window.addEventListener("keydown",c=>{if(a(c.target)||c.metaKey||c.ctrlKey||c.altKey)return;const h=c.code;if(!(h==="Space"&&c.target instanceof HTMLButtonElement)&&["KeyA","KeyD","KeyW","KeyS","Space","KeyC","KeyR"].includes(h)){if(c.preventDefault(),h==="KeyC"&&!c.repeat){e.rig.cycle();return}if(h==="KeyR"&&!c.repeat){r();return}if(!(t.mode!==Ht.KEYBOARD&&!(t.mode===Ht.HARDWARE&&["KeyA","KeyD"].includes(h)))){if(this.sound.activate(),h==="Space"&&!c.repeat){t.strike();return}(h==="KeyA"||h==="KeyD")&&!c.repeat&&!this.pressed.has(h)&&(this.fineAim((h==="KeyD"?1:-1)*T5),this.aimHeldSeconds=0),this.pressed.add(h)}}}),window.addEventListener("keyup",c=>{this.pressed.delete(c.code),(c.code==="KeyA"||c.code==="KeyD")&&(this.aimHeldSeconds=0)}),window.addEventListener("blur",()=>{this.pressed.clear(),this.dragging=!1,this.aimHeldSeconds=0});const l=e.renderer.domElement;l.addEventListener("pointerdown",c=>{if(n.activate(),l.focus({preventScroll:!0}),e.rig.mode!=="orbit"){if(c.button===2||!i()){e.rig.setMode("orbit");return}c.button!==0||t.mode!==Ht.KEYBOARD||(this.dragging=!0,l.setPointerCapture(c.pointerId),e.aimFromPointer(c,t))}}),l.addEventListener("pointermove",c=>{this.dragging&&t.mode===Ht.KEYBOARD&&e.rig.mode!=="orbit"&&e.aimFromPointer(c,t)}),l.addEventListener("pointerup",()=>this.dragging=!1),l.addEventListener("pointercancel",()=>this.dragging=!1),l.addEventListener("contextmenu",c=>c.preventDefault())}update(t){if(![Ht.KEYBOARD,Ht.HARDWARE].includes(this.game.mode)||!this.game.canAim){this.aimHeldSeconds=0;return}const e=this.pressed,n=Number(e.has("KeyD"))-Number(e.has("KeyA")),i=Number(e.has("KeyW"))-Number(e.has("KeyS"));if(n){const r=C5(this.aimHeldSeconds,t);this.aimHeldSeconds+=t,r&&this.fineAim(n*r)}else this.aimHeldSeconds=0;i&&this.game.mode===Ht.KEYBOARD&&this.game.setShotPower(Math.max(0,Math.min(100,this.game.power+i*35*t)))}}const P5=`elapsed_s,sequence,sensor_timestamp_ms,ax_g,ay_g,az_g,gx_dps,gy_dps,gz_dps,gravity_compensated_forward_g,filtered_forward_g,lateral_g
18.000,21705,451591,0.00146,0.00122,1.00244,-0.1221,0.3662,-0.4272,-0.000954,-0.000743,0.002529
18.020,21706,451611,-0.00049,0.00171,1.00293,-0.1831,0.3662,-0.4272,0.000967,0.000017,0.002936
18.040,21707,451631,0.00073,0.00244,1.00293,-0.1831,0.3662,-0.4883,-0.000246,-0.000100,0.002983
18.060,21708,451651,0.00146,0.00244,1.00293,0.1221,0.2441,-0.2441,-0.000947,-0.000476,0.002980
18.080,21709,451671,-0.00049,0.00073,1.00293,-0.1221,0.3662,-0.3052,0.000973,0.000168,0.003146
18.100,21710,451691,0,0.00195,1.00391,-0.2441,0.4272,-0.3052,0.000469,0.000302,0.003913
18.120,21711,451711,0.00171,0.00195,1.00391,-0.1221,0.3662,-0.3052,-0.001204,-0.000368,0.003913
18.140,21712,451731,0.00049,0.00049,1.00244,-0.1831,0.5493,-0.4883,0.000015,-0.000197,0.002788
18.161,21713,451751,0.00098,0.00122,1.00293,-0.2441,0.5493,-0.4883,-0.000461,-0.000314,0.002992
18.180,21714,451771,0,0.00244,1.00293,-0.1831,0.1221,-0.3662,0.000504,0.000049,0.002994
18.210,21715,451801,0.00171,0.00171,1.00293,-0.3052,0.1831,-0.3052,-0.001152,-0.000606,0.002934
18.230,21716,451821,-0.00049,0.00146,1.00317,-0.1831,0.3052,-0.3662,0.001016,0.000115,0.003192
18.250,21717,451841,-0.00024,0.00171,1.00122,-0.2441,0.4272,-0.3662,0.000743,0.000394,0.001226
18.270,21718,451861,0.00146,0.00146,1.00269,-0.1831,0.3662,-0.3662,-0.000928,-0.000193,0.002714
18.290,21719,451881,0.00122,0.00171,1.00098,-0.1831,0.3662,-0.4272,-0.000667,-0.000404,0.000986
18.310,21720,451901,0.00049,0.00244,1.00293,-0.1831,0.3052,-0.4272,0.000061,-0.000197,0.002997
18.330,21721,451921,0,0.00171,1.00049,-0.1221,0.3662,-0.4272,0.000534,0.000128,0.000503
18.350,21722,451941,0,0.00293,1.00269,-0.3662,0.4272,-0.4883,0.000518,0.000301,0.002901
18.370,21723,451961,0.00073,0.0022,1.00098,-0.061,0.3052,-0.3052,-0.000205,0.000076,0.001039
18.390,21724,451981,0.00195,0.00293,1,-0.1221,0.5493,-0.3052,-0.001383,-0.000572,0.001038
18.410,21725,452001,-0.00073,0.00195,1.00269,-0.1221,0.3662,-0.4272,0.001258,0.000241,0.002693
18.430,21726,452021,0.00049,0.00195,1.00171,-0.1831,0.3052,-0.3662,0.000037,0.000151,0.001713
18.460,21727,452051,0.00171,0.0022,1.00244,-0.2441,0.3052,-0.4883,-0.001130,-0.000548,0.002459
18.481,21728,452071,0,0.00146,1.00269,-0.1831,0.3052,-0.3052,0.000563,-0.000054,0.002727
18.500,21729,452091,-0.00171,0.00098,1.00171,-0.2441,0.2441,-0.3662,0.002205,0.000950,0.001928
18.520,21730,452111,-0.00024,0.00244,1.00171,-0.2441,0.4272,-0.4272,0.000713,0.000844,0.001800
18.540,21731,452131,0.00146,0.00195,1.00293,-0.2441,0.4272,-0.3662,-0.000958,0.000043,0.002933
18.560,21732,452151,-0.00024,0,1.00098,-0.1831,0.2441,-0.4272,0.000720,0.000344,0.002077
18.580,21733,452171,-0.00024,0.00171,1,-0.2441,0.3662,-0.3662,0.000698,0.000502,0.000116
18.600,21734,452191,0,0.00122,1.00269,0,0.2441,-0.3052,0.000445,0.000476,0.002755
18.620,21735,452211,0.00049,0.00244,1.00098,-0.2441,0.2441,-0.4883,-0.000044,0.000245,0.001158
18.641,21736,452231,0.00024,0,1.00269,-0.1221,0.3052,-0.4883,0.000200,0.000225,0.003223
18.661,21737,452251,-0.00122,0.00049,1.00293,-0.2441,0.3052,-0.4272,0.001610,0.000841,0.003184
18.681,21738,452271,-0.00586,-0.00464,1.00122,-0.1221,0.3662,-0.4272,0.006063,0.003162,0.006302
18.710,21739,452301,0.00757,0.00073,1.00146,-0.3052,0.3052,1.6479,-0.007035,-0.002400,0.001654
18.730,21740,452321,0.01074,0.01831,1.00195,-0.3052,0.4272,-0.1221,-0.009899,-0.005733,0.016418
18.750,21741,452341,0.00073,0.01025,1.00122,-0.3662,0.3052,-0.6104,0.000108,-0.003137,0.008088
18.770,21742,452361,-0.00244,0,1.00342,-0.1221,0.3052,-1.2817,0.003179,-0.000330,0.004062
18.790,21743,452381,0.0022,-0.00879,1.00293,-0.2441,0.1831,-1.8311,-0.001419,-0.000814,0.011046
18.811,21744,452401,-0.00269,-0.00732,1.00171,-0.1831,0.3052,-0.2441,0.003367,0.001044,0.009068
18.830,21745,452421,-0.00244,0.00488,1.00391,-0.1221,0.3052,-0.1831,0.003024,0.001924,0.005052
18.850,21746,452441,0.00098,0.00732,1.00122,-0.2441,0.3662,-0.3662,-0.000384,0.000898,0.005603
18.870,21747,452461,0.00171,0.0022,1.00098,-0.2441,0.3052,-0.3662,-0.001081,0.000019,0.001038
18.890,21748,452481,0.00049,-0.0022,1.00439,-0.1831,0.4272,-0.6714,0.000135,0.000070,0.005900
18.910,21749,452501,-0.06958,-0.41455,1.00781,-0.4272,0.3662,4.6997,0.070208,0.031243,0.416363
18.930,21750,452521,0.13818,-0.20654,1.00659,-1.3428,0.6714,28.5645,-0.133587,-0.042015,0.201935
18.960,21751,452551,-0.04761,0.19263,1,-0.6714,0.7935,15.7471,0.049896,0.008118,0.188662
18.980,21752,452571,-0.08008,0.25488,0.9978,-0.4272,0.5493,0.3662,0.079976,0.040055,0.243634
19.000,21753,452591,0.01904,0.08936,1.00195,-0.3052,0.3662,-4.0894,-0.018590,0.013991,0.075804
19.020,21754,452611,-0.00098,-0.00171,1.00146,-0.2441,0.4272,-0.1221,0.001387,0.008389,0.014915
19.040,21755,452631,0.00342,0.00293,0.99805,-0.3662,0.3052,-0.2441,-0.002922,0.003362,0.010064
19.060,21756,452651,0.00513,0.04248,0.99634,-3.1128,0.1831,5.5542,-0.004466,-0.000117,0.030001
19.081,21757,452671,0.10522,0.33887,1.00122,-11.1694,-1.3428,-4.4556,-0.101042,-0.044973,0.320796
19.100,21758,452691,-0.02417,0.14526,0.99243,7.5684,1.2207,-45.8984,0.026850,-0.013051,0.120831
19.120,21759,452711,-0.05078,-0.45312,1.02466,-29.7852,-5.4932,-19.6533,0.055361,0.017354,0.468122
19.140,21760,452731,-0.08887,0.04321,0.96338,-61.8896,-7.5684,1.8921,0.093321,0.051117,0.061547
19.161,21761,452751,0.1001,-0.02197,1.0293,-45.8374,-2.9907,11.4136,-0.091780,-0.012393,0.029601
19.181,21762,452771,0.04321,0.15356,1.02124,-69.519,-4.5776,-8.9111,-0.032074,-0.021140,0.196527
19.210,21763,452801,0.03516,-0.15234,1.09717,-29.4189,3.2349,-37.2925,-0.024592,-0.023023,0.137479
19.231,21764,452821,0.04028,-0.26221,1.10083,29.541,3.1738,-11.7798,-0.030498,-0.026345,0.238703
19.250,21765,452841,0.05762,-0.0354,1.01221,47.3633,6.5918,-2.2583,-0.048587,-0.036230,0.014016
19.270,21766,452861,0.02808,-0.01147,1.10547,35.0342,-1.0376,-13.855,-0.018461,-0.028333,0.105812
19.290,21767,452881,0.02881,-0.00073,1.11719,39.6118,-10.498,-28.7476,-0.015312,-0.022546,0.117310
19.310,21768,452901,-0.02148,-0.09155,1.06543,10.5591,-2.8076,-31.8604,0.035093,0.003072,0.111234
19.331,21769,452921,0.05127,-0.08228,1.01367,-18.3105,24.5361,-13.7939,-0.044975,-0.018282,0.073268
19.350,21770,452941,0.06226,-0.0022,1.04785,-8.606,27.3438,-7.4463,-0.063774,-0.038501,0.049136
19.370,21771,452961,0.01855,0.03857,1.08374,-1.4648,23.8647,-19.4702,-0.028191,-0.033919,0.098712
19.390,21772,452981,0.05786,0.03271,1.11621,14.4043,17.1509,-36.7432,-0.073232,-0.051391,0.123459
19.410,21773,453001,-0.02954,0.06226,1.08423,29.6631,14.8315,-61.1572,0.009181,-0.024470,0.104024
19.431,21774,453021,-0.12476,-0.07227,1.10693,41.9922,15.3198,-60.5469,0.098988,0.030400,0.138846
19.460,21775,453051,-0.0354,-0.07129,0.99121,-29.8462,30.4565,2.2583,-0.006573,0.010233,0.068095
19.481,21776,453071,-0.06226,0.06128,0.94067,-25.6348,16.9678,6.2866,0.013747,0.011795,0.092241
19.500,21777,453091,-0.04761,0.08057,0.89502,-8.9111,-1.1597,1.8921,-0.000393,0.006378,0.139947
19.520,21778,453111,-0.07056,0.04102,0.89697,-6.1646,-31.4941,-7.019,0.033687,0.018515,0.116834
19.540,21779,453131,-0.07568,-0.02368,1.05591,-2.9297,-44.3115,-14.8315,0.053423,0.034030,0.056712
19.561,21780,453151,-0.02417,-0.05103,1.08545,-12.9395,-18.4326,-12.9395,0.008543,0.022703,0.090779
19.580,21781,453171,0.05493,-0.01636,1.04639,-13.1226,2.8076,-4.1504,-0.069350,-0.018210,0.047755
19.600,21782,453191,0.03613,0.10498,0.9751,-10.8643,7.2021,-10.8032,-0.051322,-0.032927,0.132792
19.620,21783,453211,0.02002,0.02173,1.05469,-13.855,10.9863,-16.6016,-0.037752,-0.035071,0.075031
19.640,21784,453231,-0.0061,-0.03735,1.04907,-10.9253,22.4609,-14.1602,-0.018845,-0.027860,0.050112
19.660,21785,453251,-0.02856,-0.05493,0.99146,-13.4277,31.9214,-11.0474,-0.007382,-0.018758,0.017965
19.681,21786,453271,-0.01831,-0.04785,0.89282,-15.7471,26.001,-10.2539,-0.026436,-0.022171,0.105279
19.710,21787,453301,-0.03125,-0.03027,0.91064,-12.7563,23.9258,-15.1367,-0.025454,-0.023961,0.088891
19.730,21788,453321,0.00464,-0.00977,0.90137,-10.1929,14.5874,-19.4702,-0.065953,-0.042624,0.105363
19.750,21789,453341,-0.07666,-0.07202,0.92554,4.0894,8.1177,-18.0054,0.012344,-0.018194,0.073062
19.770,21790,453361,-0.09229,-0.08472,0.96289,7.2632,16.1743,-16.2354,0.021837,-0.000402,0.045807
19.790,21791,453381,-0.10596,-0.12329,0.9436,5.9814,19.8364,-11.1084,0.027713,0.012093,0.086911
19.810,21792,453401,-0.09668,-0.04883,0.8667,-3.7231,12.5732,-15.5029,0.014466,0.013148,0.128543
19.830,21793,453421,-0.12036,-0.13135,0.93066,0.5493,3.7842,-11.7188,0.035815,0.023222,0.097550
19.851,21794,453441,-0.10181,-0.23169,0.94336,1.8921,-2.5635,2.1973,0.017583,0.020716,0.176834
19.870,21795,453461,-0.10767,-0.14575,0.89526,-4.2114,-10.8032,2.1973,0.027251,0.023620,0.128919
19.890,21796,453481,-0.10083,-0.0686,0.91553,-8.4229,-17.2119,0.9155,0.025609,0.024504,0.079411
19.910,21797,453501,-0.08716,-0.0603,0.92285,-1.5869,-17.334,0.6714,0.017491,0.021387,0.072784
19.930,21798,453521,-0.05469,-0.0542,0.90405,-3.6621,-13.7939,-2.3193,-0.010025,0.007426,0.092612
19.961,21799,453551,-0.05908,-0.10205,0.93555,-12.4512,-13.6719,2.5024,0.001644,0.004272,0.065043
19.980,21800,453571,-0.06323,-0.12158,0.95654,-10.1929,-11.2305,9.5825,0.009293,0.006504,0.055807
20.000,21801,453591,-0.08813,-0.18359,1.09375,-25.2686,21.3013,33.8135,0.025893,0.015121,0.137176
20.020,21802,453611,-0.04321,-0.12671,0.91602,-18.1885,-6.5918,37.1704,-0.017377,0.000678,0.083271
20.040,21803,453631,-0.01245,-0.20923,0.90454,-1.4038,-9.3384,49.3774,-0.045086,-0.019662,0.141159
20.060,21804,453651,-0.06958,-0.24561,0.9668,-6.2866,-6.2866,50.5981,0.012137,-0.005529,0.142968
20.081,21805,453671,-0.09521,-0.13184,1.01831,-15.564,-9.8267,35.2783,0.038898,0.014216,0.033753
20.100,21806,453691,-0.08887,-0.15527,1.00635,-16.5405,-12.8174,28.0151,0.035064,0.023482,0.041259
20.120,21807,453711,-0.04492,-0.19336,0.92505,-36.5601,-12.7563,40.2222,-0.005932,0.010409,0.089960
20.140,21808,453731,-0.02417,-0.21899,0.90991,-61.3403,-7.6904,55.1147,-0.025936,-0.005744,0.100378
20.160,21809,453751,0.03467,-0.17554,1.13354,-118.4692,55.7861,81.7871,-0.108780,-0.051538,0.156177
20.181,21810,453771,-0.16284,-0.32251,1.05493,-106.9946,100.647,120.1782,0.045858,-0.008251,0.130848
20.210,21811,453801,-0.04858,-0.13477,1.00439,-23.1934,161.0718,51.5747,-0.155352,-0.088488,0.111475
20.231,21812,453821,-0.23584,-0.34082,0.58789,-17.0288,65.0024,61.2793,0.005496,-0.046718,0.372582
20.250,21813,453841,-0.17993,-0.25708,0.84253,-16.0522,-10.1318,56.6406,-0.051619,-0.048896,0.104257
20.271,21814,453861,-0.20581,-0.33179,0.85254,54.1992,-36.3159,53.894,-0.017579,-0.034977,0.152136
20.291,21815,453881,-0.12622,-0.32593,0.98901,27.3438,-28.5034,55.2368,-0.088636,-0.058826,0.125659
20.311,21816,453901,-0.19263,-0.21216,0.97217,43.8232,-40.3442,36.0107,-0.010377,-0.037293,0.026841
20.331,21817,453921,-0.15088,-0.19531,0.96313,34.6069,-44.1284,25.0244,-0.037246,-0.037272,0.021009
20.350,21818,453941,-0.21753,-0.1604,1.01074,40.8325,-47.6074,22.3999,0.043702,-0.001284,0.038863
20.370,21819,453961,-0.28833,-0.10132,1.04419,18.6157,-22.4609,22.3999,0.121013,0.053070,0.085681
20.390,21820,453981,-0.17554,-0.14282,1.06274,17.4561,-16.8457,14.2212,0.013319,0.035403,0.086561
20.410,21821,454001,-0.16504,-0.1438,1.02393,2.3193,-7.5684,6.5308,0.005303,0.022025,0.047137
20.431,21822,454021,-0.15332,-0.09302,0.94312,2.5635,58.1665,-5.4932,-0.025857,0.000744,0.056549
20.460,21823,454051,-0.25195,-0.05811,0.97241,34.3628,5.0659,-16.0522,0.068183,0.037529,0.062699
20.480,21824,454071,-0.16846,-0.08423,1.03345,28.8086,-43.7012,-7.0801,0.000686,0.021154,0.059653
20.500,21825,454091,-0.11694,-0.06055,0.98608,22.8271,-62.5,-4.9438,-0.027631,-0.000528,0.040407
20.520,21826,454111,-0.09912,-0.06934,0.97021,34.5459,-84.5947,-2.9907,-0.014814,-0.006878,0.027005
20.540,21827,454131,-0.05591,-0.11035,1.02271,24.0479,-73.1201,15.8081,-0.031298,-0.017731,0.042633
20.561,21828,454151,-0.03442,-0.08081,1.01367,22.8882,-54.3213,24.4751,-0.032880,-0.024464,0.020873
20.580,21829,454171,0.00464,-0.10522,1.05518,19.2871,-36.499,20.2637,-0.057482,-0.039139,0.071288
20.600,21830,454191,-0.01562,-0.02832,1.02417,6.0425,-23.3154,21.1182,-0.028341,-0.034340,0.042466
20.620,21831,454211,-0.05957,-0.01562,0.96802,12.3901,-32.8979,16.7847,0.026306,-0.007386,0.049551
20.640,21832,454231,-0.07422,-0.0481,0.98047,11.7188,-25.7568,7.6904,0.048631,0.017510,0.018105
20.660,21833,454251,-0.06104,-0.01489,0.98511,13.4277,-29.48,3.7231,0.044685,0.029588,0.032976
20.681,21834,454271,-0.02832,-0.02466,0.9668,17.5781,-38.7573,5.6763,0.025121,0.027602,0.035127
20.710,21835,454301,-0.0105,-0.04785,1.02563,-1.4038,-12.3901,7.2021,0.013486,0.019903,0.027818
20.731,21836,454321,-0.01929,-0.04639,1.01025,-29.8462,12.6953,2.8687,0.017252,0.018724,0.011929
20.750,21837,454341,-0.01733,-0.05322,0.99683,-22.8271,-3.8452,1.77,0.016247,0.017623,0.004648
20.770,21838,454361,-0.03003,-0.09399,1.00513,-13.5498,-5.7983,3.1128,0.030149,0.023190,0.031476
20.790,21839,454381,-0.03296,-0.09497,1.03491,5.4932,-9.2773,6.7139,0.035315,0.028579,0.049315
20.810,21840,454401,0.00635,-0.0957,1.00317,0.061,0.1221,7.8125,-0.004055,0.014075,0.032922
20.831,21841,454421,-0.02173,-0.12158,1.04956,13.916,-8.1177,9.6436,0.026067,0.019405,0.080311
20.850,21842,454441,0.00684,-0.04736,0.96631,14.9536,-12.6343,9.2163,0.001905,0.011627,0.032909
20.870,21843,454461,0.04199,-0.10889,1.04175,-4.2114,-2.0142,11.9629,-0.031728,-0.007642,0.067530
20.890,21844,454481,-0.02539,-0.08472,1.00464,-7.3853,-2.5635,7.0801,0.035444,0.011507,0.025061
20.910,21845,454501,0.01758,-0.12036,1.00122,5.9204,-7.2632,5.9814,-0.004793,0.004263,0.060256
20.931,21846,454521,0.00513,-0.08276,0.97705,-5.0049,-10.9863,12.8174,0.011089,0.007297,0.028969
20.960,21847,454551,0.01611,-0.08789,1.0293,-11.4136,-12.2681,17.1509,0.006054,0.006619,0.036791
20.980,21848,454571,0.02979,-0.09937,1.01831,-13.0005,-14.4043,15.0146,-0.002679,0.002487,0.032421
21.000,21849,454591,0.02637,-0.08325,1.04102,-16.1133,-8.8501,11.9629,0.003542,0.002956,0.044808
21.020,21850,454611,0.03345,-0.08813,1.00708,-12.2681,-4.3335,8.1787,-0.002070,0.000722,0.011558
21.040,21851,454631,0.04199,-0.09131,1.00879,-12.3901,-3.54,4.0283,-0.009099,-0.003643,0.013458
21.061,21852,454651,0.02759,-0.0835,0.99634,-11.5356,-4.5776,2.6855,0.006749,0.000976,0.010177
21.081,21853,454671,0.00146,-0.07397,1.01831,-12.5732,-1.4648,3.418,0.032389,0.014937,0.033208
21.100,21854,454691,0.06958,-0.08691,0.96973,-11.5967,2.0142,3.2349,-0.035317,-0.007398,0.028343
21.120,21855,454711,0.03638,-0.04443,0.94531,-0.6104,-1.3428,-5.188,-0.001243,-0.004662,0.073701
21.140,21856,454731,-0.01172,-0.03149,0.96899,-0.3662,4.8218,-22.8271,0.044654,0.017256,0.070490
21.160,21857,454751,0.03271,-0.01904,1.01782,7.0801,12.6953,-42.1753,-0.002715,0.008380,0.076140
21.181,21858,454771,0.01514,-0.10522,0.96851,-7.019,2.7466,-34.79,0.014700,0.011189,0.028752
21.210,21859,454801,0.07178,-0.16968,0.96167,-10.7422,14.5264,-24.6582,-0.046119,-0.020070,0.074268
21.230,21860,454821,0.0625,-0.16064,0.94385,-1.709,12.207,-8.8501,-0.039467,-0.028691,0.074732
21.250,21861,454841,-0.03125,-0.0708,0.9646,8.9111,2.8076,-9.7656,0.052103,0.007217,0.042737
21.270,21862,454861,-0.03174,-0.03345,1.00439,6.7749,-2.9907,-19.3481,0.052830,0.027490,0.063832
21.290,21863,454881,0.0105,-0.08545,1.01636,1.3428,-1.3428,-25.0244,0.011674,0.020460,0.023439
21.310,21864,454901,0.03076,-0.12866,1.01465,-10.5591,-4.4556,-30.1514,-0.005673,0.008846,0.035122
21.330,21865,454921,0.06348,-0.20605,0.99585,-14.7095,-6.0425,-16.4185,-0.034480,-0.010410,0.098339
21.350,21866,454941,0.06055,-0.17603,0.98755,-13.0615,-9.3384,-4.5776,-0.027095,-0.017826,0.062082
21.370,21867,454961,0.05811,-0.16016,1.00854,-8.1177,-6.8359,5.9814,-0.021729,-0.019560,0.044917
21.390,21868,454981,0.04077,-0.14233,1.01489,0.5493,-7.019,7.0801,-0.002051,-0.011778,0.032758
21.410,21869,455001,0.03687,-0.11377,1.00391,1.2817,-8.8501,7.1411,0.004650,-0.004477,0.012565
21.430,21870,455021,0.05298,-0.11426,1.02124,-2.7466,-9.8877,5.9204,-0.007883,-0.005991,0.029723
21.460,21871,455051,0.06226,-0.10278,1.01416,-5.7373,-6.958,5.7373,-0.013049,-0.009841,0.029208
21.481,21872,455071,0.06372,-0.10083,1.00391,0.9155,-2.8687,5.127,-0.013219,-0.011342,0.023005
21.500,21873,455091,0.06494,-0.10034,0.979,8.606,0.4883,5.6152,-0.014226,-0.012624,0.020806
21.520,21874,455111,0.06055,-0.11304,0.96973,18.0664,4.9438,6.897,-0.011387,-0.012074,0.023080
21.540,21875,455131,0.0708,-0.08765,0.98267,17.0288,3.7231,6.3477,-0.022392,-0.016660,0.019510
21.561,21876,455151,0.07251,-0.07593,0.99536,9.5825,-1.6479,4.5166,-0.022868,-0.019419,0.023915
21.581,21877,455171,0.07275,-0.07227,1.01001,3.1128,-0.9155,1.2817,-0.022072,-0.020598,0.030195
21.600,21878,455191,0.07812,-0.07935,1.0022,1.2817,1.2207,-1.0376,-0.026924,-0.023410,0.019210
21.620,21879,455211,0.0918,-0.09302,1.01147,2.9297,4.0283,-0.6104,-0.040722,-0.031104,0.017521
21.640,21880,455231,0.09766,-0.08984,1.00439,5.7983,2.0752,-1.0376,-0.045805,-0.037638,0.010629
21.661,21881,455251,0.09619,-0.10205,1.01245,0.4883,1.709,-2.1362,-0.043488,-0.040238,0.020269
21.681,21882,455271,0.10107,-0.11182,1.00562,-1.4648,1.2207,-1.8311,-0.047227,-0.043344,0.021187
21.710,21883,455301,0.10718,-0.10156,0.99854,-2.1973,3.6011,-1.77,-0.052612,-0.048399,0.007736
21.730,21884,455321,0.11084,-0.11597,0.98975,-0.9155,7.6904,-3.1738,-0.057050,-0.052244,0.020258
21.751,21885,455341,0.09155,-0.12939,0.95752,-2.3193,7.1411,-3.479,-0.038800,-0.046269,0.048007
21.770,21886,455361,0.08887,-0.12842,0.96484,-5.7373,6.958,-5.3101,-0.037101,-0.042194,0.039860
21.790,21887,455381,0.08276,-0.11108,0.95703,-3.6011,6.8359,-4.6387,-0.032081,-0.037699,0.037472
21.810,21888,455401,0.07104,-0.10864,0.95117,-3.418,3.1738,-5.4321,-0.020465,-0.030040,0.042449
21.831,21889,455421,0.05591,-0.12964,0.95117,-6.0425,1.0376,-5.6152,-0.005161,-0.018982,0.047800
21.850,21890,455441,0.04224,-0.12866,0.95459,-5.9814,-0.3662,-5.6763,0.008742,-0.006660,0.042773
21.870,21891,455461,0.05273,-0.11475,0.96265,-6.4697,0.061,-7.9346,-0.001356,-0.004303,0.029950
21.890,21892,455481,0.06104,-0.11743,0.97974,-7.2021,1.1597,-9.1553,-0.009297,-0.006522,0.012842
21.910,21893,455501,0.05054,-0.13501,0.9668,-10.0098,-0.8545,-9.2163,0.001970,-0.002748,0.030092
21.931,21894,455521,0.02271,-0.12451,0.97266,-8.4839,-4.2114,-4.3945,0.030659,0.012100,0.018866
21.960,21895,455551,-0.00293,-0.08569,1.01611,-8.1787,-4.2114,-8.3618,0.056641,0.036395,0.045295
21.980,21896,455571,0.0105,-0.09424,1.03271,-13.855,-2.7466,-14.2212,0.043574,0.039586,0.053362
22.000,21897,455591,0.00879,-0.11523,1.01562,-22.583,-4.2114,-16.9067,0.046243,0.042545,0.032082
22.020,21898,455611,0.03198,-0.1582,1,-23.4375,-3.2959,-18.4326,0.024471,0.034512,0.019888
22.040,21899,455631,0.05127,-0.20312,0.99268,-12.8784,0,-14.4653,0.005720,0.021716,0.055369
22.061,21900,455651,0.04419,-0.19922,1.00659,-5.4932,1.6479,-8.9722,0.012378,0.017565,0.052040
22.081,21901,455671,0.03223,-0.19336,1.00317,-2.0142,1.5869,-9.0942,0.023617,0.020255,0.043916
22.100,21902,455691,0.02124,-0.17261,1.01489,-4.5776,-0.2441,-2.2583,0.033653,0.026210,0.033673
22.120,21903,455711,0.01782,-0.1333,1.00903,-2.5635,-2.5635,-3.7842,0.037133,0.031065,0.031058
22.140,21904,455731,0.02856,-0.13477,1.03687,0.3052,0.7324,-4.7607,0.025801,0.028725,0.053729
22.161,21905,455751,0.03491,-0.14014,1.0647,1.8921,5.6763,-6.0425,0.017257,0.023628,0.078671
22.181,21906,455771,0.02881,-0.12183,1.0459,-0.8545,8.7891,-6.5308,0.020025,0.022027,0.065590
22.211,21907,455801,0.03564,-0.16504,1.02466,-12.2681,5.7983,-9.0332,0.010416,0.015694,0.038948
22.230,21908,455821,0.06445,-0.19409,1.02881,-10.1318,5.127,-9.5215,-0.019073,0.000242,0.053831
22.250,21909,455841,0.07007,-0.18823,1.01172,-11.7188,5.3711,-7.2632,-0.025356,-0.011135,0.034566
22.271,21910,455861,0.05493,-0.20703,0.99707,-2.0142,7.8735,-7.3242,-0.012129,-0.011577,0.041045
22.290,21911,455881,0.0166,-0.17188,0.98828,4.5166,10.8643,-7.9346,0.022232,0.003449,0.006391
22.310,21912,455901,0.0127,-0.15967,0.98926,4.2725,14.0381,-9.6436,0.021166,0.011323,0.005810
22.331,21913,455921,0.02954,-0.15649,0.99756,0.1831,13.3057,-13.2446,0.000459,0.006495,0.013731
22.350,21914,455941,0.05737,-0.19849,0.9978,-2.6855,11.8408,-13.0615,-0.029813,-0.009642,0.035022
22.370,21915,455961,0.03979,-0.21509,1.00122,-2.3193,12.3291,-10.7422,-0.015420,-0.012210,0.050048
22.390,21916,455981,0.02441,-0.20801,0.98975,1.77,14.8926,-10.9253,-0.004439,-0.008756,0.040284
22.411,21917,456001,0.01074,-0.16846,0.99268,8.3008,18.3105,-11.8408,0.003430,-0.003340,0.007376
22.431,21918,456021,0.0166,-0.16235,0.99194,5.9204,20.3247,-15.8081,-0.008363,-0.005572,0.005301
22.460,21919,456051,0.00171,-0.18433,0.95947,-5.0659,15.5029,-19.165,0.000017,-0.002523,0.032140
22.481,21920,456071,-0.01709,-0.18286,0.96753,-2.5635,16.0522,-16.2354,0.013758,0.004713,0.023767
22.500,21921,456091,-0.03345,-0.15625,0.9834,0.7935,17.0288,-13.9771,0.024259,0.013400,0.011099
22.520,21922,456111,-0.03979,-0.14624,0.9895,0.8545,17.8223,-15.4419,0.024538,0.018350,0.020207
22.540,21923,456131,-0.02515,-0.15918,0.97485,1.1597,17.1509,-16.1133,0.004714,0.012290,0.012856
22.561,21924,456151,-0.01709,-0.18237,0.95996,-1.9531,14.6484,-14.0381,-0.007392,0.003542,0.029965
22.580,21925,456171,-0.02197,-0.18555,0.94482,3.3569,13.3667,-10.6201,-0.006351,-0.000855,0.044981
22.600,21926,456191,-0.05518,-0.17603,0.95337,12.4512,12.5732,-7.9346,0.022224,0.009402,0.035324
22.620,21927,456211,-0.06006,-0.11523,0.99023,8.9722,14.0991,-7.7515,0.021960,0.014983,0.043212
22.640,21928,456231,-0.07837,-0.11743,1.00195,6.8359,13.916,-11.1694,0.034997,0.023878,0.040217
22.661,21929,456251,-0.06177,-0.14233,0.97778,7.2021,15.3198,-10.0098,0.013177,0.019122,0.013514
22.681,21930,456271,-0.06616,-0.14233,0.95435,6.4087,14.4653,-9.2773,0.012570,0.016210,0.033748
22.710,21931,456301,-0.04346,-0.12476,0.99609,3.3569,7.8735,-12.8784,-0.012594,0.000499,0.023970
22.731,21932,456321,-0.09424,-0.12012,0.97485,-1.2817,6.1035,-10.3149,0.035521,0.016064,0.029631
22.750,21933,456341,-0.07764,-0.12622,0.97217,1.1597,4.4556,-9.5825,0.017362,0.016641,0.025083
22.770,21934,456361,-0.06885,-0.13428,0.98267,-0.8545,3.6011,-11.2305,0.007729,0.012680,0.012859
22.790,21935,456381,-0.0625,-0.1499,0.96631,-1.0986,5.0049,-11.3525,0.000250,0.007155,0.021065
22.810,21936,456401,-0.08862,-0.15894,0.96606,6.7749,4.4556,-9.5215,0.024576,0.014898,0.025290
22.830,21937,456421,-0.06348,-0.12256,0.98901,2.5024,6.1035,-7.5684,-0.002177,0.007309,0.021301
22.850,21938,456441,-0.07886,-0.1189,0.97705,1.4038,0.3052,-7.9956,0.013157,0.009908,0.026048
22.870,21939,456461,-0.06592,-0.1521,0.99194,0.5493,-0.7324,-5.5542,0.000846,0.005881,0.010224
22.890,21940,456481,-0.07471,-0.14795,0.98389,2.1973,1.3428,-2.8076,0.009113,0.007317,0.006845
22.910,21941,456501,-0.07788,-0.13574,0.98193,2.2583,1.709,-2.4414,0.011528,0.009189,0.008021
22.930,21942,456521,-0.10962,-0.14673,0.95996,17.1509,-3.9673,-2.9297,0.043497,0.024437,0.030679
22.961,21943,456551,-0.07983,-0.12842,0.99072,2.7466,1.4038,-0.4272,0.012541,0.017948,0.005690
22.980,21944,456571,-0.04956,-0.14136,1.0061,4.2114,0.1831,0.1221,-0.017173,0.002339,0.019357
23.000,21945,456591,-0.04663,-0.14502,0.98828,2.6855,0.3662,1.5259,-0.019587,-0.007406,0.013317
23.020,21946,456611,-0.05884,-0.13916,0.9895,0.061,-2.9907,0.9766,-0.006070,-0.006813,0.007254
23.040,21947,456631,-0.06226,-0.13672,0.99536,-3.3569,-0.9155,0.9766,-0.002191,-0.004759,0.007317
23.060,21948,456651,-0.07007,-0.11401,0.99512,-1.1597,-2.3193,-0.3662,0.006372,0.000188,0.019771
23.080,21949,456671,-0.0686,-0.11353,0.9978,-1.8921,-1.5869,-1.4648,0.005480,0.002540,0.021176
23.100,21950,456691,-0.04639,-0.13306,0.99902,-2.5635,-2.3804,-2.3193,-0.015190,-0.005340,0.009930
23.120,21951,456711,-0.0481,-0.14429,1.00439,-1.709,-1.2817,-0.061,-0.012497,-0.008521,0.018211
23.140,21952,456731,-0.06763,-0.13257,1.00049,-1.709,-0.4272,0.5493,0.007063,-0.001595,0.011702
23.160,21953,456751,-0.07617,-0.13159,1.00244,-1.77,0.9155,0.7935,0.015111,0.005830,0.013986
23.180,21954,456771,-0.0752,-0.12402,1.00244,-0.5493,0.7935,0.061,0.013745,0.009348,0.017282
23.210,21955,456801,-0.08105,-0.12158,1.00317,-1.9531,-0.3662,0.7935,0.019040,0.014634,0.019616
23.230,21956,456821,-0.06641,-0.14331,0.98486,-0.4272,-0.9155,1.8921,0.004585,0.010168,0.009009
23.250,21957,456841,-0.05981,-0.14551,0.9895,1.3428,0.3052,3.2959,-0.002124,0.004705,0.010589
23.270,21958,456861,-0.0498,-0.13965,0.98999,3.6011,0.6104,4.5166,-0.011998,-0.002718,0.006058
23.290,21959,456881,-0.05908,-0.12891,0.9978,4.3945,1.1597,4.8828,-0.003153,-0.002911,0.008952
23.310,21960,456901,-0.07446,-0.11499,0.99609,1.5259,0.3052,2.9297,0.011721,0.003592,0.016961
23.330,21961,456921,-0.06226,-0.12012,0.9895,-0.1221,-1.1597,2.1973,-0.000070,0.001965,0.010111
23.350,21962,456941,-0.05835,-0.12939,0.99023,0.2441,-2.1362,3.0518,-0.003164,-0.000315,0.000981
23.370,21963,456961,-0.05957,-0.1272,0.98071,0,-2.8687,2.5635,-0.000931,-0.000589,0.009387
23.390,21964,456981,-0.06152,-0.13745,0.9834,1.77,-3.3569,4.0283,0.002053,0.000585,0.010213
23.411,21965,457001,-0.06445,-0.13696,1.00244,1.5259,-2.6855,5.0049,0.005659,0.002840,0.014874
23.430,21966,457021,-0.06982,-0.13672,0.9978,1.0986,-3.6011,5.9814,0.011790,0.006818,0.011282
23.460,21967,457051,-0.07739,-0.13403,1.00928,1.5869,-4.3335,7.6904,0.020437,0.014246,0.020160
23.480,21968,457071,-0.07617,-0.13477,1.01758,0,-3.2959,7.6904,0.019599,0.016625,0.028310
23.500,21969,457091,-0.06226,-0.1377,1.01611,0.5493,-1.77,8.7891,0.005886,0.011852,0.027882
23.520,21970,457111,-0.04028,-0.14355,1.0105,1.5869,-1.8311,9.8877,-0.015294,-0.000213,0.026184
23.540,21971,457131,-0.03052,-0.14624,1.00171,0.6714,-1.9531,10.1318,-0.023968,-0.010771,0.022449
23.560,21972,457151,-0.03271,-0.13892,0.98804,0.1221,-1.9531,11.0474,-0.020844,-0.015247,0.012174
23.581,21973,457171,-0.04321,-0.11646,0.98364,1.0376,-2.0142,12.2681,-0.009793,-0.012823,0.011847
23.600,21974,457191,-0.05469,-0.09937,0.97559,2.1362,-2.1362,10.9863,0.001963,-0.006252,0.029210
23.620,21975,457211,-0.05127,-0.10815,0.96973,3.0518,-2.8687,10.6201,-0.000817,-0.003836,0.025763
23.640,21976,457231,-0.05249,-0.09473,0.98828,-0.7935,-5.127,8.1177,0.001907,-0.001284,0.027017
23.660,21977,457251,-0.05249,-0.10132,1.00024,-2.6855,-4.4556,6.3477,0.003230,0.000722,0.022232
23.680,21978,457271,-0.05225,-0.10034,0.9917,-2.3193,-4.2114,5.249,0.004230,0.002281,0.021361
23.711,21979,457301,-0.07324,-0.10815,0.9978,-2.5024,-4.9438,5.249,0.026483,0.015482,0.015359
23.730,21980,457321,-0.10181,-0.13501,0.99609,-2.9297,-7.6294,5.8594,0.055917,0.033453,0.012637
23.750,21981,457341,-0.15503,-0.15283,1,-2.1973,-11.6577,10.7422,0.109628,0.067309,0.029551
23.770,21982,457361,-0.2312,-0.16064,1.03369,-2.5024,-16.7847,19.5923,0.185712,0.119933,0.055025
23.790,21983,457381,-0.30396,-0.18506,1.05981,-0.3662,-18.4937,28.1982,0.263731,0.183843,0.090797
23.810,21984,457401,-0.36792,-0.21606,1.03101,-1.1597,-21.1182,39.7949,0.333355,0.250293,0.098973
23.831,21985,457421,-0.41846,-0.17773,0.99438,-6.7749,-26.9775,45.2271,0.391337,0.312979,0.050716
23.850,21986,457441,-0.40967,-0.12549,1.05322,-11.1084,-35.2783,40.1611,0.393046,0.348564,0.062126
23.870,21987,457461,-0.36084,-0.14478,1.11206,-18.6768,-35.6445,34.2407,0.355045,0.351444,0.121741
23.890,21988,457481,-0.29272,-0.12329,1.16895,-16.9678,-27.4048,23.0713,0.295367,0.326521,0.180211
23.910,21989,457501,-0.22339,-0.04883,1.12329,9.0942,-5.0049,14.2212,0.227162,0.282362,0.160964
23.931,21990,457521,-0.14111,-0.02661,1.00488,65.8569,17.1509,22.4609,0.133770,0.216321,0.087315
23.960,21991,457551,0.04028,-0.05981,0.86621,58.1665,15.0757,-11.6577,-0.054724,0.068478,0.132269
23.980,21992,457571,0.2124,-0.1272,0.80981,20.874,-12.146,-10.0098,-0.222237,-0.060728,0.194274
24.000,21993,457591,0.3208,-0.09717,0.83667,18.9209,-21.5454,-5.0659,-0.322903,-0.177250,0.163414
24.020,21994,457611,0.40234,-0.12354,0.97656,41.687,-13.6719,-4.5166,-0.388068,-0.270947,0.071081
24.041,21995,457631,0.42944,-0.14209,1.01904,52.5513,-1.4648,-0.3662,-0.414542,-0.334767,0.106471
24.060,21996,457651,0.37793,-0.12158,0.97095,50.6592,1.0376,10.1318,-0.353000,-0.342871,0.103341
24.081,21997,457671,0.33643,-0.0603,0.92798,22.644,-10.7422,12.085,-0.298225,-0.323028,0.084037
24.100,21998,457691,0.27881,-0.10449,0.95361,6.3477,-14.5264,10.376,-0.228222,-0.280892,0.099107
24.120,21999,457711,0.23389,-0.05908,0.9856,16.6016,-6.4697,11.7798,-0.175569,-0.234082,0.048915
24.140,22000,457731,0.18115,-0.04614,1.04468,18.0664,2.0752,12.7563,-0.120097,-0.183422,0.061035
24.160,22001,457751,0.15308,-0.02759,1.01929,12.5122,4.8828,15.686,-0.091012,-0.142351,0.032327
24.180,22002,457771,0.08887,0.02441,1.01978,6.1035,2.3804,18.9209,-0.026786,-0.090989,0.033130
24.210,22003,457801,0.04126,0.07324,0.99829,-2.1973,3.2349,10.6201,0.018374,-0.031336,0.071934
24.230,22004,457821,0.04248,0.06348,1.00415,1.4038,7.6294,4.2114,0.014094,-0.011145,0.060133
24.250,22005,457841,0.06616,0.03906,0.96851,-0.8545,6.2866,2.6245,-0.011311,-0.011219,0.045798
24.270,22006,457861,0.0686,0.01025,0.97144,-4.5166,4.6387,2.8687,-0.014781,-0.012802,0.028046
24.290,22007,457881,0.06714,0.02954,0.94019,-0.5493,2.0142,3.0518,-0.013383,-0.013060,0.063768
24.310,22008,457901,0.07812,0.03125,0.96265,1.8921,2.9297,2.3804,-0.024451,-0.018123,0.044254
24.330,22009,457921,0.07593,0.04321,0.96558,2.5024,2.0142,0.061,-0.022108,-0.019894,0.048596
24.350,22010,457941,0.08716,0.01465,0.94165,0.061,-0.7324,2.2583,-0.031810,-0.025190,0.057214
24.370,22011,457961,0.06128,0.04053,0.96753,-3.9062,-2.5024,0.8545,-0.004705,-0.016085,0.045278
24.390,22012,457981,0.06348,0.05762,0.97803,-7.0801,-3.6011,-1.2817,-0.005293,-0.011288,0.054949
24.411,22013,458001,0.05029,0.06079,0.97876,-5.3101,-3.6011,-5.0659,0.009050,-0.002249,0.057656
24.431,22014,458021,0.04736,0.01562,0.97192,-0.2441,-1.4038,-5.6763,0.012251,0.004195,0.027683
24.460,22015,458051,0.03271,0.01318,0.98364,-2.3193,-3.0518,-3.2349,0.027472,0.016891,0.016124
24.481,22016,458071,0.01904,0.03442,1.02759,-5.9204,-4.3945,-4.2114,0.041532,0.027843,0.041555
24.500,22017,458091,0.0188,0.02075,1.03369,-7.6294,-1.9531,-6.7139,0.041288,0.033819,0.039654
24.520,22018,458111,0.0293,0.00366,1.01392,-2.5024,0.5493,-6.1646,0.029847,0.032054,0.015723
24.540,22019,458131,0.02954,-0.01733,0.99951,0.3662,1.0986,-5.9814,0.028448,0.030451,0.019308
24.560,22020,458151,0.04126,-0.02441,1.00903,-2.0752,-0.2441,-3.8452,0.016213,0.024123,0.027172
24.580,22021,458171,0.03857,-0.00879,1.01855,-7.019,-2.5024,-4.2725,0.019302,0.021980,0.021337
24.600,22022,458191,0.04663,-0.02148,1.00708,-7.8735,-2.6245,-3.6621,0.011926,0.017512,0.018521
24.620,22023,458211,0.03711,-0.01562,0.98999,-5.4932,-2.1362,-4.0894,0.021681,0.019365,0.011738
24.640,22024,458231,0.03394,-0.02905,0.98755,-7.6294,-1.8311,-3.6621,0.024881,0.021816,0.021432
24.660,22025,458251,0.0437,-0.04248,0.98193,-22.9492,-10.3149,-1.6479,0.018404,0.020300,0.028105
24.681,22026,458271,0.03906,-0.02026,1.00928,-32.7759,-13.7329,-0.9155,0.027238,0.023383,0.015875
24.710,22027,458301,0.0332,-0.00464,0.99658,-15.564,-3.54,-4.7607,0.033714,0.029018,0.032769
24.730,22028,458321,0.04395,-0.02905,0.97754,-1.2207,2.1973,-4.7607,0.021711,0.025771,0.021315
24.750,22029,458341,0.04248,-0.06055,0.99048,4.2114,2.3193,-2.0142,0.021824,0.024017,0.024927
24.770,22030,458361,0.03564,-0.03467,1.00366,-4.9438,-3.8452,-1.4038,0.029266,0.026350,0.007361
24.790,22031,458381,0.02466,-0.00635,1.03906,-11.5967,-5.0049,-4.4556,0.040926,0.032828,0.054522
24.810,22032,458401,0.02979,-0.01392,1.06396,-8.3618,-0.8545,-6.7139,0.035175,0.033871,0.072996
24.830,22033,458421,0.04468,-0.04346,1.03345,-2.2583,2.6855,-8.7891,0.018938,0.027234,0.036420
24.850,22034,458441,0.06421,-0.0791,1.02173,1.5259,4.2114,-6.5308,-0.001882,0.014294,0.043143
24.870,22035,458461,0.06909,-0.07593,1.02148,-1.77,2.1362,-4.0283,-0.007184,0.004748,0.039361
24.890,22036,458481,0.06348,-0.05542,1.01978,-3.8452,1.4648,-0.6104,-0.001965,0.001764,0.024412
24.910,22037,458501,0.04932,-0.03711,1.00757,-4.6387,2.2583,-1.8311,0.011168,0.005944,0.015030
24.931,22038,458521,0.04736,-0.04419,1.00928,-2.1973,3.2959,-2.0752,0.011714,0.008508,0.012890
24.960,22039,458551,0.04077,-0.03613,0.98804,-1.5259,0.6104,0.1221,0.017500,0.013413,0.015358
24.980,22040,458571,0.02637,-0.02124,1.00439,-4.2114,0.3052,-1.77,0.030965,0.021214,0.028751
25.000,22041,458591,0.03857,-0.02295,1.00293,-6.1035,-0.5493,-5.127,0.018586,0.020046,0.027905
25.020,22042,458611,0.04956,-0.03613,1.02588,-6.1035,0.9155,-5.188,0.007414,0.014432,0.032802
25.040,22043,458631,0.05249,-0.04395,1.0249,-11.5356,-1.2207,-4.9438,0.004933,0.010210,0.030303
25.060,22044,458651,0.05469,-0.07275,1.01147,-23.0103,-2.3193,-6.4087,0.003672,0.007304,0.017728
25.081,22045,458671,0.05444,-0.06665,0.97632,-28.6255,-5.3711,-2.9297,0.005880,0.006671,0.020363
25.101,22046,458691,0.03296,-0.05005,0.95166,-15.8081,-2.0142,-4.8828,0.027522,0.015939,0.051808
25.120,22047,458711,0.04614,-0.08643,0.9585,3.0518,5.188,-7.9956,0.012484,0.014403,0.037884
25.140,22048,458731,0.06665,-0.13257,0.99536,5.6152,5.4321,-5.7983,-0.009422,0.003814,0.055718
25.160,22049,458751,0.05981,-0.1145,1.02222,-5.249,0.061,-2.0142,-0.002512,0.001003,0.044148
25.181,22050,458771,0.04175,-0.09448,1.02344,-10.0708,-0.5493,-1.3428,0.015380,0.007392,0.030642
25.210,22051,458801,0.0415,-0.10571,0.9939,2.6245,4.0894,-2.4414,0.013058,0.010483,0.022886
25.230,22052,458821,0.04492,-0.12256,0.98315,2.9907,5.5542,-2.1362,0.007597,0.009200,0.041406
25.250,22053,458841,0.04712,-0.10962,0.98535,1.5869,2.5635,0.9766,0.004431,0.007080,0.028227
25.270,22054,458861,0.03662,-0.09106,1.00122,0.3662,2.1973,2.6245,0.013740,0.010040,0.009685
25.290,22055,458881,0.03589,-0.08813,0.99951,0.5493,2.1973,1.0986,0.013340,0.011507,0.006376
25.310,22056,458901,0.04175,-0.10522,1.00024,2.6245,4.9438,0.4883,0.005619,0.008890,0.022728
25.330,22057,458921,0.0376,-0.10962,0.99683,1.9531,6.6528,5.6152,0.007102,0.008095,0.026507
25.350,22058,458941,0.03979,-0.08643,0.98096,-0.2441,2.9297,2.5635,0.003793,0.006183,0.014935
25.370,22059,458961,0.03882,-0.08813,1.0083,-2.3193,1.2207,2.3804,0.004215,0.005308,0.013368
25.390,22060,458981,0.03711,-0.08447,0.99976,-0.8545,0,2.8076,0.005649,0.005460,0.004254
25.410,22061,459001,0.02808,-0.0791,1.00903,0.7935,1.2817,3.3569,0.013788,0.009161,0.014313
25.430,22062,459021,0.02344,-0.06812,1.00928,0.3052,0.9766,2.6245,0.017779,0.012991,0.020589
25.460,22063,459051,0.03711,-0.08984,1.00879,-2.1973,1.9531,1.3428,0.002980,0.007531,0.014112
25.480,22064,459071,0.03955,-0.0874,0.98975,-0.9155,1.4648,2.8076,0.000041,0.004202,0.006209
25.500,22065,459091,0.03906,-0.07715,0.99731,0.7935,1.5259,2.9297,0.000000,0.002334,0.007733
25.520,22066,459111,0.02881,-0.06494,1.00024,1.0986,1.5259,3.2349,0.009418,0.005483,0.019289
25.540,22067,459131,0.01929,-0.03857,1.00757,-2.5024,-0.7324,0.1221,0.018736,0.011373,0.046096
25.561,22068,459151,0.02466,-0.0647,1.00659,-2.8687,1.4038,-0.7324,0.012585,0.011911,0.021671
25.580,22069,459171,0.03491,-0.07104,0.9812,0.6104,-0.3052,-2.4414,0.002341,0.007658,0.018831
25.600,22070,459191,0.04248,-0.09229,1.01196,1.4648,2.3804,-1.1597,-0.005784,0.001684,0.018795
25.620,22071,459211,0.04639,-0.08325,1.00537,1.6479,1.4038,-0.061,-0.009790,-0.003416,0.009501
25.640,22072,459231,0.03564,-0.07178,1.00708,-0.8545,1.77,-0.7324,0.000419,-0.001711,0.014913
25.660,22073,459251,0.03809,-0.073,0.98438,-1.77,1.2207,-0.7935,-0.002266,-0.001958,0.014728
25.681,22074,459271,0.02246,-0.06836,0.98706,0.5493,2.5635,-2.2583,0.012247,0.004356,0.015854
25.710,22075,459301,0.03662,-0.09766,0.99634,1.709,1.5869,0.061,-0.002486,0.000624,0.016532
25.730,22076,459321,0.02808,-0.07617,1.02637,4.3335,2.1362,0.3052,0.005201,0.002658,0.030246
25.750,22077,459341,0.02539,-0.05981,0.99121,-0.061,-0.2441,-1.4648,0.007690,0.004895,0.019634
25.770,22078,459361,0.02905,-0.07739,1.00439,0.6714,2.0752,-3.3569,0.003377,0.004220,0.008052
25.790,22079,459381,0.03613,-0.09912,0.99927,2.8076,0.061,-1.0376,-0.003579,0.000754,0.021388
25.810,22080,459401,0.03369,-0.09766,0.99731,1.2817,0.3662,-0.1831,-0.001107,-0.000073,0.019689
25.830,22081,459421,0.03027,-0.07593,1.00024,-0.9155,-0.061,-0.4883,0.002240,0.000955,0.004438
25.850,22082,459441,0.0249,-0.06494,0.99634,-0.2441,0.5493,-2.4414,0.007439,0.003837,0.012814
25.870,22083,459461,0.0332,-0.08228,0.99683,1.3428,1.0986,-2.0752,-0.001057,0.001662,0.004960
25.890,22084,459481,0.04224,-0.09399,0.98706,0.3052,-0.6104,-1.77,-0.009420,-0.003264,0.018671
25.910,22085,459501,0.04199,-0.09961,0.99609,-0.3662,0.5493,-0.3052,-0.008897,-0.005767,0.021126
25.930,22086,459521,0.03906,-0.0874,0.98779,0.3662,-0.5493,0,-0.005474,-0.005637,0.012136
25.960,22087,459551,0.02612,-0.07129,0.99707,1.2207,-1.1597,0.6714,0.007864,0.001727,0.006461
25.980,22088,459571,0.02319,-0.06885,1.00171,0.1221,-0.3662,-0.4883,0.010709,0.005719,0.010089
26.000,22089,459591,0.02808,-0.0686,0.99292,1.0376,-0.4883,-0.2441,0.005932,0.005814,0.008894
26.020,22090,459611,0.02539,-0.06543,0.99951,0.6714,-0.5493,-0.9766,0.008668,0.007082,0.011090
26.040,22091,459631,0.03882,-0.0918,1.0061,0.061,-0.5493,-1.77,-0.004289,0.002028,0.018051
26.060,22092,459651,0.04443,-0.09692,1.00049,0.2441,-0.1221,0,-0.009610,-0.003144,0.020208
26.080,22093,459671,0.03809,-0.08496,1.00439,0.3052,0.4272,1.8311,-0.003241,-0.003187,0.011027
26.100,22094,459691,0.03003,-0.05347,1.0144,-0.7324,0,1.0376,0.004622,0.000284,0.029308
26.120,22095,459711,0.02686,-0.0603,1.00122,-0.6714,0.1221,-1.2207,0.007579,0.003526,0.016524
26.140,22096,459731,0.03833,-0.0791,0.99048,-0.061,0.8545,-1.4648,-0.003739,0.000297,0.006662
26.160,22097,459751,0.03882,-0.0896,0.9917,0.3662,0.4883,0.2441,-0.004098,-0.001656,0.013808
26.180,22098,459771,0.02979,-0.07153,0.99414,-0.9155,-0.3052,0.7935,0.004755,0.001193,0.005712
26.210,22099,459801,0.03442,-0.07812,0.98779,-0.3662,-0.6104,0,0.000623,0.000882,0.008731
26.230,22100,459821,0.03296,-0.07642,0.99365,0.4883,-0.9155,0.3052,0.002438,0.001574,0.002789
26.250,22101,459841,0.03271,-0.06665,0.99585,0.061,-1.0986,-0.2441,0.003105,0.002254,0.009681
26.270,22102,459861,0.03687,-0.08105,1.01318,0,-1.0376,-0.4883,-0.000566,0.001001,0.017394
26.290,22103,459881,0.03906,-0.0896,1.00806,1.2817,-0.3662,0.7324,-0.002476,-0.000545,0.017696
26.310,22104,459901,0.03198,-0.06909,1.02368,0.9155,0.6104,0.4272,0.004420,0.001662,0.027983
26.330,22105,459921,0.03101,-0.06152,1.02271,-1.3428,1.0986,-0.8545,0.004938,0.003118,0.029739
26.350,22106,459941,0.03369,-0.07178,1.01489,-1.709,1.3428,-1.8921,0.001860,0.002559,0.018868
26.370,22107,459961,0.03979,-0.08179,0.99707,-0.5493,3.1128,-1.5869,-0.005051,-0.000823,0.005746
26.390,22108,459981,0.03955,-0.08472,0.98145,0,2.3804,-0.7935,-0.005363,-0.002841,0.017206
26.410,22109,460001,0.03882,-0.07642,0.9751,0.5493,1.6479,-0.2441,-0.004928,-0.003768,0.021421
26.430,22110,460021,0.03613,-0.07666,0.98804,1.5869,1.8311,-0.7324,-0.002684,-0.003286,0.008608
26.460,22111,460051,0.03467,-0.06592,0.99438,-0.8545,2.0142,-1.2817,-0.002008,-0.002589,0.009812
26.480,22112,460071,0.03516,-0.07617,0.99438,0.061,2.0752,0.061,-0.003028,-0.002784,0.002346
26.500,22113,460091,0.04053,-0.08472,0.99146,1.5869,3.8452,-0.6104,-0.009365,-0.005709,0.010889
26.520,22114,460111,0.04199,-0.09326,0.99634,1.709,4.0283,0.7324,-0.011818,-0.008424,0.018210
26.540,22115,460131,0.0437,-0.09448,0.99707,0.1831,4.0894,1.0986,-0.014472,-0.011112,0.018838
26.560,22116,460151,0.04883,-0.10864,1.00439,0.9155,3.0518,0.9155,-0.020012,-0.015067,0.033320
26.580,22117,460171,0.04858,-0.10522,1.01294,2.2583,3.9673,1.9531,-0.020524,-0.017493,0.033252
26.600,22118,460191,0.04614,-0.08472,1.0166,2.2583,5.4321,3.2959,-0.019443,-0.018359,0.021821
26.620,22119,460211,0.03003,-0.06079,1.0061,2.1362,5.188,2.8687,-0.005016,-0.012429,0.016373
26.640,22120,460231,0.02515,-0.04565,0.99951,0.5493,6.2256,1.1597,-0.002224,-0.007893,0.027697
26.661,22121,460251,0.03394,-0.0459,0.99219,-0.3662,4.8828,-0.7324,-0.012262,-0.009835,0.026985
26.680,22122,460271,0.03809,-0.06152,0.99731,-3.1738,4.0894,-1.5259,-0.017199,-0.013108,0.011610
26.711,22123,460301,0.04224,-0.07349,0.97485,0.7324,2.0142,-0.9766,-0.021226,-0.017536,0.022293
26.731,22124,460321,0.04565,-0.08228,0.98633,5.188,3.9062,-0.061,-0.025129,-0.020911,0.015583
26.750,22125,460341,0.04492,-0.07788,0.99976,6.5918,4.8218,1.6479,-0.025286,-0.022855,0.009172
26.770,22126,460361,0.03174,-0.05786,1.01953,4.0894,6.1035,0.7324,-0.013800,-0.018831,0.023835
26.790,22127,460381,0.01465,-0.04321,0.9978,1.4648,6.1646,-1.77,0.001192,-0.009932,0.022641
26.811,22128,460401,0.03003,-0.04297,0.95264,3.479,5.127,-5.3711,-0.015276,-0.012307,0.049824
26.830,22129,460421,0.03125,-0.0564,0.96875,9.4604,9.1553,-6.8359,-0.018908,-0.015241,0.029616
26.850,22130,460441,0.0293,-0.07031,0.98706,14.0991,14.0991,-6.8359,-0.021108,-0.017848,0.018532
26.870,22131,460461,0.01074,-0.09155,0.98975,17.6392,16.0522,-4.0283,-0.007882,-0.013419,0.041984
26.890,22132,460481,0.00708,-0.05518,0.97656,14.7705,13.4888,-1.2817,-0.008664,-0.011306,0.024408
26.910,22133,460501,0.00903,-0.03003,1.0271,6.7749,3.1738,-6.3477,-0.011203,-0.011260,0.030691
26.930,22134,460521,0.00684,0.01221,0.98389,10.0098,8.667,-6.1035,-0.011568,-0.011397,0.051922
26.960,22135,460551,-0.01025,-0.00366,1.00098,0.9766,9.1553,-10.8643,0.000855,-0.004714,0.031666
26.980,22136,460571,0.01929,-0.02563,0.97314,0.7935,6.2866,-8.3618,-0.029789,-0.015858,0.027727
27.000,22137,460591,0.02002,-0.01953,0.99268,-0.3662,7.1411,-8.0566,-0.031884,-0.022981,0.016182
27.020,22138,460611,0.02344,-0.0249,0.96021,-0.2441,4.2725,-7.5684,-0.035506,-0.028548,0.040194
27.041,22139,460631,-0.00488,-0.03052,0.9585,-2.5024,-0.4883,-7.4463,-0.006607,-0.018796,0.041054
27.060,22140,460651,-0.01636,-0.03564,0.98169,-2.3804,-3.2959,-5.3711,0.006044,-0.007756,0.017621
27.081,22141,460671,-0.02783,-0.01392,1.00439,-1.5259,-3.1738,-6.3477,0.018289,0.003819,0.022144
27.100,22142,460691,-0.03149,-0.01978,1.02759,-2.9907,-2.2583,-6.7749,0.022298,0.012032,0.032594
27.120,22143,460711,-0.04297,-0.021,1.04736,-4.6997,-2.1362,-8.9111,0.033793,0.021704,0.050716
27.140,22144,460731,-0.03857,-0.04175,1.05273,-3.6011,0.1831,-9.9487,0.028697,0.024812,0.053621
27.161,22145,460751,-0.02393,-0.05444,1.0459,-4.0283,1.77,-8.606,0.013278,0.019686,0.048892
27.180,22146,460771,-0.01709,-0.05347,1.04321,-4.3335,1.3428,-5.5542,0.005988,0.013598,0.045627
27.210,22147,460801,-0.03223,-0.02539,1.04102,-4.3335,2.8687,-3.2349,0.018970,0.016528,0.045725
27.231,22148,460821,-0.04028,-0.02759,1.01782,-3.6621,3.7231,-3.479,0.025096,0.020336,0.025095
27.251,22149,460841,-0.02979,-0.04346,1.00122,-2.8076,4.8828,-6.3477,0.012675,0.016931,0.002841
27.270,22150,460861,-0.01025,-0.03638,1.00415,-1.77,5.0659,-5.9204,-0.008222,0.005752,0.010427
27.290,22151,460881,-0.01562,-0.05029,1.00195,-3.479,2.6245,-5.188,-0.003488,0.001645,0.004861
27.310,22152,460901,-0.03662,-0.04688,0.99487,-6.1035,1.0376,-6.5308,0.016838,0.008398,0.004191
27.331,22153,460921,-0.03271,-0.05811,0.99829,-5.3711,0.2441,-5.6763,0.012633,0.010280,0.007232
27.350,22154,460941,-0.01733,-0.06738,1.0105,-4.0894,2.6855,-6.4697,-0.003369,0.004214,0.018989
27.370,22155,460961,-0.00415,-0.0813,1.01074,-3.9062,2.9907,-4.4556,-0.016902,-0.005171,0.029200
27.390,22156,460981,-0.03149,-0.07251,1.00781,-5.3101,0.4272,-1.2207,0.010152,0.001639,0.018120
27.411,22157,461001,-0.05688,-0.04907,1.01465,-6.5918,0.1831,-2.4414,0.034546,0.016265,0.019473
27.431,22158,461021,-0.05762,-0.04028,1.0332,-6.5918,2.9907,-5.7983,0.033473,0.023913,0.040884
27.460,22159,461051,-0.02734,-0.05029,1.02979,-6.2256,7.9346,-9.7046,-0.000583,0.010552,0.034831
27.481,22160,461071,-0.02832,-0.0752,0.99438,-7.3853,5.4932,-8.7891,-0.001224,0.005318,0.009189
27.500,22161,461091,-0.0354,-0.09863,1,-9.2773,4.3945,-8.3008,0.004461,0.004937,0.028092
27.520,22162,461111,-0.0354,-0.10938,1.00708,-8.4839,4.5166,-6.8359,0.003047,0.004097,0.036141
27.540,22163,461131,-0.02734,-0.09717,1.00171,-6.7749,5.3711,-8.4839,-0.006395,-0.000566,0.020082
27.560,22164,461151,-0.01221,-0.10059,1.00073,-5.127,7.9956,-7.8125,-0.023339,-0.010687,0.020828
27.581,22165,461171,-0.03174,-0.09644,0.97339,-3.2959,7.3242,-6.2256,-0.005982,-0.008596,0.026774
27.600,22166,461191,-0.04688,-0.09521,0.98926,-7.2021,5.0659,-7.019,0.007423,-0.001476,0.012098
27.620,22167,461211,-0.05054,-0.08862,0.99658,-10.376,4.3335,-7.9346,0.009591,0.003443,0.001361
27.640,22168,461231,-0.03955,-0.08691,0.98999,-7.2021,7.4463,-8.9722,-0.003566,0.000328,0.006508
27.660,22169,461251,-0.02319,-0.10791,0.95801,-2.9297,10.5591,-9.3384,-0.022618,-0.009870,0.039573
27.681,22170,461271,-0.0459,-0.1145,0.95703,-3.1738,8.3008,-8.0566,-0.002477,-0.006585,0.042160
27.710,22171,461301,-0.07861,-0.11206,0.97388,-9.7046,2.3193,-8.728,0.028204,0.012391,0.022703
27.730,22172,461321,-0.08081,-0.09619,0.98291,-6.4087,4.3945,-9.0942,0.028369,0.019492,0.012444
27.750,22173,461341,-0.06641,-0.11108,0.99097,-5.3101,6.1646,-11.3525,0.011925,0.016129,0.006138
27.770,22174,461361,-0.05151,-0.15576,0.98413,-4.3335,5.7983,-9.8267,-0.004434,0.006990,0.048084
27.790,22175,461381,-0.05298,-0.18652,0.99805,-7.019,4.2725,-6.7749,-0.003972,0.002118,0.073610
27.810,22176,461401,-0.06982,-0.16138,1.00537,-7.6294,3.9062,-4.3945,0.011446,0.006264,0.046367
27.831,22177,461421,-0.08057,-0.12891,1.02417,-7.3853,6.897,-4.8828,0.019527,0.012158,0.034451
27.850,22178,461441,-0.05884,-0.14185,1.01611,-1.5869,13.1226,-4.7607,-0.006330,0.003942,0.032967
27.870,22179,461461,-0.06787,-0.12695,0.98999,6.2866,15.9302,-2.7466,-0.002674,0.001001,0.007881
27.890,22180,461481,-0.0979,-0.12085,0.99268,4.3335,14.9536,-3.9673,0.021642,0.010175,0.004102
27.910,22181,461501,-0.1062,-0.11353,0.99976,-0.6714,13.1836,-4.4556,0.024806,0.016677,0.010830
27.930,22182,461521,-0.1001,-0.09375,1.00098,-4.4556,10.3149,-5.7373,0.014946,0.015908,0.027347
27.960,22183,461551,-0.06006,-0.11597,0.97778,-4.3335,9.2773,-7.2021,-0.028209,-0.008156,0.012007
27.980,22184,461571,-0.0603,-0.13477,0.96143,-1.4648,9.0332,-4.7607,-0.030000,-0.017864,0.029856
28.001,22185,461591,-0.08813,-0.11719,0.97925,-2.1973,7.5684,-3.7231,-0.004485,-0.011918,0.010428
28.020,22186,461611,-0.11646,-0.07715,1.00366,-7.6294,7.9956,-7.6294,0.020840,0.002641,0.049596
28.040,22187,461631,-0.12134,-0.05908,0.99487,-6.1646,7.4463,-10.8032,0.022956,0.011670,0.065907
28.060,22188,461651,-0.11401,-0.0835,0.99414,-2.3193,13.4277,-12.8784,0.011198,0.011460,0.041623
28.080,22189,461671,-0.13135,-0.10083,0.97461,1.0986,14.7095,-13.1226,0.023235,0.016693,0.025849
28.100,22190,461691,-0.14453,-0.1167,0.97485,-1.8311,11.3525,-14.4653,0.032104,0.023542,0.013592
28.120,22191,461711,-0.12427,-0.12793,0.98779,-10.0098,9.1553,-17.7612,0.009236,0.017184,0.002990
28.140,22192,461731,-0.08276,-0.15869,0.9873,-14.0991,9.3994,-19.9585,-0.033514,-0.005348,0.023578
28.160,22193,461751,-0.08032,-0.18896,0.97363,-12.8174,12.4512,-17.9443,-0.038204,-0.019951,0.047789
28.181,22194,461771,-0.1228,-0.18115,0.97144,-8.4229,13.7329,-15.686,0.000306,-0.010948,0.035897
28.210,22195,461801,-0.15942,-0.15601,0.98975,-4.2114,15.1367,-15.3198,0.028921,0.010799,0.011391
28.231,22196,461821,-0.15063,-0.16333,0.99243,-7.6904,16.5405,-17.395,0.014963,0.012650,0.016699
28.250,22197,461841,-0.1062,-0.17651,0.97559,-12.6343,16.3574,-19.4092,-0.033026,-0.007651,0.016986
28.271,22198,461861,-0.14771,-0.1814,0.96826,-13.6719,14.4653,-15.9912,0.004279,-0.002349,0.017418
28.290,22199,461881,-0.17749,-0.14673,0.98218,-6.897,13.1226,-12.8784,0.029454,0.011786,0.022542
28.311,22200,461901,-0.16309,-0.1394,0.98486,-1.9531,18.1885,-12.8174,0.009297,0.010680,0.031022
28.330,22201,461921,-0.15503,-0.15137,0.96997,0.4883,17.8833,-13.916,-0.003997,0.004157,0.017222
28.350,22202,461941,-0.14624,-0.16455,0.95581,-3.8452,15.8081,-16.6016,-0.016784,-0.005150,0.017039
28.370,22203,461961,-0.14453,-0.18042,0.93994,-9.7046,9.5825,-17.5171,-0.020186,-0.011833,0.031167
28.390,22204,461981,-0.14404,-0.18384,0.95654,-8.0566,9.7656,-16.9678,-0.022294,-0.016482,0.013938
28.410,22205,462001,-0.14941,-0.18994,0.96069,-4.0894,14.3433,-16.7236,-0.020170,-0.018121,0.011358
28.431,22206,462021,-0.16113,-0.19385,0.96851,-3.6011,17.8833,-16.6016,-0.013088,-0.015884,0.009650
28.460,22207,462051,-0.20239,-0.17969,0.97095,-4.7607,18.3105,-17.1509,0.019512,0.003423,0.010117
28.481,22208,462071,-0.22021,-0.17993,0.979,-10.1929,11.9629,-16.5405,0.033491,0.016787,0.019633
28.500,22209,462091,-0.21899,-0.19019,0.97339,-6.0425,10.8643,-14.8926,0.028842,0.022144,0.012032
28.520,22210,462111,-0.22021,-0.20532,0.96655,-0.1221,12.146,-9.8877,0.025919,0.023822,0.011061
28.540,22211,462131,-0.22412,-0.19995,0.96655,2.4414,12.146,-5.188,0.025378,0.024514,0.007794
28.560,22212,462151,-0.21265,-0.21167,0.98218,1.8311,10.0098,-3.418,0.010621,0.018339,0.027936
28.581,22213,462171,-0.19629,-0.20801,0.96899,0.7935,9.2773,-2.1973,-0.008380,0.006464,0.016201
28.600,22214,462191,-0.18042,-0.2063,0.95728,0.6714,8.5449,-1.2817,-0.026236,-0.008069,0.011146
28.620,22215,462211,-0.17627,-0.21509,0.95874,3.0518,6.8359,2.4414,-0.031857,-0.018641,0.020522
28.640,22216,462231,-0.20068,-0.19775,0.95557,3.2959,7.3242,6.1035,-0.010025,-0.014812,0.005440
28.660,22217,462251,-0.229,-0.17749,0.96411,1.0986,7.3853,5.4321,0.015041,-0.001544,0.015509
28.680,22218,462271,-0.22827,-0.17383,0.96338,-2.3193,5.249,2.3804,0.012087,0.004514,0.018781
28.710,22219,462301,-0.23853,-0.19263,0.93921,-2.1362,4.6387,1.5869,0.018852,0.012335,0.017178
28.731,22220,462321,-0.23853,-0.18042,0.96313,-0.7324,2.8076,2.3804,0.017333,0.014556,0.013433
28.750,22221,462341,-0.21387,-0.18091,0.9729,-1.5869,1.9531,0.6714,-0.007641,0.004691,0.020078
28.770,22222,462361,-0.19238,-0.19727,0.97949,-1.4038,3.6621,0.061,-0.029274,-0.010405,0.024033
28.790,22223,462381,-0.19263,-0.20239,0.96411,-2.5635,5.3101,1.0986,-0.029896,-0.019068,0.012464
28.810,22224,462401,-0.21118,-0.19165,0.9436,-3.7842,5.4321,1.5259,-0.012927,-0.016339,0.011706
28.830,22225,462421,-0.2251,-0.17383,0.94189,-2.9907,5.127,1.4648,-0.000873,-0.009465,0.024335
28.850,22226,462441,-0.22412,-0.1709,0.93872,0.061,3.6621,0.9155,-0.003133,-0.006650,0.027830
28.870,22227,462461,-0.24561,-0.16675,0.94775,-0.2441,2.0142,-0.1831,0.017191,0.003946,0.027191
28.890,22228,462481,-0.2356,-0.16895,0.94116,-0.2441,-0.3052,-1.8311,0.006953,0.005282,0.027065
28.911,22229,462501,-0.22656,-0.17676,0.94482,-0.4272,-1.4648,-2.5635,-0.001366,0.002327,0.018382
28.931,22230,462521,-0.20117,-0.19897,0.94409,0.1221,-1.8921,-0.1831,-0.025304,-0.009953,0.012390
28.960,22231,462551,-0.20264,-0.20361,0.95532,0.4272,-0.7935,1.4038,-0.022405,-0.016745,0.010621
28.980,22232,462571,-0.2146,-0.19287,0.95581,-0.3662,-1.5869,1.0376,-0.009598,-0.013569,0.000546
29.000,22233,462591,-0.23022,-0.18384,0.94604,2.1362,-1.0986,1.4038,0.006134,-0.004812,0.012346
29.020,22234,462611,-0.21704,-0.19971,0.93433,3.418,-6.3477,6.6528,-0.005210,-0.004989,0.023809
29.040,22235,462631,-0.21851,-0.19434,0.94531,0.7324,-9.5215,7.8735,-0.000955,-0.003196,0.012636
29.061,22236,462651,-0.21899,-0.19629,0.94727,2.1362,-9.6436,9.8267,0.002145,-0.000822,0.013286
29.081,22237,462671,-0.22388,-0.20825,0.96875,6.6528,-3.8452,13.6108,0.007412,0.002837,0.024999
29.100,22238,462691,-0.21533,-0.19995,0.97314,8.1787,0.4272,13.1836,-0.001869,0.000746,0.022877
29.120,22239,462711,-0.21729,-0.19165,0.97925,3.418,0.3052,10.8032,-0.000482,0.000200,0.023118
29.140,22240,462731,-0.21362,-0.18066,0.97461,1.0376,-1.8311,11.5967,-0.003965,-0.001651,0.015193
29.160,22241,462751,-0.18604,-0.22998,0.98267,4.5166,2.8687,23.8037,-0.032818,-0.015503,0.058106
29.180,22242,462771,-0.18848,-0.19995,0.96045,7.5684,3.1738,26.4282,-0.032065,-0.022864,0.027267
29.211,22243,462801,-0.23535,-0.15381,0.97583,2.6855,2.0142,20.0806,0.011628,-0.004050,0.021136
29.230,22244,462821,-0.24219,-0.13696,0.9585,3.0518,3.0518,14.7095,0.016108,0.004909,0.027800
29.250,22245,462841,-0.23438,-0.13379,0.94727,0,-0.4883,9.9487,0.007622,0.006115,0.031980
29.270,22246,462861,-0.22559,-0.14893,0.94922,-3.9673,-4.4556,7.019,-0.000040,0.003379,0.018260
29.290,22247,462881,-0.22095,-0.15063,0.96265,-2.2583,-3.7842,6.897,-0.003581,0.000286,0.012613
29.311,22248,462901,-0.21631,-0.15674,0.96167,-0.1831,-1.709,7.5073,-0.007751,-0.003286,0.005601
29.330,22249,462921,-0.2063,-0.16504,0.95898,-0.1831,-1.4648,8.4229,-0.017158,-0.009451,0.003997
29.350,22250,462941,-0.21729,-0.15381,0.95874,-1.77,-3.2349,8.8501,-0.005340,-0.007624,0.007984
29.370,22251,462961,-0.23096,-0.15015,0.97241,-2.6855,-4.0894,8.606,0.009131,-0.000177,0.015303
29.390,22252,462981,-0.23315,-0.15283,0.9707,-1.77,-2.1362,8.9111,0.011356,0.004948,0.011823
29.410,22253,463001,-0.22607,-0.15234,0.95483,1.0376,-1.5869,9.7656,0.004177,0.004605,0.009899
29.430,22254,463021,-0.21582,-0.15723,0.95825,1.5259,-1.0986,9.0942,-0.005970,-0.000095,0.004031
29.460,22255,463051,-0.21118,-0.15942,0.96436,1.5259,-0.5493,7.9346,-0.010373,-0.005701,0.003796
29.481,22256,463071,-0.21411,-0.15381,0.96631,1.5259,0.5493,9.2773,-0.007732,-0.006604,0.003674
29.500,22257,463091,-0.21069,-0.15234,0.9751,0.2441,-1.709,8.5449,-0.010556,-0.008360,0.012193
29.520,22258,463111,-0.21655,-0.14746,0.96729,0.9766,-1.4038,7.2021,-0.004364,-0.006584,0.006595
29.540,22259,463131,-0.21069,-0.14771,0.95679,2.3804,0.7935,5.127,-0.010268,-0.008222,0.007584
29.560,22260,463151,-0.20459,-0.16406,0.96899,2.5024,2.0142,5.127,-0.016712,-0.011995,0.014778
29.580,22261,463171,-0.21289,-0.1499,0.95972,-0.1831,-0.6714,5.7373,-0.008179,-0.010299,0.003956
29.600,22262,463191,-0.21899,-0.1438,0.9668,-2.0142,-1.709,3.9673,-0.001547,-0.006409,0.006849
29.620,22263,463211,-0.21387,-0.15356,0.96484,-1.2207,-0.7935,3.7842,-0.006307,-0.006364,0.003618
29.640,22264,463231,-0.21631,-0.15259,0.95825,-1.0986,0.061,3.2959,-0.003981,-0.005305,0.006041
29.661,22265,463251,-0.21899,-0.14746,0.95459,-1.77,0.8545,3.8452,-0.001547,-0.003635,0.009581
29.681,22266,463271,-0.22363,-0.13867,0.95557,1.2207,-2.0142,3.9673,0.003501,-0.000463,0.013516
29.710,22267,463301,-0.22021,-0.14258,0.9668,0.4272,-0.3052,1.9531,-0.000086,-0.000257,0.006684
29.731,22268,463321,-0.21191,-0.1438,0.95361,1.4648,-0.5493,2.0142,-0.008044,-0.003718,0.011373
29.750,22269,463341,-0.2251,-0.13599,0.96411,1.1597,0,2.5635,0.004836,0.000084,0.010811
29.770,22270,463361,-0.22827,-0.13013,0.96655,0.2441,-1.6479,1.709,0.008335,0.003751,0.016133
29.790,22271,463381,-0.21948,-0.13745,0.97168,0.4883,-2.5024,1.2207,0.000467,0.002292,0.010578
29.811,22272,463401,-0.20898,-0.14966,0.96997,1.0376,-0.8545,1.5259,-0.009408,-0.002908,0.006765
29.830,22273,463421,-0.21558,-0.13818,0.96558,1.0376,0.2441,1.5869,-0.002830,-0.002873,0.006115
29.850,22274,463441,-0.2168,-0.1311,0.96509,1.4648,-0.061,1.2817,-0.001659,-0.002334,0.012108
29.870,22275,463461,-0.21851,-0.13452,0.96289,1.77,1.0376,1.0376,-0.000283,-0.001422,0.008056
29.890,22276,463481,-0.21045,-0.13745,0.95142,-0.1831,-0.061,-0.1221,-0.008195,-0.004432,0.014738
29.910,22277,463501,-0.20605,-0.146,0.95996,-0.3052,-1.1597,0.1831,-0.011762,-0.007690,0.006738
29.930,22278,463521,-0.21924,-0.13159,0.96362,0.4883,-1.8921,0.3052,0.002080,-0.003348,0.010316
29.960,22279,463551,-0.21436,-0.14136,0.96851,0.8545,-1.6479,0.7935,-0.001742,-0.002472,0.002401
29.980,22280,463571,-0.2168,-0.14746,0.96802,0.7935,-2.3804,1.3428,0.001526,-0.000695,0.006960
30.000,22281,463591,-0.22314,-0.14355,0.96436,2.1973,-1.5869,2.1973,0.008151,0.003237,0.004362
30.021,22282,463611,-0.22119,-0.13647,0.97778,2.6245,-0.4272,1.709,0.006246,0.004574,0.011219
30.040,22283,463631,-0.20386,-0.14673,0.97021,1.8921,-0.1221,2.0752,-0.010857,-0.002284,0.009453
30.061,22284,463651,-0.20435,-0.14746,0.97119,1.2207,-0.8545,2.4414,-0.009772,-0.005612,0.010808
30.080,22285,463671,-0.20947,-0.14551,0.97363,0.2441,-0.1221,2.7466,-0.004621,-0.005172,0.010382
30.100,22286,463691,-0.2124,-0.14038,0.97998,-0.3662,1.0376,2.5024,-0.001939,-0.003735,0.013284
30.120,22287,463711,-0.20679,-0.13159,0.96313,1.709,1.77,2.0142,-0.007962,-0.005613,0.006164
30.140,22288,463731,-0.2085,-0.1394,0.95947,2.1973,2.3193,1.5259,-0.006878,-0.006176,0.008571
30.160,22289,463751,-0.20483,-0.14087,0.94434,1.4038,0.6714,1.8921,-0.010487,-0.008092,0.023561
30.181,22290,463771,-0.20654,-0.13647,0.94287,1.9531,-0.1831,2.5024,-0.008809,-0.008410,0.024500
30.210,22291,463801,-0.20679,-0.13721,0.95459,5.9814,1.0376,4.2114,-0.008980,-0.008721,0.014540
30.230,22292,463821,-0.21411,-0.13916,0.96387,6.897,2.9297,5.127,-0.002756,-0.006070,0.011570
30.250,22293,463841,-0.21558,-0.12817,0.97046,2.8076,-0.2441,3.418,-0.001401,-0.003995,0.002851
30.270,22294,463861,-0.21558,-0.12793,0.96558,-1.5869,-4.0283,2.6855,-0.000038,-0.002236,0.002671
30.290,22295,463881,-0.21948,-0.13208,0.97119,0.1831,-2.1973,3.9062,0.004439,0.000730,0.005817
30.310,22296,463901,-0.22266,-0.12769,0.97241,2.9907,-2.1973,4.6997,0.008058,0.003987,0.004365
30.330,22297,463921,-0.22095,-0.1272,0.97632,0.7935,-2.1362,5.0049,0.006816,0.005244,0.007887
30.350,22298,463941,-0.22168,-0.1189,0.97266,0.9766,-2.6245,5.249,0.008105,0.006516,0.006115
30.370,22299,463961,-0.22876,-0.10864,0.97705,1.3428,-2.5635,4.5166,0.015560,0.010535,0.015845
30.390,22300,463981,-0.21631,-0.11597,0.98267,0.1221,-1.6479,4.1504,0.003575,0.007442,0.014459
30.410,22301,464001,-0.20508,-0.10596,0.96362,1.0986,-2.0142,3.1128,-0.006837,0.001096,0.016022
30.430,22302,464021,-0.20728,-0.11157,0.9646,1.1597,-0.8545,3.0518,-0.004286,-0.001296,0.009824
30.460,22303,464051,-0.21069,-0.10596,0.9646,2.5024,-0.2441,1.9531,-0.001048,-0.001161,0.012896
30.481,22304,464071,-0.20605,-0.10718,0.96533,1.77,-1.2207,0.8545,-0.005088,-0.002906,0.010666
30.501,22305,464091,-0.20605,-0.11279,0.97119,0.9766,-1.6479,0.1831,-0.004270,-0.003512,0.003253
30.520,22306,464111,-0.20703,-0.1189,0.97217,1.0376,-0.1831,0.5493,-0.003222,-0.003384,0.003572
30.540,22307,464131,-0.20898,-0.11133,0.95776,2.1973,-0.061,0.7324,-0.001364,-0.002486,0.013533
30.560,22308,464151,-0.2124,-0.11304,0.96216,1.5259,-0.8545,0.4272,0.002311,-0.000354,0.008905
30.582,22309,464171,-0.20801,-0.11597,0.96826,1.3428,-0.6104,0.4883,-0.001750,-0.000975,0.003831
30.600,22310,464191,-0.20508,-0.10718,0.96021,0.6104,-0.1221,-0.7324,-0.004617,-0.002593,0.012460
30.620,22311,464211,-0.18311,-0.10571,0.9353,2.0142,-1.4038,-1.2207,-0.025405,-0.012732,0.036842
30.640,22312,464231,-0.17871,-0.10596,0.93237,3.1128,-1.5259,-1.4038,-0.028494,-0.019737,0.039932
30.660,22313,464251,-0.18091,-0.09424,0.93384,4.1504,-2.1973,-1.6479,-0.024851,-0.022010,0.041500
30.681,22314,464271,-0.16772,-0.11646,0.94067,1.8921,-3.0518,-3.0518,-0.035848,-0.028160,0.033074
30.710,22315,464301,-0.18213,-0.11816,0.94043,0.3662,-4.3335,-3.8452,-0.018196,-0.022725,0.034024
30.731,22316,464321,-0.2168,-0.09985,0.96582,-2.0142,-4.5166,-4.2114,0.017740,-0.004740,0.013489
30.750,22317,464341,-0.24268,-0.08911,0.99121,-4.5776,-5.249,-5.4932,0.044573,0.017177,0.028721
30.770,22318,464361,-0.23901,-0.10815,1.00342,-1.709,-5.9204,-5.188,0.042243,0.028317,0.029777
30.790,22319,464381,-0.23486,-0.12207,1.01099,0.8545,-6.6528,-3.9062,0.039764,0.033405,0.037899
30.811,22320,464401,-0.21533,-0.15503,1.01514,2.0142,-7.9956,-0.7935,0.022758,0.028673,0.058374
30.830,22321,464421,-0.20947,-0.15503,1.02075,2.0752,-6.7139,3.1738,0.018963,0.024358,0.062075
30.850,22322,464441,-0.20898,-0.14697,1.02734,0.7324,-7.2632,6.7139,0.020570,0.022674,0.061976
30.870,22323,464461,-0.21045,-0.12842,1.02588,2.9907,-5.9814,8.728,0.023501,0.023042,0.052659
30.890,22324,464481,-0.18726,-0.12891,1.00757,5.6763,-3.1738,10.1929,0.001267,0.013364,0.036836
30.910,22325,464501,-0.16479,-0.12866,0.99585,4.3335,-2.8076,11.3525,-0.019858,-0.001402,0.028473
30.930,22326,464521,-0.16382,-0.11255,0.98413,1.8311,-2.8076,12.085,-0.019580,-0.009481,0.009433
30.960,22327,464551,-0.15576,-0.09644,0.96143,4.2725,-1.5259,11.2305,-0.026234,-0.018619,0.017543
30.980,22328,464571,-0.16064,-0.08447,0.95483,2.8687,-0.9766,9.9487,-0.020773,-0.019576,0.028218
31.000,22329,464591,-0.1709,-0.07129,0.94849,-0.061,-1.709,6.5918,-0.009924,-0.015286,0.040809
31.020,22330,464611,-0.17773,-0.07324,0.94946,-0.3662,-1.6479,4.3945,-0.002663,-0.009676,0.038267
31.041,22331,464631,-0.17407,-0.07617,0.9563,-0.3662,-1.2207,1.8311,-0.005814,-0.007959,0.030842
31.061,22332,464651,-0.16211,-0.0813,0.96484,0.8545,-2.5024,1.2207,-0.016418,-0.011719,0.020769
31.081,22333,464671,-0.16675,-0.09473,0.97803,0.3662,-1.8311,0.1831,-0.010704,-0.011268,0.002058
31.100,22334,464691,-0.17505,-0.09106,0.97241,0.7324,-1.4648,-0.4272,-0.001760,-0.007042,0.008590
31.120,22335,464711,-0.18896,-0.10742,0.97534,-0.3052,-1.0376,0.7935,0.012209,0.001514,0.012095
31.140,22336,464731,-0.21045,-0.10498,0.97192,-0.061,-3.7231,2.6855,0.033967,0.015938,0.011689
31.160,22337,464751,-0.27173,-0.14917,0.97437,0.7324,-9.2773,9.1553,0.095504,0.051300,0.052662
31.180,22338,464771,-0.41748,-0.22925,0.99634,1.6479,-23.9868,24.5361,0.248743,0.139052,0.135473
31.210,22339,464801,-0.89502,-0.26025,1.17017,13.2446,-65.5518,78.0029,0.756616,0.475905,0.255982
31.231,22340,464821,-1.21021,-0.26489,1.33301,31.7993,-99.4263,114.2578,1.103326,0.754759,0.394951
31.250,22341,464841,-1.93579,-0.00537,1.51221,57.9834,-128.54,171.814,1.870475,1.250632,0.516318
31.271,22342,464861,-2.31372,0.63745,1.26538,36.0107,-96.4966,124.8779,2.280709,1.708444,0.714238
31.290,22343,464881,-1.81128,0.86523,0.93921,-35.8276,-4.0283,-101.8677,1.780925,1.740658,0.906046
31.311,22344,464901,-0.78125,0.43848,0.59839,6.1035,4.5166,-172.5464,0.751759,1.301147,0.622749
31.330,22345,464921,0.25073,-0.18188,0.2229,67.8101,-38.6963,-105.1025,-0.265622,0.604806,0.794476
31.350,22346,464941,1.43506,-0.43604,-0.03784,124.3286,-81.1768,-76.355,-1.421675,-0.295852,1.136375
31.370,22347,464961,1.87549,-0.25659,0.63086,161.2549,-137.4512,-23.3765,-1.814603,-0.970853,0.498542
31.390,22348,464981,1.67456,0.0896,1.49194,127.5635,-125.6714,-1.5869,-1.570159,-1.237211,0.507251
31.410,22349,465001,1.24048,0.24048,1.88159,68.4204,-46.0205,-22.0947,-1.121233,-1.185665,0.904823
31.430,22350,465021,1.08032,-0.10962,1.35352,26.062,6.0425,-27.1606,-0.964507,-1.087373,0.462637
31.460,22351,465051,0.7124,-0.1814,0.47119,-1.2817,12.3291,19.043,-0.601097,-0.822131,0.613990
31.480,22352,465071,0.44556,0.12573,0.36597,1.6479,-1.3428,31.6772,-0.331883,-0.604243,0.615456
31.500,22353,465091,0.23413,0.29956,0.54712,-6.8359,-5.6152,27.4048,-0.116877,-0.387636,0.456173
31.520,22354,465111,0.15039,0.35596,0.69849,-11.0474,-9.0332,18.7378,-0.028898,-0.228197,0.347755
31.541,22355,465131,0.08911,0.32886,0.82983,-9.6436,-10.9253,12.4512,0.036911,-0.110371,0.234765
31.560,22356,465151,0.08618,0.23218,0.86914,0.1831,-6.7749,6.5308,0.042631,-0.042370,0.139113
31.580,22357,465171,0.12085,0.15576,0.94971,7.3242,-3.479,13.6719,0.009872,-0.019151,0.030506
31.600,22358,465191,0.11084,0.17798,1.05737,1.6479,-0.6104,15.8691,0.020225,-0.001651,0.082059
31.620,22359,465211,0.08936,0.20435,1.08008,-1.0986,2.6245,13.7329,0.041663,0.017600,0.113781
31.640,22360,465231,0.09473,0.19751,1.09692,-2.3193,6.958,11.3525,0.034638,0.025172,0.126239
31.660,22361,465251,0.10352,0.21484,1.07739,-9.8877,2.9297,6.5918,0.025315,0.025236,0.118791
31.680,22362,465271,0.13135,0.20337,1.08716,-13.3057,-0.1831,2.6245,-0.002365,0.012969,0.122680
31.710,22363,465301,0.14844,0.12866,1.01855,-8.9111,3.418,1.1597,-0.020297,-0.005176,0.036750
31.730,22364,465321,0.14111,0.11719,0.98975,2.1973,5.9204,6.2256,-0.014210,-0.009191,0.019646
31.750,22365,465341,0.12061,0.17407,1.02295,6.4087,7.8735,6.1035,0.003670,-0.003475,0.053887
31.770,22366,465361,0.11938,0.20166,1.04785,-2.8687,5.4321,1.1597,0.002836,-0.000670,0.090424
31.791,22367,465381,0.11328,0.20801,1.06836,-10.498,5.7373,-2.7466,0.006966,0.002723,0.111663
31.810,22368,465401,0.14771,0.16333,1.07593,-15.625,7.3242,-8.0566,-0.030224,-0.011920,0.097179
31.830,22369,465421,0.1521,0.13867,1.07324,-14.2212,9.2773,-7.1411,-0.037994,-0.023508,0.088704
31.850,22370,465441,0.16553,0.13379,1.0625,-15.3809,15.4419,-7.1411,-0.056918,-0.038357,0.076879
31.870,22371,465461,0.16968,0.1272,1.03369,-10.9253,21.6675,-2.5024,-0.066939,-0.051060,0.046971
31.890,22372,465481,0.15869,0.13159,1.01001,-13.6108,23.7427,-2.7466,-0.062582,-0.056181,0.028022
31.911,22373,465501,0.13232,0.10742,0.91553,-18.9209,21.1182,-4.6387,-0.042174,-0.049955,0.074649
31.930,22374,465521,0.09717,0.06934,0.8291,-14.8926,16.3574,-3.479,-0.012680,-0.033388,0.165337
31.960,22375,465551,0.06152,0.10327,0.89771,-14.3433,8.8501,-0.6714,0.018545,-0.005061,0.094987
31.980,22376,465571,0.03198,0.06079,0.94141,-11.5356,8.8501,-1.4038,0.043717,0.016618,0.059234
32.000,22377,465591,0.0354,0.05762,0.98975,-5.3711,10.8032,-0.9766,0.035467,0.024995,0.029649
32.020,22378,465611,0.03247,0.06738,1.00171,-2.5635,10.498,-0.9155,0.033714,0.028870,0.019725
32.040,22379,465631,0.00317,0.08569,1.0061,-8.0566,4.2114,1.8311,0.059844,0.042636,0.011885
32.060,22380,465651,0.02271,0.09668,1.02344,-12.8174,2.1973,-3.7231,0.038334,0.040724,0.033565
32.080,22381,465671,0.04736,0.05225,1.02002,-9.9487,2.9907,-3.479,0.012235,0.028062,0.033282
32.100,22382,465691,0.05444,0.07104,1.06592,-10.376,8.4229,-6.0425,0.001937,0.016451,0.070038
32.120,22383,465711,0.10645,0.06177,1.05542,-13.3667,9.3384,-8.0566,-0.052074,-0.014005,0.059261
32.141,22384,465731,0.16406,0.05859,1.09399,-18.0664,15.9302,-8.3618,-0.115288,-0.059019,0.097003
32.160,22385,465751,0.21729,0.02319,1.04712,-24.8413,20.3247,-7.9956,-0.170977,-0.108778,0.056526
32.180,22386,465771,0.22095,-0.01416,0.97266,-33.8135,20.2637,-2.8076,-0.176339,-0.138806,0.057187
32.211,22387,465801,0.19824,0.06543,1.00757,-34.9121,21.3013,12.9395,-0.157713,-0.149119,0.046513
32.230,22388,465821,0.17383,0.1521,1,-35.5225,30.7617,8.8501,-0.139981,-0.145057,0.140960
32.250,22389,465841,0.09277,0.11572,0.85742,-35.0342,29.541,4.0894,-0.069105,-0.111301,0.184082
32.270,22390,465861,0.03857,0.05566,0.79858,-22.583,31.189,2.4414,-0.025680,-0.073247,0.211393
32.291,22391,465881,0.02124,0.06714,0.83545,-6.7749,32.7759,4.0283,-0.019691,-0.049444,0.182187
32.310,22392,465901,-0.02417,0.07764,0.84399,-6.7749,28.7476,-1.5869,0.015805,-0.020444,0.180568
32.330,22393,465921,-0.07153,-0.00439,0.89941,-14.9536,17.9443,-6.4697,0.057052,0.013998,0.101322
32.350,22394,465941,-0.1167,-0.03027,0.93848,-23.3154,15.3198,-9.5825,0.093797,0.049465,0.060965
32.370,22395,465961,-0.10449,-0.04541,0.97632,-26.062,21.8506,-12.6953,0.071715,0.059354,0.024017
32.390,22396,465981,-0.06421,-0.09424,0.9978,-28.1982,29.6021,-8.2397,0.020415,0.042048,0.045761
32.411,22397,466001,-0.09741,-0.13428,0.91602,-31.4331,11.4136,6.6528,0.047788,0.044599,0.108342
32.430,22398,466021,-0.06836,-0.14941,0.92529,-21.7896,-13.4888,14.2212,0.022502,0.034778,0.104843
32.460,22399,466051,-0.10742,-0.03394,1.12646,0.6104,-4.6997,31.25,0.062998,0.050170,0.135199
32.481,22400,466071,-0.10059,0.06421,1.13892,11.2915,-4.2114,25.5737,0.057123,0.053260,0.193233
32.501,22401,466091,-0.10596,0.00732,1.15674,-0.2441,-1.6479,17.4561,0.062766,0.057485,0.176092
32.520,22402,466111,-0.10498,-0.01367,0.98926,-20.3247,-15.4419,3.1128,0.065315,0.060965,0.058641
32.540,22403,466131,-0.09033,-0.11841,0.97632,-16.5405,-13.916,-0.4272,0.054062,0.057897,0.044168
32.560,22404,466151,0.00146,-0.24731,0.92358,-12.4512,-13.4888,-5.6152,-0.031655,0.018096,0.174170
32.581,22405,466171,-0.02148,-0.23608,1.03247,-4.2725,-11.7188,4.1504,-0.004383,0.008105,0.146740
32.600,22406,466191,-0.07617,-0.17163,1.06909,-9.1553,-11.4746,5.4321,0.054213,0.028598,0.104998
32.620,22407,466211,-0.08179,-0.1377,1.09937,-18.2495,-12.3901,4.8218,0.064068,0.044362,0.110345
32.640,22408,466231,-0.08936,-0.09644,1.0813,-17.9443,-10.0098,3.7842,0.075071,0.058010,0.088406
32.660,22409,466251,-0.08643,-0.06348,1.09131,-15.3198,-1.9531,-4.0283,0.073076,0.064706,0.110656
32.680,22410,466271,-0.07153,-0.10938,1.03833,-14.3433,-0.9155,-3.1738,0.057071,0.061313,0.046694
32.710,22411,466301,-0.0686,-0.12842,1.03125,-16.4795,-3.3569,2.9907,0.053524,0.057064,0.039600
32.730,22412,466321,-0.08252,-0.07812,1.04199,-12.7563,1.5869,2.8076,0.064953,0.060570,0.073139
32.750,22413,466341,-0.07202,-0.0564,1.03076,-14.2212,7.7515,-14.8315,0.050989,0.056312,0.086805
32.770,22414,466361,-0.04956,-0.10962,0.95605,-17.7612,6.5308,-25.3906,0.026663,0.043135,0.045001
32.791,22415,466381,-0.04517,-0.17065,0.91772,-23.1323,6.2866,-29.9072,0.020936,0.033269,0.074221
32.810,22416,466401,-0.05054,-0.18921,0.95142,-22.0947,5.0049,-31.4941,0.025523,0.029826,0.047553
32.831,22417,466421,-0.02222,-0.16553,0.97363,-19.3481,6.1646,-36.438,-0.002699,0.015371,0.012353
32.850,22418,466441,-0.02393,-0.17822,0.97827,-16.3574,9.5825,-37.0483,-0.001993,0.007654,0.009534
32.870,22419,466461,-0.05054,-0.20752,0.96631,-20.813,7.019,-38.208,0.023884,0.014867,0.032416
32.890,22420,466481,-0.07129,-0.19019,0.97534,-23.3765,10.8643,-42.2363,0.042366,0.027089,0.006480
32.910,22421,466501,-0.16064,-0.19702,0.94653,6.7139,3.1738,-48.584,0.129845,0.072758,0.036662
32.930,22422,466521,0.08447,-0.15161,1.01221,1.8921,16.4795,-42.9077,-0.114647,-0.010533,0.045510
32.960,22423,466551,-0.07251,-0.23364,0.96655,0.4883,15.686,-22.9492,0.034730,0.014156,0.047995
32.980,22424,466571,-0.104,-0.21826,0.97754,-4.0894,17.2729,-20.3857,0.059772,0.034430,0.027930
33.000,22425,466591,-0.11328,-0.17236,0.97729,0.3052,19.8975,-20.1416,0.061590,0.046501,0.018214
33.020,22426,466611,-0.09595,-0.16748,0.97046,-2.8076,20.813,-22.1558,0.037342,0.042430,0.025321
33.040,22427,466631,-0.06201,-0.18164,0.95728,0.1831,21.5454,-21.9727,-0.002559,0.022435,0.024146
33.060,22428,466651,-0.06543,-0.20801,0.94507,-3.2349,14.8315,-17.0898,-0.003060,0.011104,0.036669
33.080,22429,466671,-0.0686,-0.21191,0.97339,-6.1646,8.2397,-13.9771,-0.001673,0.005425,0.016212
33.100,22430,466691,-0.07227,-0.19897,1.00171,-14.7095,7.7515,-13.3667,0.000358,0.003173,0.025019
33.120,22431,466711,-0.03711,-0.18994,0.98901,-8.0566,12.3291,-13.6719,-0.036899,-0.014637,0.019227
33.141,22432,466731,-0.03662,-0.20337,0.97559,-0.7324,15.3809,-14.5874,-0.040386,-0.026081,0.001233
33.161,22433,466751,-0.05762,-0.22827,0.98804,-8.1787,12.0239,-14.2822,-0.021758,-0.024159,0.023949
33.180,22434,466771,-0.09131,-0.22119,0.98584,-19.5312,10.0098,-13.3667,0.009283,-0.009296,0.013993
33.211,22435,466801,-0.00293,-0.17261,1.0083,-0.7935,12.146,-9.7046,-0.080523,-0.048147,0.054101
33.231,22436,466821,-0.10596,-0.20239,0.96484,1.2207,9.0942,-3.1128,0.019031,-0.018290,0.013604
33.250,22437,466841,-0.10791,-0.22046,0.9895,2.9297,11.6577,0.2441,0.016565,-0.002799,0.018499
33.270,22438,466861,-0.15039,-0.20117,1.00122,1.1597,10.7422,0.9766,0.053775,0.022345,0.030265
33.290,22439,466881,-0.16528,-0.18066,0.99902,-7.9956,10.5591,-2.6855,0.063435,0.040607,0.042190
33.310,22440,466901,-0.13452,-0.20264,1.00073,-3.6621,15.1978,-2.9297,0.026959,0.034541,0.031730
33.330,22441,466921,-0.11572,-0.19897,0.97217,2.4414,18.1885,-1.0376,0.001908,0.020038,0.013475
33.350,22442,466941,-0.09839,-0.20679,0.94922,3.8452,14.9536,0.6714,-0.020062,0.002216,0.021481
33.370,22443,466961,-0.10571,-0.21606,0.9436,3.3569,14.0381,3.8452,-0.017397,-0.006501,0.027067
33.390,22444,466981,-0.16724,-0.19897,0.91382,21.9727,0.061,0.6104,0.042469,0.015263,0.057618
33.410,22445,467001,-0.13257,-0.21558,0.97021,-8.0566,4.8828,0.3662,0.005980,0.011137,0.010263
33.430,22446,467021,-0.11499,-0.2146,0.97485,-8.5449,6.0425,-0.6714,-0.013171,0.000334,0.008121
33.461,22447,467051,-0.12354,-0.21704,0.99658,-1.4648,12.7563,0.2441,-0.010571,-0.005615,0.029028
33.481,22448,467071,-0.14111,-0.22974,1.00024,-5.9814,11.5356,-0.3662,0.003148,-0.001720,0.037398
33.500,22449,467091,-0.15869,-0.21802,1.00757,-9.4604,5.5542,-1.5259,0.018624,0.007322,0.041107
33.520,22450,467111,-0.16406,-0.20654,1.0105,-6.8359,9.0332,-1.5259,0.020634,0.013238,0.045861
33.540,22451,467131,-0.16309,-0.20093,0.99878,2.8687,11.9629,-1.0986,0.015356,0.014180,0.036103
33.560,22452,467151,-0.06567,-0.18896,1,8.8501,20.2637,0.8545,-0.086391,-0.030519,0.040712
33.580,22453,467171,-0.17822,-0.21387,0.95923,-0.6104,21.4844,-0.061,0.018240,-0.008848,0.005908
33.601,22454,467191,-0.16211,-0.20801,0.96021,-8.3618,17.1509,-2.6855,-0.003441,-0.006445,0.006244
33.620,22455,467211,-0.16357,-0.19995,0.94312,-4.5166,14.2822,-3.7842,-0.006464,-0.006453,0.023945
33.640,22456,467231,-0.19873,-0.20337,0.97339,4.1504,18.4937,-5.8594,0.022231,0.006295,0.016122
33.660,22457,467251,-0.07397,-0.17114,0.98657,0.1221,22.3389,-2.9907,-0.106665,-0.043909,0.048922
33.681,22458,467271,-0.18408,-0.20605,0.94458,-1.9531,16.7847,-4.9438,-0.001920,-0.025247,0.016226
33.710,22459,467301,-0.18042,-0.2168,0.95972,-3.1738,11.4136,-5.249,-0.010342,-0.017117,0.002466
33.730,22460,467321,-0.19604,-0.2019,0.95605,-4.3945,8.0566,-5.6763,0.002917,-0.008213,0.014856
33.750,22461,467341,-0.18359,-0.21436,0.95923,-5.4321,10.9863,-4.7607,-0.012473,-0.010106,0.005480
33.770,22462,467361,-0.18457,-0.21704,0.96289,-4.4556,13.3057,-3.6621,-0.015201,-0.012371,0.008749
33.790,22463,467381,-0.18823,-0.22388,0.94897,1.8311,14.2212,-0.9155,-0.015863,-0.013923,0.006479
33.810,22464,467401,-0.1936,-0.23584,0.94775,5.188,17.395,2.9297,-0.016138,-0.014907,0.018392
33.830,22465,467421,-0.19531,-0.22144,0.93823,0.2441,12.3901,0.4272,-0.018165,-0.016355,0.014325
33.851,22466,467441,-0.20264,-0.2251,0.9353,-7.8125,2.8076,-2.3193,-0.011289,-0.014103,0.016556
33.870,22467,467461,-0.22632,-0.21851,0.94312,-5.249,5.3101,0.061,0.010326,-0.003246,0.008717
33.890,22468,467481,-0.23438,-0.20679,0.95142,3.0518,9.2163,2.8687,0.014643,0.004705,0.014459
33.910,22469,467501,-0.22412,-0.21558,0.95288,5.7373,9.5825,5.249,0.000767,0.002955,0.004242
33.930,22470,467521,-0.22119,-0.20947,0.95508,0.8545,4.8218,2.4414,-0.003786,-0.000041,0.009861
33.960,22471,467551,-0.22168,-0.20996,0.94189,-3.9062,1.1597,0,-0.003660,-0.002015,0.011932
33.980,22472,467571,-0.21631,-0.2146,0.94922,-0.5493,4.2725,1.0986,-0.010199,-0.005652,0.004502
34.001,22473,467591,-0.22119,-0.21411,0.94531,-0.3052,5.8594,1.8311,-0.007198,-0.006339,0.005774
34.020,22474,467611,-0.21582,-0.21362,0.94897,0.9766,6.897,1.8311,-0.014558,-0.009992,0.004538
34.041,22475,467631,-0.2124,-0.2229,0.94946,-1.2817,5.7373,2.4414,-0.019456,-0.014198,0.004754
34.060,22476,467651,-0.22827,-0.20459,0.94287,-3.9673,2.0752,0.1831,-0.004116,-0.009717,0.015436
34.080,22477,467671,-0.23486,-0.20264,0.96191,-3.1738,4.5166,-0.4883,0.001088,-0.004915,0.022573
34.100,22478,467691,-0.24048,-0.20605,0.95581,-0.9766,6.5308,0.4272,0.004444,-0.000755,0.016239
34.120,22479,467711,-0.2417,-0.20605,0.94653,0.4883,7.9956,1.0986,0.002837,0.000841,0.012669
34.140,22480,467731,-0.2439,-0.20923,0.94141,1.6479,6.3477,1.2207,0.002738,0.001685,0.009533
34.161,22481,467751,-0.24536,-0.22217,0.95337,-2.7466,-0.3662,-2.3804,0.004522,0.002946,0.008486
34.181,22482,467771,-0.23608,-0.22778,0.95239,-3.418,-0.4272,-2.0142,-0.004189,-0.000225,0.010297
34.210,22483,467801,-0.23608,-0.22363,0.94629,0.5493,2.6245,0.5493,-0.005236,-0.002958,0.003899
34.230,22484,467821,-0.23291,-0.21997,0.93384,1.2207,2.5024,1.4648,-0.009102,-0.005689,0.011331
34.250,22485,467841,-0.23901,-0.22363,0.93335,1.4648,2.3193,2.1973,-0.003845,-0.004869,0.012680
34.270,22486,467861,-0.23633,-0.23657,0.94214,-0.6104,-3.1738,0.061,-0.005177,-0.005006,0.017533
34.290,22487,467881,-0.23755,-0.25293,0.95215,-4.0894,-4.8218,0.4883,-0.002113,-0.003720,0.032229
34.310,22488,467901,-0.25684,-0.24902,0.96216,-2.9907,-4.8828,2.4414,0.018360,0.006093,0.031225
34.330,22489,467921,-0.26001,-0.23364,0.96191,-0.7935,-7.1411,5.249,0.023090,0.013647,0.019674
34.350,22490,467941,-0.25757,-0.24268,0.99268,-1.9531,-7.7515,6.4087,0.022566,0.017611,0.050645
34.370,22491,467961,-0.21924,-0.22583,0.97461,0,-7.6904,6.8359,-0.013047,0.003985,0.027908
34.390,22492,467981,-0.20386,-0.21997,0.95361,1.5259,-3.479,8.667,-0.027018,-0.009794,0.006037
34.410,22493,468001,-0.20923,-0.18799,0.93481,3.6011,-1.3428,8.667,-0.021294,-0.014905,0.032824
34.431,22494,468021,-0.22168,-0.16919,0.91748,3.0518,-1.77,5.9204,-0.008650,-0.012125,0.055689
34.460,22495,468051,-0.21509,-0.1875,0.91528,2.1362,-2.6855,2.6245,-0.013810,-0.013044,0.042831
34.480,22496,468071,-0.20337,-0.19043,0.91821,1.0376,-2.6245,1.4038,-0.024175,-0.017991,0.038645
34.500,22497,468091,-0.19995,-0.2019,0.93628,1.9531,-1.0986,0.8545,-0.026517,-0.021780,0.017121
34.520,22498,468111,-0.20264,-0.21436,0.95093,2.6855,0.1221,0,-0.023141,-0.022385,0.004468
34.540,22499,468131,-0.22266,-0.20337,0.9502,3.6621,1.1597,-0.3662,-0.003324,-0.013914,0.005259
34.561,22500,468151,-0.23486,-0.20312,0.9519,1.1597,1.6479,-2.3193,0.008321,-0.004031,0.004878
34.580,22501,468171,-0.24438,-0.21313,0.95117,-1.5259,0.6104,-2.9907,0.017532,0.005552,0.004375
34.600,22502,468191,-0.26221,-0.22485,0.95337,-2.5635,-3.54,-2.9297,0.035877,0.019030,0.014884
34.620,22503,468211,-0.27441,-0.22876,0.97778,-3.2959,-9.3994,-1.3428,0.050255,0.032907,0.031573
34.640,22504,468231,-0.25244,-0.23853,0.98413,0.4883,-9.2163,1.9531,0.030749,0.031948,0.041995
34.660,22505,468251,-0.21436,-0.2561,0.97656,5.9814,-5.6152,7.4463,-0.005516,0.015297,0.051862
34.681,22506,468271,-0.18091,-0.24854,0.95264,5.0659,-5.3101,9.3384,-0.036635,-0.007784,0.039801
34.710,22507,468301,-0.1665,-0.24121,0.94678,3.0518,-6.1646,10.376,-0.046760,-0.029043,0.034643
34.730,22508,468321,-0.18506,-0.20972,0.9436,1.1597,-4.6997,9.9487,-0.026514,-0.027919,0.012162
34.750,22509,468341,-0.18604,-0.18286,0.93652,2.3804,-3.418,9.0332,-0.024355,-0.026335,0.029012
34.770,22510,468361,-0.19946,-0.16626,0.93481,3.8452,-0.3052,7.7515,-0.011369,-0.019683,0.041326
34.790,22511,468381,-0.19604,-0.16333,0.92847,4.8828,-0.5493,6.4697,-0.014759,-0.017495,0.045233
34.810,22512,468401,-0.19165,-0.16724,0.92676,1.0986,-2.6245,2.7466,-0.018038,-0.017736,0.042870
34.831,22513,468421,-0.19214,-0.17627,0.94727,-3.3569,-4.7607,0.2441,-0.015424,-0.016708,0.023744
34.850,22514,468441,-0.20581,-0.18066,0.95312,-1.709,-3.9673,0.5493,-0.000380,-0.009451,0.017538
34.870,22515,468461,-0.22607,-0.18359,0.94604,-1.4038,-3.1738,1.77,0.020236,0.003743,0.018508
34.890,22516,468481,-0.22681,-0.19141,0.92041,-0.9766,-6.0425,2.5024,0.022047,0.011878,0.038758
34.910,22517,468501,-0.21655,-0.22778,0.94629,-1.9531,-10.1929,3.2959,0.014679,0.013123,0.031835
34.930,22518,468521,-0.19385,-0.24878,0.99268,-2.8076,-13.4888,3.8452,-0.003220,0.005859,0.058549
34.961,22519,468551,-0.19653,-0.25415,1.04077,1.4038,-3.6621,8.606,0.000528,0.002951,0.097763
34.980,22520,468571,-0.19067,-0.24292,1.02075,1.6479,-0.5493,9.5825,-0.005214,-0.000678,0.075097
35.000,22521,468591,-0.19458,-0.20898,0.97705,2.4414,0.6104,9.8877,-0.001870,-0.001208,0.020464
35.020,22522,468611,-0.19824,-0.17847,0.95508,0.3052,-0.4272,7.019,0.001432,-0.000034,0.018279
35.040,22523,468631,-0.16846,-0.18091,0.94336,1.2817,0.8545,5.9814,-0.028061,-0.012491,0.022338
35.060,22524,468651,-0.15186,-0.17773,0.93311,4.0283,4.5776,6.958,-0.045427,-0.027129,0.031766
35.080,22525,468671,-0.146,-0.14941,0.91602,4.2114,7.4463,4.4556,-0.052749,-0.038516,0.060725
35.100,22526,468691,-0.15137,-0.14966,0.90161,3.1128,8.5449,0.6104,-0.049148,-0.043241,0.070946
35.120,22527,468711,-0.16553,-0.14478,0.88696,2.0142,7.1411,-2.3193,-0.037146,-0.040532,0.085424
35.140,22528,468731,-0.17676,-0.1521,0.89062,-3.2959,2.6245,-7.8125,-0.025881,-0.034021,0.079014
35.161,22529,468751,-0.20142,-0.20972,0.88647,-12.085,0.7324,-6.897,-0.001189,-0.019429,0.075266
35.180,22530,468771,-0.2312,-0.2522,0.90308,-5.9814,-4.7607,-1.8311,0.029273,0.002216,0.078382
35.211,22531,468801,-0.3103,-0.20288,0.93823,-4.4556,-13.6719,5.9204,0.109941,0.060975,0.021332
35.230,22532,468821,-0.28589,-0.22363,1.02881,-5.4321,-20.1416,9.2163,0.091721,0.074640,0.072368
35.250,22533,468841,-0.22241,-0.26147,1.09644,1.5259,-19.3481,15.564,0.033732,0.056458,0.148621
35.270,22534,468861,-0.17651,-0.26562,1.12891,6.7139,-13.1226,20.4468,-0.009080,0.027330,0.180235
35.290,22535,468881,-0.15674,-0.23462,1.08691,7.8735,-0.7324,24.231,-0.030149,0.001784,0.130810
35.310,22536,468901,-0.18164,-0.15918,1.00781,5.127,-0.3662,21.4233,-0.006105,-0.001722,0.051245
35.330,22537,468921,-0.18433,-0.11768,0.92896,1.0376,-3.7842,14.8926,-0.003187,-0.002373,0.074692
35.350,22538,468941,-0.16895,-0.11255,0.87085,2.3193,-7.1411,11.0474,-0.016777,-0.008775,0.117250
35.370,22539,468961,-0.12671,-0.14014,0.90723,6.8359,-4.2725,9.3994,-0.056616,-0.030038,0.070427
35.390,22540,468981,-0.10547,-0.15137,0.9292,4.8828,0.1221,6.0425,-0.076106,-0.050512,0.045134
35.411,22541,469001,-0.12329,-0.14551,0.96021,-0.5493,2.8076,-0.2441,-0.057465,-0.053602,0.029686
35.431,22542,469021,-0.12842,-0.15381,0.9314,-2.6245,3.2349,-6.3477,-0.051580,-0.052704,0.042263
35.460,22543,469051,-0.1897,-0.2771,0.87158,-12.6953,-2.1362,-9.8267,0.010746,-0.018095,0.129849
35.480,22544,469071,-0.48706,-0.71606,0.70386,-30.8838,-59.8145,3.8452,0.328113,0.135775,0.581325
35.500,22545,469091,-1.62012,-1.47314,0.92773,-66.6504,-212.8296,122.0093,1.524502,0.752987,1.259028
35.521,22546,469111,-2.79785,-0.35034,2.76904,92.8345,-275.9399,302.9785,2.775800,1.652015,1.793464
35.540,22547,469131,-5.41064,2.43555,3.59717,557.6782,-185.0586,473.6328,5.439428,3.335310,3.550200
35.560,22548,469151,-3.6499,3.19824,0.53369,3.9062,-44.0674,-234.6802,3.692713,3.494156,3.212079
35.581,22549,469171,0.02539,1.37964,1.30371,109.8633,341.2476,-541.8091,-0.108267,1.893079,1.360568
35.600,22550,469191,5.5332,-2.1521,1.92017,92.3462,210.9985,-363.4033,-5.696792,-1.480197,2.412083
35.620,22551,469211,5.64136,-4.65747,-0.27661,-144.7754,-95.459,-4.0894,-5.771990,-3.387660,4.847075
35.640,22552,469231,4.06006,-0.63135,-0.43921,-21.4233,-212.0361,365.9668,-4.114001,-3.710479,1.580314
35.661,22553,469251,-0.47363,4.44702,1.84717,98.0225,-109.6802,166.5039,0.460544,-1.856691,4.467008
35.681,22554,469271,-0.36841,2.91113,0.86426,42.4805,88.1348,-212.7075,0.319743,-0.889387,2.840162
35.710,22555,469301,1.14844,-1.18896,0.80054,-28.5034,34.4849,-204.4678,-1.221694,-1.070645,1.256989
35.730,22556,469321,0.49829,-0.89111,-0.33276,-6.3477,20.0806,43.8843,-0.564701,-0.845781,1.616483
35.750,22557,469341,0.29639,0.05371,-0.35303,-4.6997,-132.019,140.564,-0.315315,-0.610019,1.352707
35.770,22558,469361,-0.4563,1.16113,1.81494,11.2915,-109.8022,98.5718,0.476826,-0.126976,1.393001
35.790,22559,469381,-0.29858,0.59692,1.70068,119.9341,68.9697,-54.9316,0.294180,0.060204,0.876549
35.810,22560,469401,-0.02686,-0.30005,1.42139,56.2134,91.0645,-46.6309,-0.010439,0.028807,0.580082
35.830,22561,469421,-0.11255,0.00708,0.85034,-6.1035,39.3677,-10.5591,0.061368,0.043279,0.166832
35.850,22562,469441,-0.14429,0.11133,0.86719,-3.8452,28.6255,-20.0195,0.082668,0.060785,0.128795
35.870,22563,469461,-0.00488,-0.01514,1.03174,-10.1318,28.1982,-33.2642,-0.065703,0.004568,0.104194
35.890,22564,469481,0.12378,-0.20459,1.11206,-18.4937,22.3999,-23.9868,-0.202669,-0.087537,0.303532
35.911,22565,469501,0.16333,-0.2207,1.11865,-42.1143,11.7188,-10.2539,-0.246406,-0.158146,0.307055
35.931,22566,469521,0.15112,-0.22534,1.03857,-42.5415,-1.4038,19.165,-0.226689,-0.188609,0.266754
35.960,22567,469551,0.02905,-0.02319,1.02686,-37.4756,-12.3291,32.5317,-0.092884,-0.136395,0.049654
35.980,22568,469571,-0.01147,-0.02539,1.09692,-24.6582,3.54,32.2876,-0.053332,-0.099478,0.104962
36.000,22569,469591,-0.021,-0.07642,1.0144,-0.9766,14.0381,34.4238,-0.047160,-0.076225,0.085381
36.021,22570,469611,-0.03711,-0.01831,1.00537,8.1177,2.1362,30.6396,-0.030648,-0.055969,0.029506
36.040,22571,469631,-0.08569,-0.0144,0.9436,17.2729,-16.2354,33.9966,0.023178,-0.020792,0.062375
36.060,22572,469651,-0.13745,0.08521,0.94849,1.9531,-20.813,24.231,0.080037,0.024020,0.082201
36.081,22573,469671,-0.2041,0.06567,1.00146,24.8413,-6.2866,1.2207,0.144730,0.077669,0.036054
36.100,22574,469691,-0.23804,0.15259,1.10474,18.9819,19.104,-18.3716,0.171926,0.119561,0.158577
36.120,22575,469711,-0.19043,0.14185,0.97559,-17.5781,23.9868,-16.8457,0.112154,0.116269,0.111022
36.140,22576,469731,-0.28149,0.01294,0.94238,-6.2866,-3.8452,-5.127,0.198325,0.152738,0.056342
36.161,22577,469751,-0.23853,-0.01587,0.94604,-18.6768,-12.085,-0.9766,0.154807,0.153658,0.062990
36.181,22578,469771,-0.25952,0.03247,0.95459,-27.3438,-20.813,0.7935,0.177762,0.164371,0.046231
36.210,22579,469801,-0.26733,0.11768,1.02954,-20.5688,-16.6626,-8.4839,0.186762,0.176584,0.115928
36.230,22580,469821,-0.1731,0.0918,0.99609,-3.6011,-18.1885,-6.2866,0.096244,0.140877,0.084140
36.250,22581,469841,-0.10815,0.01831,1.02661,1.9531,2.3193,-16.0522,0.029719,0.091474,0.031368
36.270,22582,469861,0.00366,-0.03101,0.96191,19.043,-7.1411,1.5259,-0.077026,0.016585,0.057062
36.290,22583,469881,-0.12817,0.00806,1.03125,-5.0659,-2.2583,-0.1221,0.054202,0.033304,0.034282
36.310,22584,469901,-0.03906,0.05347,0.95776,-7.5684,-9.5825,0.5493,-0.030458,0.004965,0.058385
36.330,22585,469921,-0.1084,0.03784,1.00317,-4.2114,-2.6245,0.061,0.038773,0.019991,0.028286
36.350,22586,469941,-0.06201,-0.00098,0.95117,-4.8218,1.77,4.8218,-0.007965,0.007566,0.047265
36.370,22587,469961,-0.05737,0.05444,1.01172,-10.2539,2.9907,2.8076,-0.013124,-0.001629,0.050254
36.390,22588,469981,-0.07495,-0.00122,1.00171,2.1362,0,3.3569,0.004341,0.001024,0.009176
36.410,22589,470001,-0.09058,0.02563,0.95801,1.0986,3.2349,1.8311,0.018260,0.008684,0.043101
36.430,22590,470021,-0.12646,0.04297,0.97632,0.3052,4.9438,2.3193,0.050856,0.027427,0.039685
36.460,22591,470051,-0.125,0.0498,0.94116,9.2773,-6.7749,-0.5493,0.050582,0.040057,0.065330
36.480,22592,470071,-0.12231,0.0127,0.97852,34.2407,-14.9536,-5.4932,0.051681,0.045224,0.023962
36.500,22593,470091,-0.11108,0.01709,0.94653,70.1904,19.043,-14.8315,0.032363,0.039508,0.059969
36.520,22594,470111,-0.10107,0.06494,0.99243,56.9458,-18.9819,-0.6104,0.028389,0.034566,0.007314
36.540,22595,470131,-0.02197,0.1145,0.98779,34.9731,-12.8174,-10.2539,-0.044905,-0.000754,0.030034
36.560,22596,470151,-0.06836,0.07568,1.08911,30.8228,-10.9253,-11.2915,0.005044,0.001823,0.097773
36.580,22597,470171,-0.03882,0.08691,1.01758,22.8882,-5.4321,-5.249,-0.021909,-0.008725,0.029672
36.600,22598,470191,-0.05908,0.06323,0.98511,21.9727,-2.3193,-0.4883,-0.000704,-0.005160,0.047040
36.620,22599,470211,-0.05322,0.11133,1.03296,21.6675,10.2539,6.7139,-0.009460,-0.007071,0.042287
36.640,22600,470231,-0.06152,0.07788,1.02539,24.0479,18.9819,17.5171,-0.006765,-0.006935,0.058977
36.661,22601,470251,-0.08472,0.13892,1.02417,8.8501,10.8643,25.8179,0.013554,0.002171,0.036465
36.681,22602,470271,-0.07959,0.13257,1.03857,-5.8594,-2.9297,22.644,0.010440,0.005846,0.049405
36.710,22603,470301,-0.09644,0.0105,1.04956,9.8877,-11.2915,-15.625,0.031267,0.019712,0.130879
36.730,22604,470321,-0.03564,0.09668,0.9939,35.2783,-23.0103,-17.7612,-0.021394,0.001442,0.041536
36.750,22605,470341,-0.09717,0.20288,1.03711,24.1699,-4.5776,-11.0474,0.040257,0.018693,0.074274
36.770,22606,470361,-0.09961,0.1228,0.95288,5.0659,38.3301,-36.499,0.026354,0.022098,0.041871
36.790,22607,470381,-0.12622,0.18359,0.96069,63.5986,36.377,-42.7246,0.036588,0.028538,0.024784
36.810,22608,470401,-0.05762,0.26953,0.93286,7.3853,42.6025,-39.3677,-0.047925,-0.005445,0.105685
36.831,22609,470421,-0.18457,0.17773,0.93774,66.3452,16.2354,-56.9458,0.067415,0.026937,0.040014
36.850,22610,470441,-0.04028,0.28149,0.94727,92.2241,-22.8882,-55.8472,-0.070823,-0.016512,0.058126
36.870,22611,470461,-0.07642,0.29565,0.9397,68.6646,-37.4146,-66.3452,-0.026454,-0.020931,0.051219
36.890,22612,470481,-0.02051,0.22461,0.79077,35.2173,-37.2314,-58.3496,-0.074912,-0.044922,0.173766
36.911,22613,470501,-0.08887,0.36792,0.47412,-92.4072,-73.9746,-45.7764,0.014641,-0.018450,0.516349
36.931,22614,470521,-0.05078,0.30127,1.05957,-149.0479,-91.0645,-68.0542,0.002970,-0.008930,0.147337
36.961,22615,470551,-0.03174,0.27881,0.78662,36.1938,-54.3213,-74.2798,0.004921,-0.001375,0.212656
36.980,22616,470571,-0.0105,0.17188,1.1875,67.3218,-34.1797,-82.3975,-0.010360,-0.005368,0.215392
37.000,22617,470591,-0.0293,-0.03711,1.20581,108.7036,8.3618,-44.1284,0.002154,-0.002025,0.374203
37.020,22618,470611,-0.04077,-0.00488,1.19458,43.8843,27.832,-11.7798,0.003325,0.000353,0.356336
37.040,22619,470631,0.00391,0.15283,1.04053,1.6479,48.2178,4.3945,-0.055792,-0.024600,0.134744
37.061,22620,470651,-0.06079,0.27026,0.92407,-0.3662,41.687,15.3809,-0.003876,-0.015390,0.038751
37.081,22621,470671,-0.07812,0.28223,0.896,32.5317,33.3862,18.3105,0.003589,-0.006955,0.062353
37.100,22622,470691,-0.0957,0.27783,0.9856,4.1504,39.3066,23.1934,0.009871,0.000523,0.029014
37.120,22623,470711,-0.1123,0.41968,0.95435,-46.2646,36.1328,11.7798,0.014997,0.006956,0.152524
37.140,22624,470731,-0.06348,0.26733,0.79663,-99.0601,17.7612,5.8594,-0.039136,-0.013529,0.173318
37.160,22625,470751,-0.09985,0.11719,0.84766,-76.416,-0.7324,18.8599,-0.000919,-0.007925,0.155174
37.180,22626,470771,-0.0459,0.07324,0.95483,-72.1436,-10.7422,44.4336,-0.046477,-0.025059,0.111564
37.210,22627,470801,-0.08374,0.09985,1.02051,-100.0366,3.1128,64.27,-0.004300,-0.013736,0.044642
37.230,22628,470821,-0.12378,0.17432,0.85791,-81.9092,-9.8267,61.9507,0.041789,0.010942,0.150897
37.250,22629,470841,-0.06787,0.23804,0.84277,-34.4849,-3.7842,59.021,-0.010655,0.001343,0.208178
37.270,22630,470861,-0.02759,0.14282,1.08643,-18.0054,-4.1504,58.96,-0.047495,-0.020363,0.107715
37.290,22631,470881,-0.05566,0.09912,1.16968,-55.8472,17.8223,51.3916,-0.024049,-0.022001,0.177638
37.310,22632,470901,-0.07202,0.05005,1.0498,-104.4922,35.9497,49.9878,-0.018782,-0.020571,0.056465
37.331,22633,470921,-0.10107,0.18555,0.97534,-81.604,18.2495,28.7476,0.003937,-0.009678,0.173960
37.350,22634,470941,-0.12793,0.19482,0.8645,-22.8271,-7.6294,-1.3428,0.033559,0.009538,0.230788
37.370,22635,470961,-0.0603,0.07031,0.90161,-36.0718,-32.5928,-5.0659,-0.022622,-0.004755,0.122915
37.390,22636,470981,-0.05469,-0.11963,1.01758,-68.7256,-41.8091,20.4468,-0.012847,-0.008351,0.087700
37.410,22637,471001,-0.02222,-0.08984,1.07544,-66.6504,-34.9731,35.4004,-0.032204,-0.018952,0.084754
37.431,22638,471021,-0.00928,0.00952,1.17017,-48.645,-6.0425,24.292,-0.043499,-0.029862,0.193570
37.460,22639,471051,-0.05298,-0.05493,1.02295,-0.3052,-10.5591,8.0566,0.005603,-0.010518,0.032528
37.480,22640,471071,-0.02417,-0.03979,0.93872,-11.1694,-18.4326,16.2964,-0.016469,-0.013163,0.068016
37.500,22641,471091,-0.02759,-0.07593,0.93237,-12.8174,-23.3154,20.0806,-0.005050,-0.009557,0.064015
37.520,22642,471111,-0.04321,-0.03003,0.97437,-21.4233,-24.6582,10.2539,0.018599,0.002957,0.060094
37.540,22643,471131,-0.06567,-0.01514,1.02954,-8.8501,-13.7329,-1.2817,0.044802,0.021555,0.079291
37.560,22644,471151,-0.07227,-0.07202,0.99683,-13.0005,-0.7935,-3.3569,0.050346,0.034351,0.019026
37.580,22645,471171,-0.03247,-0.10449,0.90381,3.418,-6.5918,4.5166,0.012797,0.024771,0.093143
37.600,22646,471191,-0.03833,-0.14136,0.96875,21.8506,-54.3213,15.7471,0.036588,0.030023,0.064051
37.620,22647,471211,0.02026,-0.0459,0.92749,88.0127,-73.7305,25.2686,0.003882,0.018405,0.071127
37.640,22648,471231,0.05762,0.10254,1.10669,48.4009,-63.1714,10.7422,-0.011518,0.005106,0.175257
37.661,22649,471251,0.04175,-0.02002,1.04858,26.6724,-50.415,3.6621,0.021797,0.012524,0.051211
37.680,22650,471271,0.06616,0.0105,1.06006,26.7944,-38.6353,9.6436,0.010843,0.011777,0.068181
37.710,22651,471301,0.16406,0.00391,1.40186,72.0215,-6.3477,9.4604,-0.083555,-0.040223,0.405757
37.730,22652,471321,0.1123,-0.04346,0.90601,-3.6621,5.0049,2.6855,-0.033399,-0.037190,0.111108
37.750,22653,471341,0.10254,0.17383,0.98975,11.7188,2.9907,-8.5449,-0.023932,-0.031298,0.144292
37.770,22654,471361,0.12378,-0.04541,0.98267,8.2397,4.2114,-21.4233,-0.045349,-0.037543,0.077587
37.791,22655,471381,0.07788,0.06274,0.9834,15.1367,3.7842,-19.104,-0.000864,-0.021241,0.028118
37.810,22656,471401,0.10986,0.01172,0.97021,8.7891,10.2539,-12.5122,-0.035395,-0.027532,0.038869
37.831,22657,471421,0.08862,0.01318,0.8689,-16.4185,37.7197,3.9062,-0.027111,-0.027345,0.130390
37.850,22658,471441,0.00195,-0.04956,1.00391,-70.8618,19.4702,6.4087,0.051161,0.007547,0.057233
37.870,22659,471461,-0.00854,-0.07202,0.93018,-0.3052,6.2866,-1.8921,0.057711,0.029842,0.103075
37.890,22660,471481,0.06274,-0.01221,1,-0.061,9.3384,-0.8545,-0.016306,0.009332,0.016646
37.911,22661,471501,0.06006,0.00537,0.99634,-0.5493,16.2354,-6.7139,-0.018771,-0.003158,0.002921
37.930,22662,471521,0.11475,0.03564,0.98633,0.1221,22.522,9.4604,-0.078955,-0.036846,0.032982
37.960,22663,471551,0.03394,-0.0061,1.0022,0.1221,24.0479,25.2686,-0.010581,-0.022519,0.010813
37.980,22664,471571,0.10059,0.07007,0.9043,-79.7119,117.3706,18.0664,-0.118133,-0.065014,0.133426
38.000,22665,471591,-0.20752,0.00708,1.14526,-80.8716,-33.6304,-3.3569,0.201860,0.053597,0.157869
38.020,22666,471611,0.00122,0.00537,1.0061,34.668,16.2354,4.5776,-0.012298,0.024310,0.043529
38.040,22667,471631,0.0127,-0.02539,0.99316,13.2446,6.5308,0.4883,-0.025236,0.002290,0.009499
38.061,22668,471651,0.00269,-0.00439,1.0022,-0.8545,0.1831,-0.4883,-0.014770,-0.005292,0.027693
38.080,22669,471671,0.00171,-0.00439,1.00317,0.3662,0.4272,-0.3052,-0.013376,-0.008885,0.026985
38.100,22670,471691,0.00098,-0.00342,1.00195,-0.1221,0.3662,-0.4272,-0.012267,-0.010388,0.026980
38.120,22671,471711,0.00098,-0.00269,1.00195,-0.1831,0.1831,-0.3662,-0.011899,-0.011060,0.026880
38.140,22672,471731,0.00171,-0.00269,1.0022,-0.1831,0.3052,-0.3662,-0.012251,-0.011589,0.026102
38.161,22673,471751,0.00122,-0.00464,1.00024,-0.061,0.4272,-0.4272,-0.011408,-0.011509,0.023305
38.180,22674,471771,0.00024,-0.00342,1.0022,-0.2441,0.1831,-0.3052,-0.010115,-0.010889,0.023924
38.210,22675,471801,0.00122,-0.00293,1.00269,-0.1221,0.3052,-0.3662,-0.010596,-0.010729,0.023381
38.230,22676,471821,0.00024,-0.00269,1.00317,-0.2441,0.3052,-0.2441,-0.009328,-0.010106,0.022989
38.250,22677,471841,0.00269,-0.00293,1.0022,-0.1221,0.3052,-0.3052,-0.011425,-0.010692,0.021949
38.270,22678,471861,0.00024,-0.00269,1.00391,-0.1221,0.3052,-0.4272,-0.008706,-0.009809,0.021795
38.290,22679,471881,-0.00073,-0.00244,1.00171,-0.2441,0.2441,-0.4883,-0.007504,-0.008785,0.021078
38.310,22680,471901,0.0022,-0.00317,1.00317,0,0.2441,-0.2441,-0.010121,-0.009378,0.019946
38.331,22681,471921,0.00049,-0.00342,1.00171,-0.1831,0.3052,-0.3662,-0.008159,-0.008836,0.018916
38.350,22682,471941,0,-0.00342,1.00317,0.1221,0.3052,-0.3052,-0.007439,-0.008215,0.018567
38.370,22683,471961,0.00049,-0.0022,0.99829,0.1221,0.2441,-0.3052,-0.007691,-0.007982,0.018940
38.390,22684,471981,0.00269,-0.00269,1.00415,-0.061,0.2441,-0.3662,-0.009594,-0.008699,0.018372
38.411,22685,472001,0.00098,-0.00244,1.00269,-0.061,0.6104,-0.3662,-0.007648,-0.008232,0.017788
38.430,22686,472021,-0.00073,-0.00244,1.00122,-0.4883,0.3052,-0.4272,-0.005760,-0.007133,0.017082
38.460,22687,472051,0.0022,-0.00244,1.00391,-0.1221,0.4272,-0.3052,-0.008299,-0.007769,0.016766
38.480,22688,472071,0.00415,-0.00195,1.00317,-0.1221,0.2441,-0.3052,-0.009942,-0.008735,0.016585
38.500,22689,472091,0,-0.00146,1.00317,-0.3052,0.3662,-0.3052,-0.005618,-0.007350,0.016572
`,L5=Object.freeze([{level:"light",start:22.8,end:24.5,oldPower:19},{level:"medium",start:29.5,end:31.8,oldPower:62},{level:"strong",start:34,end:36,oldPower:99}]);function I5(s,t=oi,e="normal"){const n=s.trim().split(/\r?\n/),i=n.shift().split(","),r=n.map(o=>Object.fromEntries(o.split(",").map((a,l)=>[i[l],Number(a)])));return L5.map(o=>{const a=new c0(t,e),l=[],c=[];for(const h of r){if(h.elapsed_s<o.start||h.elapsed_s>o.end)continue;const u={timestamp_ms:h.sensor_timestamp_ms,axial_g:h.gravity_compensated_forward_g,lateral_g:h.lateral_g,gyro_dps:Math.hypot(h.gx_dps,h.gy_dps,h.gz_dps)},d=a.update(u);d&&c.push(d),l.push({ms:u.timestamp_ms,raw:u.axial_g,filtered:a.phase==="FIRED"&&!d?null:a.filtered,fired:!!d})}return{...o,trace:l,events:c,samples:l.length,decision:a.lastDecision}})}function r0(s){try{return JSON.parse(localStorage.getItem("motion-pool."+s))}catch{return null}}function po(s,t){try{localStorage.setItem("motion-pool."+s,JSON.stringify(t))}catch{}}const jt=s=>document.getElementById(s);function D5(s,t){var d,p;const e=s.getContext("2d"),n=s.width,i=s.height,r=56,o=n-24;e.clearRect(0,0,n,i);const a=Math.max(.25,...t.map(g=>Math.max(Math.abs(g.raw),Math.abs(g.filtered??0)))),l=((d=t[0])==null?void 0:d.ms)??0,c=Math.max(1,(((p=t.at(-1))==null?void 0:p.ms)??0)-l),h=g=>r+(g-l)/c*(o-r),u=g=>i*.46-g/a*i*.36;e.font="14px monospace",e.lineWidth=1;for(const g of[-1,0,1]){const _=g*a;e.fillStyle="#b6c3d4",e.fillText(_.toFixed(1),5,u(_)+4),e.strokeStyle="#394350",e.beginPath(),e.moveTo(r,u(_)),e.lineTo(o,u(_)),e.stroke()}if(e.fillText("g",8,i-12),e.fillText("0 s",r,i-9),!!t.length){e.fillText((c/1e3).toFixed(2)+" s",o-56,i-9);for(const[g,_,m]of[["raw","#9e9abf",1.8],["filtered","#61e0df",3]]){let f=!0;e.beginPath(),e.strokeStyle=_,e.lineWidth=m;for(const v of t){if(!Number.isFinite(v[g])){f=!0;continue}f?e.moveTo(h(v.ms),u(v[g])):e.lineTo(h(v.ms),u(v[g])),f=!1}e.stroke()}for(const g of t.filter(_=>_.fired))e.fillStyle="#ffae65",e.beginPath(),e.arc(h(g.ms),u(g.filtered??g.raw),5,0,Math.PI*2),e.fill()}}function N5(s){var t;return s?[s.power+"% power",s.peak_g.toFixed(2)+" g peak",s.impulse_gs.toFixed(3)+" g·s forward integral",Math.round(s.positive_seconds*1e3)+" ms forward",Math.round(s.axial_share*100)+"% axial",((t=s.completion)==null?void 0:t.replaceAll("_"," "))??""].join("   ·   "):"No accepted stroke"}class U5{constructor(t,e){this.game=t,this.protocol=e,this.selected=0,this.source=jt("lab-source"),this.lastDraw=0;const n=r0("profile-v3");n&&e.configureStroke(n.profile,n.sensitivity),jt("sensitivity").value=e.sensitivity,this.replay();const i=()=>this.refresh(!0);jt("open-lab").onclick=()=>{jt("stroke-lab").open=!0,jt("stroke-lab").scrollIntoView({block:"start"}),i()},jt("stroke-lab").ontoggle=i,this.source.onchange=i;for(const[o,a]of[...jt("examples").children].entries())a.onclick=()=>{this.selected=o,i()};const r=(o,a)=>e.configureStroke(o,a)?(po("profile-v3",{profile:o,sensitivity:a}),this.replay(),!0):!1;jt("sensitivity").onchange=o=>{r(e.strokeProfile,o.target.value),i()},jt("cal-start").onclick=()=>{e.startStrokeCalibration()&&(this.source.value="live"),i()},jt("cal-capture").onclick=()=>{e.strokeCalibration.capture(),i()},jt("cal-retry").onclick=()=>{e.strokeCalibration.retryLast(),i()},jt("cal-cancel").onclick=()=>{e.endStrokeCalibration("Calibration cancelled"),i()},jt("cal-apply").onclick=()=>{e.applyStrokeCalibration()&&(po("profile-v3",{profile:e.strokeProfile,sensitivity:e.sensitivity}),this.replay()),i()},jt("cal-default").onclick=()=>{r(oi,"normal"),i()}}replay(){this.examples=I5(P5,this.protocol.strokeProfile,this.protocol.sensitivity)}refresh(t=!1){var d;if(!jt("stroke-lab").open||!t&&performance.now()-this.lastDraw<150)return;this.lastDraw=performance.now();const e=this.protocol,n=e.strokeCalibration.status,i=e.strokeCalibration.active,r=this.game,o=this.source.value==="recorded",a=this.examples[this.selected],l=r.mode===Ht.HARDWARE&&r.connections.hardware&&r.canAim&&!r.locked&&e.motionAim.state==="tracking",c=r.locked||!!r.strikeAnimation||r.state==="BALLS_MOVING";jt("examples").hidden=!o,[...jt("examples").children].forEach((p,g)=>p.setAttribute("aria-pressed",String(g===this.selected))),jt("lab-note").textContent=o?"USB recording · Dec 9, 2026 · "+a.events.length+(a.events.length===1?" stroke detected.":" strokes detected.")+" Offline replay.":e.strokeTrace.length?i?n.reason:((d=e.strokeStatus)==null?void 0:d.reason)??"":"Waiting for calibrated StickS3 telemetry.";const h=o?a.events[0]:i?Object.values(n.trials).flat().at(-1):e.lastStroke;jt("lab-metrics").textContent=N5(h),D5(jt("stroke-chart"),o?a.trace:e.strokeTrace),jt("profile-name").textContent=e.strokeProfile.source==="personal"?"Personal":"Default",jt("sensitivity").disabled=c||i,jt("sensitivity").value=e.sensitivity,jt("cal-progress").textContent=i?"Baseline "+Math.round(n.progress*100)+"%  ·  "+wi.map(p=>p+" "+n.trials[p].length+"/"+io).join("  ·  "):"Three short strokes at each level: light, medium and strong.";const u=n.level;jt("cal-instructions").textContent=i?(u&&["ready","capturing"].includes(n.phase)?u+" · ":"")+n.reason+(n.warning?" · "+n.warning:""):l?n.reason:"Connect StickS3, select StickS3 control, calibrate aim and keep aim unlocked to record a profile.",jt("cal-start").hidden=i,jt("cal-start").disabled=!l,jt("cal-capture").hidden=n.phase!=="ready",jt("cal-retry").hidden=!(["ready","complete","review"].includes(n.phase)&&n.total),jt("cal-apply").hidden=n.phase!=="complete",jt("cal-apply").disabled=!cs(n.profile),jt("cal-cancel").hidden=n.phase==="idle",jt("cal-default").disabled=c||i}}const Kt=s=>document.getElementById(s),F5=["","#e4b73d","#3871c2","#c44742","#8a62a7","#d98843","#329471","#a93c53","#131c22"],O5={AIMING:"AIMING",READY:"READY",BACKSWING:"BACKSWING",STRIKING:"STRIKING",BALLS_MOVING:"BALLS MOVING",FINISHED:"FINISHED",FAULT:"CONTROLLER OFFLINE"},B5=[["ax","AX (g)"],["ay","AY (g)"],["az","AZ (g)"],["gx","GX (°/s)"],["gy","GY (°/s)"],["gz","GZ (°/s)"],["tof_mm","ToF (mm)"],["hz","Receive rate (Hz)"],["sensor_timestamp_ms","Source timestamp (ms)"],["received_at_ms","PC receipt time"],["angle_deg","Motion angle (°)"],["power","Motion power (%)"],["esp_now_connected","ESP-NOW"],["button_presses","Button presses"],["button_feedback","Button feedback"],["shot_id","Last shot ID"]];class k5{constructor(t,e,n,i,r){Object.assign(this,{game:t,scene:e,sound:n,protocol:i,simulator:r}),this.bridgeOnline=!1,this.simOnline=!1,this.feedbackTimer=null,this.ids={};for(const l of["mode","power","pullback","strike","aim-left","aim-right","lock-aim","score","remaining","shots","game-state","angle","power-value","pullback-value","progress-bar","hardware-status","bridge-dot","bridge-label","mode-detail","lock-indicator","finished","finish-copy","aim-assist","mouse-aim","view-hint","sim-panel","sim-connect","sim-angle","sim-power","sim-result","debug","mute","motion-calibration","motion-calibrate","motion-calibration-status","stroke-status"])this.ids[l]=Kt(l);this.miniBalls=[];for(let l=1;l<=15;l++){const c=document.createElement("div");c.className="mini-ball",c.title=`Ball ${l}`;const h=F5[l>=9?l-8:l];c.style.background=l>=9?`linear-gradient(#eee7d7 0 26%,${h} 26% 74%,#eee7d7 74%)`:h;const u=document.createElement("span");u.textContent=l,c.append(u),Kt("ball-rack").append(c),this.miniBalls.push(c)}this.telemetryCells={};for(const[l,c]of B5){const h=document.createElement("div"),u=document.createElement("dt"),d=document.createElement("dd");u.textContent=c,d.textContent="N/A",h.append(u,d),Kt("telemetry").append(h),this.telemetryCells[l]=d}const o=()=>t.mode===Ht.KEYBOARD,a=l=>{n.activate(),o()&&l(),this.refresh()};this.ids.power.addEventListener("input",()=>a(()=>t.setShotPower(Number(this.ids.power.value)))),this.ids.pullback.addEventListener("input",()=>a(()=>t.setPullback(Number(this.ids.pullback.value)))),this.ids["aim-left"].onclick=()=>a(()=>t.setAimAngle(t.angle-5)),this.ids["aim-right"].onclick=()=>a(()=>t.setAimAngle(t.angle+5)),this.ids["lock-aim"].onclick=()=>{[Ht.KEYBOARD,Ht.HARDWARE].includes(t.mode)&&(n.activate(),t.mode===Ht.HARDWARE?i.buttonFeedback=i.toggleHardwareLock().reason:t.locked?t.unlockAim():t.lockAim()),this.refresh()},this.ids["motion-calibrate"].onclick=()=>{i.startMotionCalibration(),this.refresh()},Kt("game-type").onchange=()=>{t.setGameType(Kt("game-type").value)&&(i.resetMotionAim(),e.balls.reset(),this.notice("New rack")),this.refresh()};for(let l=0;l<2;l++){const c=Kt(`player-name-${l}`);c.oninput=()=>t.setPlayerName(l,c.value),c.onchange=()=>{t.setPlayerName(l,c.value),this.refresh()}}this.theme=r0("theme")==="cyberpunk"?"cyberpunk":"classic",Kt("visual-effects").checked=r0("effects")??!window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.applyTheme=l=>{this.theme=l==="cyberpunk"?"cyberpunk":"classic",document.documentElement.dataset.theme=this.theme,e.setTheme(this.theme,Kt("visual-effects").checked);for(const c of document.querySelectorAll("button[data-theme]"))c.setAttribute("aria-pressed",String(c.dataset.theme===this.theme))};for(const l of document.querySelectorAll("button[data-theme]"))l.onclick=()=>{this.applyTheme(l.dataset.theme),po("theme",this.theme)};Kt("visual-effects").onchange=()=>{this.applyTheme(this.theme),po("effects",Kt("visual-effects").checked)},this.applyTheme(this.theme),this.ids.strike.onclick=()=>a(()=>{t.strike()||this.notice("Wait until the table is ready",!0)}),this.ids.mode.onchange=()=>{i.resetMotionAim(),t.setControlMode(this.ids.mode.value),t.mode!==Ht.KEYBOARD&&(this.ids.debug.open=!0),this.refresh()};for(const l of document.querySelectorAll("[data-camera]"))l.onclick=()=>e.rig.setMode(l.dataset.camera);Kt("reset").onclick=()=>this.reset(),Kt("play-again").onclick=()=>this.reset(),this.ids.mute.onclick=()=>{n.setEnabled(!n.enabled),this.ids.mute.innerHTML=n.enabled?"♪ <span>Sound on</span>":"× <span>Muted</span>",this.ids.mute.setAttribute("aria-label",n.enabled?"Mute sound":"Enable sound")},this.ids["sim-connect"].onclick=()=>this.simOnline?r.disconnect():r.connect(),Kt("sim-aim").onclick=()=>{const l=r.aim(Number(this.ids["sim-angle"].value),Number(this.ids["sim-power"].value),80);this.ids["sim-result"].textContent=l?"Aim message sent":"Connect simulator first"},Kt("sim-strike").onclick=()=>{n.activate();const l=r.strike(Number(this.ids["sim-angle"].value),Number(this.ids["sim-power"].value));this.ids["sim-result"].textContent=l?"Strike message sent":"Connect simulator first"},this.lab=new U5(t,i),this.refresh()}get aimGuideEnabled(){return this.ids["aim-assist"].checked}get mouseAimEnabled(){return this.ids["mouse-aim"].checked}reset(){this.protocol.resetMotionAim(),this.game.resetGame(),this.scene.balls.reset(),this.notice("New rack"),this.refresh()}notice(t,e=!1){const n=Kt("feedback");n.textContent=t,n.classList.toggle("warn",e),n.classList.add("active"),clearTimeout(this.feedbackTimer),this.feedbackTimer=setTimeout(()=>n.classList.remove("active"),1700)}event(t){t.type==="pocket"&&this.notice(t.number===0?"Scratch · cue ball pocketed":`Ball ${t.number} pocketed`,t.number===0),t.type==="respot"&&this.notice(t.number===8?"8-ball re-spotted":"Cue ball re-spotted",!0),t.type==="turn_complete"&&t.winner===null&&this.notice(t.keepTurn?t.message:`${this.game.match.players[t.active].name} · at the table`,!!t.foul),t.type==="finished"&&this.notice(this.game.gameType===bn.VERSUS?"Match complete":"Table cleared")}setBridgeStatus(t){this.bridgeOnline=t}setSimulationStatus(t){this.simOnline=t}refresh(){var d,p,g,_;const t=this.game,e=t.getGameState(),n=this.ids,i=e.mode===Ht.KEYBOARD,r=t.canAim&&i;(d=this.lab)==null||d.refresh(),n["game-state"].textContent=O5[e.state];const o=e.game_type===bn.VERSUS,a=e.match;if(Kt("game-type").value=e.game_type,Kt("game-type").disabled=!!t.strikeAnimation||t.state===te.BALLS_MOVING||this.protocol.strokeCalibration.active,Kt("header-mode").textContent=o?"TWO PLAYERS / 8-BALL":"SINGLE PLAYER / PRACTICE",Kt("session-title").textContent=o?"Local 8-ball":"Practice table",Kt("session-tip").textContent=o?"Share one controller. Turns change after all balls stop.":"Practice at your own pace. Switch modes to start a new rack.",Kt("versus-panel").classList.toggle("hidden",!o),a){Kt("turn-label").textContent=`TURN ${String(a.turn).padStart(2,"0")}`,Kt("break-label").textContent=a.winner!==null?"MATCH COMPLETE":a.breakPending?"BREAK SHOT":a.players[0].group?"GROUPS SET":"OPEN TABLE";for(let m=0;m<2;m++){const f=a.players[m],v=a.active===m&&a.winner===null,y=Kt(`player-card-${m}`);y.classList.toggle("current",v),y.classList.toggle("winner",a.winner===m),y.dataset.group=f.group??"open",Kt(`player-active-${m}`).textContent=a.winner===m?"WINNER":v?"AT TABLE":"WAITING";const x=Kt(`player-name-${m}`);document.activeElement!==x&&(x.value=f.name),Kt(`player-group-${m}`).textContent=f.onEight?"ON THE 8":f.group??"Open table",Kt(`player-count-${m}`).textContent=f.cleared===null?"— / 7":`${f.cleared} / 7`,Kt(`player-stats-${m}`).textContent=`${f.shots} shots · ${f.fouls} fouls`}Kt("match-feedback").textContent=a.shotPlayer!==null?`${a.players[a.shotPlayer].name} · settling shot`:a.last?`${a.last.message}${a.winner===null?` · ${a.players[a.active].name}`:""}`:`${a.players[a.active].name} breaks · table open`,Kt("match-feedback").classList.toggle("foul",!!((p=a.last)!=null&&p.foul))}n.angle.textContent=`${e.angle_deg.toFixed(2)}°`,n["power-value"].textContent=`${Math.round(e.power)}%`,n.power.value=e.power,n.power.style.background=`linear-gradient(to right,var(--accent) 0 ${e.power}%,var(--track,#33443b) ${e.power}% 100%)`,n.pullback.value=e.pullback_mm,n["pullback-value"].textContent=`${Math.round(e.pullback_mm)} mm`,n["lock-indicator"].textContent=e.locked?"LOCKED":"UNLOCKED",n["lock-aim"].textContent=e.locked?"Unlock aim":"Lock aim",n["aim-left"].disabled=n["aim-right"].disabled=!r||e.locked,n["lock-aim"].disabled=this.protocol.strokeCalibration.active||!(r||e.mode===Ht.HARDWARE&&e.connected&&t.canAim&&(e.locked||this.protocol.motionAim.state==="tracking")),n.power.disabled=n.pullback.disabled=!r,n.strike.disabled=!r||e.power<=0,n.score.textContent=String(e.score).padStart(2,"0"),n.remaining.textContent=String(e.remaining_balls).padStart(2,"0"),n.shots.textContent=String(e.shots).padStart(2,"0"),n["progress-bar"].style.width=`${e.score/15*100}%`;for(let m=1;m<=15;m++){const f=t.physics.balls.find(v=>v.number===m);this.miniBalls[m-1].classList.toggle("pocketed",f.pocketed)}const l=this.protocol.motionAim.status;n["motion-calibration"].classList.toggle("hidden",e.mode!==Ht.HARDWARE),Kt("button-status").textContent="Blue button · "+this.protocol.buttonFeedback,n["motion-calibrate"].disabled=this.protocol.strokeCalibration.active||!e.connected||!t.canAim||e.locked||l.state==="calibrating",n["motion-calibrate"].textContent=l.state==="tracking"?"Recalibrate aim":"Calibrate aim",n["stroke-status"].textContent=((g=this.protocol.strokeStatus)==null?void 0:g.reason)??"",document.querySelector('label[for="pullback"]').textContent=e.mode===Ht.HARDWARE?"Virtual pullback":"Pullback",n["motion-calibration-status"].textContent=l.state==="calibrating"?`${l.reason} · ${Math.round(l.progress*100)}%`:l.state==="tracking"?`${l.reason} · A/D trim ${this.protocol.hardwareTrim.toFixed(2)}°`:l.reason,n.mode.value=e.mode,n["mode-detail"].textContent=i?"Manual input · No hardware needed":e.mode===Ht.SIMULATION?e.simulation_connected?"Simulated controller connected":"Connect simulator in diagnostics":e.connected?"Hardware bridge connected":"Waiting for hardware controller",n["hardware-status"].innerHTML=`<span class="dot"></span> ${e.connected?"Hardware connected":"Hardware offline"}`,n["hardware-status"].classList.toggle("online",e.connected),n["bridge-dot"].classList.toggle("online",this.bridgeOnline),n["bridge-label"].textContent=this.bridgeOnline?"Local WebSocket bridge online · Hardware telemetry requires a controller.":"Local WebSocket bridge offline · Manual play remains available.",n["sim-panel"].classList.toggle("hidden",e.mode!==Ht.SIMULATION),n["sim-connect"].textContent=this.simOnline?"Disconnect simulator":"Connect simulator",n.finished.classList.toggle("hidden",e.state!==te.FINISHED),Kt("finish-title").textContent=o&&a.winner!==null?`${a.players[a.winner].name} wins.`:"Table cleared.",n["finish-copy"].textContent=o&&a.winner!==null?`${((_=a.last)==null?void 0:_.message)??"Match complete"} · ${e.shots} total shots`:`All 15 target balls pocketed in ${e.shots} shots.`;for(const m of document.querySelectorAll("[data-camera]"))m.classList.toggle("active",m.dataset.camera===this.scene.rig.mode);n["view-hint"].textContent=this.scene.rig.mode==="orbit"?"Drag to orbit · Scroll to zoom · Right drag to pan":this.mouseAimEnabled?"Drag to aim · Scroll to zoom":"Drag to enter free view · Scroll to zoom";const c=e.mode===Ht.SIMULATION?"simulation":"hardware",h=t.connections[c],u=h?this.protocol.telemetry[c]??{}:{};for(const[m,f]of Object.entries(this.telemetryCells)){const v=m==="shot_id"?e.mode===Ht.KEYBOARD||!h?null:e.shot_id:u[m];f.textContent=v==null?"N/A":m==="received_at_ms"?new Date(v).toISOString().slice(11,23)+" UTC":typeof v=="boolean"?v?"Connected":"Offline":typeof v=="number"?m==="shot_id"?String(v):v.toFixed(2):String(v)}e.mode===Ht.SIMULATION&&this.protocol.lastResult&&(n["sim-result"].textContent=this.protocol.lastResult.reason.replaceAll("_"," "))}}class z5{constructor(){this.enabled=!0,this.ctx=null,this.previous=new Map}activate(){if(this.enabled)try{this.ctx??(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}setEnabled(t){this.enabled=t,t&&this.activate()}play(t){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;const e=t.type;if(!["strike","collision","rail","pocket","finished"].includes(e))return;const n=this.ctx.currentTime;if(n-(this.previous.get(e)??-10)<.035)return;this.previous.set(e,n);const i={strike:.23,collision:.12,rail:.085,pocket:.16,finished:.11},r=Math.min(1,.25+(t.speed??1)/3),o=this.ctx.createGain();o.connect(this.ctx.destination),o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(i[e]*r,n+.006);const a=e==="finished"?.48:e==="pocket"?.2:.07;o.gain.exponentialRampToValueAtTime(.001,n+a);const l=this.ctx.createOscillator();l.type=e==="collision"?"triangle":"sine";const c={strike:145,collision:620,rail:190,pocket:95,finished:392}[e];l.frequency.setValueAtTime(c,n),l.frequency.exponentialRampToValueAtTime(e==="finished"?784:c*.42,n+a),l.connect(o),l.start(n),l.stop(n+a+.02)}}const P0=new z5;let Ue=null,An=null;const De=new R1(s=>{P0.play(s),Ue==null||Ue.event(s),An&&An.event(s,De)}),un=new W1(De),L0=new X1(un,s=>Ue==null?void 0:Ue.setBridgeStatus(s)),H5=new q1(L0,s=>Ue==null?void 0:Ue.setSimulationStatus(s));try{An=new w5(document.getElementById("viewport"))}catch(s){throw L0.stop(),document.getElementById("viewport").innerHTML='<div style="padding:40px;color:#e1eddf"><h2>WebGL 2 is unavailable</h2><p>Open Motion Pool in a browser with hardware acceleration enabled.</p></div>',console.error("Unable to initialize Motion Pool",s),s}Ue=new k5(De,An,P0,un,H5);const G5=new R5(De,An,P0,()=>Ue.mouseAimEnabled,()=>Ue.reset(),s=>un.fineAim(s));window.motionPool=Object.freeze({setAimAngle:s=>De.setAimAngle(s),setShotPower:s=>De.setShotPower(s),setPullback:s=>De.setPullback(s),lockAim:()=>De.lockAim(),unlockAim:()=>De.unlockAim(),strike:s=>De.strike(s),resetGame:()=>Ue.reset(),getGameState:()=>De.getGameState(),setConnectionStatus:s=>De.setConnectionStatus(s),setControlMode:s=>De.setControlMode(s),getDiagnostics:()=>({theme:An.theme,calibration:un.strokeCalibration.phase,button:un.buttonFeedback,camera:An.rig.mode,guideVisible:An.guide.group.visible,cueVisible:An.cue.group.visible,balls:De.physics.balls.map(s=>({number:s.number,pocketed:s.pocketed,x:s.body.position.x,y:s.body.position.y,z:s.body.position.z})),webSocketOnline:Ue.bridgeOnline,simulationOnline:Ue.simOnline,lastProtocolResult:un.lastResult,telemetry:structuredClone(un.telemetry),motionAim:un.motionAim.status,hardwareTrim:un.hardwareTrim,stroke:un.strokeStatus,lastStroke:un.lastStroke})});let Lc=performance.now(),Ic=0,Dc=0,Nc="";function zh(s){const t=Math.min((s-Lc)/1e3,.1);if(Lc=s,G5.update(t),De.update(t),An.render(De,t,Ue.aimGuideEnabled),s-Ic>70&&(Ue.refresh(),Ic=s),s-Dc>100){const e=JSON.stringify({type:"game_state",...De.getGameState()});e!==Nc&&(L0.send(JSON.parse(e)),Nc=e),Dc=s}requestAnimationFrame(zh)}requestAnimationFrame(zh);

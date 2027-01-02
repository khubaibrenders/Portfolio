import{n as C,t as w}from"./feed-DAMjeUEo.js";import{B,Co as X,Dr as i,Er as a,G as o,Gs as s,I as c,Is as l,Ls as u,Mt as d,Rs as f,V,Yr as m,Zi as h,Zr as g,et as _,jr as v,os as y,wo as b,xo as x}from"./three.core-DS1wKJnw.js";var S=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0.,1.);}`,e=`#version 300 es
precision highp float;precision highp int;uniform sampler2D s;uniform int lv,oy;out uvec4 o;uvec4 B;
void put(uint v,int at,int n){int w=at>>5,b=at&31;B[w]|=v<<b;if(b+n>32)B[w+1]|=v>>(32-b);}
`,t=`void main(){ivec2 at=ivec2(gl_FragCoord.xy)*4+ivec2(0,oy),mx=textureSize(s,lv)-1;vec3 c[16],m=vec3(0.);for(int i=0;i<16;i++){c[i]=texelFetch(s,min(at+ivec2(i&3,i>>2),mx),lv).rgb*255.;m+=c[i];}m/=16.;
 float xx=0.,xy=0.,xz=0.,yy=0.,yz=0.,zz=0.;for(int i=0;i<16;i++){vec3 d=c[i]-m;xx+=d.x*d.x;xy+=d.x*d.y;xz+=d.x*d.z;yy+=d.y*d.y;yz+=d.y*d.z;zz+=d.z*d.z;}
 vec3 a=vec3(xx,yy,zz)+.01;for(int k=0;k<5;k++){a=vec3(dot(vec3(xx,xy,xz),a),dot(vec3(xy,yy,yz),a),dot(vec3(xz,yz,zz),a));float l=max(max(abs(a.x),abs(a.y)),abs(a.z));a=l>1e-6?a/l:vec3(1.);}a=normalize(a);
 float lo=1e9,hi=-1e9;for(int i=0;i<16;i++){float t=dot(c[i]-m,a);lo=min(lo,t);hi=max(hi,t);}vec3 e0=m+a*lo,e1=m+a*hi;
 {float aa=0.,ab=0.,bb=0.;vec3 p=vec3(0.),q=vec3(0.);float L=max(hi-lo,1e-4);for(int i=0;i<16;i++){float t=floor(clamp((dot(c[i]-m,a)-lo)/L,0.,1.)*15.+.5)/15.,u=1.-t;aa+=u*u;ab+=u*t;bb+=t*t;p+=c[i]*u;q+=c[i]*t;}float D=aa*bb-ab*ab;if(D>1e-3){e0=clamp((p*bb-q*ab)/D,0.,255.);e1=clamp((q*aa-p*ab)/D,0.,255.);}}`,T=e+`vec4 q8(vec3 e){vec3 a=clamp(floor(e*.5+.5),0.,127.),b=clamp(floor((e-1.)*.5+.5),0.,127.);vec3 da=a*2.-e,db=b*2.+1.-e;return dot(da,da)<=dot(db,db)?vec4(a,0.):vec4(b,1.);}
`+t+`
 vec4 Q0=q8(clamp(e0,0.,255.)),Q1=q8(clamp(e1,0.,255.));vec3 f0=Q0.rgb*2.+Q0.a,f1=Q1.rgb*2.+Q1.a,d=f1-f0;float dd=max(dot(d,d),1e-4);uint ix[16];for(int i=0;i<16;i++)ix[i]=uint(clamp(floor(dot(c[i]-f0,d)/dd*15.+.5),0.,15.));
 if(ix[0]>7u){vec4 t=Q0;Q0=Q1;Q1=t;for(int i=0;i<16;i++)ix[i]=15u-ix[i];}
 B=uvec4(0u);put(64u,0,7);put(uint(Q0.r),7,7);put(uint(Q1.r),14,7);put(uint(Q0.g),21,7);put(uint(Q1.g),28,7);put(uint(Q0.b),35,7);put(uint(Q1.b),42,7);put(127u,49,7);put(127u,56,7);put(uint(Q0.a),63,1);put(uint(Q1.a),64,1);put(ix[0],65,3);for(int i=1;i<16;i++)put(ix[i],64+i*4,4);o=B;}`,E=e+t+`
 vec3 f0=floor(clamp(e0,0.,255.)+.5),f1=floor(clamp(e1,0.,255.)+.5);if(f1.r+f1.g+f1.b<f0.r+f0.g+f0.b){vec3 t=f0;f0=f1;f1=t;}vec3 d=f1-f0;float dd=max(dot(d,d),1e-4);
 B=uvec4(0u);put(0x53u,0,11);put(8u,13,4);put(uint(f0.r),17,8);put(uint(f1.r),25,8);put(uint(f0.g),33,8);put(uint(f1.g),41,8);put(uint(f0.b),49,8);put(uint(f1.b),57,8);
 for(int i=0;i<16;i++){uint x=uint(clamp(floor(dot(c[i]-f0,d)/dd*7.+.5),0.,7.));put(((x&1u)<<2)|(x&2u)|(x>>2),125-3*i,3);}o=B;}`,D=new URLSearchParams(location.search).get(`tex`),O=e=>D!==`astc`&&D!==`none`&&e.getExtension(`EXT_texture_compression_bptc`)?{fs:T,lin:36492,srgb:36493}:D!==`bc7`&&D!==`none`&&e.getExtension(`WEBGL_compressed_texture_astc`)?{fs:E,lin:37808,srgb:37840,astc:1}:null,k=new WeakMap,A=new WeakMap,j=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},M=e=>{let t=A.get(e);if(!t){let n=e.createProgram(),r=j(e,e.VERTEX_SHADER,S),i=j(e,e.FRAGMENT_SHADER,O(e).fs);e.attachShader(n,r),e.attachShader(n,i),e.linkProgram(n),A.set(e,t={p:n,f:i})}return t};async function N(e){let t=e.getContext(),n=t.getExtension(`KHR_parallel_shader_compile`);if(!O(t))return;let{p:r}=M(t);if(n)for(let e=0;e<250&&!t.isContextLost()&&!t.getProgramParameter(r,n.COMPLETION_STATUS_KHR);e++)await new Promise(e=>setTimeout(e,10))}var P=(e,t)=>{let n=new Uint8Array(4096),r=new Uint8Array(4096);for(let e=0;e<32;e++)for(let t=0;t<32;t++)n.set([t*8,e<16?40+e*6:200-t*3,t+e<30?220-t*4:30+e*4,255],(e*32+t)*4);for(;e.getError()&&!e.isContextLost(););e.bindBuffer(e.PIXEL_UNPACK_BUFFER,null),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.activeTexture(e.TEXTURE0);let i=t=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,t,32,32);for(let t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,t,e.NEAREST);return n},a=i(e.RGBA8);e.texSubImage2D(e.TEXTURE_2D,0,0,0,32,32,e.RGBA,e.UNSIGNED_BYTE,n);let o=i(t.lin),s=i(e.RGBA8);t.encode(a,e.TEXTURE_2D,o,32,32,1,t.lin);let c=e.createProgram(),l=e.createFramebuffer(),u=e.createVertexArray();e.attachShader(c,j(e,e.VERTEX_SHADER,S)),e.attachShader(c,j(e,e.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform highp sampler2D s;out vec4 o;void main(){o=texelFetch(s,ivec2(gl_FragCoord.xy),0);}`)),e.linkProgram(c),e.useProgram(c),e.bindVertexArray(u),e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0),e.viewport(0,0,32,32),e.bindTexture(e.TEXTURE_2D,o),e.drawArrays(e.TRIANGLES,0,3),e.readPixels(0,0,32,32,e.RGBA,e.UNSIGNED_BYTE,r);let d=0;for(let e=0;e<n.length;e++)d+=Math.abs(n[e]-r[e]);d/=3072;let f=e.getError();t.proof=d,e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null),e.deleteFramebuffer(l),e.deleteVertexArray(u),e.deleteProgram(c);for(let t of[a,o,s])e.deleteTexture(t);return!f&&d<8};function F(e){if(k.has(e))return k.get(e);let t=e.getContext(),n=null,r=O(t);if(r){let{p:i,f:a}=M(t);if(!t.getProgramParameter(i,t.LINK_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(a)||t.getProgramInfoLog(i));let o=t.getUniformLocation(i,`lv`),s=t.getUniformLocation(i,`oy`),c=t.createVertexArray(),l=t.createFramebuffer(),u=t.createBuffer(),d=null,f=0,V=0,m=(e,n)=>{e<=f&&n<=V||(f=Math.max(f,e),V=Math.max(V,n),d&&t.deleteTexture(d),d=t.createTexture(),t.bindTexture(t.TEXTURE_2D,d),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA32UI,f,V),t.bindBuffer(t.PIXEL_PACK_BUFFER,u),t.bufferData(t.PIXEL_PACK_BUFFER,f*V*16,t.STREAM_COPY),t.bindBuffer(t.PIXEL_PACK_BUFFER,null))};n={encode:(e,n,r,a,f,V,h,g=-1,_=0)=>{m(Math.ceil(a/4),Math.ceil(f/4));for(let e of[t.BLEND,t.DEPTH_TEST,t.SCISSOR_TEST,t.CULL_FACE,t.STENCIL_TEST])t.disable(e);t.colorMask(!0,!0,!0,!0),t.useProgram(i),t.uniform1i(s,_),t.bindVertexArray(c),t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,d,0),t.activeTexture(t.TEXTURE0);for(let i=0;i<V;i++){let s=Math.max(1,a>>i),c=Math.max(1,f>>i),l=Math.ceil(s/4),d=Math.ceil(c/4);t.viewport(0,0,l,d),t.uniform1i(o,i),t.bindTexture(t.TEXTURE_2D,e),t.drawArrays(t.TRIANGLES,0,3),t.bindBuffer(t.PIXEL_PACK_BUFFER,u),t.readPixels(0,0,l,d,t.RGBA_INTEGER,t.UNSIGNED_INT,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.bindBuffer(t.PIXEL_UNPACK_BUFFER,u),t.bindTexture(n,r),g<0?t.compressedTexSubImage2D(n,i,0,0,s,c,h,l*d*16,0):t.compressedTexSubImage3D(n,i,0,0,g,s,c,1,h,l*d*16,0),t.bindBuffer(t.PIXEL_UNPACK_BUFFER,null)}t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindVertexArray(null)},lin:r.lin,srgb:r.srgb,trim(){d&&t.deleteTexture(d),d=null,f=V=0,t.bindBuffer(t.PIXEL_PACK_BUFFER,u),t.bufferData(t.PIXEL_PACK_BUFFER,16,t.STREAM_COPY),t.bindBuffer(t.PIXEL_PACK_BUFFER,null)}},r.astc&&!P(t,n)&&(console.warn(`compressed pictures don't come out right here, they stay as they are`),n.trim(),n=null),t.activeTexture(t.TEXTURE0),e.state.reset()}return k.set(e,n),n}var I=new Map;async function L(e,t){let n=t?.image,r=n?.width,i=n?.height;if(!F(e)||!(n instanceof ImageBitmap)||t.flipY||r*i<2e6||t.userData.bc)return w(r*i*4/1e6||1,()=>R(e,t));let a=e.getContext(),o=!(r%4)&&!(i%4),s=t.minFilter!==1006&&t.minFilter!==1003,c=o&&s?Math.floor(Math.log2(Math.max(r,i)))+1:1,l=Math.max(16,Math.floor(11e5/r)),u=null;for(let t=0;t<i;t+=l){let o=Math.min(l,i-t);await w(r*o*4/1e6,()=>{a.activeTexture(a.TEXTURE0),u?a.bindTexture(a.TEXTURE_2D,u):(u=a.createTexture(),a.bindTexture(a.TEXTURE_2D,u),a.texStorage2D(a.TEXTURE_2D,c,a.RGBA8,r,i)),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,t),a.texSubImage2D(a.TEXTURE_2D,0,0,t,r,o,a.RGBA,a.UNSIGNED_BYTE,n),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),e.state.reset()})}return w(4,()=>R(e,t,u))}function R(e,t,n){let r=t?.image,i=r?.width,a=r?.height,o=F(e);if(!o||!i||i*a<16384||t.userData.bc)return 0;let s=e.getContext(),c=e.properties.get(t);if(c.__webglTexture)return 0;let l=Math.round(i/4)*4,u=Math.round(a/4)*4,d=t.minFilter!==1006&&t.minFilter!==1003,f=d?Math.floor(Math.log2(Math.max(l,u)))+1:1,V=t.colorSpace===x,m=[t.source.uuid,V,t.wrapS,t.wrapT,f].join(),h=I.get(m);if(!h){let c=(e,t,n,r)=>{let i=s.createTexture();return s.bindTexture(s.TEXTURE_2D,i),s.texStorage2D(s.TEXTURE_2D,e,t,n,r),i};s.activeTexture(s.TEXTURE0),s.bindBuffer(s.PIXEL_UNPACK_BUFFER,null),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY&&!(typeof ImageBitmap<`u`&&r instanceof ImageBitmap)),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.NONE),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ROW_LENGTH,0);let g=l===i&&u===a,_=n||c(g?f:1,s.RGBA8,i,a);if(n||s.texSubImage2D(s.TEXTURE_2D,0,0,0,i,a,s.RGBA,s.UNSIGNED_BYTE,r),!g){let e=s.createFramebuffer(),t=s.createFramebuffer(),n=c(f,s.RGBA8,l,u);s.bindFramebuffer(s.READ_FRAMEBUFFER,e),s.framebufferTexture2D(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_,0),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,t),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,n,0),s.disable(s.SCISSOR_TEST),s.colorMask(!0,!0,!0,!0),s.blitFramebuffer(0,0,i,a,0,0,l,u,s.COLOR_BUFFER_BIT,s.LINEAR),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(e),s.deleteFramebuffer(t),s.deleteTexture(_),_=n}s.bindTexture(s.TEXTURE_2D,_),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,d?s.NEAREST_MIPMAP_NEAREST:s.NEAREST),d&&s.generateMipmap(s.TEXTURE_2D);let v=V?o.srgb:o.lin,y=c(f,v,l,u),b=e=>e===1e3?s.REPEAT:e===1002?s.MIRRORED_REPEAT:s.CLAMP_TO_EDGE,x=s.getExtension(`EXT_texture_filter_anisotropic`);for(let[e,n]of[[s.TEXTURE_WRAP_S,b(t.wrapS)],[s.TEXTURE_WRAP_T,b(t.wrapT)],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_MIN_FILTER,d?s.LINEAR_MIPMAP_LINEAR:s.LINEAR]])s.texParameteri(s.TEXTURE_2D,e,n);x&&d&&s.texParameteri(s.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.max(4,t.anisotropy)),o.encode(_,s.TEXTURE_2D,y,l,u,f,v),s.deleteTexture(_),h={dst:y,n:0},I.set(m,h),e.state.reset()}return h.n++,Object.assign(c,{__webglTexture:h.dst,__webglInit:!0,__version:t.version}),t.userData.bc=1,t.addEventListener(`dispose`,function n(){t.removeEventListener(`dispose`,n),e.properties.remove(t),--h.n||(s.deleteTexture(h.dst),I.delete(m))}),l*u*3*(d?1.33:1)}var z={uR3:{value:new u(1,1,1)},uL3:{value:new u(1,1,1)},uSp:{value:new u},uSc:{value:[0,1,2,3].map(()=>new u)},uOn:{value:1},uCv:{value:0},uGrid:{value:new f(-33,11,7,9.4)},uPit:{value:new u(4.5,14,25)},uHub:{value:new u(0,1.35,-.4)},uWall:{value:new f(-8,8,5,-.3)}},H=`
uniform vec3 uR3,uL3,uSp,uSc[4],uPit,uHub;uniform vec4 uGrid,uWall;uniform float uOn,uCv;varying vec3 vPw;
vec3 lUn(vec3 a){a*=a*a;return .5*a/max(1.-a,.004);}
#ifdef PAGE
uniform sampler2D pR,pL,pS;uniform float uLod;centroid varying vec2 vQ;
// thin black edges: their strip on the page is only a few points wide, so the small copies of the page would mix in the neighbours. They stay on the large copy
vec3 lPage(vec2 q){vec2 s=vec2(textureSize(pR,0)),a=dFdx(q)*s,b=dFdy(q)*s;float l=.5*log2(max(max(dot(a,a),dot(b,b)),1.));vec3 c=lUn(texture2D(pR,q).rgb)*uR3+lUn(texture2D(pL,q).rgb)*uL3;if(l>uLod)c=lUn(textureLod(pR,q,uLod).rgb)*uR3+lUn(textureLod(pL,q,uLod).rgb)*uL3;return c;}
#endif
#ifdef FIELD
uniform mediump sampler2DArray fR,fL;
// the point's line of sight, followed out to the ring of cameras: the four around that spot answer, smoothly
vec3 lField(vec2 u){vec3 w=normalize(cameraPosition-vPw),q=vPw-uHub;float b=dot(q,w),t=-b+sqrt(max(b*b-dot(q,q)+uGrid.w*uGrid.w,0.));vec3 s=(q+w*t)/uGrid.w;float n=uGrid.z,y=clamp((degrees(atan(s.x,s.z))-uGrid.x)/uGrid.y,0.,n-1.),p=degrees(asin(clamp(s.y,-1.,1.)));
 float iy=min(floor(y),n-2.),fy=y-iy,lo=step(uPit.y,p),fp=clamp(lo<.5?(p-uPit.x)/(uPit.y-uPit.x):(p-uPit.y)/(uPit.z-uPit.y),0.,1.),k=lo*n+iy;
 vec4 W=vec4((1.-fy)*(1.-fp),fy*(1.-fp),(1.-fy)*fp,fy*fp),K=vec4(k,k+1.,k+n,k+n+1.);vec3 o=vec3(0.);for(int i=0;i<4;i++)o+=W[i]*(lUn(texture(fR,vec3(u,K[i])).rgb)*uR3+lUn(texture(fL,vec3(u,K[i])).rgb)*uL3);return o;}
#endif
// extra light from the monitor in the evening: exact for a flat glowing rectangle (sum over its four edges)
float lScreen(vec3 P,vec3 N){vec3 a=normalize(uSc[0]-P),b=normalize(uSc[1]-P),c=normalize(uSc[2]-P),d=normalize(uSc[3]-P);vec3 F=normalize(cross(a,b)+1e-6)*acos(clamp(dot(a,b),-.999,.999))+normalize(cross(b,c)+1e-6)*acos(clamp(dot(b,c),-.999,.999))+normalize(cross(c,d)+1e-6)*acos(clamp(dot(c,d),-.999,.999))+normalize(cross(d,a)+1e-6)*acos(clamp(dot(d,a),-.999,.999));return max(0.,dot(F,N))*.159*step(uSc[0].z,P.z);}`,p=35866;async function n(e,t){t.plain||await N(e);let n=e.getContext(),r=await(await fetch(t.dir+`light.json`)).json(),a={bytes:0,texMB:0,bc7:!(t.plain||!F(e))},o={T:a,pages:{},fields:{},on:1,cov:0,busy:0},s=async(e,n)=>{let r=await fetch(t.dir+e+`.webp`);if(!r.ok)throw Error(e);let i=await r.blob();return a.bytes+=i.size,C(i,{},n)},c=(e,t)=>(e.image={width:t.width,height:t.height},e),l=(n,r)=>s(n+(r?`-s`:``),async n=>{let r=new y(n);return Object.assign(r,{flipY:!1,generateMipmaps:!0,minFilter:v,anisotropy:t.half?2:8,colorSpace:``}),r.needsUpdate=!0,a.bc7&&await L(e,r),r.userData.bc||await w(n.width*n.height*4/1e6,()=>e.initTexture(r)),a.texMB+=r.image.width*r.image.height*1.33*(a.bc7?1:4)/1e6,c(r,n)}),V=r.view;delete r.view,V&&(z.uGrid.value.fromArray(V.grid),z.uPit.value.fromArray(V.pit),z.uHub.value.fromArray(V.hub),z.uWall.value.fromArray(V.wall));let m=e=>({value:new u(...e)});o.laid={};for(let[e,t]of Object.entries(V?.laid||{}))o.laid[e]={...t.grid?{uGrid:{value:new f(...t.grid)},uPit:m(t.pit),uHub:m(t.hub)}:{},uDo:m(t.o),uDx:m(t.x),uDy:m(t.y),uDz:m(t.n)};await Promise.all(Object.entries(r).map(async([r,i])=>{let c=r.startsWith(`lf-`),[u,f]=await Promise.all([`room`,`lamp`].map(o=>c?((t,r)=>s(t,async t=>{let{w:i,h:o,n:s,cols:c}=r,l=a.bc7?F(e):null,u=null,f=null,V=()=>{u=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(p,u),n.texStorage3D(p,1,l?l.lin:n.RGBA8,i,o,s);for(let[e,t]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(p,e,t);f=l&&n.createTexture(),l&&(n.bindTexture(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,i,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST))};await Promise.all(Array.from({length:s},(r,a)=>w(i*o*4/1e6,()=>{u||V(),n.activeTexture(n.TEXTURE0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,a%c*i),n.pixelStorei(n.UNPACK_SKIP_ROWS,Math.floor(a/c)*o);let r=()=>{n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0)};l?(n.bindTexture(n.TEXTURE_2D,f),n.texSubImage2D(n.TEXTURE_2D,0,0,0,i,o,n.RGBA,n.UNSIGNED_BYTE,t),r(),l.encode(f,p,u,i,o,1,l.lin,a)):(n.bindTexture(p,u),n.texSubImage3D(p,0,0,0,a,i,o,1,n.RGBA,n.UNSIGNED_BYTE,t),r()),e.state.reset()}))),f&&n.deleteTexture(f),e.state.reset(),a.texMB+=i*o*s*(l?1:4)/1e6;let m=new d(null,1,1,1),h=e.properties.get(m);return h.__webglTexture=u,h.__webglInit=!0,m.version=0,m}))(`${r}-${o}`,i):l(`${r}-${o}`,t.half)));(c?o.fields:o.pages)[c?r.slice(3):r]={r:{value:u},l:{value:f},s:{value:null},...i.grain?{g:{value:await l(r+`-grain`)}}:{}},t.step?.()})),a.texMB=Math.round(a.texMB);let h=null;return o.seen=()=>h||=Promise.all(Object.entries(o.pages).map(async([t,n])=>{n.s.value=await s(t+`-seen`,async t=>{let n=new y(t);return Object.assign(n,{flipY:!1,generateMipmaps:!1,minFilter:i}),n.needsUpdate=!0,await w(t.width*t.height*4/1e6,()=>e.initTexture(n)),c(n,t)})})),o}var U=[`#f2b5a7`,`#e8cf8d`,`#a9b8e8`,`#b59ad0`,`#8fc7b5`,`#d99aa5`,`#f0a35e`,`#9fc58f`,`#8fb4d6`],W={uRad:{value:1e3},uCen:{value:new l(0,0)}},G={uLut:{value:null},uM:{value:new u(3,3,1)},uRes:{value:new l(1,1)},uEx:{value:1},uSway:{value:new u(0,0,1)}},K=`uniform vec2 uRes;uniform vec3 uM;uniform sampler2D uLut;uniform float uEx;uniform vec3 uSway;
vec3 lutAt(vec3 q,float b){return texture2D(uLut,vec2((b*33.+q.r*32.+.5)/1089.,1.-(q.g*32.+.5)/33.)).rgb;}
vec3 film(vec3 c){vec3 q=clamp((log2(max(c*uEx,vec3(1e-6)))+10.)/16.5,0.,1.);float b=q.b*32.,f=floor(b);return mix(lutAt(q,f),lutAt(q,min(f+1.,32.)),b-f);}
float modeNow(){vec2 q=gl_FragCoord.xy/uRes;float e=q.x*.8+(1.-q.y)*.2;return e<uM.z*1.02-.01?uM.y:uM.x;}
float seam(){vec2 q=gl_FragCoord.xy/uRes;float e=q.x*.8+(1.-q.y)*.2;return uM.z>=1.||uM.z<=0.?0.:smoothstep(.0035,.0,abs(e-(uM.z*1.02-.01)));}
vec3 sage(vec2 p){vec3 v=mix(vec3(.21,.32,.305),vec3(.38,.525,.46),smoothstep(-.7,1.1,p.y));return v*(1.-.14*dot(p*.5,p*.5));}vec3 clay(vec3 c,vec3 n,vec3 V,float sel){float d=dot(n,normalize(vec3(-.45,.7,.6)))*.5+.5;float f=pow(1.-max(dot(n,V),0.),2.5);vec3 o=c*(.30+.78*d*d)+pow(max(dot(n,normalize(vec3(-.3,.55,.8))),0.),28.)*.16;o=mix(o,vec3(.05,.09,.10),f*.45);return mix(o,vec3(1.,.36,.03),sel*(.10+.8*smoothstep(.25,.7,f)));}
vec3 sg(){return pow(sage(gl_FragCoord.xy/uRes*2.-1.),vec3(1./2.2));}`,q=0,J={},Y=e=>J[e]||=new _(U[q++%U.length]);function r(e,t,n={}){let r=e.name||``,i=/^ball/.test(t)||t===`watch`&&/^(Gold Case\.00[45]|Material\.001$)/.test(r),a=n.page,o=n.field,s={uSel:{value:0},uP:{value:Y(t)},uRest:{value:new m},uTone:{value:new u(.../vines|png-tran/.test(r)?[.62,.62,.8]:/flower/.test(r)?[1.3,1.28,1.65]:/leaves/.test(r)?[1.08,1.06,1.38]:[1,1,1])},uGn:{value:i?1:/^(stand|lamp)/.test(t)?+(new URLSearchParams(location.search).get(`gn`)??.5):0},uLod:{value:/^(monitor|lamp|lights|keyboard|stand|frames|watch)/.test(t)&&!/image|eather/i.test(r)?+!n.half:99},...a?{pR:a.r,pL:a.l,pS:a.s,...a.g?{pG:a.g}:{}}:{},...o?{fR:o.r,fL:o.l}:{},...n.laid&&o?n.laid:{},...n.lm?{tR:{value:n.lm[0]},tL:{value:n.lm[1]}}:{},...n.screen?{tA:{value:null},tB:{value:null},uX:{value:1},uF:{value:0}}:{}};return n.mine&&(Object.assign(s,{uLift:{value:n.mine.lift??0},uLev:{value:n.mine.lev??1}}),s.uGn.value=n.mine.gn??1),n.mine?.pinned&&(s.uFn=n.mine.pinned),s.uGone={value:0},e.userData.own=s,e.userData.args=[t,n],e.defines={...e.defines||{},...n.lm?{LMAP:1}:{},...n.mine?{MINE:1}:{},...n.mine?.carbon?{CARBON:1}:{},...n.mine?.skin?{SKIN:1}:{},...n.mine?.hush?{HUSH:1}:{},...n.mine?.pinned?{PINNED:1}:{},...n.screen?{SCREEN:1}:{},...n.glow?{GLOW:1}:{},...n.back?{BACKDROP:1}:{},...n.glass?{GLASS:1}:{},...n.dial?{DIAL:1}:{},...n.desk?{DESK:1}:{},...t===`island`?{LIVE:1}:{},...n.print?{PRINT:1}:{},...a?{PAGE:1}:{},...o?{FIELD:1}:{},...n.laid&&o?{LAID:1}:{}},n.dial&&(s.uD={value:n.dial}),e.onBeforeCompile=e=>{Object.assign(e.uniforms,G,z,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aC;attribute float aM;flat varying vec4 vC;flat varying float vM;
#ifndef LMAP
attribute vec4 _room,_lamp;varying vec4 vR,vL;
#endif
varying vec2 vU;uniform mat4 uRest;varying vec3 vPw;uniform vec4 uWall;
#if defined(PAGE)&&!defined(BACKDROP)&&!defined(DESK)
attribute vec2 uv1;centroid varying vec2 vQ;
#elif defined(PAGE)
centroid varying vec2 vQ;
#endif
#ifdef DIAL
uniform vec3 uD;varying vec3 vD;
#endif
#ifdef PINNED
attribute float aF;uniform vec3 uFn;
#endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
#ifdef PINNED
vec3 fw=(modelMatrix*vec4(transformed,1.)).xyz,fe=cameraPosition-fw;vec4 fp=projectionMatrix*(viewMatrix*vec4(fw+fe*(aF/max(dot(fe,uFn),.05)),1.));gl_Position.z=fp.z/fp.w*gl_Position.w; // drawn where it is, sorted by its layer (mine.js)
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vC=aC;vM=aM;
vPw=(uRest*vec4(transformed,1.)).xyz;
#ifdef BACKDROP
#ifdef PAGE
vQ=vec2((vPw.x-uWall.x)/(uWall.y-uWall.x),(uWall.z-vPw.y)/(uWall.z-uWall.w));
#endif
#elif defined(DESK)
#ifdef PAGE
vQ=vec2((vPw.x+4.784)/9.568,(vPw.z+2.806)/5.312*.95946);
#endif
#elif defined(PAGE)
vQ=uv1;
#endif
#ifndef LMAP
vR=_room;vL=_lamp;
#endif
#ifdef DIAL
vD=(modelViewMatrix*vec4(uD,1.)).xyz;
#endif
${n.uv?`vU=uv;`:`vU=vec2(0.);`}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
flat varying vec4 vC;flat varying float vM; // colour, roughness and metal of a piece inside a bigger mesh (bundle.js)
${K}${H}uniform float uGn,uGone;uniform vec3 uTone;
#ifdef MINE
uniform float uLift,uLev;
#endif
#ifdef CARBON
// two threads over, two under. Too small to see from afar: there it fades into its own average
float weave(vec2 p){p*=290.;vec2 i=floor(p),f=fract(p);bool a=mod(i.x+i.y,4.)<2.;float t=a?f.y:f.x,v=(a?.034:.013)*(.35+1.1*sin(3.14159*t)),w=max(fwidth(p.x),fwidth(p.y));return mix(v,.0225,smoothstep(.35,1.1,w));}
#endif
#if defined(PAGE)&&(defined(BACKDROP)||defined(DESK))
uniform sampler2D pG;
#endif
uniform float uSel;uniform vec3 uP;varying vec2 vU;
#ifdef LMAP
uniform sampler2D tR,tL;
#else
varying vec4 vR,vL;
#endif
#ifdef SCREEN
uniform sampler2D tA,tB;uniform float uX,uF;const float uGl=1.;
#endif
float gAO,gM;
#ifdef DIAL
varying vec3 vD;
#endif
#ifdef LAID
uniform vec3 uDo,uDx,uDy,uDz;
#endif`).replace(`#include <clipping_planes_fragment>`,`gM=modeNow();
 if(uGone>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<uGone)discard; // things that step aside dissolve
#ifdef HUSH
 if(gM<.5)discard;
#endif
#ifdef BACKDROP
if(gM<1.5)discard;
#endif`).replace(`#include <alphatest_fragment>`,`#ifdef USE_ALPHATEST
 // leaves: small copies of a mostly transparent picture average out below the cut-off, so lift the alpha with the distance
 {vec2 t=vMapUv*vec2(textureSize(map,0)),dx=dFdx(t),dy=dFdy(t);float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));diffuseColor.a*=1.+ml*.32;if(diffuseColor.a<alphaTest)discard;}
#endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
#ifdef SKIN
roughnessFactor=clamp(texture2D(map,vMapUv).a*2.-1.,.03,1.); // painted things (pipe/paint.py): the picture's fourth channel says how shiny a spot is
#endif
if(vC.w>1.5)roughnessFactor*=vC.w-2.;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
if(vC.w>1.5)metalnessFactor*=vM;`).replace(`#include <clearcoat_normal_fragment_begin>`,`#ifdef SKIN
#ifdef USE_CLEARCOAT
vec3 clearcoatNormal=normal;
#endif
#else
#include <clearcoat_normal_fragment_begin>
#endif`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#if defined(SKIN)&&defined(USE_CLEARCOAT)
material.clearcoat*=1.-smoothstep(.55,.8,roughnessFactor); // no varnish inside gaps and slots
#endif`).replace(`#include <map_fragment>`,`#include <map_fragment>
if(vC.w>1.5)diffuseColor.rgb*=vC.rgb;
#ifdef CARBON
 {vec3 n=abs(cross(dFdx(vPw),dFdy(vPw)));diffuseColor.rgb=vec3(1.,1.02,1.12)*weave(n.y>n.x&&n.y>n.z?vPw.xz:n.x>n.z?vPw.zy:vPw.xy);}
#endif`).replace(`#include <lights_fragment_maps>`,`
#ifdef LMAP
 vec3 a=texture2D(tR,vU).rgb,b=texture2D(tL,vU).rgb;gAO=1.;
#else
 vec3 a=vR.rgb,b=vL.rgb;gAO=vR.a;
#endif
 vec3 bk=a*a*a*4.*uR3+b*b*b*8.*uL3;float ev=dot(bk,vec3(.3,.6,.1));vec3 wn=inverseTransformDirection(geometryNormal,viewMatrix);
 if(gM<2.5)bk=vec3(.30,.31,.33)+vec3(.62,.6,.57)*pow(clamp(dot(wn,normalize(vec3(-.4,.75,.6)))*.5+.5,0.,1.),1.5)*mix(.55,1.,gAO);
 irradiance+=PI*bk;
#ifdef USE_ENVMAP
 // objects whose whole light comes from Cycles don't use the live reflection in the finished view: then it isn't worked out at all
#if defined(PAGE)&&!defined(MINE)&&!defined(LIVE)&&!defined(SCREEN)&&!defined(GLASS)&&!defined(GLOW)&&!defined(PRINT)
 if(uGn>0.||uM.x<2.5||uM.y<2.5||uOn<.5)
#endif
 {float so=clamp(pow(max(dot(geometryNormal,geometryViewDir),0.)+gAO,exp2(-16.*material.roughness-1.))-1.+gAO,0.,1.);
#ifdef DIAL
 // sunburst brushing: every line runs out from the middle, so the light smears around the centre
 vec3 ra=normalize(-vViewPosition-vD),tg=normalize(cross(geometryNormal,ra));for(int k=-4;k<=4;k++)radiance+=getIBLRadiance(geometryViewDir,normalize(geometryNormal+tg*float(k)*.2),.2)*so/9.;
#elif defined(DESK)
 // the desk mirrors the wall where the wall really is, softly
 {vec3 r=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);vec3 at=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xyz,pp=vec3(0.,.5,.6);if(r.z<-.02){float k=(-2.87-at.z)/r.z;r=normalize(at+r*max(k,.0)-pp);}vec3 vr=normalize((viewMatrix*vec4(r,0.)).xyz);radiance+=getIBLRadiance(vr,vr,max(.42,material.roughness))*mix(.3,.42,smoothstep(.2,.6,dot(bk,vec3(.33))));}
#else
 radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*so;
#endif
 #ifdef USE_CLEARCOAT
 clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness)*so;
 #endif
 }
#endif`).replace(`#include <opaque_fragment>`,`
 vec3 C=outgoingLight;
#ifdef BACKDROP
 if(gM<2.5)C*=mix(.03,1.,smoothstep(.715,.69,vU.y));
#endif
#ifdef GLOW
 C=diffuse*0.+emissive*(gM<2.5?vec3(1.2):7.*uL3);
#endif
#ifdef SCREEN
 vec3 pic=mix(texture2D(tA,vU).rgb,texture2D(tB,vU).rgb,uX);vec3 gr=outgoingLight*uGl;
#ifdef FIELD
 if(gM>2.5&&uOn>.5)gr=lField(vU);
#endif
 C=pic*1.5+gr;
#endif
 vec3 nn=normalize(normal);vec3 D;
#if !defined(SCREEN)&&!defined(GLASS)&&!defined(GLOW)
 if(gM>2.5&&uOn>.5){vec3 sp=outgoingLight-totalDiffuse-totalEmissiveRadiance;
#ifdef DESK
  // wood and grain from Cycles' own colour and light pictures, shine from the field of views
  vec2 dq=vec2((vPw.x+4.784)/9.568,(vPw.z+2.806)/5.312);C=totalDiffuse;
#ifdef PAGE
  {vec2 dx=dFdx(dq)*vec2(1.,.95946),dy=dFdy(dq)*vec2(1.,.95946);bool tp=vPw.y>-.012;vec2 g=tp?vec2(dq.x,min(dq.y,.9995)*.95946):vec2(dq.x,.9601+clamp(-vPw.y/.2216,0.,1.)*.0395);C=lUn(textureGrad(pR,g,dx,dy).rgb)*uR3+lUn(textureGrad(pL,g,dx,dy).rgb)*uL3;}
#endif
#ifdef PAGE
  if(vPw.y>-.012)C+=lField(dq)*textureGrad(pG,vec2(dq.x,min(dq.y,.9995)*.95946),dFdx(dq)*vec2(1.,.95946),dFdy(dq)*vec2(1.,.95946)).r*2.;
#else
  if(vPw.y>-.012)C+=lField(dq);
#endif
#elif defined(BACKDROP)
#ifdef PAGE
  vec2 wq=vQ;if(uSway.y>0.){float k=uSway.y*smoothstep(-1.7,-2.6,vPw.x)*smoothstep(1.9,2.7,vPw.y),t=uSway.x;wq+=k*vec2(sin(t*.9+vPw.y*1.3)+.5*sin(t*1.7+vPw.x*2.1),.6*sin(t*1.1+vPw.x*1.7))*vec2(.0011,.0022);}
  { // above and beside its fine picture the wall has a second, coarser one (room/blender/above.py: x -11..11, height -0.3..9)
   float in1=smoothstep(uWall.y-.05,uWall.y-.6,abs(vPw.x))*smoothstep(uWall.z-.05,uWall.z-.6,vPw.y)*smoothstep(-.29,-.2,vPw.y);vec2 g=clamp(vQ,.001,.999),h=vec2(vPw.x+11.,9.-max(vPw.y,-.2))/vec2(22.,9.3)+(wq-vQ)*vec2(.7273,.5699);
   C=lPage(clamp(wq,.001,.999))+lField(g)*texture2D(pG,g).r*2.;float dn=smoothstep(-.12,-.3,vPw.y);C=mix((lUn(texture2D(tR,h,dn*5.).rgb)*uR3+lUn(texture2D(tL,h,dn*5.).rgb)*uL3)*mix(1.,.12,smoothstep(-.3,-1.6,vPw.y)),C,in1); // below the desk: only a soft tone that runs into the dark

  }
#endif
#elif defined(LIVE)
  // the island's leaves are simplified cards that don't line up with the rendered ones, so the island stays live (uTone: matched to Cycles)
  C*=mix(vec3(.94),uTone,uR3.g)*uSway.z;
#elif defined(LAID)&&defined(PAGE)
  {vec3 q=vPw-uDo;C=lPage(vQ);if(abs(dot(q,uDz))<.004)C+=lField(vec2(dot(q,uDx),dot(q,uDy)));}
#elif defined(MINE)
  // the new objects: Cycles measured the light alone, colours and pictures stay the browser's. A part that is taken out leaves its measured light behind and takes the light of the room around it (uLift)
  {vec3 l=vec3(0.);
#ifdef PAGE
  if(uLift<1.)l=lPage(vQ)*(1.-uLift);
#endif
#ifdef USE_ENVMAP
  if(uLift>0.)l+=getIBLIrradiance(geometryNormal)*RECIPROCAL_PI*mix(.35,1.,gAO)*uLift;
#endif
  C=l*uLev*diffuseColor.rgb*(1.-metalnessFactor)+sp*uGn*mix(1.,uLev,.6)+totalEmissiveRadiance;}
#elif defined(PAGE)
  C=lPage(vQ)+sp*uGn;
#endif
#ifndef BACKDROP
  if(uSp.b>0.)C+=diffuseColor.rgb*(1.-metalnessFactor)*uSp*lScreen(vPw,wn)*mix(.4,1.,gAO);
#endif
#ifdef PAGE
  if(uCv>.5){float k=texture2D(pS,vQ).r;C=mix(vec3(.8,.02,.3),C,k);}
#endif
 }
#endif
 if(gM>1.5)D=film(C);
 else if(gM>.5)D=pow(clay(uP,nn,normalize(vViewPosition),0.),vec3(1./2.2));else D=sg()*.93;
#ifdef SCREEN
 D=mix(D,pow(pic,vec3(1./2.2)),uF*step(1.5,gM));
#endif
 D=mix(D,vec3(.78,.95,.3),seam());D+=uSel*vec3(.05,.045,.03)*step(1.5,gM);
#ifdef GLASS
 if(gM<1.5)discard;D=film(outgoingLight)*.55;gl_FragColor=vec4(D,1.);
#elif defined(PRINT)
 gl_FragColor=vec4(D,diffuseColor.a);
#else
 gl_FragColor=vec4(D,1.);
#endif`).replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``).replace(`#include <premultiplied_alpha_fragment>`,``).replace(`#include <dithering_fragment>`,``)},e.customProgramCacheKey=()=>JSON.stringify([e.defines,!!n.uv]),e}var ee=()=>new b({uniforms:{...G,uC:{value:new _(`#101a19`)}},vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.9982;gl_Position=projectionMatrix*p;}`,fragmentShader:K+`uniform vec3 uC;void main(){if(modeNow()>.5)discard;gl_FragColor=vec4(uC,1.);}`}),Z=()=>new b({depthTest:!1,depthWrite:!1,uniforms:{...G,...W,uI:{value:new m},uO:{value:new u}},vertexShader:`uniform mat4 uI;varying vec3 vD;uniform vec3 uO;void main(){vec4 p=uI*vec4(position.xy,1.,1.);vD=p.xyz/p.w-uO;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:K+`varying vec3 vD;uniform vec3 uO;uniform float uRad;uniform vec2 uCen;float gl1(float x,float w){return 1.-smoothstep(0.,w,abs(fract(x-.5)-.5));}
void main(){vec3 c=vec3(.004,.005,.012);if(modeNow()>1.5){gl_FragColor=vec4(film(c),1.);return;}vec3 rd=normalize(vD);c=sage(gl_FragCoord.xy/uRes*2.-1.);
if(rd.y<-.002){float d=(-.23-uO.y)/rd.y;vec2 p=(uO+rd*d).xz;vec2 w=fwidth(p)*1.3+1e-4;float far=exp(-d*.03)*smoothstep(-.002,-.05,rd.y);float rr=length(p-uCen);float edge=smoothstep(uRad*.72,uRad,rr);far*=1.-edge;float g=max(gl1(p.x,w.x),gl1(p.y,w.y));c=mix(c,vec3(.06,.11,.105),g*.34*far);c=mix(c,vec3(.62,.10,.10),(1.-smoothstep(w.y*.4,w.y*1.6,abs(p.y)))*.75*far);c=mix(c,vec3(.22,.42,.07),(1.-smoothstep(w.x*.4,w.x*1.6,abs(p.x)))*.8*far);}
gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`}),Q={uCol:{value:new _(`#101a19`)},uCube:{value:new f(0,.8,0,.62)},uYaw:{value:.55},uN:{value:new u(1,1,1)},uRound:{value:0},uSq:{value:new l(1,1)},uFly:{value:0},uTw:{value:0}},te=`attribute vec3 b;uniform vec3 uCol,uHot,uO;uniform float uG,uMax,uTh;uniform vec2 uHin;uniform vec4 uCube;uniform float uYaw,uRound,uFly,uTw,uBase;uniform vec3 uN;uniform vec2 uSq;varying vec4 vC;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
vec3 lat(float id,float sd,float n){float f=mod(id,6.),r=floor(id/6.),dr=mod(r,2.),i=floor(h1(id+.17)*(n+1.)),j=floor(h1(id+3.71)*n);i=min(i,n);j=min(j,n-1.);float u=(j+sd)/n*2.-1.,v=i/n*2.-1.;vec2 q=dr<.5?vec2(u,v):vec2(v,u);return f<1.?vec3(1.,q):f<2.?vec3(-1.,q):f<3.?vec3(q.x,1.,q.y):f<4.?vec3(q.x,-1.,q.y):f<5.?vec3(q,1.):vec3(q,-1.);}
void main(){vec3 p=position;float a=1.;vec3 c=uCol;
#if STYLE==1
 float dp=distance(p,uO),dq=distance(b,uO);vec3 nr=dp<dq?p:b;float bt=min(dp,dq)/uMax*.72,k=clamp((uG-bt)/.28,0.,1.);k=1.-pow(1.-k,3.);p=mix(nr,p,k);a=step(1e-4,k);c=mix(uHot,uCol,smoothstep(bt+.12,bt+.5,uG));
#elif STYLE==2
 float id=float(gl_VertexID/2)+uBase,sd=float(gl_VertexID%2);vec3 q=mix(lat(id,sd,uN.x),lat(id,sd,uN.y),uN.z);q=mix(q,normalize(q)*1.24,uRound);q=vec3(q.x*uSq.x,(q.y+1.)*uSq.y-1.,q.z*uSq.x);float ya=uYaw+uTw*(1.+.4*q.y);q=vec3(q.x*cos(ya)+q.z*sin(ya),q.y,-q.x*sin(ya)+q.z*cos(ya));vec3 cu=uCube.xyz+q*uCube.w;
 if(uFly<=0.)p=cu;else{float d=h1(floor(id/3.)+9.1)*.34+clamp(distance(p,uCube.xyz)/9.,0.,1.)*.10,k=clamp((uFly-d)/.56,0.,1.);float e=1.-pow(1.-k,3.6);vec3 out_=normalize(cu-uCube.xyz+vec3(0.,.25,.0));p=mix(cu,p,e)+out_*sin(3.14159*min(1.,k*1.15))*(.55+1.3*h1(id*.37))*(1.-k);c=mix(uHot,uCol,smoothstep(.45,1.,k));}
 if(uFly<=0.)c=uHot;a=step(.001,uG);
#elif STYLE==3
 float t=uTh,cs=cos(t),sn=sin(t);vec2 yz=p.yz-uHin;p.yz=uHin+vec2(yz.x*cs-yz.y*sn,yz.x*sn+yz.y*cs);a=smoothstep(0.,.12,uG);c=mix(uHot,uCol,smoothstep(.25,.95,uG));
#endif
 vC=vec4(c,a);vec4 m=modelViewMatrix*vec4(p,1.);m.xyz*=.9982;gl_Position=projectionMatrix*m;}`,ne=(e,t)=>new b({transparent:!0,depthWrite:!1,defines:{STYLE:e},uniforms:{...G,...Q,uHot:{value:new _(t).convertLinearToSRGB()},uG:{value:0},uO:{value:new u},uMax:{value:1},uTh:{value:0},uHin:{value:new l},uBase:{value:0}},vertexShader:te,fragmentShader:`${K}varying vec4 vC;void main(){if(vC.a<.01||modeNow()>.5)discard;gl_FragColor=vec4(vC.rgb,vC.a);}`});function re({R:e,HX:t,home:n,size:r,cam:i,vh:l=()=>innerHeight}){let d=i.clone(),f=Math.PI/180,m=new o,_=Z(),v=new X,y=new g(new h(2,2),_);y.frustumCulled=!1,v.add(y);let x=new Map,S=[],C=null,w=0,T=0,E=!1,D=()=>{let e=n(),t=e.yaw*f,i=e.pit*f,a=e.d*(e.m||1);d.position.set(e.x+a*Math.sin(t)*Math.cos(i),Math.max(.16,e.y+a*Math.sin(i)),e.z+a*Math.cos(t)*Math.cos(i)),d.lookAt(e.x,e.y,e.z),w=innerWidth,T=innerHeight;let o=l();d.aspect=w/o,e.u||e.v||o!==T?d.setViewOffset(w,o,e.u*w*.5,e.v*o*.5,w,T):d.updateProjectionMatrix(),d.updateMatrixWorld();let c=r(w,T);C&&C.width===c.w&&C.height===c.h||(C?.dispose(),C=new s(c.w,c.h,{samples:c.n})),G.uRes.value.set(c.w,c.h)},O=new b({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}`}),k=new X,A=new g(y.geometry,O);A.frustumCulled=!1,k.add(A);let j=()=>{let t=G.uM.value.clone();G.uM.value.set(0,0,1),_.uniforms.uI.value.copy(d.matrixWorld).multiply(d.projectionMatrixInverse),_.uniforms.uO.value.copy(d.position),e.setRenderTarget(C),e.setClearColor(329227,1),e.clear(),e.render(v,m);for(let t of x.values())e.render(t,d);for(let t of S)e.render(t,d);return G.uM.value.copy(t),C.texture},M=()=>{if(E)return;let t=j();O.uniforms.t.value=t,e.setRenderTarget(null),e.render(k,m)},N=new u;return D(),e.setPixelRatio(1),e.setSize(Math.round(w*Math.min(devicePixelRatio||1,2)),Math.round(T*Math.min(devicePixelRatio||1,2)),!1),{cam:d,objs:x,extra:S,paint:j,show:M,place:D,tex:()=>C.texture,stop:()=>{E=!0},free:()=>{C?.dispose(),C=null},project:(e,t,n)=>(N.set(e,t,n).project(d),{x:(N.x*.5+.5)*w,y:(.5-N.y*.5)*T}),add:(e,t,n,r)=>{t.updateMatrixWorld(!0);let i=t.geometry,o=i.attributes.position,s=i.index,l=s?s.count:o.count,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new c;for(let e=0;e<l;e++)N.fromBufferAttribute(o,s?s.getX(e):e).applyMatrix4(t.matrixWorld),u[e*3]=N.x,u[e*3+1]=N.y,u[e*3+2]=N.z,f.expandByPoint(N);for(let e=0;e<l;e+=2)for(let t=0;t<3;t++)d[e*3+t]=u[e*3+3+t],d[e*3+3+t]=u[e*3+t];let m=new V;m.setAttribute(`position`,new B(u,3)),m.setAttribute(`b`,new B(d,3));let h=ne(n,r),g=new a(m,h);return h.uniforms.uBase.value=x.size*7919,g.frustumCulled=!1,g.name=e,g.userData={box:f,u:h.uniforms},x.set(e,g),g},from:(e,t,n,r)=>{let i=x.get(e);if(!i)return;let a=i.userData.u,o=i.userData.box;a.uO.value.set(t,n,r);let s=0;for(let e=0;e<8;e++)N.set(e&1?o.max.x:o.min.x,e&2?o.max.y:o.min.y,e&4?o.max.z:o.min.z),s=Math.max(s,N.distanceTo(a.uO.value));a.uMax.value=s}}}var $={day:.35,ex:.45,z:-2.796,start:1,sway:1,isle:[1.3,2.1]},ie=(e,t,n)=>{let r=1-e,i=e**1.5,a=$.day+(1-$.day)*r**.8;t.uR3.value.set(i,i,i),t.uL3.value.set(a,a,a),t.uSp.value.set(0,0,0),n.uEx.value=1+$.ex*r**1.4,n.uSway.value.z=$.isle[0]+($.isle[1]-$.isle[0])*r},ae=(e,t)=>Promise.all([`room`,`lamp`].map(n=>t(`${e}sign-${n}.webp`,{flipY:!1,generateMipmaps:!0,minFilter:v,anisotropy:8,colorSpace:``})));export{re as a,K as c,r as d,z as f,L as g,R as h,Q as i,ee as l,N as m,ae as n,Z as o,n as p,ie as r,W as s,$ as t,G as u};
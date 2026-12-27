// The hero kitchen: a photo whose fronts can be repainted, opened and lit. No libraries.
window.KITCHEN=async function(cv,o={}){
const W=1681,H=936,CX=850,CY=470,D=1900,DEEP=300,calm=o.calm;
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,premultipliedAlpha:false});if(!gl)throw Error('no webgl');
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
const [photo,mask]=await Promise.all([load('hero.webp').catch(()=>load('hero.jpg')),load('mask.png')]);
// every front: x0,y0,x1,y1, how it opens
const ux=[[412,640,'L'],[642,857,'L'],[859,1063,'L'],[1065,1276,'R'],[1278,1525,'R']];
const F=[[188,37,400,390,'L'],...ux.map(([a,b])=>[a,49,b,199,'T']),...ux.map(([a,b,k])=>[a,201,b,436,k]),[405,631,646,860,'L'],[649,631,863,860,'L'],[866,631,1083,860,'R'],[1086,631,1331,697,'D',90],[1086,700,1331,765,'D',170],[1086,773,1331,860,'D',240],[1334,631,1541,860,'R'],[188,717,400,860,'D',200]].map((f,i)=>({x0:f[0],y0:f[1],x1:f[2],y1:f[3],k:f[4],out:f[5]||0,v:0,to:0,at:0,i}));

/* what is behind the fronts */
const inside=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),K=(p,q,z)=>q+(p-q)*D/(D+z),X=(x,z)=>K(x,CX,z),Y=(y,z)=>K(y,CY,z);
 const poly=(p,s)=>{g.fillStyle=s;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const lg=(x0,y0,x1,y1,...s)=>{const l=g.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>l.addColorStop(i/(s.length-1),q));return l};
 F.forEach(f=>{const{x0,y0,x1,y1,k}=f;g.save();g.beginPath();g.rect(x0-1,y0-1,x1-x0+2,y1-y0+2);g.clip();
  if(k==='D'){g.fillStyle='#1d1a16';g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);g.restore();return}
  const a=X(x0,DEEP),b=X(x1,DEEP),t=Y(y0,DEEP),u=Y(y1,DEEP);
  poly([[x0-1,y0-1],[x1+1,y0-1],[x1+1,y1+1],[x0-1,y1+1]],'#cbbda8');
  poly([[a,t],[b,t],[b,u],[a,u]],lg(0,t,0,u,'#efe6d7','#d9ccb8'));                       // back
  if(a>x0)poly([[x0,y0],[a,t],[a,u],[x0,y1]],lg(x0,0,a,0,'#e2d7c5','#bbac95'));          // left wall
  if(b<x1)poly([[x1,y0],[b,t],[b,u],[x1,y1]],lg(x1,0,b,0,'#e2d7c5','#bbac95'));
  if(t>y0)poly([[x0,y0],[x1,y0],[b,t],[a,t]],lg(0,y0,0,t,'#f8f0e2','#cfc0aa'));          // underside of the top
  if(u<y1)poly([[x0,y1],[x1,y1],[b,u],[a,u]],lg(0,u,0,y1,'#c2b29a','#e9dfcf'));          // floor
  const h=y1-y0,sh=h>300?[y0+h*.34,y0+h*.67]:h>180?[y0+h*.5]:[],above=y=>y<CY;
  const plank=y=>{const v=Y(y,DEEP),v0=y+(above(y)?8:0);poly([[x0,v0],[x1,v0],[b,v],[a,v]],above(y)?lg(0,y,0,v,'#b8a88f','#d3c5af'):lg(0,v,0,y,'#c4b49c','#eee5d6'))};
  sh.filter(y=>!above(y)).forEach(plank);
  sh.filter(above).concat(above(y1)?[y1-7]:[]).forEach(plank);
  sh.forEach(y=>{const v=Y(y+8,DEEP),q=Math.max(v,y+8);poly([[a,q],[b,q],[b,q+34],[a,q+34]],lg(0,q,0,q+34,'rgba(96,74,46,.30)','rgba(96,74,46,0)'))});
  sh.forEach(y=>{g.fillStyle=lg(0,y,0,y+8,'#fffaf0','#d8cbb7');g.fillRect(x0,y,x1-x0,8)});
  if(h>180||y0<60){g.globalCompositeOperation='multiply';g.fillStyle=lg(0,y0,0,y0+h,'rgba(255,246,228,1)','rgba(225,208,182,1)');g.fillRect(x0,y0,x1-x0,h);g.globalCompositeOperation='source-over'}
  g.strokeStyle='rgba(41,40,36,.55)';g.lineWidth=2;g.strokeRect(x0,y0,x1-x0,y1-y0);g.restore()});return c})();

const vs=`#version 300 es
in vec3 p;in vec2 t;in vec2 s;uniform vec4 crop;out vec2 uv;out vec2 k;
void main(){float w=(${D}.-p.z)/${D}.;vec2 q=vec2(${CX}.,${CY}.)+(p.xy-vec2(${CX}.,${CY}.))/w;vec2 n=(q-crop.xy)/crop.zw*2.-1.;uv=t;k=s;gl_Position=vec4(n.x*w,-n.y*w,(-p.z/900.)*w,w);}`;
const fs=`#version 300 es
precision highp float;in vec2 uv;in vec2 k;out vec4 c;
uniform sampler2D photo,mask,ins,La,Lb,Ua,Ub;uniform vec2 mean;uniform vec4 mixs;uniform vec2 night;
vec3 coat(sampler2D a,sampler2D b,float m){vec2 q=.04+.92*(1.-abs(mod(uv/vec2(230.,287.),2.)-1.));return mix(texture(a,q).rgb,texture(b,q).rgb,m);}
vec3 base(){vec2 q=uv/vec2(${W}.,${H}.);vec3 p=texture(photo,q).rgb;vec2 m=texture(mask,q).rg;m*=step(.03,m);float l=dot(p,vec3(.3,.59,.11));
 float r=min(l/mean.x,1.22);p=mix(p,min(vec3(1),coat(La,Lb,mixs.x)*r),m.r*mixs.y);
 r=l/mean.y;r=1.+(r-1.)*(r>1.?.45:.9);return mix(p,min(vec3(1),coat(Ua,Ub,mixs.z)*r),m.g*mixs.w);}
void main(){vec3 p;if(k.y<.5)p=base();else if(k.y<1.5)p=texture(ins,uv/vec2(${W}.,${H}.)).rgb;else p=vec3(.87,.82,.74);p*=k.x;
 float in_x=smoothstep(395.,470.,uv.x)*(1.-smoothstep(1470.,1545.,uv.x)),d=uv.y-437.;
 float led=in_x*(d>0.?exp(-d/120.)*(uv.y>622.?.45:1.):0.);
 vec3 day=p*(1.-(1.-night.x)*led*vec3(.27,.21,.08));
 vec3 L=vec3(.25,.255,.31)+led*vec3(1.02,.82,.6);
 for(int i=0;i<3;i++){float xs=i==0?574.:i==1?946.:1385.,dy=max(uv.y-21.,0.),w=46.+dy*.42,dx=(uv.x-xs)/w;L+=vec3(.92,.74,.5)*exp(-dx*dx)*(1./(1.+dy/230.))*smoothstep(-4.,26.,dy);
  float b=length((uv-vec2(xs,21.))/vec2(17.,5.));L+=vec3(1.1,1.,.8)*(1.-smoothstep(.7,1.6,b));}
 if(k.y>.5)L=max(L,vec3(.97,.88,.73));
 L*=mix(1.,.55,smoothstep(1545.,1600.,uv.x));
 p=mix(day,min(p*L,vec3(1)),night.x);c=vec4(p,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
const U=n=>gl.getUniformLocation(pr,n),u={crop:U('crop'),mixs:U('mixs'),night:U('night')};
const tex=(unit,src,rep)=>{gl.activeTexture(gl.TEXTURE0+unit);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const w=rep?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(src instanceof Uint8Array)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);return t};
['photo','mask','ins','La','Lb','Ua','Ub'].forEach((n,i)=>gl.uniform1i(U(n),i));tex(0,photo);tex(1,mask);tex(2,inside);const grey=new Uint8Array([128,128,128,255]);[3,4,5,6].forEach(i=>tex(i,grey,1));
gl.uniform2f(U('mean'),.498,.227);
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);[['p',3,0],['t',2,12],['s',2,20]].forEach(([n,z,off])=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,28,off)});
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
const S={night:0,nightTo:0,low:{m:0,a:0,to:0},up:{m:0,a:0,to:0}};let buf=[],crop=[130,0,1470,936];
const quad=(P,T,s,m)=>{for(const i of[0,1,2,0,2,3])buf.push(...P[i],...T[i],s,m)};
const flat=(x0,y0,x1,y1,z,m)=>{const w=(D-z)/D,f=(x,y)=>[CX+(x-CX)*w,CY+(y-CY)*w,z];quad([f(x0,y0),f(x1,y0),f(x1,y1),f(x0,y1)],[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],1,m)};
const T=13;
function front(f){const e=f.v,{x0,y0,x1,y1}=f,w=x1-x0,h=y1-y0;flat(x0,y0,x1,y1,-420,1);let P,sn;
 if(f.k==='D'){const z=f.out*e,a=x0+9,b=x1-9,t=y0+16,q=y1-10;P=(a,b,n)=>[x0+a,y0+b,z+n];sn=0;
  quad([[a,q,-60],[b,q,-60],[b,q,z],[a,q,z]],[[0,0],[0,0],[0,0],[0,0]],.62,2);quad([[a,t,-60],[a,t,z],[a,q,z],[a,q,-60]],[[0,0],[0,0],[0,0],[0,0]],.86,2);quad([[b,t,-60],[b,t,z],[b,q,z],[b,q,-60]],[[0,0],[0,0],[0,0],[0,0]],.86,2)}
 else{const A=e*(f.k==='T'?84:y0>600?84:99)*Math.PI/180,c=Math.cos(A),s=Math.sin(A);sn=s;
  P=f.k==='T'?(a,b,n)=>[x0+a,y0+b*c-n*s,b*s+n*c]:f.k==='L'?(a,b,n)=>[x0+a*c-n*s,y0+b,a*s+n*c]:(a,b,n)=>[x1-((w-a)*c-n*s),y0+b,(w-a)*s+n*c]}
 const t=(a,b)=>[x0+Math.min(w-3,Math.max(3,a)),y0+Math.min(h-3,Math.max(3,b))],face=(q,s)=>quad(q.map(v=>P(...v)),q.map(v=>t(v[0],v[1])),s,0);
 face([[0,0,0],[w,0,0],[w,h,0],[0,h,0]],1-.3*sn);face([[0,0,-T],[w,0,-T],[w,h,-T],[0,h,-T]],1-.1*sn);
 const ed=.72+.2*sn;face([[0,0,0],[0,h,0],[0,h,-T],[0,0,-T]],ed);face([[w,0,0],[w,h,0],[w,h,-T],[w,0,-T]],ed);face([[0,0,0],[w,0,0],[w,0,-T],[0,0,-T]],1.08);face([[0,h,0],[w,h,0],[w,h,-T],[0,h,-T]],ed)}
function draw(){buf=[];flat(0,0,W,H,-450,0);F.forEach(f=>f.v>.001&&front(f));gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform4f(u.crop,...crop);gl.uniform4f(u.mixs,S.low.m,S.low.a,S.up.m,S.up.a);gl.uniform2f(u.night,S.night,0);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(buf),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,buf.length/7)}
let raf=0,last=0;function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){const dt=Math.min(.05,(t-last)/1e3);last=t;let more=false;const go=(o,k,to,sp)=>{if(o[k]===to)return;const d=to-o[k];o[k]=calm||Math.abs(d)<.002?to:o[k]+d*(1-Math.exp(-dt*sp));if(o[k]!==to)more=true};
 F.forEach(f=>{if(t>=f.at)go(f,'v',f.to,5.2);else more=true});go(S,'night',S.nightTo,4);for(const z of[S.low,S.up]){go(z,'m',z.to,8);go(z,'a',z.on?1:0,8)}draw();raf=0;if(more){raf=requestAnimationFrame(tick)}}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;const q=Math.min(devicePixelRatio||1,2);cv.width=r.width*q;cv.height=r.height*q;const a=r.width/r.height;
 // the full height of the photo always shows; narrow screens lose only the wall at the sides
 const w=Math.min(W,H*a),h=w/a,wide=W-1470;crop=[w>1470?130*(1-(w-1470)/wide):Math.max(0,1600-w),(H-h)/2,w,h];draw()}
new ResizeObserver(size).observe(cv);size();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();o.lost?.()});
const hit=e=>{const r=cv.getBoundingClientRect(),x=crop[0]+(e.clientX-r.left)/r.width*crop[2],y=crop[1]+(e.clientY-r.top)/r.height*crop[3];return F.find(f=>x>f.x0&&x<f.x1&&y>f.y0&&y<f.y1)};
cv.onclick=e=>{const f=hit(e);if(f){f.to=f.to?0:1;f.at=0;run();o.change?.()}};cv.onpointermove=e=>cv.style.cursor=hit(e)?'pointer':'';
return{isOpen:()=>F.some(f=>f.to),
 doors(v){const n=performance.now();F.forEach((f,i)=>{f.to=v?1:0;f.at=n+(calm?0:(f.x0-188)*.32+(f.k==='T'?0:120))});run()},
 light(v){S.nightTo=v?1:0;run()},
 async color(z,c,plain){const s=S[z],b=z==='low'?3:5,src=plain?new Uint8Array([1,3,5].map(i=>parseInt(c.hex.substr(i,2),16)).concat(255)):await load(c.img);const nx=s.to?0:1;if(!s.on){tex(b,src,1);tex(b+1,src,1);s.m=s.to=nx}else{tex(b+nx,src,1);s.to=nx}s.on=true;run()}}};

import * as THREE from 'three';
import {Brush,Evaluator,SUBTRACTION,ADDITION,INTERSECTION} from 'three-bvh-csg';
export {THREE};
// material ids: 0 steel, 1 brass, 2 cut (hatched), 3 accent, 4 paper, 5 dark steel, 6 ghost
// K enlarges the output. Scenes keep their own units, so a scene draws the same picture at each size.
export const K=+(new URLSearchParams(location.search).get('k')||1);
export const PAL={
 light:{ink:'#2c5563',inkThin:'#4d7886',
  ramp:[['#a5bfc8','#d6e4e8','#fbfdfd'],['#bd9a60','#e2cb9f','#fbf2df'],['#a9dbe8','#c9eaf2','#e3f5f9'],['#5fb0c4','#9fd3e0','#dff2f7'],['#e3ecee','#f3f7f8','#ffffff'],['#7f9fab','#b3cad2','#e6eff2'],['#dbe7ea','#e9f1f3','#f7fafb']],shadow:'rgba(44,85,99,.30)',line:'#5d8a99',accent:'#9a6b1f',hatch:'#3f8398'},
 // On a dark page the metal is lighter than the page and its edges are darker than the metal, as in the light theme.
 // Light edges look sharp there. ink and inkThin are only for lines on the page and on paper.
 dark:{ink:'#86aab7',inkThin:'#6a8e9b',edge:'#2f4d5a',edgeThin:'#36566a',
  ramp:[['#365564','#64899a','#9dbcc8'],['#6f5a34','#ab8d56','#dcc08b'],['#2f7488','#4593aa','#6bb6cb'],['#1f7088','#3b9ab3','#74c2d6'],['#2a4450','#34535f','#456874'],['#2c4957','#4f7383','#83a4b1'],['#22393f','#2c4853','#3a5c69']],shadow:'rgba(0,0,0,.55)',line:'#5f8d9c',accent:'#d0a965',hatch:'#1f5b6d'}};
const ev=new Evaluator();ev.attributes=['position','normal'];ev.useGroups=true;
export const tm=new THREE.Matrix4();
const prep=g=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);g.clearGroups();return g};
export const mat=(id,ob=0)=>{const m=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,side:THREE.DoubleSide,uniforms:{uM:{value:id},uO:{value:ob}},
 vertexShader:`out vec3 vN;out float vD;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(mat3(modelViewMatrix)*normal);vD=-p.z;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`precision highp float;in vec3 vN;in float vD;uniform float uM,uO;layout(location=0)out vec4 a;layout(location=1)out vec4 b;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing&&n.z<0.)n=-n;if(n.z<0.)n=-n;a=vec4(n,vD);b=vec4(uM,uO,0.,1.);}`});m.userData.id=id;return m};
// revolve a closed profile [[x,r],...] around X
export function rev(p,{seg=128,start=0,len=Math.PI*2}={}){
 const pos=[],nor=[];const n=p.length;
 let area=0;for(let i=0;i<n;i++){const[a,b]=[p[i],p[(i+1)%n]];area+=a[0]*b[1]-b[0]*a[1]}const s=area>0?1:-1;
 for(let i=0;i<n;i++){const[x0,r0]=p[i],[x1,r1]=p[(i+1)%n];if(r0<1e-6&&r1<1e-6)continue;let dx=x1-x0,dr=r1-r0,l=Math.hypot(dx,dr);if(l<1e-9)continue;const nx=dr/l*s,nr=-dx/l*s;
  for(let k=0;k<seg;k++){const t0=start+len*k/seg,t1=start+len*(k+1)/seg;const P=(x,r,t)=>[x,r*Math.cos(t),r*Math.sin(t)],N=t=>[nx,nr*Math.cos(t),nr*Math.sin(t)];
   const A=P(x0,r0,t0),B=P(x1,r1,t0),C=P(x1,r1,t1),D=P(x0,r0,t1),n0=N(t0),n1=N(t1);
   const T=[];if(r1>1e-6)T.push(s>0?[[A,n0],[B,n0],[C,n1]]:[[A,n0],[C,n1],[B,n0]]);if(r0>1e-6)T.push(s>0?[[A,n0],[C,n1],[D,n1]]:[[A,n0],[D,n1],[C,n1]]);
   for(const q of T)for(const[v,m]of q){pos.push(...v);nor.push(...m)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return g}
export const cyl=(x0,x1,r,o)=>rev([[x0,0],[x1,0],[x1,r],[x0,r]],o);
export const box=(x,y,z,w,h,d)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
export const ext=(shape,depth,o={})=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:48,...o});
export class B{constructor(g,m=0){this.b=g.isBrush?g:new Brush(prep(g),mat(m));this.b.updateMatrixWorld()}
 op(g,o,m){const t=new Brush(prep(g),mat(m??this.b.material.userData?.id??this.b.material[0].userData.id));t.updateMatrixWorld();this.b=ev.evaluate(this.b,t,o);return this}
 sub(g,m){return this.op(g,SUBTRACTION,m)} add(g,m){return this.op(g,ADDITION,m)} and(g,m){return this.op(g,INTERSECTION,m)}
 get mesh(){return this.b}}
export const mesh=(g,m=0)=>new THREE.Mesh(g,mat(m));
let ob=0;
export const part=(...ms)=>{const g=new THREE.Group();for(const m of ms.flat()){g.add(m)}return g};
export const tag=o=>{ob++;let k=0;o.traverse(m=>{if(m.isMesh){k++;const f=x=>{const c=mat(x.userData.id,ob*16+k);return c};m.material=Array.isArray(m.material)?m.material.map(f):f(m.material)}});return o};
const FS=`precision highp float;uniform sampler2D A,Bm;uniform vec2 px;uniform vec3 R[21];uniform vec3 ink,inkT,hat;uniform float e1,e2,dz,ao,hp;in vec2 uv0;out vec4 o;
bool ok(vec4 b){return b.a>.5;}
void main(){vec2 v=uv0;vec4 a=texture(A,v),b=texture(Bm,v);
 // A one-pixel gap between triangles shows the background or a far surface. Take the nearest neighbour instead.
 float near=0.;vec2 fix=v;for(int i=0;i<8;i++){float t=float(i)*.7854;vec2 s=v+vec2(cos(t),sin(t))*2.5*px;if(ok(texture(Bm,s))&&(!ok(b)||a.w-texture(A,s).w>dz*9.)){near+=1.;fix=s;}}
 if(near>6.5){v=fix;a=texture(A,v);b=texture(Bm,v);}
 if(!ok(b)){o=vec4(0.);return;}
 vec3 n=a.xyz;int m=int(b.x+.5);float l=dot(n,normalize(vec3(-.42,.78,.52)))*.5+.5;float r=dot(n,normalize(vec3(.8,-.1,.35)));l=l*.92+max(r,0.)*.10;
 float occ=0.;for(int i=0;i<40;i++){float f=float(i);float t=f*2.39996,q=sqrt((f+.5)/40.)*ao;vec2 s=v+vec2(cos(t),sin(t))*q*px;vec4 sb=texture(Bm,s);if(ok(sb)){float d=a.w-texture(A,s).w;float g=smoothstep(dz*.6,dz*5.,d)*(1.-smoothstep(dz*30.,dz*70.,d));occ+=g;}}occ=1.-.62*occ/40.*1.6;
 l=clamp(l*occ,0.,1.);vec3 c0=R[m*3],c1=R[m*3+1],c2=R[m*3+2];vec3 c=l<.55?mix(c0,c1,smoothstep(.10,.52,l)):mix(c1,c2,smoothstep(.52,.90,l));
 if(m==2){float h=mod((gl_FragCoord.x+gl_FragCoord.y)/hp,1.);float w=2.6/hp;c=mix(c,hat,.85*(1.-smoothstep(w*.5,w,abs(h-.5))));}
 float E=0.,T=0.,V=0.;vec2 D[4]=vec2[4](vec2(1,0),vec2(0,1),vec2(.707,.707),vec2(.707,-.707));
 for(int i=0;i<4;i++){for(int s=0;s<2;s++){float k=s==0?1.:-1.;vec4 q=texture(Bm,v+D[i]*k*e2*px);if(!ok(q))E+=1.;else{vec4 aq=texture(A,v+D[i]*k*e2*px);if(aq.w-a.w>dz*9.)E+=1.;}
   vec4 q1=texture(Bm,v+D[i]*k*e1*px);if(ok(q1)){vec4 a1=texture(A,v+D[i]*k*e1*px);if(dot(a1.xyz,n)<.86||q1.x!=b.x||abs(q1.y-b.y)>.5)V+=1.;}}
  vec4 p=texture(A,v+D[i]*e1*px),w=texture(A,v-D[i]*e1*px);if(ok(texture(Bm,v+D[i]*e1*px))&&ok(texture(Bm,v-D[i]*e1*px))&&abs(p.w+w.w-2.*a.w)>dz*3.&&max(p.w,w.w)-a.w<dz*9.)T=1.;}
 if(V>1.5&&V<7.5)T=1.;if(V>7.5)T=0.;E=E>1.5?1.:0.;c=mix(c,inkT,T*.72);c=mix(c,ink,E*.9);if(m==6){o=vec4(c,1.)*.55;}else o=vec4(c,1.);}`;
export class Rig{
 constructor(W,H,{ss:s0=2,dir=[-1,.72,1.25],target=[0,0,0],span=400}={}){this.W=W;this.H=H;const ss=s0*K,w=W*ss,h=H*ss,fine=K>1?.8:1;this.ss=ss;
  this.r=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:true,alpha:true});this.r.setPixelRatio(1);this.r.setSize(w,h,false);this.r.outputColorSpace=THREE.LinearSRGBColorSpace;this.r.setClearColor(0,0);
  this.t=new THREE.WebGLRenderTarget(w,h,{count:2,type:THREE.FloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
  const a=W/H;this.span=span;this.cam=new THREE.OrthographicCamera(-span/2,span/2,span/2/a,-span/2/a,1,8000);const d=new THREE.Vector3(...dir).normalize();this.target=new THREE.Vector3(...target);this.cam.position.copy(this.target).addScaledVector(d,3000);this.cam.up.set(0,1,0);this.cam.lookAt(this.target);this.cam.updateMatrixWorld();
  this.q=new THREE.Scene();this.fs=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,depthTest:false,depthWrite:false,uniforms:{A:{value:this.t.textures[0]},Bm:{value:this.t.textures[1]},px:{value:new THREE.Vector2(1/w,1/h)},R:{value:[]},ink:{value:0},inkT:{value:0},hat:{value:0},e1:{value:1.2*ss/2*fine},e2:{value:2.6*ss/2*fine},dz:{value:span/1400},ao:{value:46*ss},hp:{value:13*ss}},vertexShader:`out vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:FS});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.fs);m.frustumCulled=false;this.q.add(m);this.qc=new THREE.Camera()}
 proj(x,y,z){const v=new THREE.Vector3(x,y,z).project(this.cam);return[(v.x+1)/2*this.W,(1-v.y)/2*this.H]}
 draw(obj,theme){const P=PAL[theme],hx=c=>{const k=parseInt(c.slice(1),16);return new THREE.Vector3((k>>16)/255,(k>>8&255)/255,(k&255)/255)};
  const s=new THREE.Scene();s.add(obj);this.r.setRenderTarget(this.t);this.r.clear();this.r.render(s,this.cam);this.r.setRenderTarget(null);const u=this.fs.uniforms;u.R.value=P.ramp.flat().map(hx);u.ink.value=hx(P.edge??P.ink);u.inkT.value=hx(P.edgeThin??P.inkThin);u.hat.value=hx(P.hatch);this.r.clear();this.r.render(this.q,this.qc);
  const c=this.sheet();const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(this.r.domElement,0,0,c.width,c.height);return c}
 // soft shadow on the ground plane y=g
 shadow(obj,theme,g,{blur=18,l=[.45,-1,-.25],op=1}={}){const m=new THREE.Matrix4().set(1,-l[0]/l[1],0,g*l[0]/l[1], 0,0,0,g, 0,-l[2]/l[1],1,g*l[2]/l[1], 0,0,0,1);const w=new THREE.Group();w.add(obj);w.matrixAutoUpdate=false;w.matrix=m;const s=new THREE.Scene();s.add(w);const om=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide});s.overrideMaterial=om;this.r.setRenderTarget(null);this.r.clear();this.r.render(s,this.cam);
  const c=this.sheet();const x=c.getContext('2d');x.filter=`blur(${blur*K}px)`;x.globalAlpha=op;x.drawImage(this.r.domElement,0,0,c.width,c.height);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle=PAL[theme].shadow;x.fillRect(0,0,c.width,c.height);return c}
 sheet(){const c=document.createElement('canvas');c.width=Math.round(this.W*K);c.height=Math.round(this.H*K);return c}
 canvas(){const c=this.sheet();c.getContext('2d').scale(K,K);return c}
 put(x,c){x.drawImage(c,0,0,this.W,this.H)}
 line(x,pts,{w=1.6,c,dash=[],a=1}={}){x.save();x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.setLineDash(dash);x.beginPath();pts.forEach((p,i)=>{const q=this.proj(...p);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();x.restore()}
}
export function fade(c,stops,vert){const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);const g=vert?x.createLinearGradient(0,0,0,c.height):x.createLinearGradient(0,0,c.width,0);for(const[s,a]of stops)g.addColorStop(s,`rgba(0,0,0,${a})`);x.globalCompositeOperation='destination-in';x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.restore();return c}
// render.mjs compresses enlarged scenes itself.
export const webp=(c,q=.88)=>c.toDataURL('image/webp',K>1?.98:q);
export function bbox(c,pad=4){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=0,y1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>3){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(c.width-1,x1+pad);y1=Math.min(c.height-1,y1+pad);const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,-x0,-y0);return{c:o,x:x0,y:y0,w:o.width,h:o.height}}

export async function font(){const f=new FontFace('Sofia','url(/node_modules/@fontsource-variable/sofia-sans/files/sofia-sans-cyrillic-wght-normal.woff2)',{weight:'100 900',unicodeRange:'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'}),g=new FontFace('Sofia','url(/node_modules/@fontsource-variable/sofia-sans/files/sofia-sans-latin-wght-normal.woff2)',{weight:'100 900'});for(const x of[f,g]){document.fonts.add(await x.load())}}
export function prism(shape,h,side=0,cap=2,o={}){const g=ext(shape,h,o);const n=g.toNonIndexed?g:g;const out=[];for(const gr of g.groups){const q=new THREE.BufferGeometry();for(const k of['position','normal'])q.setAttribute(k,new THREE.BufferAttribute(g.attributes[k].array.slice(gr.start*3,(gr.start+gr.count)*3),3));q.rotateX(-Math.PI/2);out.push(mesh(q,gr.materialIndex===0?cap:side))}return part(out)}
export function beam(p,q,w,h,m=0){const a=new THREE.Vector3(...p),b=new THREE.Vector3(...q),d=b.clone().sub(a),l=d.length();const k=mesh(new THREE.BoxGeometry(l,h,w),m);const x=d.normalize(),z=new THREE.Vector3(0,0,1);const y=z.clone().cross(x).normalize();const zz=x.clone().cross(y);k.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz));k.position.copy(a.add(b).multiplyScalar(.5));return k}

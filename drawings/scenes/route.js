import {THREE,Rig,B,tag,part,mesh,rev,cyl,box,ext,fade,webp,PAL} from './rig.js';import {at} from './parts.js';
const up=o=>{o.rotation.z=Math.PI/2;const g=new THREE.Group();g.add(o);return g};
const flat=(b)=>{for(const s of[1,-1])b.sub(new THREE.BoxGeometry(60,40,200).translate(0,s*(47+20),0));return b};
const P2=[[0,0],[16,0],[16,56],[0,56]];
const turned=[[0,0],[120,0],[120,17],[118,19],[84,19],[84,20],[82,26],[44,26],[44,30],[40,34],[18,34],[16,36],[16,54],[14,56],[2,56],[0,54]];
// The five states of one part, from the blank to the finished part with its ring
export const states=()=>{const S=[];
 S.push(up(mesh(rev([[0,0],[128,0],[128,58],[126,60],[2,60],[0,58]]),5)));
 S.push(up(mesh(rev([[0,0],[124,0],[124,28],[18,28],[18,58],[0,58]]),0)));
 S.push(up(mesh(rev(turned),0)));
 const drill=b=>{for(const[u,v]of at(6,45,Math.PI/6))b.sub(cyl(-2,20,5,{seg:40}).translate(0,v,u));b.sub(cyl(60,140,9,{seg:64}));return b};
 S.push(up(drill(new B(rev(turned),0)).mesh));
 const f=drill(flat(new B(rev(turned),0)));const s=new THREE.Shape();s.absarc(56,0,5,Math.PI/2,Math.PI*1.5);s.absarc(74,0,5,-Math.PI/2,Math.PI/2);s.closePath();f.sub(ext(s,20).translate(0,0,21));f.sub(rev([[108,18],[111,18],[111,24],[108,24]]));
 const ring=mesh(rev([[86,19.4],[104,19.4],[104,25],[102,27],[88,27],[86,25]]),1);
 S.push(up(part(f.mesh,ring)));return S};
export const right=rig=>{const r=new THREE.Vector3().setFromMatrixColumn(rig.cam.matrixWorld,0);r.y=0;return r.normalize()};
export default async()=>{const W=2560,H=700;const rig=new Rig(W,H,{ss:2,dir:[-.35,.62,1],target:[0,46,0],span:980});const r=right(rig),S=states();
 const g=part(S.map((o,i)=>{const k=(i-2)*176;o.position.set(r.x*k,0,r.z*k);if(i)o.rotation.y=-.5;return o}));tag(g);
 const files={},meta={x:S.map((o,i)=>rig.proj(r.x*(i-2)*176,0,r.z*(i-2)*176))};
 for(const t of['light','dark']){const P=PAL[t],c=rig.canvas(),x=c.getContext('2d');
  const q=(a,b)=>[r.x*a+(-r.z)*-b*0+0, 0, r.z*a+b];
  for(const z of[-150,-75,0,75,150])rig.line(x,[[r.x*-560,0,r.z*-560+z],[r.x*560,0,r.z*560+z]],{c:P.line,a:z?.22:.0,w:1.4});
  rig.put(x,rig.shadow(g,t,0,{blur:12,op:.9}));
  for(let i=0;i<5;i++){const k=(i-2)*176;rig.line(x,[[r.x*k,-10,r.z*k],[r.x*k,168,r.z*k]],{c:P.accent,a:.0});}
  rig.put(x,rig.draw(g,t));
  for(let i=0;i<5;i++){const k=(i-2)*176;rig.line(x,[[r.x*k,136,r.z*k],[r.x*k,166,r.z*k]],{c:P.accent,w:2,dash:[22,6,4,6],a:.9});}
  files['route-'+t]=webp(fade(c,[[0,1],[1,1]]),.86)}return{files,meta}}

// The unit on a stack of drawings: the picture of the PLM core on the home page.
import {THREE,Rig,tag,part,mesh,box,webp,PAL} from './rig.js';
import * as P from './parts.js';import {right} from './route.js';
const put=(o,x=0,y=0,z=0,ry=0)=>{const g=new THREE.Group();g.add(o);g.position.set(x,y,z);g.rotation.y=ry;return g};
const unit=()=>{const g=part();for(const[f,x]of[[P.housing,0],[P.bearing,4],[P.shaft,-20],[P.cover,-13]]){const o=f();o.position.x=x;g.add(o)}g.position.y=74;return g};
// Scales an object to the box w x h of the view and moves it along the ground so that its picture is in the middle.
const fit=(rig,o,r,k,w,h)=>{const g=part(o);g.updateMatrixWorld(true);const up=new THREE.Vector3().setFromMatrixColumn(rig.cam.matrixWorld,1),f=new THREE.Vector3(up.x,0,up.z),v=new THREE.Vector3(),b=[1e9,-1e9,1e9,-1e9];
 g.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);const x=v.dot(r),y=v.dot(up);b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x);b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)}});
 const s=Math.min(w/(b[1]-b[0]),h/(b[3]-b[2])),l=f.length();f.normalize();g.scale.setScalar(s);const dx=k-s*(b[0]+b[1])/2,dy=-s*(b[2]+b[3])/2;g.position.set(r.x*dx+f.x*dy/l,0,r.z*dx+f.z*dy/l);return g};
const dir=[-.62,.62,1];
// The contour of a flange and a frame on the sheet of paper
const sheet=(rig,x,C,g,y=2.2,k=1)=>{const q=(u,v)=>g.localToWorld(new THREE.Vector3(u*k,y,v*k)).toArray(),ring=(u,v,R)=>Array.from({length:49},(_,i)=>q(u+R*Math.cos(i*Math.PI/24),v+R*Math.sin(i*Math.PI/24)));g.updateMatrixWorld(true);
 const L=(p,w,c=C.ink,dash=[])=>rig.line(x,p,{c,w,dash});L([q(-76,-54),q(79,-54),q(79,54),q(-76,54),q(-76,-54)],1.3);L([q(14,54),q(14,34),q(79,34)],1.1);L([q(14,44),q(79,44)],.8,C.inkThin);
 L(ring(-32,-6,38),1.6);L(ring(-32,-6,16),1.4);for(let i=0;i<6;i++)L(ring(-32+27*Math.cos(i*Math.PI/3),-6+27*Math.sin(i*Math.PI/3),4),1);
 L([q(-76,-6),q(12,-6)],1.1,C.accent,[8,3,2,3]);L([q(-32,-50),q(-32,38)],1.1,C.accent,[8,3,2,3]);L([q(34,-40),q(46,-40),q(46,-18),q(60,-18),q(60,8),q(46,8),q(46,28),q(34,28),q(34,-40)],1.4)};
export default async()=>{const files={},rig=new Rig(560,400,{ss:4,dir,target:[0,0,0],span:140}),r=right(rig);const pages=part(...[0,1,2].map(i=>put(mesh(box(0,1.5,0,300,3,212),4),i*-7,i*13,i*6,i*.05-.05))),u=unit();u.position.y+=30;u.scale.setScalar(1);
  const g=fit(rig,part(pages,u),r,0,128,90);tag(g);for(const t of['light','dark']){const c=rig.canvas(),x=c.getContext('2d'),top=pages.children[2],only=(a,b)=>{pages.visible=a;u.visible=b};
   only(true,false);rig.put(x,rig.shadow(g,t,0,{blur:9,op:.7}));rig.put(x,rig.draw(g,t));sheet(rig,x,PAL[t],top,3.2,1.8);
   only(false,true);rig.put(x,rig.shadow(g,t,top.getWorldPosition(new THREE.Vector3()).y,{blur:7,op:.7}));rig.put(x,rig.draw(g,t));only(true,true);files['core-'+t]=webp(c,.86)}
 return{files,meta:{}}}

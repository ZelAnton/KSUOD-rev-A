import {THREE,B,mesh,part,rev,cyl,box,ext} from './rig.js';
const TAU=Math.PI*2;
export const plateX=(shape,x,t)=>{const g=ext(shape,t);g.rotateY(Math.PI/2);g.translate(x,0,0);return g}; // shape (u,v) -> z=-u,y=v
export const circle=(r,holes=[])=>{const s=new THREE.Shape();s.absarc(0,0,r,0,TAU);for(const[x,y,q]of holes){const h=new THREE.Path();h.absarc(x,y,q,0,TAU,true);s.holes.push(h)}return s};
export const ringHoles=(n,R,q,a0=0)=>Array.from({length:n},(_,i)=>{const a=a0+i*TAU/n;return[R*Math.cos(a),R*Math.sin(a),q]});
export const at=(n,R,a0=0)=>Array.from({length:n},(_,i)=>{const a=a0+i*TAU/n;return[R*Math.cos(a),R*Math.sin(a)]});
export function coupling(){const b=new B(rev([[0,13],[20,13],[20,44],[18,46],[2,46],[0,44]]),0);b.add(rev([[18,13],[52,13],[52,24],[50,26],[18,26]]));
 for(let i=0;i<3;i++){const s=new THREE.Shape();const a=i*TAU/3+.35;s.absarc(0,0,44,a,a+.86);s.absarc(0,0,25,a+.86,a,true);s.closePath();b.add(plateX(s,-18,19))}
 b.sub(box(26,14.5,0,60,7,8));b.sub(rev([[36,0],[42,0],[42,1],[36,1]]));const h=new THREE.CylinderGeometry(4,4,30,40).translate(38,24,0);b.sub(h);return part(b.mesh)}
export function cover(){const b=new B(rev([[0,20],[0,58],[2,60],[11,60],[11,41],[20,41],[20,34],[13,34],[13,20]]),0);
 for(const[u,v]of at(6,50,Math.PI/6)){b.sub(cyl(-1,30,3.6,{seg:40}).translate(0,v,u));b.sub(cyl(-1,5,6.4,{seg:48}).translate(0,v,u))}
 b.sub(rev([[-1,0],[4,0],[4,27],[-1,29]]));const seal=mesh(rev([[3,20.5],[3,26.8],[10,26.8],[10,24.5],[6,20.5]]),5);return part(b.mesh,seal)}
export function screw(x,y,z,k=1){const b=new B(rev([[0,0],[0,4.6],[.8,5.4],[6,5.4],[6,3.1],[22,3.1],[23.4,1.8],[23.4,0]],{seg:48}),5);const s=new THREE.Shape();for(let i=0;i<6;i++){const a=i*TAU/6;s[i?'lineTo':'moveTo'](3*Math.cos(a),3*Math.sin(a))}s.closePath();b.sub(plateX(s,-1,4.2));const m=b.mesh;m.position.set(x,y,z);m.scale.setScalar(k);return m}
export const screws=()=>part(at(6,50,Math.PI/6).map(([u,v])=>screw(0,v,u)));
export function bearing(){const out=mesh(rev([[0,33],[0,39.2],[.9,40],[17.1,40],[18,39.2],[18,33],[14.5,33.3],[12.6,35],[9,35.8],[5.4,35],[3.5,33.3]]),0),inn=mesh(rev([[0,25],[0,19.9],[.9,19],[17.1,19],[18,19.9],[18,25],[14.5,24.7],[12.6,23],[9,22.2],[5.4,23],[3.5,24.7]]),0);
 const balls=at(10,29).map(([u,v])=>mesh(new THREE.SphereGeometry(6.4,48,32).translate(9,v,u),0));
 const c=new B(rev([[2.6,27],[2.6,31],[15.4,31],[15.4,27]]),1);for(const[u,v]of at(10,29))c.sub(new THREE.SphereGeometry(7.0,32,20).translate(9,v,u));return part(out,inn,balls,c.mesh)}
export function housing(){// bore along X, feet down
 const L=64,b=new B(rev([[0,40],[0,60],[L,60],[L,40]]),0);
 const s=new THREE.Shape();s.moveTo(-52,0);s.lineTo(-66,-60);s.lineTo(66,-60);s.lineTo(52,0);s.closePath();b.add(plateX(s,12,40));
 b.add(new THREE.BoxGeometry(L,14,196).translate(L/2,-67,0));
 for(const z of[-84,84]){b.add(new THREE.CylinderGeometry(12,12,5,48).translate(L/2,-58,z));b.sub(new THREE.CylinderGeometry(6,6,60,40).translate(L/2,-66,z))}
 b.add(new THREE.CylinderGeometry(9,9,16,48).translate(L/2,62,0));b.sub(new THREE.CylinderGeometry(3.4,3.4,60,32).translate(L/2,60,0));
 b.sub(cyl(-1,L+1,40.05));b.add(rev([[24,33],[30,33],[30,44],[24,44]]));
 for(const[u,v]of at(6,50,Math.PI/6)){b.sub(cyl(-1,16,3.1,{seg:32}).translate(0,v,u));b.sub(cyl(L-16,L+1,3.1,{seg:32}).translate(0,v,u))}
 b.sub(box(L/2,-76,0,L+2,8,90));
 // quarter cut towards the viewer (upper, +z)
 b.sub(box(L/2-7,60,60,L-14+.02,120,120),2);return part(b.mesh)}
export function springs(){const cone=(x,f)=>rev(f?[[x,20],[x+7,37],[x+9.4,36.2],[x+2.4,19.4]]:[[x+7,20],[x,37],[x+2.4,37.8],[x+9.4,20.6]]);
 return part(mesh(cone(0,1),1),mesh(cone(13,0),1),mesh(cone(26,1),1),mesh(rev([[44,20],[44,31],[45,32],[53,32],[54,31],[54,20]]),0))}
export function shaft(){const b=new B(rev([[0,0],[0,11],[1.6,12.6],[46,12.6],[46,17],[47.6,18.9],[78,18.9],[78,17.4],[81,17.4],[81,24],[82,25],[118,25],[119,24],[119,18.9],[150,18.9],[150,17.2],[153,17.2],[153,15],[186,15],[188,13],[188,0]]),0);
 const k=(x0,x1,r,w,d)=>{const s=new THREE.Shape();s.absarc(x0+w,0,w,Math.PI/2,Math.PI*1.5);s.absarc(x1-w,0,w,-Math.PI/2,Math.PI/2);s.closePath();return ext(s,d).rotateX(-Math.PI/2).translate(0,r,0)};
 b.sub(k(8,40,8.6,4,20));b.sub(rev([[-1,0],[3.4,0],[-1,4.6]]));const m=mesh(k(8.4,39.6,8.6,3.7,6.6),1);
 return part(b.mesh,m)}

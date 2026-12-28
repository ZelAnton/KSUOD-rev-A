import {THREE,Rig,tag,part,beam,mesh,cyl,rev,fade,webp,PAL,font} from './rig.js';
export default async()=>{await font();const W=2560,H=900;const rig=new Rig(W,H,{ss:2,dir:[-.55,.34,1],target:[-150,118,0],span:760});
 // drafting board: local plane (u right, v up) tilted
 const A=1.12,cu=[0,126,0],U=[1,0,0],V=[0,Math.sin(A),-Math.cos(A)],N=[0,Math.cos(A),Math.sin(A)];const at=(u,v,n=0)=>cu.map((c,i)=>c+U[i]*u+V[i]*v+N[i]*n);
 const M=new THREE.Matrix4().makeBasis(new THREE.Vector3(...U),new THREE.Vector3(...V),new THREE.Vector3(...N)).setPosition(...cu);
 const bx=(u,v,n,w,h,d,m)=>{const k=mesh(new THREE.BoxGeometry(w,h,d).translate(u,v,n).applyMatrix4(M),m);return k};const cy=(u,v,n,r,d,m)=>mesh(new THREE.CylinderGeometry(r,r,d,64).rotateX(Math.PI/2).translate(u,v,n).applyMatrix4(M),m);
 const back=part([bx(0,0,-4,250,170,8,0),beam([-70,4,-46],[-70,4,46],14,8,5),beam([70,4,-46],[70,4,46],14,8,5),beam([-70,6,-6],[-70,126,-10],10,12,5),beam([70,6,-6],[70,126,-10],10,12,5),beam([-70,40,-7],[70,40,-7],7,7,5),bx(0,-88,4,250,4,16,0)]);
 const hu=-14,hv=6;const front=part([bx(0,84,5,236,7,6,0),bx(-60,86,8,20,16,8,5),bx(-60,3,7,8,158,5,0),bx(-60,hv,10,18,20,8,5),bx((-60+hu)/2,hv,12,-(-60-hu),7,4,0),cy(hu,hv,12,15,9,0),cy(hu,hv,18,10,5,1),bx(hu+44,hv-9,10,88,9,2,3),bx(hu-9,hv-46,10,9,76,2,3)]);
 tag(back);tag(front);const files={};
 for(const t of['light','dark']){const C=PAL[t],c=rig.canvas(),x=c.getContext('2d');for(let i=-9;i<8;i++)rig.line(x,[[i*60,0,-240],[i*60,0,260]],{c:C.line,a:.2,w:1.4});for(let i=-4;i<5;i++)rig.line(x,[[-540,0,i*60],[420,0,i*60]],{c:C.line,a:.2,w:1.4});
  rig.put(x,rig.shadow(part([back.clone(),front.clone()]),t,0,{blur:16,op:.7}));rig.put(x,rig.draw(back,t));
  const o=rig.proj(...at(-112,76,.2)),p=rig.proj(...at(-111,76,.2)),q=rig.proj(...at(-112,75,.2));x.save();x.transform(p[0]-o[0],p[1]-o[1],q[0]-o[0],q[1]-o[1],o[0],o[1]);
  x.fillStyle=t==='light'?'#fdfefe':'#2f4d5a';x.fillRect(0,0,224,150);const L=(w,col,d,...pts)=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(d);x.beginPath();pts.forEach((r,i)=>i?x.lineTo(...r):x.moveTo(...r));x.stroke();x.setLineDash([])};const O=(u,v,r,w,col=C.ink,d=[])=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(d);x.beginPath();x.arc(u,v,r,0,7);x.stroke();x.setLineDash([])};
  x.strokeStyle=C.ink;x.lineWidth=.6;x.strokeRect(9,3,212,144);x.strokeRect(128,120,93,27);for(let i=1;i<5;i++)L(.25,C.inkThin,[],[128,120+i*5.4],[164,120+i*5.4]);L(.4,C.ink,[],[164,120],[164,147]);L(.4,C.ink,[],[164,129],[221,129]);
  const u=165,v=58;O(u,v,38,.8);O(u,v,30,.3,C.accent,[7,1.5,1.2,1.5]);O(u,v,19,.8);O(u,v,14,.6);for(let i=0;i<6;i++)O(u+30*Math.cos(i*1.0472+.52),v+30*Math.sin(i*1.0472+.52),3,.6);L(.3,C.accent,[8,1.5,1.2,1.5],[u-44,v],[u+44,v]);L(.3,C.accent,[8,1.5,1.2,1.5],[u,v-44],[u,v+44]);
  const pr=[[34,20],[44,20],[44,38],[74,38],[74,44],[96,44],[96,72],[74,72],[74,78],[44,78],[44,96],[34,96],[34,20]];L(.8,C.ink,[],...pr);L(.3,C.accent,[8,1.5,1.2,1.5],[26,58],[104,58]);L(.3,C.accent,[],[34,108],[96,108]);L(.25,C.inkThin,[],[34,96],[34,111]);L(.25,C.inkThin,[],[96,72],[96,111]);x.fillStyle=C.accent;x.font='500 7px Sofia';x.textAlign='center';x.fillText('62',65,106);x.restore();
  rig.put(x,rig.shadow(front,t,-9999,{blur:1,op:0}));rig.put(x,rig.draw(front,t));files['board-'+t]=webp(fade(fade(c,[[0,0],[.15,0],[.34,.8],[.44,1],[1,1]]),[[0,1],[.9,1],[1,0]],1),.86)}return{files}}

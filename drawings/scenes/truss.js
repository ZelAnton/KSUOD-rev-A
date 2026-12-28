import {THREE,Rig,tag,part,beam,mesh,fade,webp,PAL} from './rig.js';
export default async()=>{const W=2560,H=760;const rig=new Rig(W,H,{ss:2,dir:[-.42,.40,1],target:[60,34,0],span:1500});
 const bay=96,h=104,w=92;const seg=(i,full=1)=>{const o=[];const x=i*bay;for(const z of[-w/2,w/2]){o.push(beam([x,0,z],[x+bay,0,z],9,12));if(full>0)o.push(beam([x,h,z],[x+bay,h,z],9,11));o.push(beam([x,0,z],[x,h,z],7,7));if(full>0){i%2?o.push(beam([x,h,z],[x+bay,0,z],7,7)):o.push(beam([x,0,z],[x+bay,h,z],7,7))}
   for(const y of full>0?[0,h]:[0])o.push(mesh(new THREE.BoxGeometry(26,20,11).translate(x,y+(y?-3:3),z),0))}
  o.push(beam([x,0,-w/2],[x,0,w/2],8,10));if(full>0){o.push(beam([x,h,-w/2],[x,h,w/2],6,6),beam([x,h,-w/2],[x+bay,h,w/2],4,4),beam([x,h,w/2],[x+bay,h,-w/2],4,4))}o.push(beam([x+bay/2,0,-w/2],[x+bay/2,0,w/2],6,7));return o};
 const deck=(i)=>[mesh(new THREE.BoxGeometry(bay,3,w-14).translate(i*bay+bay/2,9,0),0),...[-22,-8,8,22].map(z=>mesh(new THREE.BoxGeometry(bay,4,2.4).translate(i*bay+bay/2,12.5,z),1))];
 const o=[];for(let i=1;i<9;i++){o.push(...seg(i));if(i>2)o.push(...deck(i))}o.push(...seg(0,0));
 const pier=x=>[mesh(new THREE.BoxGeometry(34,14,130).translate(x,-15,0),5),mesh(new THREE.BoxGeometry(24,260,100).translate(x,-152,0),5),mesh(new THREE.BoxGeometry(14,5,22).translate(x,-6,-w/2),1),mesh(new THREE.BoxGeometry(14,5,22).translate(x,-6,w/2),1)];
 o.push(...pier(bay*2),...pier(bay*6));const g=part(o);
 // block being lifted in
 const L=part([...[-1,1].flatMap(s=>[beam([0,0,s*w/2],[bay,0,s*w/2],9,12,1),beam([0,h,s*w/2],[bay,h,s*w/2],9,11,1),beam([0,0,s*w/2],[0,h,s*w/2],7,7,1),beam([0,h,s*w/2],[bay,0,s*w/2],7,7,1),beam([bay,0,s*w/2],[bay,h,s*w/2],7,7,1)]),beam([0,0,-w/2],[0,0,w/2],8,10,1),beam([bay,0,-w/2],[bay,0,w/2],8,10,1),beam([0,h,-w/2],[0,h,w/2],6,6,1),beam([bay,h,-w/2],[bay,h,w/2],6,6,1)]);const D=[-206,16,0];L.position.set(...D);const all=part([g,L]);tag(all);
 const files={};for(const t of['light','dark']){const P=PAL[t],c=rig.canvas(),x=c.getContext('2d');
  // planned bays as thin lines
  const N=(i)=>{const X=i*bay;for(const z of[-w/2,w/2]){for(const p of[[[X,0,z],[X+bay,0,z]],[[X,h,z],[X+bay,h,z]],[[X,0,z],[X,h,z]],Math.abs(i%2)?[[X,h,z],[X+bay,0,z]]:[[X,0,z],[X+bay,h,z]]])rig.line(x,p,{c:P.line,a:.62,w:1.7,dash:[12,7]})}rig.line(x,[[X,0,-w/2],[X,0,w/2]],{c:P.line,a:.5,w:1.5,dash:[12,7]})};for(let i=-7;i<1;i++)N(i);
  for(const X of[-2*bay,-6*bay]){for(const u of[-12,12])rig.line(x,[[X+u,-10,50],[X+u,-300,50]],{c:P.line,a:.5,w:1.6,dash:[12,7]})}
  const top=[D[0]+bay/2,h+170,0];for(const a of[0,bay])for(const s of[-1,1])rig.line(x,[[D[0]+a,D[1]+h,s*w/2],top],{c:P.ink,a:.85,w:1.8});rig.line(x,[top,[top[0],700,0]],{c:P.ink,a:.85,w:2.4});
  rig.line(x,[[-760,0,w/2],[1000,0,w/2]],{c:P.accent,a:.55,w:1.6,dash:[24,6,4,6]});
  rig.put(x,rig.draw(all,t));files['truss-'+t]=webp(fade(fade(c,[[0,0],[.2,.55],[.42,1],[1,1]]),[[0,.35],[.12,1],[.78,1],[1,0]],1),.85)}return{files}}

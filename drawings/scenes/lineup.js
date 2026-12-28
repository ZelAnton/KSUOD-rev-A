import {THREE,Rig,tag,part,fade,webp,PAL} from './rig.js';import * as P from './parts.js';
export default async()=>{const W=2560,H=760;const rig=new Rig(W,H,{ss:2,dir:[-.5,.95,1],target:[-20,40,-34],span:1180});const o=[];
 const up=(m,x,z,y=0)=>{const g=new THREE.Group();m.rotation.z=Math.PI/2;g.add(m);g.position.set(x,y,z);o.push(g);return g};
 const lie=(m,x,z,ry,y)=>{const g=new THREE.Group();g.add(m);g.position.set(x,y,z);g.rotation.y=ry;o.push(g);return g};
 lie(P.housing(),-10,-120,0,74);up(P.coupling(),-190,40,18);up(P.cover(),0,86,0).children[0].rotation.z=-Math.PI/2;o.at(-1).position.y=20;up(P.bearing(),150,60);
 lie(P.shaft(),170,-70,-.35,25);const s=P.springs();up(s,290,92,-1);for(let i=0;i<6;i++){const k=P.screw(0,0,0,1.5);const g=new THREE.Group();k.rotation.z=-Math.PI/2;g.add(k);g.position.set(404+(i%3)*34,36,30+(i/3|0)*52);o.push(g)}
 
 const g=part(o);tag(g);const files={};for(const t of['light','dark']){const C=PAL[t],c=rig.canvas(),x=c.getContext('2d');for(let i=-8;i<11;i++)rig.line(x,[[i*80,0,-480],[i*80,0,480]],{c:C.line,a:.22,w:1.4});for(let i=-5;i<6;i++)rig.line(x,[[-640,0,i*80],[840,0,i*80]],{c:C.line,a:.22,w:1.4});
  rig.put(x,rig.shadow(g,t,0,{blur:11,op:.9}));rig.put(x,rig.draw(g,t));files['lineup-'+t]=webp(fade(fade(c,[[0,0],[.12,0],[.3,.8],[.4,1],[1,1]]),[[0,.3],[.14,1],[.88,1],[1,0]],1),.86)}return{files}}

import {THREE,Rig,tag,bbox,webp,fade} from './rig.js';import * as P from './parts.js';
export default async()=>{const W=2400,H=1600;const rig=new Rig(W,H,{ss:2,dir:[-1,.62,.98],target:[-20,-6,0],span:640});
 // assembled x offsets, exploded shift
 const defs=[['shaft',P.shaft,-20,214],['springs',P.springs,64,84],['housing',P.housing,0,0],['bearing',P.bearing,3,-94],['cover',()=>{const g=P.cover();return g},-11,-164],['screws',P.screws,-14,-212],['coupling',P.coupling,-58,-262]];
 const files={},meta={W,H,parts:[]};const o=rig.proj(0,0,0),e=rig.proj(100,0,0);meta.axis=[(e[0]-o[0])/100,(e[1]-o[1])/100];meta.o=o;
 const full={light:rig.canvas(),dark:rig.canvas()};
 for(const[n,f,x0,ex]of defs){const g=tag(f());g.position.set(x0,0,0);
  for(const t of['light','dark']){const c=rig.draw(g,t);const x=full[t].getContext('2d');x.drawImage(c,ex*meta.axis[0],ex*meta.axis[1]);const b=bbox(c);files[`hero-${n}-${t}`]=webp(b.c,.86);if(t==='light')meta.parts.push({n,ex,x:b.x,y:b.y,w:b.w,h:b.h})}}
 for(const t in full)files['_hero-'+t]=webp(full[t]);return{files,meta}}

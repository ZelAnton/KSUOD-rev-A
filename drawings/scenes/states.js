// The states of the part as one row of five equal cells. A cell keeps its part at the left edge, above the text of the step.
import {Rig,tag,part,webp} from './rig.js';import {states,right} from './route.js';
const CELL=180,LEFT=64;
export default async()=>{const rig=new Rig(1000,207,{ss:4,dir:[-.35,.62,1],target:[0,60,0],span:CELL*5}),r=right(rig),files={};
 const g=part(states().map((o,i)=>{const k=(i-2.5)*CELL+LEFT;o.position.set(r.x*k,0,r.z*k);if(i)o.rotation.y=-.5;return o}));tag(g);
 for(const t of['light','dark']){const c=rig.canvas(),x=c.getContext('2d');rig.put(x,rig.shadow(g,t,0,{blur:5,op:.8}));rig.put(x,rig.draw(g,t));files['states-'+t]=webp(c,.86)}
 return{files,meta:{}}}

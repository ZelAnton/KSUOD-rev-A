import {THREE,Rig,B,tag,part,mesh,rev,cyl,ext,fade,webp,PAL} from './rig.js';
class H extends THREE.Curve{constructor(f){super();this.f=f}getPoint(t,o=new THREE.Vector3()){return o.set(...this.f(t))}}
const tube=(f,n,r,m)=>mesh(new THREE.TubeGeometry(new H(f),n,r,20,false),m);
const comp=(R0,R1,h,n,w,m)=>{const b=new B(new THREE.TubeGeometry(new H(t=>{const e=t<.12?t/.12*.0+0:t>.88?1:(t-.12)/.76;const s=e*e*(3-2*e)*.25+e*.75;const R=R0+(R1-R0)*s;const a=t*n*Math.PI*2;const y=w+(h-2*w)*s+(t<.12?(t/.12-1)*w*1.6+ w*1.6*(1-t/.12):0);return[R*Math.cos(a),y,R*Math.sin(a)]}),n*72,w,20,false).toNonIndexed(),m);return b.mesh};
const caps=(f,r,m)=>[0,1].map(t=>{const s=mesh(new THREE.SphereGeometry(r,24,16),m);s.position.set(...f(t));return s});
export default async()=>{const W=2560,Hh=760;const rig=new Rig(W,Hh,{ss:2,dir:[-.62,.66,1],target:[60,62,-10],span:1120});const o=[];
 const put=(m,x,z,ry=0,y=0)=>{const g=new THREE.Group();g.add(...[m].flat());g.position.set(x,y,z);g.rotation.y=ry;o.push(g);return g};
 put(comp(40,40,170,7.5,6.5,0),40,-60);put(comp(52,24,120,6,5.5,1),160,-20);put(comp(26,26,96,8,3.6,0),-58,20);put(comp(16,16,60,9,2.4,1),96,78);
 // disc spring stack
 const cone=(x,f)=>rev(f?[[x,18],[x+3,18],[x+11,42],[x+8,42]]:[[x+8,18],[x+11,18],[x+3,42],[x,42]]);const st=[];for(let i=0;i<5;i++){const m=mesh(cone(i*11.4,i%2),1);st.push(m)}const sg=part(st);sg.rotation.z=Math.PI/2;put(sg,262,40);
 // torsion spring lying
 const tf=t=>{const L=46;if(t<.1)return[-26,26-0*L,(t/.1-1)*70+0].map((v,i)=>i===2?v:v);if(t>.9)return[26+0,26,((t-.9)/.1)*-70];const s=(t-.1)/.8,a=s*Math.PI*2*6.0;return[-26+52*s,26*Math.cos(a),26*Math.sin(a)]};
 put([tube(tf,900,4.2,0),...caps(tf,4.2,0)],250,-110,.5,30.4);
 // splined shaft
 const b=new B(rev([[0,0],[0,15],[2,17],[70,17],[70,25],[72,27],[96,27],[98,25],[98,21],[190,21],[192,19],[192,0]]),0);for(let i=0;i<8;i++){const c=new THREE.BoxGeometry(60,14,7.5).translate(161,25.2,0);c.rotateX(i*Math.PI/4+.2);b.sub(c)}b.sub(rev([[-1,0],[4,0],[-1,5]]));for(let i=0;i<4;i++)b.sub(rev([[14+i*0,16],[17,16],[17,20],[14,20]]));put(b.mesh,320,118,.32,27);
 const g=part(o);tag(g);const files={};
 for(const t of['light','dark']){const P=PAL[t],c=rig.canvas(),x=c.getContext('2d');for(let i=-5;i<8;i++){rig.line(x,[[i*90-40,0,-380],[i*90-40,0,380]],{c:P.line,a:.24,w:1.4});}for(let i=-3;i<5;i++)rig.line(x,[[-420,0,i*90-20],[760,0,i*90-20]],{c:P.line,a:.24,w:1.4});
  rig.put(x,rig.shadow(g,t,0,{blur:10,op:.9}));rig.put(x,rig.draw(g,t));for(const[X,Z,h]of[[40,-60,176],[160,-20,126],[-58,20,102]])rig.line(x,[[X,h-4,Z],[X,h+26,Z]],{c:P.accent,w:2,dash:[20,6,4,6]});
  files['springs-'+t]=webp(fade(fade(c,[[0,0],[.10,0],[.27,.85],[.36,1],[1,1]]),[[0,.5],[.12,1],[.9,1],[1,0]],1),.86)}return{files}}

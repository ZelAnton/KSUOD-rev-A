import {THREE,Rig,tag,part,fade,webp,PAL,K,font} from './rig.js';import * as P from './parts.js';
export default async()=>{await font();const W=2560,H=1000;const rig=new Rig(W,H,{ss:2,dir:[-.78,.74,1],target:[-190,196,40],span:1280});
 const files={};const SW=420,SH=297;// sheet A3, u along +x, v along +z
 const g=part();const add=(f,x,ry=0)=>{const o=f();o.position.x=x;g.add(o)};add(P.housing,0);add(P.bearing,4);add(P.shaft,-20);add(P.cover,-13);tag(g);const G=new THREE.Group();g.scale.setScalar(.92);G.add(g);G.position.set(-10,250,6);
 for(const t of['light','dark']){const C=PAL[t],c=rig.canvas(),x=c.getContext('2d');const ink=C.ink,thin=C.inkThin;
  const paper=t==='light'?'rgba(255,255,255,.80)':'rgba(48,75,88,.88)';
  const sheet=(y,dx,dz,draw)=>{const O=[-SW/2+dx,y,-SH/2+dz];const a=rig.proj(...O),b=rig.proj(O[0]+1,y,O[2]),d=rig.proj(O[0],y,O[2]+1);
   x.save();x.transform(b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],a[0],a[1]);
   x.save();x.shadowColor=C.shadow;x.shadowBlur=34*K;x.shadowOffsetX=16*K;x.shadowOffsetY=26*K;x.fillStyle=paper;x.fillRect(0,0,SW,SH);x.restore();
   x.lineCap='round';x.strokeStyle=thin;x.lineWidth=.45;x.strokeRect(0,0,SW,SH);x.strokeStyle=ink;x.lineWidth=.9;x.strokeRect(20,5,SW-25,SH-10);
   // title block 185x55
   const tx=SW-5-185,ty=SH-5-55;x.lineWidth=.8;x.strokeRect(tx,ty,185,55);x.lineWidth=.35;x.beginPath();for(let i=1;i<11;i++){x.moveTo(tx,ty+i*5);x.lineTo(tx+65,ty+i*5)}x.stroke();x.lineWidth=.7;x.beginPath();for(const u of[7,17,40,55,65]){x.moveTo(tx+u,ty);x.lineTo(tx+u,ty+55)}x.moveTo(tx+65,ty+15);x.lineTo(tx+185,ty+15);x.moveTo(tx+135,ty+15);x.lineTo(tx+135,ty+55);x.moveTo(tx+65,ty+40);x.lineTo(tx+185,ty+40);x.moveTo(tx+135,ty+20);x.lineTo(tx+185,ty+20);x.stroke();
   draw(x);x.restore()};
  const L=(p,w=.8,d=[],col=ink)=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(d);x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();x.setLineDash([])};
  const O=(u,v,r,w=.8,d=[],col=ink)=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(d);x.beginPath();x.arc(u,v,r,0,7);x.stroke();x.setLineDash([])};
  const ax=[14,2.5,2,2.5],T=(s,u,v,z=9,col=ink,al='left')=>{x.fillStyle=col;x.font=`500 ${z}px Sofia`;x.textAlign=al;x.fillText(s,u,v)};
  const hatch=(pts)=>{x.save();x.beginPath();pts.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=t==='light'?'rgba(160,215,230,.35)':'rgba(110,190,210,.42)';x.fill();x.clip();x.strokeStyle=C.hatch;x.lineWidth=.4;x.beginPath();for(let i=-300;i<700;i+=4){x.moveTo(i,300);x.lineTo(i+300,0)}x.stroke();x.restore();x.strokeStyle=ink;x.lineWidth=.9;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.stroke()};
  // bottom: requirements / spec list
  const spec=()=>{L([[20,20],[SW-5,20]],.8);const cols=[20,30,40,130,250,300,SW-5];for(const u of cols)L([[u,5],[u,SH-60]],.6);for(let i=0;i<24;i++)L([[20,20+i*9.2],[SW-5,20+i*9.2]],.3,[],thin);for(let i=0;i<17;i++){if(i%6===0)continue;L([[44,26.2+i*9.2],[44+52+((i*37)%28),26.2+i*9.2]],1.6,[],thin);L([[135,26.2+i*9.2],[135+60+((i*53)%50),26.2+i*9.2]],1.6,[],thin);T(String(i),35,28.6+i*9.2,6.5,ink,'center')}};
  const front=()=>{const u=130,v=130;O(u,v,86);O(u,v,82,.35);O(u,v,70,.35,ax,C.accent);O(u,v,56);O(u,v,34);O(u,v,28,.8);for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;O(u+70*Math.cos(a),v+70*Math.sin(a),7);O(u+70*Math.cos(a),v+70*Math.sin(a),4.2,.5)}L([[u-98,v],[u+98,v]],.4,ax,C.accent);L([[u,v-98],[u,v+98]],.4,ax,C.accent);
   const s=300,k=(z)=>[[s,v+z*86],[s+12,v+z*86],[s+12,v+z*56],[s+26,v+z*56],[s+26,v+z*46],[s+16,v+z*46],[s+16,v+z*28],[s,v+z*28]];hatch(k(-1));hatch(k(1));L([[s-12,v],[s+44,v]],.4,ax,C.accent);L([[s,v-28],[s,v+28]],.8);L([[s+16,v-28],[s+16,v+28]],.8);L([[s+26,v-46],[s+26,v+46]],.8);
   L([[s+12,v-86],[s+62,v-86]],.35,[],thin);L([[s+12,v+86],[s+62,v+86]],.35,[],thin);L([[s+57,v-86],[s+57,v+86]],.4,[],C.accent);x.save();x.translate(s+54,v);x.rotate(-Math.PI/2);T('⌀120',0,0,10,C.accent,'center');x.restore()};
  const map=()=>{for(let i=0;i<7;i++){const y=26+i*28;x.strokeStyle=thin;x.lineWidth=.5;x.strokeRect(34,y,120,20);L([[40,y+7],[92,y+7]],1.4,[],thin);L([[40,y+13],[76,y+13]],1.4,[],thin);if(i<6)L([[94,y+20],[94,y+28]],.7,[],C.accent);T(String((i+1)*5).padStart(3,'0'),148,y+13,8,ink,'right')}const v=120,p=[[196,v-46],[210,v-46],[210,v-22],[262,v-22],[262,v-17],[320,v-17],[320,v-12],[380,v-12],[380,v+12],[320,v+12],[320,v+17],[262,v+17],[262,v+22],[210,v+22],[210,v+46],[196,v+46]];L([...p,p[0]],.9);for(const u of[210,262,320])L([[u,v-(u===210?46:u===262?22:17)],[u,v+(u===210?46:u===262?22:17)]],.8);L([[186,v],[392,v]],.4,ax,C.accent);L([[196,v+46],[196,v+72]],.35,[],thin);L([[380,v+12],[380,v+72]],.35,[],thin);L([[196,v+67],[380,v+67]],.4,[],C.accent);T('184',288,v+63,10,C.accent,'center')};
  sheet(0,-46,34,map);sheet(74,-16,12,spec);sheet(148,14,-10,front);
  // shadow of the unit on the top sheet
  x.save();x.globalAlpha=.8;rig.put(x,rig.shadow(G,t,150,{blur:12}));x.restore();rig.put(x,rig.draw(G,t));
  files['sheets-'+t]=webp(fade(c,[[0,1],[1,1]]),.86)}return{files}}

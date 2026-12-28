import {THREE,Rig,tag,part,prism,fade,webp,PAL,font} from './rig.js';
const poly=p=>{const s=new THREE.Shape();p.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));s.closePath();return s};
const fil=(p,r)=>{const s=new THREE.Shape();const n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=b[2]||r;const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v);const A=[b[0]+u[0]/lu*R,b[1]+u[1]/lu*R],C=[b[0]+v[0]/lv*R,b[1]+v[1]/lv*R];i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(b[0],b[1],...C)}s.closePath();return s};
const S={L:(a=50,t=7)=>fil([[0,0,.8],[a,0,.8],[a,t,3],[t,t,6],[t,a,3],[0,a,.8]],1),
 C:(h=64,b=30,t=5,f=7)=>fil([[0,0,.8],[b,0,.8],[b,f,3],[t,f,5],[t,h-f,5],[b,h-f,3],[b,h,.8],[0,h,.8]],1),
 I:(h=70,b=40,t=5,f=7)=>fil([[0,0,.8],[b,0,.8],[b,f,1.5],[b/2+t/2,f,5],[b/2+t/2,h-f,5],[b,h-f,1.5],[b,h,.8],[0,h,.8],[0,h-f,1.5],[b/2-t/2,h-f,5],[b/2-t/2,f,5],[0,f,1.5]],1),
 T:(h=46,b=46,t=6)=>fil([[0,0,.8],[b,0,.8],[b,t,2],[b/2+t/2,t,4],[b/2+t/2,h,2],[b/2-t/2,h,2],[b/2-t/2,t,4],[0,t,2]],1),
 O:(r=24,w=5)=>{const s=new THREE.Shape();s.absarc(r,r,r,0,Math.PI*2);const h=new THREE.Path();h.absarc(r,r,r-w,0,Math.PI*2,true);s.holes.push(h);return s},
 Q:(a=44,w=5)=>{const s=fil([[0,0],[a,0],[a,a],[0,a]],6);const h=fil([[w,w],[w,a-w],[a-w,a-w],[a-w,w]],3);s.holes.push(h);return s},
 X:(r=20)=>poly(Array.from({length:6},(_,i)=>[r+r*Math.cos(i*Math.PI/3),r+r*Math.sin(i*Math.PI/3)])),
 D:(r=18)=>{const s=new THREE.Shape();s.absarc(r,r,r,0,Math.PI*2);return s},K:(a=30)=>poly([[0,0],[a,0],[a,a],[0,a]]),P:(a=56,t=9)=>poly([[0,0],[a,0],[a,t],[0,t]]),
 R:()=>fil([[0,0,1],[56,0,1],[56,5,1],[34,11,5],[32,42,4],[42,47,2],[42,58,5],[14,58,5],[14,47,2],[24,42,4],[22,11,5],[0,5,1]],1)};
export default async()=>{await font();const W=2560,H=760;const rig=new Rig(W,H,{ss:2,dir:[-.72,.80,1],target:[92,84,-40],span:1190});
 // rows from back to front: [shape, x, z, height, mat]
 const L=[['I',[],-60,-150,176],['O',[30,5],30,-160,140,1],['C',[],120,-150,196],['L',[56,8],215,-140,120],['Q',[50,5],300,-160,168],['R',[],392,-150,112],['T',[],490,-140,150],['X',[24],580,-150,96,1],
 ['Q',[38,4],-150,-70,96],['X',[21],-62,-62,122,1],['L',[],20,-70,150],['R',[],108,-72,84],['D',[17],200,-52,132],['I',[60,34],268,-72,108],['O',[26,4],350,-60,150],['P',[],432,-44,74],['C',[54,26],520,-64,122],
 ['T',[40,40],-120,30,58],['D',[13],-36,40,82,1],['C',[52,24],26,20,70],['Q',[30,4],96,36,104],['O',[18,3],170,36,64],['K',[24],236,34,90],['L',[42,6],304,28,56],['X',[15],384,36,72,1],['I',[50,28],446,20,60],['P',[40,7],-10,112,34],['O',[14,3],70,104,46],['L',[34,5],140,104,30],['K',[18],216,104,42],['D',[10],284,108,28,1]];
 const g=part(L.map(([k,a,x,z,h,m=0])=>{const p=prism(S[k](...a),h*.66,m,2);p.position.set(x,0,z+40);return p}));tag(g);
 const files={};for(const t of['light','dark']){const P=PAL[t],c=rig.canvas(),x=c.getContext('2d');
  for(let i=-3;i<9;i++){rig.line(x,[[i*90-20,0,-420],[i*90-20,0,420]],{c:P.line,a:.28,w:1.4});}for(let i=-3;i<4;i++)rig.line(x,[[-420,0,i*90],[900,0,i*90]],{c:P.line,a:.28,w:1.4});
  rig.put(x,rig.shadow(g,t,0,{blur:9,op:.95}));rig.put(x,rig.draw(g,t));
  // dimensions
  const dim=(a,b,o,txt)=>{const p=a.map((v,i)=>v+o[i]),q=b.map((v,i)=>v+o[i]);rig.line(x,[a,a.map((v,i)=>v+o[i]*1.15)],{c:P.line,w:1.8});rig.line(x,[b,b.map((v,i)=>v+o[i]*1.15)],{c:P.line,w:1.8});rig.line(x,[p,q],{c:P.accent,w:2});for(const[m,n]of[[p,q],[q,p]]){const M=rig.proj(...m),N=rig.proj(...n),A=Math.atan2(N[1]-M[1],N[0]-M[0]);x.fillStyle=P.accent;x.beginPath();x.moveTo(...M);x.lineTo(M[0]+15*Math.cos(A-.18),M[1]+15*Math.sin(A-.18));x.lineTo(M[0]+15*Math.cos(A+.18),M[1]+15*Math.sin(A+.18));x.fill()}const M=rig.proj(...p.map((v,i)=>(v+q[i])/2));const p1=rig.proj(...p),q1=rig.proj(...q);let A=Math.atan2(q1[1]-p1[1],q1[0]-p1[0]);if(A>Math.PI/2||A<=-Math.PI/2+.01)A+=Math.PI;if(Math.abs(A-Math.PI/2)<.02)A=-Math.PI/2;x.save();x.translate(...M);x.rotate(A);x.font='500 25px Sofia';x.textAlign='center';x.fillStyle=P.accent;x.fillText(txt,0,-9);x.restore()};
  dim([-10,0,152],[46,0,152],[0,0,52],'56');dim([446,0,60],[496,0,60],[0,0,74],'50');dim([140,0,144],[140,20,144],[-30,0,0],'20');
  files['profiles-'+t]=webp(fade(fade(c,[[0,0],[.10,0],[.27,.85],[.36,1],[1,1]]),[[0,.4],[.14,1],[.9,1],[1,.0]],1),.84)}return{files}}

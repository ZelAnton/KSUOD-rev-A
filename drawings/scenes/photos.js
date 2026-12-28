import {fade,webp} from './rig.js';
const load=async n=>{const i=new Image();i.src='/source/'+n+'.webp';await i.decode();return i};
const hsl=(r,g,b)=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]};
const rgb=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]};
const mix=(a,b,t)=>a+(b-a)*t;
export default async()=>{const files={};const run=(im,W,H,sy,sh,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,sy*im.height,im.width,sh*im.height,0,0,W,H);const d=x.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const o=f(p[i]/255,p[i+1]/255,p[i+2]/255,(i/4)%W/W,((i/4)/W|0)/H);p[i]=o[0]*255;p[i+1]=o[1]*255;p[i+2]=o[2]*255;p[i+3]=(o[3]??1)*255}x.putImageData(d,0,0);return c};
 const lum=(r,g,b)=>.299*r+.587*g+.114*b,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const paper=[243/255,247/255,247/255],night=[19/255,33/255,42/255];
 // line art: tone to ink with alpha
 const art=(ink,g)=>(r,G,b)=>{const l=lum(r,G,b);let k=1-ss(.18,.93,l);k=Math.pow(k,g);return[...ink,k<.035?0:Math.round(Math.min(1,k)*63)/63]};
 // The bogie for the dark theme: the page around it is found from the border, up to the dark contour. The body gets metal tones.
 const solid=(im,W,H)=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const w=c.width,h=c.height,d=x.getImageData(0,0,w,h),p=d.data,L=new Float32Array(w*h);
  for(let i=0;i<L.length;i++)L[i]=lum(p[i*4],p[i*4+1],p[i*4+2])/255;
  const wall=new Uint8Array(w*h);for(let y=1;y<h-1;y++)for(let u=1;u<w-1;u++){const i=y*w+u;if(L[i]<.62){wall[i]=1;wall[i+1]=1;wall[i+w]=1}}
  const out=new Uint8Array(w*h),q=[];const go=i=>{if(!out[i]&&!wall[i]){out[i]=1;q.push(i)}};for(let u=0;u<w;u++){go(u);go((h-1)*w+u)}for(let y=0;y<h;y++){go(y*w);go(y*w+w-1)}
  while(q.length){const i=q.pop(),u=i%w;if(u)go(i-1);if(u<w-1)go(i+1);if(i>=w)go(i-w);if(i<w*(h-1))go(i+w)}
  const tone=[[.10,.17,.21],[.27,.42,.49],[.58,.72,.77]];
  for(let y=0;y<h;y++)for(let u=0;u<w;u++){const i=y*w+u;let a=0;if(y&&u&&y<h-1&&u<w-1){for(let v=-1;v<2;v++)for(let t=-1;t<2;t++)a+=1-out[i+v*w+t];a/=9}const n=ss(.18,.97,L[i]),k=n<.5?[tone[0],tone[1],n*2]:[tone[1],tone[2],n*2-1];
   for(let j=0;j<3;j++)p[i*4+j]=255*mix(k[0][j],k[1][j],k[2]);p[i*4+3]=255*a}
  x.putImageData(d,0,0);const o=document.createElement('canvas');o.width=W;o.height=H;const z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(c,0,0,W,H);return o};
 const bog=await load('bogie');files['bogie-light']=webp(run(bog,1500,750,0,1,art([.17,.33,.39],1)),.8);files['bogie-dark']=webp(solid(bog,1500,750),.8);
 const grade=(sat,H0)=>(r,g,b)=>{const[h,s,l]=hsl(r,g,b);return rgb(h>150&&h<260?mix(h,H0,.75):h,s*sat,mix(l,1,.10))};
 // The photo in the dark theme keeps its daylight colors. It is a little darker, and its blue tones are weaker. site.css darkens the side with the text.
 // The scale is the same for all channels: a change of lightness in HSL makes the noise of the white areas pink.
 const day=(r,g,b)=>{const y=lum(r,g,b),k=mix(1,.8,ss(0,.08,b-r));return[r,g,b].map(c=>(y+(c-y)*k)*.88)};
 // The -w files are for wide screens: the page has room for the left side of the photo there, and it balances the right side.
 const both=(name,make,sides,vert)=>{for(const[t,d]of[['light',0],['dark',1]])for(const[w,k]of[['',0],['-w',1]])if(sides[k][d])files[name+'-'+t+w]=webp(fade(fade(make(d),sides[k][d]),vert[d],1),.84)};
 const tr=await load('train');both('train',d=>run(tr,2000,667,0,1,d?day:grade(.62,192)),[
  [[[0,0],[.12,.35],[.4,.85],[.55,1],[1,1]],[[0,1],[1,1]]],
  [[[0,1],[.12,.9],[.2,.6],[.4,.85],[.55,1],[1,1]],0]],[[[0,0],[.22,.9],[.86,1],[1,0]],[[0,0],[.1,1],[.86,1],[1,0]]]);
 const cal=await load('callipers');both('desk',d=>run(cal,2000,667,0,1,d?(r,g,b)=>{const l=lum(r,g,b);return rgb(207,.13,.12+.36*Math.pow(l,1.5))}:grade(.6,196)),[
  Array(2).fill([[0,0],[.5,0],[.72,.55],[.84,1],[1,1]]),
  [[[0,1],[.1,.9],[.19,0],[.5,0],[.72,.55],[.84,1],[1,1]],[[0,.75],[.06,.55],[.12,.25],[.2,0],[.5,0],[.72,.55],[.84,1],[1,1]]]],Array(2).fill([[0,1],[.8,1],[1,0]]));
 return{files}}

// Calcula a luz da biblioteca por tracado de raios (candeeiros, lustres, janelas, lareira, com 3 ressaltos)
// e grava-a num volume 3D: app/data/luz.bin. Uso: node tools/luz.mjs   (so e preciso se mudar o numero de alcovas)
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {P,HW,T,SD,WX,TOP,LOBBY,LOUNGE,GY,UY} from '../src/dims.js';
const AQ=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const D=P/20,NX=37,NY=51,SPP=+(process.env.SPP||160);
function alcovas(){const d=JSON.parse(fs.readFileSync(AQ+'/app/data/livros.json','utf8')),c=d.sec.map(()=>0);d.s.forEach(s=>c[s]++);let t=c.map(n=>Math.ceil(n/720)).reduce((a,b)=>a+b);return (t+(t&1))/2}
const A=isMainThread?alcovas():workerData.A,Z0=LOBBY,Z1=-A*P-LOUNGE,NZ=Math.round((Z0-Z1)/D)+1;
const gx=HW-.12,SX=HW+SD,SY=TOP+.17,VR=HW-.05,VH=2.35,VY=UY+.3,BX=4.75;
const livre=(x,y,z)=>{x=Math.abs(x);if(y<.01||z>Z0-.02||z<Z1+.02)return false;if(y<GY){if(x>WX-.03)return false;if(x>HW-.03&&x<SX&&y<SY){const k=Math.round(-z/P);if(k>=0&&k<=A&&Math.abs(z+k*P)<T/2+.02)return false}return true}
 if(y<GY+.12)return x<gx;if(y<UY)return x<BX-.02;if(y<VY)return x<HW-.12;return(x/VR)**2+((y-VY)/VH)**2<.96};
// ---- raio contra a sala; devolve distancia e guarda normal e cor
const N=[0,0,0],K=[0,0,0];let hn=0;
const C={chao:[.34,.20,.11],pass:[.27,.055,.05],livros:[.40,.30,.21],mad:[.20,.105,.055],par:[.055,.125,.09],gesso:[.42,.32,.22],abo:[.20,.15,.09],topo:[.16,.08,.045]};
function raio(ox,oy,oz,dx,dy,dz,mx,cor){let t=mx,id=0,sg=0;const ix=1/dx,iy=1/dy,iz=1/dz;let q,x,y;
 if(dy<0){q=-oy*iy;if(q>1e-4&&q<t){t=q;id=1}}
 q=((dz>0?Z0:Z1)-oz)*iz;if(q>1e-4&&q<t){t=q;id=2}
 const plx=(X,i,y0,y1)=>{for(const s of[-1,1]){const q=(s*X-ox)*ix;if(q>1e-4&&q<t){const y=oy+dy*q;if(y>y0&&y<y1){t=q;id=i;sg=s}}}};
 const ply=(Y,i,x0)=>{const q=(Y-oy)*iy;if(q>1e-4&&q<t&&Math.abs(ox+dx*q)>x0){t=q;id=i}};
 plx(WX,3,0,GY);if(dy>0&&oy<GY)ply(GY,4,gx);if(dy<0&&oy>GY)ply(GY+.1,5,gx);plx(gx,6,GY-.05,GY+.2);plx(BX,7,GY,UY);if(dy>0)ply(UY,8,HW);plx(HW,9,UY,VY);
 if(oy+dy*t>VY||oy>VY){const a=dx*dx/VR/VR+dy*dy/VH/VH,b=ox*dx/VR/VR+(oy-VY)*dy/VH/VH,c=ox*ox/VR/VR+(oy-VY)**2/VH/VH-1,D2=b*b-a*c;if(D2>0){q=(-b+Math.sqrt(D2))/a;if(q>1e-4&&q<t&&oy+dy*q>VY){t=q;id=10}}}
 // estantes
 let za=oz,zb=oz+dz*t;if(za>zb)[za,zb]=[zb,za];const k0=Math.max(0,Math.ceil((-zb-T/2)/P)),k1=Math.min(A,Math.floor((-za+T/2)/P));
 for(let k=k0;k<=k1;k++)for(let s=-1;s<2;s+=2){const x0=s>0?HW:-SX,x1=s>0?SX:-HW,z0=-k*P-T/2,z1=-k*P+T/2;let a=(x0-ox)*ix,b=(x1-ox)*ix,n=0;if(a>b){q=a;a=b;b=q}let c=(0-oy)*iy,d=(SY-oy)*iy;if(c>d){q=c;c=d;d=q}let e=(z0-oz)*iz,f=(z1-oz)*iz;if(e>f){q=e;e=f;f=q}const i=Math.max(a,c,e),o=Math.min(b,d,f);if(i<o&&i>1e-4&&i<t){t=i;id=i===a?11:i===c?12:13;sg=s}}
 if(!cor)return t<mx;if(!id)return-1;x=ox+dx*t;y=oy+dy*t;N[0]=N[1]=N[2]=0;let c;
 switch(id){case 1:N[1]=1;c=Math.abs(x)<.95?C.pass:C.chao;break;case 2:N[2]=dz>0?-1:1;c=y<1?C.mad:C.par;break;case 3:N[0]=-sg;c=y<1?C.mad:C.par;break;case 4:N[1]=-1;c=C.gesso;break;case 5:N[1]=1;c=C.mad;break;case 6:N[0]=-sg;c=C.mad;break;case 7:N[0]=-sg;c=C.livros;break;case 8:N[1]=-1;c=C.gesso;break;case 9:N[0]=-sg;c=C.mad;break;
  case 10:{const u=-x/VR/VR,v=-(y-VY)/VH/VH,l=Math.hypot(u,v);N[0]=u/l;N[1]=v/l;c=C.abo;break}case 11:N[0]=dx>0?-1:1;c=C.mad;break;case 12:N[1]=dy>0?-1:1;c=C.topo;break;default:N[2]=dz>0?-1:1;c=C.livros}
 K[0]=c[0];K[1]=c[1];K[2]=c[2];return t}
// ---- luzes: [x,y,z, r,g,b, alcance, tipo]  tipos: 0 candeeiro de alcova, 1 lustre, 2 janela, 3 lareira, 4 candeeiro de mesa
const LZ=[];for(let k=-1;k<=A;k++)for(const s of[-1,1])LZ.push([s*4.05,2.36,-(k+.5)*P,1.00,.62,.31,8,0,2.1]);
for(let c=-1;c<=Math.floor(A/2);c++){const z=-(c+.5)*2*P;if(z<Z1+1||z>Z0-1)continue;LZ.push([0,4.5,z,1,.64,.34,14,1,3.6])}
for(let k=0;k<A;k++)for(const s of[-1,1])LZ.push([s*(WX-.06),1.95,-(k+.5)*P,.28,.46,.90,6,2,2.3]);
LZ.push([0,.5,Z1+.5,1,1,1,16,3,4.2]);LZ.push([0,.95,Z1+3.3,1,.62,.3,6,4,.55]);LZ.push([2.2,1.4,3.8,1,.62,.3,6,4,.9]);
let sd=1;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
// luz directa num ponto. n nulo: acumula em V (fluxo e direccao). com n: devolve irradiancia em E
const V=new Float64Array(8),E=[0,0,0,0];
function directa(x,y,z,n,am,w){for(const L of LZ){const Dz=L[2]-z;if(Dz>L[6]||Dz<-L[6])continue;for(let i=0;i<am;i++){let lx=L[0],ly=L[1],lz=L[2],f=L[8]/am;
  if(L[7]===0){lx+=(R()-.5)*.14;lz+=(R()-.5)*.14;ly+=(R()-.5)*.1}else if(L[7]===1){const a=R()*6.283;lx+=Math.cos(a)*.62;lz+=Math.sin(a)*.62}else if(L[7]===2){ly+=(R()-.5)*1.7;lz+=(R()-.5)*1.1}else if(L[7]===3){lx+=(R()-.5)*.8;ly+=(R()-.5)*.6}else ly+=(R()-.5)*.15;
  let dx=lx-x,dy=ly-y,dz=lz-z;const d2=dx*dx+dy*dy+dz*dz,d=Math.sqrt(d2);if(d>L[6]||d<.02)continue;dx/=d;dy/=d;dz/=d;
  const jan=Math.max(0,1-(d/L[6])**4);f*=jan*jan/(d2+.05);
  if(L[7]===0)f*=dy<-.25?.10:dy<.05?.10+.9*(dy+.25)/.3:1;/* o quebra-luz tapa para cima */ else if(L[7]===2)f*=Math.abs(dx);else if(L[7]===3)f*=Math.max(0,-dz)*.8+.2;else if(L[7]===4)f*=dy<-.5?.7:1;
  if(n){const c=n[0]*dx+n[1]*dy+n[2]*dz;if(c<=0)continue;f*=c}if(f<2e-4)continue;if(raio(x,y,z,dx,dy,dz,d-.06,0))continue;f*=w;
  if(n){if(L[7]===3)E[3]+=f;else{E[0]+=f*L[3];E[1]+=f*L[4];E[2]+=f*L[5]}}else{if(L[7]===3)V[3]+=f;else{V[0]+=f*L[3];V[1]+=f*L[4];V[2]+=f*L[5]}const l=L[7]===3?f*.6:f*(L[3]*.3+L[4]*.55+L[5]*.15);V[4]+=l*dx;V[5]+=l*dy;V[6]+=l*dz;V[7]+=l}}}}
function voxel(x,y,z){V.fill(0);directa(x,y,z,null,10,1);const w=4*Math.PI/SPP,n=[0,0,0];
 for(let s=0;s<SPP;s++){const u=1-2*(s+R())/SPP,a=6.283185*(s*.6180339887+R()*.05+0),r=Math.sqrt(1-u*u);let dx=r*Math.cos(a),dy=u,dz=r*Math.sin(a),ox=x,oy=y,oz=z;const fx=dx,fy=dy,fz=dz;const T3=[1,1,1];let a0=0,a1=0,a2=0,a3=0;
  for(let b=0;b<3;b++){const t=raio(ox,oy,oz,dx,dy,dz,99,1);if(t<0)break;n[0]=N[0];n[1]=N[1];n[2]=N[2];T3[0]*=K[0];T3[1]*=K[1];T3[2]*=K[2];ox+=dx*t+n[0]*.02;oy+=dy*t+n[1]*.02;oz+=dz*t+n[2]*.02;E[0]=E[1]=E[2]=E[3]=0;directa(ox,oy,oz,n,1,1/Math.PI);a0+=T3[0]*E[0];a1+=T3[1]*E[1];a2+=T3[2]*E[2];a3+=(T3[0]*.7+T3[1]*.3)*E[3];
   const p=6.283185*R(),q=2*R()-1,k=Math.sqrt(1-q*q);dx=n[0]+k*Math.cos(p)*.999;dy=n[1]+q*.999;dz=n[2]+k*Math.sin(p)*.999;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l}
  V[0]+=a0*w;V[1]+=a1*w;V[2]+=a2*w;V[3]+=a3*w;const l=(a0*.3+a1*.55+a2*.15+a3*.6)*w;V[4]+=l*fx;V[5]+=l*fy;V[6]+=l*fz;V[7]+=l}return V}
if(!isMainThread){const{buf,i0}=workerData,F=new Float32Array(buf),n=Atomics;const ct=new Int32Array(i0);let k;while((k=n.add(ct,0,1))<NZ){sd=k*7919+1;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const o=((k*NY+j)*NX+i)*8,x=i*D,y=j*D,z=Z0-k*D;if(!livre(x,y,z)){F[o+7]=-1;continue}const v=voxel(x||.001,y,z);for(let q=0;q<8;q++)F[o+q]=v[q]}}parentPort.postMessage(1)}
else{const t0=Date.now(),buf=new SharedArrayBuffer(NX*NY*NZ*32),i0=new SharedArrayBuffer(4),nt=Math.max(2,Math.min(10,(await import('node:os')).cpus().length-2));
 await Promise.all(Array.from({length:nt},()=>new Promise((r,j)=>{const w=new Worker(new URL(import.meta.url),{workerData:{A,buf,i0}});w.on('message',r);w.on('error',j)})));
 let F=new Float32Array(new Float32Array(buf));const n=NX*NY*NZ,ok=new Uint8Array(n);for(let i=0;i<n;i++)ok[i]=F[i*8+7]>=0?1:0;const viz=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 // alisa o ruido (so entre pontos livres) e depois prolonga a luz para dentro dos solidos
 for(let ps=0;ps<5;ps++){const O=F.slice(),k0=ok.slice();for(let k=0;k<NZ;k++)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const c=(k*NY+j)*NX+i;const al=ps<1;if(al?!k0[c]:k0[c])continue;let w=al?3:0;const s=new Float64Array(8);if(al)for(let q=0;q<8;q++)s[q]=O[c*8+q]*3;for(const[a,b,d]of viz){let I=i+a;const J=j+b,Kk=k+d;if(I<0)I=1;if(I>=NX||J<0||J>=NY||Kk<0||Kk>=NZ)continue;const e=(Kk*NY+J)*NX+I;if(!k0[e])continue;w++;for(let q=0;q<8;q++)s[q]+=O[e*8+q]*(i+a<0&&q===4?-1:1)}if(!w)continue;for(let q=0;q<8;q++)F[c*8+q]=s[q]/w;ok[c]=1}}
 const h=new Float32Array(1),hi=new Uint32Array(h.buffer),half=v=>{h[0]=Math.max(0,v);const x=hi[0],e=(x>>23&255)-112;return e<=0?0:e>30?31743:e<<10|x>>13&1023};
 const a=new Uint16Array(n*4),b=new Uint8Array(n*4);let mx=0,md=0;for(let i=0;i<n;i++){const o=i*8;if(!ok[i]){b.set([128,128,128,255],i*4);continue}for(let q=0;q<4;q++)a[i*4+q]=half(F[o+q]);const l=Math.max(F[o+7],1e-6);for(let q=0;q<3;q++)b[i*4+q]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,F[o+4+q]/l)));b[i*4+3]=255;mx=Math.max(mx,F[o]);md+=F[o]}
 fs.writeFileSync(AQ+'/app/data/luz.bin',Buffer.concat([Buffer.from(new Float32Array([NX,NY,NZ,D,A,0,0,0]).buffer),Buffer.from(a.buffer),Buffer.from(b.buffer)]));console.log({A,NX,NY,NZ,s:(Date.now()-t0)/1000,max:mx.toFixed(2),media:(md/n).toFixed(3)});
 const at=(x,y,z)=>{const c=(Math.round((Z0-z)/D)*NY+Math.round(y/D))*NX+Math.round(x/D);return Array.from(F.slice(c*8,c*8+4)).map(v=>v.toFixed(3)).join(' ')};console.log('nave chao',at(0,.3,-8),'| alcova',at(4,1.4,-8.2),'| nave 1.6',at(0,1.6,-8),'| abobada',at(0,7.4,-8),'| galeria',at(4,4,-8),'| lareira',at(0,.6,Z1+2))}

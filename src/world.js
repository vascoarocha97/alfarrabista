import * as THREE from 'three';
import * as X from './textures.js';
import {mat,glowMat,windowMat,fireMat,shaftMat,glowPts,dustMat,U} from './shaders.js';
import {P,HW,T,SD,WX,ROWS,RH,BASE,BO,BW,TOP,LOBBY,LOUNGE,GY,UY,rng} from './dims.js';
const M4=THREE.Matrix4,V3=THREE.Vector3;
export class G{constructor(){this.p=[];this.n=[];this.u=[];this.a=[];this.i=[];this.r=rng(5)}
 quad(a,b,c,d,n,uv,ao){const k=this.p.length/3;this.p.push(...a,...b,...c,...d);for(let j=0;j<4;j++)this.n.push(...n);this.u.push(...uv);const q=Array.isArray(ao)?ao:[ao,ao,ao,ao];this.a.push(...q);const e=b.map((v,j)=>v-a[j]),f=c.map((v,j)=>v-a[j]),dt=(e[1]*f[2]-e[2]*f[1])*n[0]+(e[2]*f[0]-e[0]*f[2])*n[1]+(e[0]*f[1]-e[1]*f[0])*n[2];if(dt>=0)this.i.push(k,k+1,k+2,k,k+2,k+3);else this.i.push(k,k+2,k+1,k,k+3,k+2)}
 // caixa centrada; ao: numero ou [px,nx,py,ny,pz,nz]; o veio da madeira segue o lado maior
 box(x,y,z,w,h,d,ao=1,s=1){const A=Array.isArray(ao)?ao:[ao,ao,ao,ao,ao,ao],o=this.r(),o2=this.r(),D=[w,h,d],C=[x,y,z],L=w>=h&&w>=d?0:h>=d?1:2;
  for(let ax=0;ax<3;ax++)for(const sg of[1,-1]){const q=A[ax*2+(sg<0?1:0)];if(q<0)continue;const b=(ax+1)%3,c=(ax+2)%3,pt=(i,j)=>{const v=[0,0,0];v[ax]=C[ax]+sg*D[ax]/2;v[b]=C[b]+i*D[b]/2;v[c]=C[c]+j*D[c]/2;return v},n=[0,0,0];n[ax]=sg;const pp=sg>0?[pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1)]:[pt(-1,1),pt(1,1),pt(1,-1),pt(-1,-1)];const ua=L===c?c:b,va=ua===b?c:b;this.quad(...pp,n,pp.flatMap(v=>[(v[ua]-C[ua])*.55*s+o,(v[va]-C[va])*s*.8+o2]),q)}}
 add(g,m,ao=1,us=1){g=g.index?g:g;const k=this.p.length/3,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,v=new V3,N=new THREE.Matrix3().getNormalMatrix(m);for(let j=0;j<p.count;j++){v.fromBufferAttribute(p,j).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,j).applyMatrix3(N).normalize();this.n.push(v.x,v.y,v.z);this.u.push(u?u.getX(j)*us:0,u?u.getY(j)*us:0);this.a.push(ao)}if(g.index)for(const q of g.index.array)this.i.push(k+q);else for(let j=0;j<p.count;j++)this.i.push(k+j);return this}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('ao',new THREE.Float32BufferAttribute(this.a,1));g.setIndex(this.i);return g}
 mesh(m,ro=0){const o=new THREE.Mesh(this.geo(),m);o.renderOrder=ro;o.matrixAutoUpdate=false;o.frustumCulled=false;return o}}
const at=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new M4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(sx,sy,sz));
function rbox(w,h,d,r,sg=3){const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelSize:0,bevelThickness:r,bevelOffset:0,bevelSegments:sg,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}
const lathe=(pts,seg)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),seg);
// parte a arquitectura por alcova/lado para o motor so desenhar o que esta a vista
function retalhar(scene,partes){for(const o of scene.children.slice()){if(!o.isMesh||o.isInstancedMesh||!o.geometry.index||o.geometry.index.count<4000||o.matrixAutoUpdate||!o.geometry.attributes.ao)continue;const ix=o.geometry.index.array,p=o.geometry.attributes.position.array,M=new Map();for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,x=(p[a]+p[b]+p[c])/3,zm=(p[a+2]+p[b+2]+p[c+2])/3,dz=Math.max(p[a+2],p[b+2],p[c+2])-Math.min(p[a+2],p[b+2],p[c+2]);const l=x<-2.6?-1:x>2.6?1:0,k=dz>8?-99:Math.floor(-zm/P);const q=dz>8?'g':l+'|'+(l?k:k>>1);let e=M.get(q);if(!e)M.set(q,e={l:dz>8?0:l,k,i:[]});e.i.push(ix[i],ix[i+1],ix[i+2])}
 scene.remove(o);for(const e of M.values()){const g=new THREE.BufferGeometry();for(const n in o.geometry.attributes)g.setAttribute(n,o.geometry.attributes[n]);g.setIndex(e.i);const bx=new THREE.Box3(),v=new V3;for(const j of e.i)bx.expandByPoint(v.fromArray(p,j*3));g.boundingBox=bx;g.boundingSphere=bx.getBoundingSphere(new THREE.Sphere);const m=new THREE.Mesh(g,o.material);m.matrixAutoUpdate=false;m.renderOrder=o.renderOrder;m.userData={l:e.l,k:e.k};scene.add(m);partes.push(m)}}}
export function buildWorld(scene,A,info){
 const L=A*P,Z0=LOBBY,Z1=-L-LOUNGE,LEN=Z0-Z1,ZM=(Z0+Z1)/2;U.uA.value=A;U.uZE.value=Z1;
 const wd=new G,wl=new G,br=new G,mb=new G,wp=new G,lt=new G,gr=new G,fl=new G,gold=new G,plaster=new G;const col=[];const C=(x0,x1,z0,z1)=>col.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1)]);
 // chao
 fl.quad([-WX,0,Z0],[WX,0,Z0],[WX,0,Z1],[-WX,0,Z1],[0,1,0],[0,0,WX*2/1.7,0,WX*2/1.7,LEN/1.7,0,LEN/1.7],1);
 const run=new G;{const w=.95,a=Z0-1.1,b=Z1+4.3;run.quad([-w,.008,a],[w,.008,a],[w,.008,b],[-w,.008,b],[0,1,0],[0,0,1,0,1,(a-b)/3.8,0,(a-b)/3.8],1)}
 // estantes
 const AOB=[.3,.3,.75,.3,1,1];
 for(let k=0;k<=A;k++)for(const s of[-1,1]){const z=-k*P,cx=s*(HW+SD/2),first=k===0,last=k===A;
  wd.box(cx,TOP/2,z,SD,TOP,.05,[1,1,1,1,.34,.34]);
  for(const sd of[1,-1]){ // sd=+1 face virada a +z
   const solid=(first&&sd>0)||(last&&sd<0),zc=z+sd*(T/4+.0125),d=T/2-.025;
   if(solid){wd.box(cx,TOP/2,zc,SD,TOP,d);for(let q=0;q<2;q++)for(const[y,h]of[[.62,.8],[1.75,1.2]]){const X0=s*(HW+.65+q*1.2),zf=z+sd*(T/2+.008);wl.box(X0,y,zf,1.02,h,.016);wd.box(X0,y,zf+sd*.012,.86,h-.16,.02)}continue}
   for(let q=0;q<3;q++)wd.box(s*(HW+.03+q*(SD-.06)/2),TOP/2,zc,q===1?.05:.06,TOP,d,[.6,.6,1,1,1,1]);
   for(let r=0;r<=ROWS;r++)for(let q=0;q<2;q++)wd.box(s*(HW+.03+(q+.5)*(SD-.06)/2),BASE+r*RH+BO/2,zc,BW-.08,BO,d-.012,[-1,-1,.62,.36,1,1]);
   wd.box(cx,BASE/2,z+sd*(T/2-.012),SD,BASE,.05);wl.box(cx,.035,z+sd*(T/2+.012),SD+.03,.07,.03);
  }
  // cornija e topo virado para a nave
  wl.box(cx,TOP+.045,z,SD+.06,.09,T+.07);wd.box(cx,TOP+.115,z,SD+.12,.05,T+.13);wl.box(cx,TOP+.155,z,SD+.16,.03,T+.17);
  const xf=s*(HW-.012);wl.box(xf,.09,z,.05,.18,T+.03);wl.box(xf,1.45,z,.03,2.3,T-.02,[1,1,1,1,.8,.8]);wd.box(xf-s*.018,.85,z,.02,1.1,T-.2);wd.box(xf-s*.018,2.02,z,.02,.98,T-.2);
  for(const[y,h]of[[.85,1.1],[2.02,.98]]){for(const e of[-1,1]){br.box(xf-s*.03,y,z+e*(T/2-.115),.008,h-.02,.012);br.box(xf-s*.03,y+e*(h/2-.012),z,.008,.012,T-.23)}}
  // pilastra + coluna superior
  wd.box(s*(HW-.03),(TOP+.17+GY)/2,z,.22,GY-TOP-.17,.3);
  C(s*(HW-.06),s*(HW+SD+.02),z-T/2-.02,z+T/2+.02);
 }
 // paredes, lambris, banco de janela
 for(const s of[-1,1]){wp.quad([s*WX,0,s>0?Z0:Z1],[s*WX,0,s>0?Z1:Z0],[s*WX,GY,s>0?Z1:Z0],[s*WX,GY,s>0?Z0:Z1],[-s,0,0],[0,0,LEN/1.1,0,LEN/1.1,GY/1.1,0,GY/1.1],[.6,.6,.8,.8]);
  wl.box(s*(WX-.03),.5,ZM,.06,1,LEN,[1,1,1,1,1,1]);wd.box(s*(WX-.05),1.02,ZM,.1,.05,LEN);wl.box(s*(WX-.05),.08,ZM,.1,.16,LEN);
  for(const e of[[0,Z0],[Z1,-L]])for(let z=e[0]+.4;z<e[1]-.3;z+=.8)wd.box(s*(WX-.066),.55,z+.1,.015,.66,.6);
  for(let k=0;k<A;k++){const z=-(k+.5)*P,x=s*(WX-.27);wd.box(x,.22,z,.54,.44,P-T-.02,[1,1,1,1,.4,.4]);lt.add(rbox(.5,.1,P-T-.1,.04),at(x,.49,z),1,1);C(s*(WX-.56),s*WX,z-P/2,z+P/2)}}
 for(const[z,n]of[[Z0,-1],[Z1,1]]){const f=(y0,y1,g,sc)=>g.quad([-n*WX,y0,z],[n*WX,y0,z],[n*WX,y1,z],[-n*WX,y1,z],[0,0,n],[0,0,WX*2/sc,0,WX*2/sc,(y1-y0)/sc,0,(y1-y0)/sc],.95);f(0,GY,wp,1.1);f(GY,8.6,wp,1.1);wl.box(0,.5,z+n*.03,WX*2,1,.06);wd.box(0,1.02,z+n*.05,WX*2,.05,.1);wd.box(0,GY+.02,z+n*.12,WX*2,.3,.24);wl.box(0,GY+.2,z+n*.15,WX*2,.05,.3)}
 // galeria
 const gx=HW-.12;for(const s of[-1,1]){plaster.box(s*(gx+WX)/2,GY+.05,ZM,WX-gx,.1,LEN,[1,1,.5,1,1,1]);wd.box(s*(gx-.0),GY+.06,ZM,.1,.26,LEN);wl.box(s*(gx-.05),GY+.17,ZM,.14,.05,LEN);wl.box(s*(gx-.05),GY-.05,ZM,.13,.035,LEN);gold.box(s*(gx-.055),GY+.06,ZM,.012,.02,LEN);
  for(let z=Z0-P/2;z>Z1;z-=P)wd.box(s*(gx+WX)/2,GY-.05,z,WX-gx,.12,.16,.8);
  wl.box(s*(gx+.02),GY+1.02,ZM,.09,.055,LEN);wd.box(s*(gx+.02),GY+.24,ZM,.07,.05,LEN);
  const ux=s*4.75;gr.quad([ux,GY+.1,s>0?Z0:Z1],[ux,GY+.1,s>0?Z1:Z0],[ux,UY,s>0?Z1:Z0],[ux,UY,s>0?Z0:Z1],[-s,0,0],[0,0,LEN/2.6,0,LEN/2.6,1.6,0,1.6],[.7,.7,.45,.45]);
  plaster.box(s*(HW+1.1),UY+.03,ZM,2.4,.06,LEN,[1,1,1,.45,1,1]);
  // entablamento superior
  wd.box(s*(HW-.02),UY+.12,ZM,.3,.3,LEN);wl.box(s*(HW-.1),UY+.29,ZM,.34,.06,LEN);gold.box(s*(HW-.175),UY+.12,ZM,.012,.03,LEN)}
 // colunas superiores e arcos
 const cl=lathe([[.11,0],[.11,.06],[.085,.1],[.07,.16],[.066,1.3],[.062,1.95],[.085,2.0],[.075,2.04],[.12,2.13],[.12,2.2]],14);
 const sh=new THREE.Shape();{const w=P-.0,h=.62;sh.moveTo(-w/2,0);sh.lineTo(-w/2+.1,0);sh.absellipse(0,0,w/2-.1,.5,Math.PI,0,true);sh.lineTo(w/2,0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h)}
 const ag=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false,curveSegments:18});
 for(const s of[-1,1])for(let z=Math.floor(Z0/P)*P;z>Z1-.01;z-=P){wl.add(cl,at(s*(HW-.03),GY+.2,z),1,1.5);gold.add(new THREE.TorusGeometry(.082,.012,6,14),at(s*(HW-.03),GY+.37,z,Math.PI/2));if(z-P>Z1-.6)wd.add(ag,at(s*(HW-.03)-.06,UY-.62,z-P/2,0,Math.PI/2),1,.6)}
 // abobada
 {const R=HW-.05,H=2.35,y0=UY+.3,N=26,nz=1;const vt=new G;for(let j=0;j<N;j++){const a=Math.PI*j/N,b=Math.PI*(j+1)/N,pa=[Math.cos(a)*R,y0+Math.sin(a)*H],pb=[Math.cos(b)*R,y0+Math.sin(b)*H],m=(a+b)/2,n=[-Math.cos(m),-Math.sin(m),0];const u=q=>q/N*6;vt.quad([pa[0],pa[1],Z0],[pb[0],pb[1],Z0],[pb[0],pb[1],Z1],[pa[0],pa[1],Z1],n,[0,u(j),0,u(j+1),LEN/P*2,u(j+1),LEN/P*2,u(j)],1)}
  scene.add(vt.mesh(mat({map:X.vault(),side:THREE.DoubleSide,gloss:20,spec:.1,tint:[1.25,1.2,1.1]})));
  const rs=new THREE.Shape();rs.absellipse(0,0,R+.05,H+.05,0,Math.PI,false);rs.lineTo(-R+.14,0);rs.absellipse(0,0,R-.14,H-.14,Math.PI,0,true);const rg=new THREE.ExtrudeGeometry(rs,{depth:.2,bevelEnabled:false,curveSegments:26});for(let z=Math.floor(Z0/P)*P;z>Z1;z-=P)wl.add(rg,at(0,y0,z-.1),1,.7)}
 // janelas das alcovas
 const wm=windowMat(),wW=1.15,wH=1.86;const wg=new G;const as=new THREE.Shape();{const o=.09;as.moveTo(-wW/2-o,0);as.lineTo(-wW/2-o,1.29);as.absellipse(0,1.29,wW/2+o,.57+o,Math.PI,0,true);as.lineTo(wW/2+o,0);as.lineTo(wW/2,0);as.lineTo(wW/2,1.29);as.absellipse(0,1.29,wW/2,.57,0,Math.PI,false);as.lineTo(-wW/2,0)}
 const fg=new THREE.ExtrudeGeometry(as,{depth:.1,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:16});
 const sf=new G;for(const s of[-1,1])for(let k=0;k<A;k++){const z=-(k+.5)*P,x=s*(WX-.02),y=1.07;wg.quad([x,y,z+s*wW/2],[x,y,z-s*wW/2],[x,y+wH,z-s*wW/2],[x,y+wH,z+s*wW/2],[-s,0,0],[0,0,1,0,1,1,0,1],1);wl.add(fg,at(s*(WX+.0),y,z,0,-s*Math.PI/2),1,.6);wl.box(s*(WX-.09),y-.03,z,.2,.05,wW+.3);
  sf.quad([x-s*.1,2.6,z+.5],[x-s*.1,2.6,z-.5],[x-s*1.9,.05,z-.75],[x-s*1.9,.05,z+.75],[0,1,0],[0,0,1,0,1,1,0,1],1)}
 scene.add(wg.mesh(wm));const sm=sf.mesh(shaftMat());sm.renderOrder=5;scene.add(sm);
 {const r=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.7),windowMat(1));r.position.set(0,5.95,Z1+.03);scene.add(r);wl.add(new THREE.TorusGeometry(1.38,.09,8,48),at(0,5.95,Z1+.05),1,3);gold.add(new THREE.TorusGeometry(1.29,.02,6,48),at(0,5.95,Z1+.1))}
 // lustres e lanternas
 const bulbs=[],glows=[];const arm=null,cup=lathe([[.0,0],[.03,.01],[.04,.035],[.018,.04],[.018,.12],[0,.12]],8);
 for(let c=-1;c<=Math.floor(A/2);c++){const z=-(c+.5)*2*P;if(z<Z1+1||z>Z0-1)continue;const y=4.35;br.add(new THREE.CylinderGeometry(.012,.012,8.0-y-.2,6),at(0,(8.0+y)/2,z));br.add(new THREE.TorusGeometry(.62,.022,8,40),at(0,y-.02,z,Math.PI/2));br.add(new THREE.TorusGeometry(.34,.014,6,28),at(0,y+.28,z,Math.PI/2));br.add(lathe([[0,-.3],[.03,-.27],[.075,-.2],[.05,-.12],[.03,-.05],[.05,.05],[.09,.12],[.05,.2],[.03,.4],[0,.45]],14),at(0,y,z));
  for(let i=0;i<10;i++){const a=i*Math.PI/5,q=[Math.cos(a)*.62,Math.sin(a)*.62];br.add(new THREE.CylinderGeometry(.008,.008,.6,5),at(q[0]/2,y-.05,z+q[1]/2,0,-a,Math.PI/2));br.add(cup,at(q[0],y,z+q[1]));bulbs.push([q[0],y+.155,z+q[1],.032,1.7])}
  for(let i=0;i<5;i++){const a=i*Math.PI/2.5+.3;br.add(cup,at(Math.cos(a)*.34,y+.29,z+Math.sin(a)*.34));bulbs.push([Math.cos(a)*.34,y+.44,z+Math.sin(a)*.34,.028,1.7]);br.add(new THREE.CylinderGeometry(.006,.006,.34,5),at(Math.cos(a)*.17,y+.28,z+Math.sin(a)*.17,0,-a,Math.PI/2))}glows.push([0,y+.1,z,.62,.34,.13,1.9])}
 for(const s of[-1,1])for(let k=-1;k<=A;k++){const z=-(k+.5)*P,x=s*4.05,y=2.42;br.add(new THREE.CylinderGeometry(.007,.007,.42,5),at(x,2.8,z));br.add(lathe([[.0,.17],[.035,.16],[.05,.13],[.125,.09],[.13,.075],[.05,.075]],16),at(x,y,z));br.add(new THREE.TorusGeometry(.1,.008,6,20),at(x,y-.005,z,Math.PI/2));bulbs.push([x,y,z,.085,1]);glows.push([x,y,z,.42,.21,.07,.75])}
 {const g=new THREE.SphereGeometry(1,10,7),m=new THREE.InstancedMesh(g,glowMat([1,.62,.27],3.1),bulbs.length);bulbs.forEach((b,i)=>m.setMatrixAt(i,at(b[0],b[1],b[2],0,0,0,b[3],b[3]*b[4],b[3])));m.frustumCulled=false;scene.add(m)}
 // balaustres
 {const g=lathe([[.022,0],[.022,.05],[.012,.09],[.028,.22],[.03,.3],[.014,.46],[.011,.6],[.022,.68],[.022,.74]],6),z0=Z0-.1,st=.19,n=Math.floor((LEN-.2)/st),ao=new Float32Array(g.attributes.position.count).fill(1);g.setAttribute('ao',new THREE.BufferAttribute(ao,1));buildWorld.bal=[];for(const s of[-1,1])for(let q=0;q<n;q+=35){const c=Math.min(35,n-q),m=new THREE.InstancedMesh(g,null,c);for(let i=0;i<c;i++)m.setMatrixAt(i,at(s*(gx+.02),GY+.255,z0-(q+i)*st));m.computeBoundingSphere();m.userData={l:s,k:-99};scene.add(m);buildWorld.bal.push(m)}}
 // salao da lareira
 const fz=Z1;{mb.box(-1.0,.65,fz+.22,.36,1.3,.44);mb.box(1.0,.65,fz+.22,.36,1.3,.44);mb.box(0,1.2,fz+.22,1.7,.24,.4);mb.box(0,1.36,fz+.27,2.66,.09,.6);mb.box(0,1.29,fz+.25,2.5,.05,.52);mb.box(0,.04,fz+.62,2.8,.08,1.1);wd.box(0,2.2,fz+.1,2.5,1.62,.2);for(const s of[-1,1]){mb.box(s*1.0,1.05,fz+.45,.26,.08,.03);gold.add(new THREE.TorusGeometry(.07,.014,6,20),at(s*1.0,.72,fz+.455));wl.box(s*1.36,2.2,fz+.14,.2,1.62,.28)}wl.box(0,3.0,fz+.16,3,.08,.36);
  const dk=new G;dk.box(0,.6,fz+.06,1.64,1.0,.02,1);dk.box(-.8,.6,fz+.2,.02,1.0,.36);dk.box(.8,.6,fz+.2,.02,1.0,.36);scene.add(dk.mesh(mat({map:X.plain(40,26,20,.5,41)})));
  for(let i=0;i<5;i++)wd.add(new THREE.CylinderGeometry(.045+.012*(i%2),.05,.85-.1*(i%3),9),at((i-2)*.09,.14+(i%2)*.085,fz+.24+(i%3)*.05,.1*(i-2),.25*(i-2),Math.PI/2),.5);
  for(const s of[-1,1]){br.box(s*.42,.2,fz+.45,.03,.25,.03);br.add(new THREE.SphereGeometry(.035,10,8),at(s*.42,.35,fz+.45))}br.box(0,.13,fz+.45,.9,.02,.02);
  const f=fireMat();for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.05-.12*i,.85-.05*i),f);m.position.set((i%2-.5)*.1,.5,fz+.18+i*.07);m.rotation.y=(i-1.5)*.13;m.renderOrder=6;scene.add(m)}glows.push([0,.45,fz+.5,.9,.32,.07,2.3]);
  C(-1.4,1.4,fz,fz+1.0)}
 const pic=(k,x,y,z,ry,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),null);const g=m.geometry;g.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(4).fill(1),1));m.material=mat({map:X.painting(k),gloss:30,spec:.06,tint:[1.15,1.1,1]});m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);const e=new M4().makeRotationY(ry).setPosition(x,y,z);for(const s of[-1,1]){gold.add(rbox(.075,h+.15,.05,.018),e.clone().multiply(at(s*(w/2+.035),0,.0)));gold.add(rbox(w+.15,.075,.05,.018),e.clone().multiply(at(0,s*(h/2+.035),.0)))}};
 pic(0,0,2.24,fz+.24,0,1.7,1.1);pic(1,-3.6,1.95,fz+.05,0,1.3,.95);pic(2,3.6,1.95,fz+.05,0,1.3,.95);pic(3,WX-.05,1.95,3.4,-Math.PI/2,1.5,1.05);pic(2,-WX+.05,1.95,3.4,Math.PI/2,1.5,1.05);pic(1,WX-.05,1.95,Z1+3.2,-Math.PI/2,1.5,1.05);pic(0,-WX+.05,1.95,Z1+3.2,Math.PI/2,1.5,1.05);
 // tapetes
 const rgm=mat({map:X.rug()});const rg=(x,z,w,d,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),rgm);m.geometry.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(4).fill(1),1));m.rotation.set(-Math.PI/2,0,r);m.position.set(x,.012,z);scene.add(m)};rg(0,Z1+2.55,4.2,3,0);
 // poltronas
 const chair=(x,z,ry)=>{const e=new M4().makeRotationY(ry).setPosition(x,0,z),q=(g,m,G2=lt)=>G2.add(g,e.clone().multiply(m),1,1.4);q(rbox(.66,.2,.66,.07),at(0,.38,.03));q(rbox(.6,.13,.58,.06),at(0,.5,.06));q(rbox(.74,.72,.18,.085),at(0,.82,-.31,-.16));q(rbox(.17,.34,.7,.08),at(-.38,.52,.02));q(rbox(.17,.34,.7,.08),at(.38,.52,.02));for(const a of[-1,1]){q(rbox(.13,.4,.24,.06),at(a*.36,.95,-.25,-.1,-a*.3));for(const b of[-1,1])q(new THREE.CylinderGeometry(.03,.018,.28,8),at(a*.28,.14,b*.27),wl)}for(let i=0;i<3;i++)for(let j=0;j<3;j++)q(new THREE.SphereGeometry(.013,6,5),at((i-1)*.19,.72+j*.15,-.225-j*.024),br);C(x-.42,x+.42,z-.42,z+.42)};
 chair(-1.55,Z1+2.7,2.6);chair(1.55,Z1+2.7,-2.6);
 const table=(x,z,r,h)=>{wl.add(lathe([[0,h],[r,h],[r+.012,h-.012],[r,h-.03],[.05,h-.04],[.03,h-.12],[.05,h*.5],[.028,h*.3],[.05,.08],[.2,.03],[.21,0]],24),at(x,0,z));C(x-r,x+r,z-r,z+r)};
 const lamp=(x,y,z)=>{br.add(lathe([[.075,0],[.075,.012],[.02,.03],[.012,.06],[.012,.3],[0,.3]],16),at(x,y,z));const m=new THREE.Mesh(lathe([[.05,.42],[.12,.26],[.125,.255]],22),glowMat([.95,.55,.22],1.5));m.material.side=THREE.DoubleSide;m.position.set(x,y,z);scene.add(m);glows.push([x,y+.3,z,.34,.18,.06,.8])};
 table(0,Z1+3.35,.3,.6);lamp(.05,.6,Z1+3.3);
 // balcao, carrinho, globo e relogio no atrio
 const dx=2.15,dz=3.1;wd.box(dx,.5,dz,.62,1.0,2.0);wl.box(dx,1.03,dz,.76,.06,2.14);wl.box(dx,.06,dz,.68,.12,2.06);for(let i=0;i<3;i++){wl.box(dx-.318,.53,dz-.64+i*.64,.02,.74,.54);wd.box(dx-.332,.53,dz-.64+i*.64,.02,.58,.38)}C(dx-.4,dx+.4,dz-1.1,dz+1.1);lamp(dx+.08,1.06,dz+.72);br.add(lathe([[0,.065],[.012,.06],[.05,.045],[.058,.015],[.065,0]],16),at(dx-.12,1.06,dz-.75));br.add(new THREE.SphereGeometry(.01,8,6),at(dx-.12,1.13,dz-.75));
 // carrinho de madeira
 const T0={x:1.35,z:1.0};{const x=dx-.05,z=1.15;T0.x=x;T0.z=z;for(const a of[-1,1]){wl.box(x+a*.27,.62,z,.035,.95,.5);for(const b of[-1,1]){br.add(new THREE.TorusGeometry(.055,.014,6,16),at(x+a*.27,.07,z+b*.17,0,Math.PI/2))}br.add(new THREE.CylinderGeometry(.012,.012,.42,8),at(x+a*.29,1.05,z,Math.PI/2))}for(const y of[.2,.55,.9]){wd.box(x,y,z,.52,.025,.46);wd.box(x,y+.045,z+.225,.52,.07,.015)}C(x-.33,x+.33,z-.28,z+.28)}
 {const x=-2.0,z=3.3;wl.add(lathe([[.22,0],[.22,.04],[.05,.09],[.035,.3],[.06,.45],[.03,.62],[0,.62]],20),at(x,0,z));br.add(new THREE.TorusGeometry(.33,.014,8,40),at(x,.98,z,0,.4,.41));const gl=new THREE.SphereGeometry(.3,30,20);gl.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(gl.attributes.position.count).fill(1),1));const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),r=rng(8);g.fillStyle='#8fa392';g.fillRect(0,0,512,256);g.strokeStyle='#5d6f5c55';for(let i=0;i<=24;i++){g.beginPath();g.moveTo(i*21.3,0);g.lineTo(i*21.3,256);g.stroke()}for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,i*21.3);g.lineTo(512,i*21.3);g.stroke()}const blob=(cx,cy,w,h,k)=>{for(let i=0;i<k;i++){g.fillStyle=['#c9a765','#b98f52','#a9834a'][i%3];g.beginPath();g.ellipse(cx+(r()-.5)*w,cy+(r()-.5)*h,6+r()*w*.2,5+r()*h*.16,r()*3,0,7);g.fill()}};blob(120,75,80,60,40);blob(160,155,42,80,34);blob(265,125,56,84,44);blob(270,68,56,34,26);blob(370,75,130,60,60);blob(430,165,44,28,18);const m=new THREE.Mesh(gl,mat({map:X.tex(c),gloss:60,spec:.3}));m.position.set(x,.98,z);m.rotation.z=.41;scene.add(m);buildWorld.globe=m;C(x-.34,x+.34,z-.34,z+.34)}
 const hands=[];{const x=-2.35,z=Z0-.32;wd.box(x,.22,z,.5,.44,.34);wd.box(x,1.05,z,.38,1.25,.27);wd.box(x,1.92,z,.5,.52,.32);wl.box(x,1.66,z,.54,.05,.36);wl.box(x,2.2,z,.58,.06,.38);wl.add(new THREE.CylinderGeometry(.25,.25,.3,24,1,false,0,Math.PI),at(x,2.22,z,Math.PI/2,Math.PI/2,0),1,1);const f=new THREE.Mesh(new THREE.CircleGeometry(.2,32),mat({map:X.clockFace(),gloss:40,spec:.2}));f.geometry.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(f.geometry.attributes.position.count).fill(1),1));f.position.set(x,1.92,z-.165);f.rotation.y=Math.PI;scene.add(f);
  const hm=new THREE.MeshBasicMaterial({color:0x0a0603});for(const[w,h]of[[.014,.1],[.009,.155],[.02,.0]]){if(!h)continue;const g=new THREE.BoxGeometry(w,h,.004);g.translate(0,h/2-.015,0);const m=new THREE.Mesh(g,hm);m.position.set(x,1.92,z-.172);m.rotation.y=Math.PI;scene.add(m);hands.push(m)}
  const pd=new G;pd.add(new THREE.CylinderGeometry(.006,.006,.7,6),at(0,-.35,0));pd.add(new THREE.CylinderGeometry(.075,.075,.02,24),at(0,-.72,0,Math.PI/2));buildWorld.pend=pd;buildWorld.pendPos=[x,1.6,z-.15];C(x-.28,x+.28,z-.2,z+.3);wl.box(x,1.05,z-.139,.27,1.1,.006)}
 // porta de entrada
 {const z=Z0-.05;for(const s of[-1,1]){wd.box(s*.52,1.2,z,1.02,2.4,.08);for(const[y,h]of[[.6,.8],[1.7,1.1]]){wl.box(s*.52,y,z-.045,.78,h,.02);wd.box(s*.52,y,z-.06,.6,h-.18,.02)}br.add(new THREE.SphereGeometry(.035,12,10),at(s*.1,1.12,z-.1))}for(const s of[-1,1])wl.box(s*1.13,1.25,z-.02,.2,2.5,.18);wl.box(0,2.55,z-.02,2.5,.2,.2);wl.box(0,2.68,z-.03,2.7,.06,.28)}
 // escadas de correr
 for(let k=1;k<A;k+=3)for(const s of[-1,1]){const z=-k*P-T/2-.02,x=s*(HW+SD*.5);br.add(new THREE.CylinderGeometry(.012,.012,SD-.1,8),at(x,2.47,z-.04,0,0,Math.PI/2));const e=at(s*(HW+SD-.42),0,z-.05,.13);for(const a of[-1,1])wl.add(new THREE.BoxGeometry(.035,2.5,.06),e.clone().multiply(at(a*.19,1.25,-.32)),1,1);for(let i=0;i<8;i++)wl.add(new THREE.BoxGeometry(.36,.022,.08),e.clone().multiply(at(0,.25+i*.29,-.32)),1,1);C(s*(HW+SD-.65),s*(HW+SD-.2),z,z-.42)}
 // fetos em vasos
 {const pt=new G,r=rng(4);for(const[x,z]of[[-4.9,1.1],[4.9,1.1],[-4.9,Z1+.9],[4.9,Z1+.9],[-4.9,5.6],[4.9,5.6]]){br.add(lathe([[.12,0],[.16,.04],[.2,.2],[.22,.34],[.24,.36],[.2,.36]],18),at(x,.0,z));for(let i=0;i<34;i++){const a=r()*6.28,l=.45+r()*.5,w=.035+r()*.02,bend=.5+r()*.8;let p=[0,.34,0],pv=null;for(let j=0;j<=6;j++){const t=j/6,rr=l*Math.sin(t*bend*1.2)*.75,h=.34+l*(Math.sin(t*2.1)*.75);const ww=w*(1-t*.9)*(t<.1?.4:1)*1.6,cx=x+Math.cos(a)*rr,cz=z+Math.sin(a)*rr,nx=-Math.sin(a)*ww,nz=Math.cos(a)*ww;if(pv)pt.quad([pv[0]-pv[3],pv[1],pv[2]-pv[4]],[pv[0]+pv[3],pv[1],pv[2]+pv[4]],[cx+nx,h,cz+nz],[cx-nx,h,cz-nz],[0,1,0],[0,0,1,0,1,1,0,1],.4+t*.6);pv=[cx,h,cz,nx,nz]}}C(x-.25,x+.25,z-.25,z+.25)}scene.add(pt.mesh(mat({map:X.plain(46,82,34,.35,51),side:THREE.DoubleSide,gloss:12,spec:.1})))}
 // letreiros
 const sg=X.signs(info.map(a=>({a:a.nome,b:a.sub}))),sq=new G;const cv2=(a,b,c,d,n,uv)=>sq.quad(a,b,c,d,n,[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]],1);
 info.forEach((a,i)=>{const s=a.s,z=-(a.k+.5)*P,uv=sg.uv(i);{const w=1.5,h=.30,x=s*(HW-.95),y=2.64;wd.box(x,y,z,w+.04,h+.04,.035);for(const e of[-1,1]){const zz=z+e*.019;cv2([x-e*w/2,y-h/2,zz],[x+e*w/2,y-h/2,zz],[x+e*w/2,y+h/2,zz],[x-e*w/2,y+h/2,zz],[0,0,e],uv);br.add(new THREE.CylinderGeometry(.006,.006,.4,5),at(x+e*.5,y+.3,z))}br.add(new THREE.CylinderGeometry(.012,.012,1.5,8),at(x+s*.1,y+.46,z,0,0,Math.PI/2))}});
 const letras=[sq.mesh(mat({map:sg.t,gloss:50,spec:.25,tint:[1.8,1.72,1.56]}))];letras[0].userData.alt=.30;scene.add(letras[0]);
 const pl=X.plates(info.flatMap(a=>a.placas)),pq=new G;let pi=0;info.forEach(a=>{a.faces.forEach((f,fi)=>{for(let b=0;b<2;b++){const uv=pl.uv(pi++),x=f.x0+f.dir*(b*BW+BW/2-.02),y=TOP+.045,z=f.z+f.dir*.04,w=.62,h=.0875,d=f.dir;pq.quad([x-d*w/2,y-h/2,z],[x+d*w/2,y-h/2,z],[x+d*w/2,y+h/2,z],[x-d*w/2,y+h/2,z],[0,0,d],[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]],1)}})});letras.push(pq.mesh(mat({map:pl.t,gloss:40,spec:.4,tint:[1.1,1.1,1.1]})));letras[1].userData.alt=.0875;scene.add(letras[1]);
 const dark=X.wood([50,27,17],[92,54,33],1),lite=X.wood([72,41,25],[128,80,49],21);
 const mW=mat({map:dark,gloss:34,spec:.16,refl:.35,lod:3.5}),mL=mat({map:lite,gloss:42,spec:.2,refl:.4,lod:3.5}),brass=X.plain(214,164,84,.06,3);
 scene.add(wd.mesh(mW),wl.mesh(mL),br.mesh(mat({map:brass,metal:1,gloss:60,spec:.5,lod:2.2})),gold.mesh(mat({map:brass,metal:.8,gloss:30,spec:.5,lod:4})),mb.mesh(mat({map:X.marble(),gloss:80,spec:.3,refl:.8,lod:2.5})),wp.mesh(mat({map:X.damask(),gloss:10,spec:.05}),1),lt.mesh(mat({map:X.plain(112,34,24,.16,61),gloss:26,spec:.28})),gr.mesh(mat({map:X.shelfDeco(),gloss:18,spec:.08}),1),plaster.mesh(mat({map:X.plain(168,136,98,.06,71)})),fl.mesh(mat({map:X.parquet(),floor:1,gloss:70,spec:.32,refl:1.1,lod:2.6}),1),run.mesh(mat({map:X.runner(),floor:1})));
 const partes=[...buildWorld.bal];retalhar(scene,partes);
 for(const m of buildWorld.bal)m.material=mL;{const m=buildWorld.pend.mesh(mat({map:brass,metal:1,gloss:60,spec:.5,lod:2}));m.matrixAutoUpdate=true;m.position.set(...buildWorld.pendPos);scene.add(m);buildWorld.pend=m}
 {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(glows.flatMap(q=>q.slice(0,3)),3));g.setAttribute('c',new THREE.Float32BufferAttribute(glows.flatMap(q=>[q[3]*.42,q[4]*.42,q[5]*.42,q[6]]),4));const m=new THREE.Points(g,glowPts());m.frustumCulled=false;m.renderOrder=7;scene.add(m);buildWorld.glow=m;
 const d=new THREE.BufferGeometry(),r=rng(2);d.setAttribute('position',new THREE.Float32BufferAttribute([...Array(420*3)].map(()=>r()),3));const q=new THREE.Points(d,dustMat());q.frustumCulled=false;q.renderOrder=8;scene.add(q);buildWorld.dust=q}
 return{letras,partes,col,Z0,Z1,L,hands,pend:buildWorld.pend,globe:buildWorld.globe,pts:[buildWorld.glow.material,buildWorld.dust.material],cart:T0};
}

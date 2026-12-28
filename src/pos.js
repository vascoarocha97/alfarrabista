// Imagem final. A cena e desenhada com menos pixels e um desvio minusculo em cada fotograma; o passo temporal
// junta os fotogramas anteriores (reprojectados pela profundidade) numa imagem fina e estavel, tambem em movimento.
import * as THREE from 'three';
import {LIGHT,U} from './shaders.js';
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',V2=THREE.Vector2,HF=THREE.HalfFloatType;
const GRADE=`vec3 film(vec3 x){x=max(x,0.);x*=pow(dot(x,vec3(.3,.59,.11))+1e-4,.24);return clamp((x*(2.2*x+.05))/(x*(2.12*x+.78)+.16),0.,1.);}
 vec3 cor(vec3 c,vec3 A,vec3 B,vec2 u,float f){c+=(A*.05+B*vec3(.125,.10,.075))*(1.-.5*f);vec2 q=u-.5;c*=2.3*(1.-dot(q,q)*.85)*(1.-f*.3);c=film(c*vec3(.955,1.,1.005));return max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86+.10*dot(c,vec3(.3,.59,.11))),0.);}
 vec3 fim(vec3 c,float T){float l=dot(c,vec3(.3,.59,.11));c=pow(c,vec3(1./2.2))+vec3(.006,.009,.014)*(1.-l)*(1.-l);return c+(fract(sin(dot(gl_FragCoord.xy+T*3.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.026-.016*l);}`;
const sh=(fragmentShader,un)=>new THREE.ShaderMaterial({toneMapped:false,uniforms:Object.fromEntries(Object.entries(un).map(([k,value])=>[k,{value}])),vertexShader:VS,fragmentShader,depthTest:false,depthWrite:false});
const halton=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=i/b|0}return r},J=Array.from({length:16},(_,i)=>[halton(i+1,2)-.5,halton(i+1,3)-.5]);
export function criarImagem(R,scene,cam,iS,iC,letras){
 // letreiros e placas: redesenhados por cima na resolucao total do ecra, tapados pelo que estiver a frente
 const cL=new THREE.Scene,comum={d:{value:null},a:{value:null},b:{value:null},C:{value:new V2},dp:{value:new V2},nf:{value:new V2},f:{value:0},T:{value:0}};
 for(const o of letras){const e=o.material.uniforms,m=new THREE.Mesh(o.geometry,new THREE.ShaderMaterial({toneMapped:false,transparent:true,depthTest:false,depthWrite:false,uniforms:{...U,...comum,map:e.map,tint:e.tint,g:e.g,sp:e.sp,alt:{value:o.userData.alt}},
  vertexShader:'varying vec3 vP,vN;varying vec2 vU;varying float vZ;void main(){vU=uv;vP=position;vN=normal;vec4 q=viewMatrix*vec4(position,1.);vZ=-q.z;gl_Position=projectionMatrix*q;}',
  fragmentShader:`${LIGHT}${GRADE}
  uniform sampler2D map,d,a,b;uniform vec3 tint;uniform float g,sp,alt,f,T;uniform vec2 C,dp,nf;varying vec3 vP,vN;varying vec2 vU;varying float vZ;
  float livre(vec2 u){float z=nf.x*nf.y/(nf.y-texture2D(d,u).r*(nf.y-nf.x));return step(vZ-.04-vZ*.008,z);}
  void main(){vec2 u=gl_FragCoord.xy/C;float px=alt/length(vec2(length(dFdy(vP)),0.));float A=smoothstep(6.,9.,px)*(1.-smoothstep(0.,.25,f));if(A<=0.)discard;
   A*=.25*(livre(u+dp*vec2(-.5,-.5))+livre(u+dp*vec2(.5,-.5))+livre(u+dp*vec2(-.5,.5))+livre(u+dp*vec2(.5,.5)));if(A<=0.)discard;
   vec3 v=normalize(cameraPosition-vP),D,S,t=texture2D(map,vU,-.6).rgb*tint;lit(vP,normalize(vN),v,g,D,S);vec3 c=haze(t*D+S*sp*(.3+dot(t,vec3(.33))*2.),vP);
   gl_FragColor=vec4(fim(cor(c,texture2D(a,u).rgb,texture2D(b,u).rgb,u,f),T),A);}`}));m.matrixAutoUpdate=false;m.frustumCulled=false;cL.add(m)}
 const fs=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);fs.frustumCulled=false;
 const reduz=sh('uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);c+=min(texture2D(t,u+o*p).rgb,vec3(9.));}gl_FragColor=vec4(c*.25,1.);}',{t:null,p:new V2});
 const desf=sh('uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb*.204;c+=(texture2D(t,u+p*1.407).rgb+texture2D(t,u-p*1.407).rgb)*.304;c+=(texture2D(t,u+p*3.294).rgb+texture2D(t,u-p*3.294).rgb)*.094;gl_FragColor=vec4(c,1.);}',{t:null,p:new V2});
 const tempo=sh(`uniform sampler2D t,d,h;uniform vec2 p,hp,j;uniform mat4 M;uniform float r,n,mexe,T;varying vec2 u;
 vec3 K(vec3 c){return sqrt(c/(1.+max(c.r,max(c.g,c.b))));}
 vec3 hist(vec2 q){vec2 s=q/hp,c=floor(s-.5)+.5,f=s-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=(c+w2/w)*hp,a=(c-1.)*hp,b=(c+2.)*hp;
  float k0=w.x*w0.y,k1=w0.x*w.y,k2=w.x*w.y,k3=w3.x*w.y,k4=w.x*w3.y;return max((texture2D(h,vec2(m.x,a.y)).rgb*k0+texture2D(h,vec2(a.x,m.y)).rgb*k1+texture2D(h,m).rgb*k2+texture2D(h,vec2(b.x,m.y)).rgb*k3+texture2D(h,vec2(m.x,b.y)).rgb*k4)/(k0+k1+k2+k3+k4),0.);}
 void main(){vec2 q=u/p-j,i=floor(q)+.5,e=(i-q)*r;float w=exp(-1.6*dot(e,e));vec2 c0=i*p;vec3 c=K(texture2D(t,c0).rgb);
  vec3 N=K(texture2D(t,c0+vec2(0.,p.y)).rgb),S=K(texture2D(t,c0-vec2(0.,p.y)).rgb),E=K(texture2D(t,c0+vec2(p.x,0.)).rgb),W=K(texture2D(t,c0-vec2(p.x,0.)).rgb);
  vec4 P=M*vec4(u*2.-1.,texture2D(d,c0).r*2.-1.,1.);vec2 o=P.xy/P.w*.5+.5;float v=length((o-u)/hp);
  vec3 cur=c,H=cur;float a=1.;
  if(n>.5&&o.x>0.&&o.y>0.&&o.x<1.&&o.y<1.){H=v>.04?hist(o):texture2D(h,u).rgb;vec3 lo=min(c,min(min(N,S),min(E,W))),hi=max(c,max(max(N,S),max(E,W))),m=(lo+hi)*.5,x=(hi-lo)*.62+.012;H=mix(H,clamp(H,m-x,m+x),max(mexe,smoothstep(.04,.7,v)));a=max(mix(.03+.10*w,.07+.11*w,smoothstep(0.,1.,v)),1./(n+1.));}
  float g=fract(sin(dot(gl_FragCoord.xy+T*7.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(mix(H,cur,a)+g*.0014,1.);}`,{t:null,d:null,h:null,p:new V2,hp:new V2,j:new V2,M:new THREE.Matrix4,r:1,n:0,mexe:0,T:0});
 // cor de filme: sombras levantadas e quentes, altas luzes suaves, halo ambar a volta das luzes, grao fino
 const final=sh(`uniform sampler2D t,a,b,m;uniform vec2 p;uniform float f,T,o,nit;varying vec2 u;
 vec3 D(vec3 c){c=min(c*c,.985);return c/(1.-max(c.r,max(c.g,c.b)));}
 ${GRADE}
 void main(){vec3 c=texture2D(t,u).rgb,n=texture2D(t,u+vec2(0.,p.y)).rgb,s=texture2D(t,u-vec2(0.,p.y)).rgb,e=texture2D(t,u+vec2(p.x,0.)).rgb,w=texture2D(t,u-vec2(p.x,0.)).rgb;
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));c=clamp(c+(c-(n+s+e+w)*.25)*nit,lo-(hi-lo)*.12,hi+(hi-lo)*.12);c=D(max(c,0.));
  vec3 A=texture2D(a,u).rgb,B=texture2D(b,u).rgb;c=mix(c,mix(A,B,.5)*.5,f);
  c=cor(c,A,B,u,f);
  if(o>.5){vec4 X=texture2D(m,u);c=c*(1.-X.a)+film(X.rgb*2.1);}
  gl_FragColor=vec4(fim(c,T),1.);}`,{t:null,a:null,b:null,m:null,p:new V2,f:0,T:0,o:0,nit:.55});
 let rt,b1,b2,b3,b4,ri,H0,H1,s=.62,n=0,k=0,W=0,H=0;const ant=new THREE.Matrix4,at=new THREE.Matrix4,inv=new THREE.Matrix4,R11={type:THREE.UnsignedInt101111Type,format:THREE.RGBFormat};
 const passa=(m,t,o,x,y)=>{m.uniforms.t.value=t;m.uniforms.p.value.set(x,y);fs.material=m;R.setRenderTarget(o);R.render(fs,fc)};
 const T=(w,h,o)=>new THREE.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),o);
 function cena(){for(const t of[rt,b1,b2,b3,b4])t?.dispose();const w=Math.round(W*s),h=Math.round(H*s);rt=T(w,h,{...R11,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});rt.depthTexture.minFilter=rt.depthTexture.magFilter=THREE.NearestFilter;const o={...R11,depthBuffer:false};b1=T(w/4,h/4,o);b2=T(w/4,h/4,o);b3=T(w/16,h/16,o);b4=T(w/16,h/16,o)}
 const X={get escala(){return s},set escala(v){if(v!==s){s=v;cena()}},get alvo(){return rt},corta(){n=0},
  tamanho(orc){const v=R.getDrawingBufferSize(comum.C.value),e=Math.min(1,Math.sqrt(orc/(v.x*v.y)));W=Math.round(v.x*e);H=Math.round(v.y*e);final.uniforms.nit.value=Math.min(1,.55+(1/e-1)*.8);const q=1;for(const t of[H0,H1,ri])t?.dispose();[H0,H1]=[0,1].map(()=>T(W*q,H*q,{type:'UNSIGNED_INT_2_10_10_10_REV',internalFormat:'RGB10_A2',format:THREE.RGBAFormat,depthBuffer:false}));ri=T(W*q,H*q,{type:HF,samples:4});n=0;cena()},
  desenha({foco,mexe,livro,congela}){
   if(!congela){const[jx,jy]=J[k++&15];cam.updateMatrixWorld();at.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);inv.copy(at).invert();
    cam.setViewOffset(rt.width,rt.height,jx,jy,rt.width,rt.height);R.setRenderTarget(rt);R.clear();R.render(scene,cam);cam.clearViewOffset();
    passa(reduz,rt.texture,b1,1/rt.width,1/rt.height);passa(desf,b1.texture,b2,1/b1.width,0);passa(desf,b2.texture,b1,0,1/b1.height);passa(reduz,b1.texture,b3,1/b1.width,1/b1.height);passa(desf,b3.texture,b4,1/b3.width,0);passa(desf,b4.texture,b3,0,1/b3.height);
    const q=tempo.uniforms;q.d.value=rt.depthTexture;q.h.value=H0.texture;q.hp.value.set(1/H0.width,1/H0.height);q.j.value.set(jx,-jy);q.r.value=H0.width/rt.width;q.n.value=n;q.mexe.value=mexe;q.T.value=k%61;q.M.value.multiplyMatrices(ant,inv);passa(tempo,rt.texture,H1,1/rt.width,1/rt.height);[H0,H1]=[H1,H0];ant.copy(at);n=Math.min(n+1,60)}
   if(livro){R.setRenderTarget(ri);R.setClearColor(0,0);R.clear();R.render(iS,iC);R.setClearColor(0,1)}
   const f=final.uniforms;f.a.value=b1.texture;f.b.value=b3.texture;f.m.value=ri.texture;f.f.value=foco;f.o.value=livro?1:0;f.T.value=(k+performance.now()/40|0)%61;passa(final,H0.texture,null,1/H0.width,1/H0.height);
   if(!livro&&foco<.25){comum.d.value=rt.depthTexture;comum.a.value=b1.texture;comum.b.value=b3.texture;comum.dp.value.set(1/rt.width,1/rt.height);comum.nf.value.set(cam.near,cam.far);comum.f.value=foco;comum.T.value=f.T.value;R.render(cL,cam)}}};
 return X}

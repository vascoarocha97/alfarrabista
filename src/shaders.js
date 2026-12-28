import * as THREE from 'three';
import {P,HW,T,LOBBY} from './dims.js';
export const U={uT:{value:0},uFl:{value:1},uA:{value:15},uZE:{value:-56},env:{value:null},uHov:{value:-1},uHovA:{value:0},uIns:{value:-1},uSt:{value:null},uFind:{value:-1},lA:{value:null},lB:{value:null},lN:{value:new THREE.Vector3(1,1,1)},lD:{value:1}};
const f=x=>Number(x).toFixed(4);
// Iluminacao analitica: a planta e periodica, por isso cada pixel sabe que candeeiros o alcancam
// e quais as estantes que lhe fazem sombra, sem mapas de sombra.
// A luz vem de um volume 3D calculado antes (tools/luz.mjs): cor e direccao dominante, com ressaltos e sombras suaves.
export const LIGHT=`
uniform float uT,uFl,uA,uZE;uniform highp sampler3D lA,lB;uniform vec3 lN;uniform float lD;
const float P=${f(P)},HW=${f(HW)},LZ0=${f(LOBBY)};
vec3 fogL=vec3(.2,.12,.06);
void lit(vec3 p,vec3 n,vec3 v,float g,out vec3 D,out vec3 S){
 vec3 q=p+n*.12;vec3 t=(vec3(abs(q.x),q.y,LZ0-q.z)/lD+.5)/lN;vec4 a=texture(lA,t);vec3 r=texture(lB,t).xyz*2.-1.;if(q.x<0.)r.x=-r.x;
 vec3 L=(a.rgb+vec3(1.,.36,.10)*a.a*uFl)*.40;float R=max(length(r),.001),c=.5+.5*dot(n,r)/R,w=1.+2.*R,k=(1.-R)/(1.+R);
 D=L*(k+(1.-k)*(w+1.)*pow(max(c,.001),w));fogL=L;S=vec3(0.);
 if(g>1.){float nh=max(dot(n,normalize(r/R+v)),0.);S=L*(R*R*exp2(1.5*g*(nh-1.))*(g+8.)*.05);}
}
// o ar ganha a cor da luz que o atravessa
vec3 haze(vec3 c,vec3 p){float d=length(p-cameraPosition);return mix(c,fogL*.15+vec3(.010,.009,.009),1.-exp(-d*.006-d*d*.0005));}
`;
const V=`invariant gl_Position;attribute float ao;varying vec3 vP,vN;varying vec2 vU;varying float vA;
void main(){vU=uv;vA=ao;
#ifdef USE_INSTANCING
vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
#else
vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;
#endif
vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
export function mat(o){
 const d={};if(o.floor)d.FLOOR=1;if(o.metal||o.refl)d.REFL=1;
 return new THREE.ShaderMaterial({defines:d,side:o.side||THREE.FrontSide,uniforms:{...U,map:{value:o.map},tint:{value:new THREE.Color(...(o.tint||[1,1,1]))},g:{value:o.gloss||1},sp:{value:o.spec||0},metal:{value:o.metal||0},refl:{value:o.refl||0},lod:{value:o.lod??3}},vertexShader:V,fragmentShader:`
${LIGHT}
uniform sampler2D map;uniform vec3 tint;uniform float g,sp,metal,refl,lod;uniform samplerCube env;
varying vec3 vP,vN;varying vec2 vU;varying float vA;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(cameraPosition-vP),D,S;vec3 a=texture2D(map,vU,-.9).rgb*tint;float ao=vA;
#ifdef FLOOR
 float px=abs(vP.x),z=-vP.z/P;if(z>-.2&&z<uA+.2){float dz=max(abs(fract(z+.5)-.5)*P-${f(T/2)},0.),dx=max(HW-px,0.);ao*=mix(.28,1.,smoothstep(0.,.55,length(vec2(dx,dz))));}
 ao*=mix(.45,1.,smoothstep(0.,.5,5.9-px));
#endif
 lit(vP,n,v,g,D,S);float l=dot(a,vec3(.33));
 vec3 c=a*D*ao*(1.-metal*.75)+S*sp*ao*mix(vec3(.3+l*2.),a*2.5,metal);
#ifdef REFL
 float fr=pow(1.-max(dot(n,v),0.),4.);vec3 e=textureLod(env,reflect(-v,n),lod).rgb;c+=e*mix(vec3(refl*(.05+fr*.8)*(.4+l*2.)),a*1.7,metal)*ao;
#endif
 gl_FragColor=vec4(haze(c,vP),1.);}`});
}
const PZ={fragmentShader:'void main(){gl_FragColor=vec4(0.);}',colorWrite:false};
export const depthMat=side=>new THREE.ShaderMaterial({...PZ,side:side||THREE.FrontSide,vertexShader:`invariant gl_Position;void main(){
#ifdef USE_INSTANCING
vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
#else
vec4 w=modelMatrix*vec4(position,1.);
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`});
export const depthBook=()=>new THREE.ShaderMaterial({...PZ,uniforms:{...U},vertexShader:`${BOOKV}
invariant gl_Position;attribute vec3 iP,iS;attribute vec4 iA;void main(){float dir=iA.x;vec3 l=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.z);l.z+=pull(iA.y);
 if(hid(iA.y)>.5)l*=0.;
 vec3 w=iP+vec3(dir*l.x,l.y,dir*l.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`});
export const glowMat=(c,k=1)=>new THREE.ShaderMaterial({uniforms:{...U,c:{value:new THREE.Color(...c).multiplyScalar(k)}},vertexShader:`varying vec3 vN,vV;void main(){
#ifdef USE_INSTANCING
vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;
#else
vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;
#endif
vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform vec3 c;varying vec3 vN,vV;void main(){float f=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(c*(.55+.6*f),1.);}`});
// deslocamento comum a livro, texto e capa: realce ao apontar + escondido quando esta no carrinho
export const BOOKV=`uniform float uHov,uHovA,uIns,uFind;uniform sampler2D uSt;
float hid(float i){int k=int(i+.5);return (k<16384&&texelFetch(uSt,ivec2(k%128,k/128),0).r>.5)||abs(mod(i,20000.)-uIns)<.5?1.:0.;}
float pull(float i){return abs(i-uHov)<.5?uHovA*.075:0.;}`;
export function bookMat(atlas,G){return new THREE.ShaderMaterial({defines:{ATG:G.toFixed(1)},uniforms:{...U,atl:{value:atlas}},vertexShader:`
${BOOKV}
${LIGHT}
varying vec3 vD,vS;
invariant gl_Position;attribute vec3 iP,iS,iC,iF;attribute vec4 iA;attribute float iTop;
varying vec3 vP,vN,vL,vC,vF;varying vec3 vQ;varying vec4 vA;varying float vTop,vFind;
void main(){float dir=iA.x;vec3 l=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.z);l.z+=pull(iA.y);
 if(hid(iA.y)>.5)l*=0.;
 vec3 w=iP+vec3(dir*l.x,l.y,dir*l.z);vP=w;vL=normal;vN=vec3(dir*normal.x,normal.y,dir*normal.z);vQ=vec3(position.x,position.y*iS.y,iS.y);
 vC=iC*.68+.004;vF=iF*.92;vA=vec4(iA.yzw,iS.x);vTop=iTop;vFind=abs(iA.y-uFind)<.5?1.:0.;lit(w,vN,normalize(cameraPosition-w),20.,vD,vS);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`
${LIGHT}
varying vec3 vD,vS;uniform sampler2D atl;varying vec3 vP,vN,vL,vC,vF,vQ;varying vec4 vA;varying float vTop,vFind;
float ln(float y,float c,float w){float a=fwidth(y);return(1.-smoothstep(w-a,w+a,abs(y-c)))*min(1.,w*2./max(a,1e-5));}
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP),D,S,a=vC;float ao=1.,g=26.,sp=.12;float dist=length(cameraPosition-vP);
 float u=vQ.x,y=vQ.y,h=vQ.z,seed=vA.y;
 if(vL.z>.5){
  if(vA.z>.5){vec2 t=vec2(mod(vA.x,ATG),floor(vA.x/ATG));vec2 q=clamp(vec2(u,1.-y/h),.03,.97);vec2 e=vec2(24.,32.)*vec2(u,y/h);float lod=clamp(log2(max(length(dFdx(e)),length(dFdy(e)))),0.,2.);
   a=textureLod(atl,(t+q)/vec2(ATG),lod).rgb;g=40.;sp=.2;}
  else{
   float c=(u-.5)*2.;vec3 R=vec3(vN.z,0.,0.);float lx=sign(vP.x)*4.05-vP.x;ao*=1.-.30*c*c+.22*c*clamp(lx*vN.z,-1.,1.);
   float st=floor(seed*7.),m=0.,b=0.;
   if(st<1.){m=ln(y,.030,.0008)+ln(y,h-.012,.0008)+ln(y,.0335,.0004)+ln(y,h-.0155,.0004);}
   else if(st<2.){for(int i=0;i<5;i++){float yy=.034+(h-.05)*float(i)/4.;float d=(y-yy)/.0035;b+=exp(-d*d)*(d>0.?1.:-1.);m+=ln(y,yy-.0055,.0004);}}
   else if(st<3.){m=ln(y,.031,.0016)+ln(y,h-.010,.0016);}
   else if(st<4.){a*=mix(.62,1.,step(.034,y));m=ln(y,.034,.0005);}
   else if(st<5.){m=ln(y,.032,.0005)+ln(y,h-.010,.0005);}
   ao*=1.+b*.22;
   float gr=fract(sin(dot(floor(vec2(u*40.,y*1400.)),vec2(12.99,78.2)))*43758.5);a*=1.+(gr-.5)*.16*smoothstep(2.4,.8,dist);
   m=clamp(m,0.,1.)*(1.-.4*abs(c));a=mix(a,vF,m*.85);sp+=m*.5;
   float far=smoothstep(3.7,5.3,dist);
   if(far>0.){float ty=(y-.045)/(h-.07);float r=fract(sin(floor(ty*17.)+seed*91.)*4375.5);float t=step(0.,ty)*step(ty,.55+seed*.4)*step(.22,r)*(1.-smoothstep(.16,.3,abs(c+.1)));a=mix(a,vF,t*.55*far);}
   ao*=1.-.55*c*c*c*c;
  }
 }else if(abs(vL.y)>.5||vL.z<-.5){a=mix(vC,vec3(.62,.53,.39),step(.08,u)*step(u,.92));ao=.55;}
 else ao=.5;
 ao*=mix(.42,1.,smoothstep(-.02,.13,vTop-vP.y))*mix(.62,1.,smoothstep(0.,.05,y));
 fogL=vD;D=mix(vD,vec3(dot(vD,vec3(.42,.42,.16))),.3);S=vS;vec3 c=a*D*ao+S*sp*ao;c+=vFind*vec3(1.,.62,.2)*(.35+.3*sin(uT*4.));
 gl_FragColor=vec4(haze(c,vP),1.);}`})}
export function coverMat(tex){return new THREE.ShaderMaterial({uniforms:{...U,map:{value:tex}},polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4,vertexShader:`${BOOKV}
${LIGHT}
varying vec3 vD,vS;attribute vec2 iI,lc;varying vec3 vP,vN;varying vec2 vU,vL;varying float vF;void main(){vU=uv;vL=lc;vec3 w=position;w.z+=iI.y*(pull(iI.x)+.0008);if(hid(iI.x)>.5)w=vec3(0.,-9.,0.);vP=w;vN=vec3(0.,0.,iI.y);vF=abs(iI.x-uFind)<.5?1.:0.;lit(w,vN,normalize(cameraPosition-w),40.,vD,vS);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`${LIGHT}
uniform sampler2D map;varying vec3 vD,vS;varying vec3 vP,vN;varying vec2 vU,vL;varying float vF;void main(){vec3 S=vS,D=mix(vD,vec3(dot(vD,vec3(.42,.42,.16))),.45);fogL=vD;
 // vinco da lombada, arestas do cartao e sombra da prateleira
 float x=vL.x,h1=(x-.045)/.009,h2=(x-.063)/.011,e=min(min(x,1.-x)*.68,min(vL.y,1.-vL.y));float k=1.-.24*exp(-h1*h1)+.10*exp(-h2*h2);k*=mix(.66,1.,smoothstep(0.,.010,e))*mix(.72,1.,smoothstep(0.,.12,vL.y));
 gl_FragColor=vec4(haze(texture2D(map,vU,-1.).rgb*D*.80*k+S*.10*k+vF*vec3(1.,.62,.2)*(.2+.18*sin(uT*4.)),vP),1.);}`})}
export function glyphMat(sdf){return new THREE.ShaderMaterial({uniforms:{...U,sdf:{value:sdf}},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6,vertexShader:`${BOOKV}
attribute vec3 gO;attribute vec4 gS;attribute vec4 gU;attribute vec3 gC;attribute float gI;varying vec2 vU;varying vec3 vC;varying float vD;
void main(){float ds=length(cameraPosition-gO);vD=1.-smoothstep(4.2,5.4,ds);if(vD<=0.||hid(gI)>.5){gl_Position=vec4(0.,0.,-9.,1.);return;}vec2 q=position.xy*gS.xy;float dir=gS.z;vec3 w=gO+(gS.w>.5?vec3(dir*q.x,q.y,0.):vec3(-dir*q.y,q.x,0.));w.z+=dir*(pull(gI)+.0007);
 vU=mix(gU.xy,gU.zw,vec2(position.x,1.-position.y));vC=gC;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`
uniform sampler2D sdf;varying vec2 vU;varying vec3 vC;varying float vD;void main(){float d=texture2D(sdf,vU).r,fw=fwidth(d),w=max(fw*.55,.02),e=.70-min(fw*.45,.13);float a=smoothstep(e-w,e+w,d)*vD;if(a<.02)discard;gl_FragColor=vec4(vC,a);}`})}
// a mesma luz do candeeiro da alcova, em JS, para o texto
let vol=null;const semi=h=>{const e=h>>10&31,m=h&1023;return e?(1+m/1024)*2**(e-15):m*2**-24};
export async function lerLuz(url){const b=await(await fetch(url)).arrayBuffer(),[x,y,z,d,A]=new Float32Array(b,0,8),n=x*y*z*4,a=new Uint16Array(b,32,n),r=new Uint8Array(b,32+n*2,n);const mk=(q,t)=>{const T=new THREE.Data3DTexture(q,x,y,z);T.type=t;T.format=THREE.RGBAFormat;T.minFilter=T.magFilter=THREE.LinearFilter;T.unpackAlignment=4;T.needsUpdate=true;return T};U.lA.value=mk(a,THREE.HalfFloatType);U.lB.value=mk(r,THREE.UnsignedByteType);U.lN.value.set(x,y,z);U.lD.value=d;vol={x,y,z,d,a,r};return A}
export const lampAt=(x,y,z,dir)=>{const{x:X,y:Y,z:Z,d,a,r}=vol,i=Math.min(X-1,Math.round(Math.abs(x)/d)),j=Math.min(Y-1,Math.round(y/d)),k=Math.max(0,Math.min(Z-1,Math.round((LOBBY-z-dir*.12)/d))),o=((k*Y+j)*X+i)*4,q=[0,1,2].map(e=>r[o+e]/127.5-1),R=Math.max(.001,Math.hypot(...q)),c=.5+.5*q[2]*dir/R,w=1+2*R,m=(1-R)/(1+R),E=.40*(m+(1-m)*(w+1)*Math.max(c,.001)**w),l=[0,1,2].map(e=>semi(a[o+e])*E),g=l[0]*.42+l[1]*.42+l[2]*.16;return l.map(v=>v*.7+g*.3)};
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.)*.28+vn(p*4.3+7.)*.17;}`;
const SV=`varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const windowMat=(rose=0)=>new THREE.ShaderMaterial({defines:rose?{ROSE:1}:{},uniforms:{...U},vertexShader:SV,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${NOISE}
vec3 drop(vec2 uv,float t,float s){uv*=s;vec2 g=vec2(1.,.32)*vec2(7.,7.);vec2 id=floor(uv*g);float r=h2(id+floor(vP.z*3.7)*.0);uv.y+=t*(.05+.09*h2(vec2(id.x,3.)));id=floor(uv*g);r=h2(id);vec2 q=fract(uv*g)-.5;q.x-=(r-.5)*.6;float d=smoothstep(.16,.02,length(q*vec2(1.,.55)));float tr=smoothstep(.07,.0,abs(q.x))*step(0.,q.y)*(1.-q.y*2.);return vec3(q*d*step(.45,r),(d+tr*.35)*step(.45,r));}
void main(){vec2 u=vU;
#ifdef ROSE
 vec2 c=(u-.5)*2.;float r=length(c),an=atan(c.y,c.x);if(r>1.)discard;float pet=abs(sin(an*6.));float lead=smoothstep(.05,.02,abs(r-.32))+smoothstep(.04,.015,abs(r-.94))+smoothstep(.09,.03,abs(sin(an*6.))*r)*step(.32,r)+smoothstep(.05,.02,abs(r-.7+pet*.1));
 vec3 hue=r<.3?vec3(.95,.62,.25):mix(vec3(.12,.24,.62),vec3(.62,.14,.16),step(.5,fract(an*6./6.2832+.25)));if(r>.72)hue=mix(vec3(.10,.38,.34),vec3(.8,.5,.18),step(.5,fract(an*12./6.2832)));
 vec3 col=hue*(.35+.5*vn(c*6.))*(.85+.15*sin(uT*.2));col*=1.-clamp(lead,0.,1.)*.94;gl_FragColor=vec4(col*1.1,1.);
#else
 float yy=u.y*1.62;if(u.y>.69&&length(vec2((u.x-.5)*2.,(yy-1.118)*2.))>1.)discard;
 vec3 a=drop(u,uT,1.),b=drop(u+3.3,uT*1.4,1.8);vec2 q=u+a.xy*.25+b.xy*.12;
 vec3 sky=mix(vec3(.030,.055,.115),vec3(.075,.115,.20),q.y);float cl=fb(q*vec2(3.,5.)+vec2(uT*.012,vP.z));sky*=.55+cl*.95;
 vec2 m=q-vec2(.62,.76);sky+=vec3(.42,.52,.70)*(exp(-dot(m,m)*26.)*.45+smoothstep(.075,.06,length(m*vec2(1.,1.5)))*.8);
 float tr=.26+.16*fb(vec2(q.x*7.+vP.z,1.))+.05*fb(vec2(q.x*40.,3.));sky=mix(sky,vec3(.008,.012,.016),smoothstep(.02,-.02,q.y-tr));
 float lamp=exp(-length((q-vec2(.25,.17))*vec2(1.,1.6))*18.);sky+=vec3(1.,.55,.2)*lamp*.9;
 sky+=vec3(.35,.45,.6)*(a.z+b.z)*.10;
 vec2 gd=abs(fract(u*vec2(3.,6.)+vec2(0.,.0))-.5);float l=smoothstep(.465,.475,gd.x)+smoothstep(.475,.482,gd.y);sky*=1.-clamp(l,0.,1.)*.93;
 float e=smoothstep(.0,.03,u.x)*smoothstep(1.,.97,u.x);gl_FragColor=vec4(sky*1.25*e,1.);
#endif
}`});
export const fireMat=()=>new THREE.ShaderMaterial({uniforms:{...U},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:SV,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${NOISE}
void main(){vec2 u=vU;float x=(u.x-.5)*2.;float n=fb(vec2(x*2.3+vP.z*5.,u.y*2.2-uT*1.7));float n2=fb(vec2(x*5.,u.y*4.-uT*2.9));float f=1.-u.y*1.25-abs(x)*(.75+u.y*.6)+(n-.42)*1.25+(n2-.5)*.35;f*=smoothstep(0.,.08,u.y);float a=smoothstep(.05,.55,f);vec3 c=mix(vec3(1.2,.16,.02),vec3(2.6,1.05,.22),smoothstep(.2,.6,f));c=mix(c,vec3(3.4,2.5,1.2),smoothstep(.6,1.,f));gl_FragColor=vec4(c*a,a);}`});
export const shaftMat=()=>new THREE.ShaderMaterial({uniforms:{...U},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:SV,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${NOISE}
void main(){float a=smoothstep(0.,.25,vU.x)*smoothstep(1.,.75,vU.x)*pow(clamp(1.-vU.y,0.,1.),1.5);a*=.6+.5*vn(vec2(vU.x*9.+vP.z,uT*.05));gl_FragColor=vec4(vec3(.22,.33,.58)*a*.11,1.);}`});
export const glowPts=()=>new THREE.ShaderMaterial({uniforms:{...U,res:{value:1000}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute vec4 c;uniform float res;varying vec3 vC;void main(){vec4 m=viewMatrix*vec4(position,1.);vC=c.rgb;gl_Position=projectionMatrix*m;gl_PointSize=min(c.a*res/-m.z,420.);}`,fragmentShader:`varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(vC*a*a*a,1.);}`});
export const dustMat=()=>new THREE.ShaderMaterial({uniforms:{...U,res:{value:1000}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`uniform float uT,res;varying float vA;void main(){vec3 b=vec3(9.,4.,9.);vec3 p=position*b+vec3(sin(uT*.11+position.y*40.)*.4,uT*.018*(position.x+.3),cos(uT*.09+position.x*50.)*.4);p=mod(p-cameraPosition,b)-b*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;vA=smoothstep(.3,1.2,d)*smoothstep(4.5,2.,d)*(.4+.6*sin(uT*.7+position.z*90.));gl_Position=projectionMatrix*m;gl_PointSize=clamp(.006*res/max(d,.1),1.,7.);}`,fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.72,.42)*max(0.,1.-d)*max(vA,0.)*.32,1.);}`});

// Som ambiente sintetizado (chuva, lareira, relogio, livros) + radio ou musica da pasta "musica"
let C,M,bus={},buf;export const vol={musica:.7,ambiente:.55,efeitos:.7,...JSON.parse(localStorage.getItem('bv_vol')||'{}')};
let fireG,clockG,mus,lista=[],mi=0;const R=Math.random;
export function setVol(k,v){vol[k]=v;localStorage.setItem('bv_vol',JSON.stringify(vol));if(k==='musica'&&mus)mus.volume=v*v;if(bus[k])bus[k].gain.setTargetAtTime(v*v,C.currentTime,.05)}
export async function start(){if(C){C.resume();return}C=new AudioContext();M=C.createDynamicsCompressor();M.threshold.value=-14;M.connect(C.destination);for(const k of['ambiente','efeitos']){bus[k]=C.createGain();bus[k].gain.value=vol[k]**2;bus[k].connect(M)}
 const n=C.sampleRate*4;buf=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);let b=0;for(let i=0;i<n;i++){const w=R()*2-1;b=.985*b+.015*w*6;d[i]=w*.35+b*.65}}
 const loop=(type,f,q,g,rate=1)=>{const s=C.createBufferSource();s.buffer=buf;s.loop=true;s.playbackRate.value=rate;const l=C.createBiquadFilter();l.type=type;l.frequency.value=f;l.Q.value=q;const a=C.createGain();a.gain.value=g;s.connect(l).connect(a).connect(bus.ambiente);s.start(0,R()*3);return a};
 loop('lowpass',900,.3,.045,.9);loop('bandpass',3400,.5,.014);fireG=loop('lowpass',420,.6,0,.7);clockG=C.createGain();clockG.gain.value=0;clockG.connect(bus.ambiente);
 crackle();drops();setInterval(()=>{tick();vigia()},1000);
 mus=new Audio();mus.volume=vol.musica**2;mus.addEventListener('ended',()=>{if(qual==='ficheiros'){mi=(mi+1)%lista.length;tocar()}else if(aoVivo())cair()});mus.addEventListener('error',()=>{if(aoVivo()&&mus.getAttribute('src'))cair()});mus.addEventListener('playing',()=>{if(aoVivo()){falhas=0;diz('direto')}});await fonte(qual,radio)}
// musica: radio em direto (Antena 2 por defeito) ou os ficheiros da pasta "musica".
// O elemento de audio toca fora do WebAudio porque muitas radios nao autorizam esse acesso.
const A2={n:'Antena 2',u:'https://radiocast.rtp.pt/antena280a.mp3'};let radio=A2,qual='radio',ouvir=()=>{},re=0,ut=0,par=0,falhas=0;
{const f=localStorage.getItem('bv_fonte');if(f==='ficheiros'||f==='nada')qual=f;try{const r=JSON.parse(localStorage.getItem('bv_radio'));if(r&&typeof r.n==='string'&&/^https?:/.test(r.u))radio=r}catch{}}
const aoVivo=()=>qual==='radio',diz=e=>ouvir(qual,e,radio);
export const antena2=A2,aoMudar=f=>{ouvir=f;diz(aoVivo()?'ligar':qual)};
const ligar=()=>{clearTimeout(re);re=0;par=0;ut=0;mus.loop=false;mus.src=radio.u;mus.play().catch(()=>{})};
const cair=()=>{if(re)return;if(++falhas>3&&radio.u!==A2.u){mus.pause();re=-1;diz('morta');return}diz('falha');re=setTimeout(ligar,5000)};
export async function fonte(f,r){qual=f;if(r)radio=r;localStorage.setItem('bv_fonte',f);localStorage.setItem('bv_radio',JSON.stringify(radio));clearTimeout(re);re=0;falhas=0;if(!C)return;mus.pause();mus.removeAttribute('src');mus.load();if(f==='radio'){diz('ligar');ligar()}else if(f==='ficheiros'){try{lista=await(await fetch('/api/musica')).json()}catch{lista=[]}if(qual!==f)return;mi=0;if(lista.length){diz(f);tocar()}else diz('vazio')}else diz('nada')}
function vigia(){if(!aoVivo()||re)return;if(mus.currentTime!==ut){ut=mus.currentTime;par=0}else if(++par>12){par=0;cair()}}
const tocar=()=>{mus.loop=lista.length===1;mus.src='/musica/'+encodeURIComponent(lista[mi]);mus.play().catch(()=>{})};
export const debug=()=>({C,bus,mus});
function hit(dst,{f=800,q=1,g=.3,d=.08,type='bandpass',rate=1,at=0,a=.002,f2}={}){if(!C)return;const t=C.currentTime+at,s=C.createBufferSource();s.buffer=buf;s.playbackRate.value=rate;const l=C.createBiquadFilter();l.type=type;l.frequency.setValueAtTime(f,t);if(f2)l.frequency.exponentialRampToValueAtTime(f2,t+d);l.Q.value=q;const e=C.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l).connect(e).connect(dst);s.start(t,R()*3);s.stop(t+d+.02)}
function tone(dst,f,g,d,at=0){const t=C.currentTime+at,o=C.createOscillator(),e=C.createGain();o.frequency.value=f;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.004);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(dst);o.start(t);o.stop(t+d+.05)}
let fd=99,cd=99,tk=0;
function crackle(){if(C.state==='running'&&fd<16){const g=.5/(1+fd*fd*.06);hit(bus.ambiente,{f:900+R()*3800,q:2+R()*5,g:g*(.15+R()*R()*.9),d:.008+R()*.035,type:'bandpass'});if(R()<.06)hit(bus.ambiente,{f:240,q:1,g:g*.8,d:.12})}setTimeout(crackle,30+R()*R()*420)}
function drops(){if(C.state==='running')hit(bus.ambiente,{f:1800+R()*2600,q:7,g:.012+R()*.03,d:.02+R()*.03});setTimeout(drops,25+R()*150)}
function tick(){if(C.state!=='running'||cd>13)return;const g=.22/(1+cd*cd*.09);hit(bus.ambiente,{f:tk^=1?2300:1750,q:9,g,d:.03});hit(bus.ambiente,{f:320,q:3,g:g*.7,d:.05})}
export function pos(f,c){fd=f;cd=c;if(fireG)fireG.gain.setTargetAtTime(.28/(1+f*f*.07),C.currentTime,.2)}
export const sfx={hover(){C&&hit(bus.efeitos,{f:1300,q:.8,g:.035,d:.07,a:.02})},tirar(){if(!C)return;hit(bus.efeitos,{f:700,f2:2100,q:.8,g:.24,d:.26,a:.06});hit(bus.efeitos,{f:170,g:.3,d:.09,type:'lowpass',at:.22})},pagina(){C&&hit(bus.efeitos,{f:1800,f2:4200,q:.6,g:.2,d:.22,a:.05})},guardar(){if(!C)return;hit(bus.efeitos,{f:1500,f2:500,q:.8,g:.2,d:.2,a:.03});hit(bus.efeitos,{f:140,g:.55,d:.1,type:'lowpass',at:.17})},carrinho(){if(!C)return;hit(bus.efeitos,{f:130,g:.7,d:.13,type:'lowpass'});hit(bus.efeitos,{f:500,g:.18,d:.07,at:.01});tone(bus.efeitos,1318,.035,.5,.06)},tirarCarrinho(){C&&hit(bus.efeitos,{f:900,f2:300,q:.8,g:.2,d:.2,a:.02})},campainha(){if(!C)return;[2093,2794,4186].forEach((f,i)=>tone(bus.efeitos,f,.11/(i+1),1.8-i*.4));[2093,2794].forEach((f,i)=>tone(bus.efeitos,f,.08/(i+1),1.6,.22))}};

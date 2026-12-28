// Medidas partilhadas (metros). A nave corre ao longo de -z; alcovas de ambos os lados.
export const P=3.3, HW=2.8, T=.66, SD=2.5, WX=5.9, EYE=1.64, ROWS=7, RH=.355, BASE=.15, BO=.025, BW=1.25, BI=1.19, TOP=BASE+ROWS*RH+BO;
export const LOBBY=6.5, LOUNGE=6.5, GY=3.05, UY=5.45;
export const rowY=r=>BASE+(ROWS-1-r)*RH+BO;
export const lin=h=>{const f=x=>{x/=255;return x<.04045?x/12.92:((x+.055)/1.055)**2.4};return[f(parseInt(h.slice(0,2),16)),f(parseInt(h.slice(2,4),16)),f(parseInt(h.slice(4,6),16))]};
export const na=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

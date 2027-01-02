/* Dificultat: una sola barra, de fàcil a difícil. A cada tram canvia una cosa: el tipus de figura (lv) o la posició i les dades (cx). */
let DFN=8;
const DFW=['molt baixa','baixa','mitjana','alta','molt alta'];
/* n: quants tipus de figura té l'eina, de més senzill a més complex */
const DFB=n=>{DFN=n===4?7:8;return{t:'d',k:'df',l:'Dificultat',min:0,max:100,st:1,v:100/DFN*2}};
const dfV=v=>{if(v.df==null)return false;const i=Math.round(v.df/100*DFN),l=1+(i>>1),c=1+((i+1)>>1),z=v.lv!==l||v.cx!==c;v.lv=l;v.cx=c;return z};
const dfT=v=>DFW[Math.max(0,Math.min(4,Math.round((v.lv+v.cx-2)/DFN*4)))];
/* la barra al tauler de controls */
const dfH=c=>`<div class="row segrow dfr"><label class="lab" for="c-${c.k}">${c.l}</label><input id="c-${c.k}" type="range" min="${c.min}" max="${c.max}" step="${c.st}"><div class="dfe" aria-hidden="true"><span>Fàcil</span><span>Difícil</span></div></div>`;
const dfY=(c,v)=>{const e=document.getElementById('c-'+c.k),t=dfT(v);e.value=v[c.k];e.setAttribute('aria-valuetext',window.GDT?GDT(t):t)};

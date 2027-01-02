/* ---------- controls ---------- */
const sl=(k,l,min,max,st,v,u)=>({t:'s',k,l,min,max,st,v,u}),sg=(k,l,o,v)=>({t:'g',k,l,o,v}),ck=(k,l,v)=>({t:'c',k,l,v});
const STP=(...L)=>sg('st','Pas a pas',L.map((l,i)=>[i,(i+1)+'. '+l]),0);
const fu=(u,v)=>u==='cm'?f2(v)+' cm':u==='m'?fmt(v,v*4%1?2:1)+' m':u==='°'?Math.round(v)+'°':u==='%'?Math.round(v)+'%':String(Math.round(v));
const NS=()=>1+Math.floor(Math.random()*2e9);
const f2=n=>fmt(n+(n<0?-1e-9:1e-9),Math.abs(n*10-Math.round(n*10))<1e-6?1:2);
const fg=a=>fmt(a,1).replace(/,0$/,'')+'°';
const crd=p=>'('+[p[0],-p[1],p[2]].map(x=>fmt(Math.abs(x)<.05?0:x,1)).join('; ')+')';
const LEG=[['ink','Arestes vistes (contínues) i ocultes (discontínues); noves projeccions'],['hz','Projecció horitzontal: A, r, h'],['vt','Projecció vertical: A′, r′, h′ (noves projeccions: A″, A‴)'],['gr','Construcció auxiliar i referències'],['mute','Plans de referència (traç i punt)'],['acc','Resultat']];
const BL=[{n:'Fonaments',i:'<path d="M2 14h24"/><circle cx="14" cy="7" r="2.2"/><circle cx="14" cy="21" r="2.2"/><path d="M14 9.5v9" stroke-dasharray="2 2"/>'},
  {n:'Operacions',i:'<path d="M2 15h24"/><path d="M6 24l16-6"/><path d="M6 10l16-6" stroke-dasharray="2 2"/><path d="M22 4a10 10 0 0 1 0 14" />'},
  {n:'Interseccions',i:'<path d="M3 22L13 6l12 6-10 14z"/><path d="M2 12l24 6" />'},
  {n:'Poliedres',sb:['Aspectes generals','Desenvolupaments i construccions'],i:'<path d="M14 3l10 6v10l-10 6-10-6V9z"/><path d="M4 9l10 6 10-6M14 15v10"/>'},
  {n:'Generador',i:'<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/><circle cx="14" cy="14" r="1.7" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor"/>'}];
/* tros de recta dins d'un rectangle del dibuix */
function seg2(p,d,r){let t0=-1e9,t1=1e9;[[d[0],p[0],r[0],r[1]],[d[1],p[1],r[2],r[3]]].forEach(([dd,pp,lo,hi])=>{if(Math.abs(dd)<1e-12){if(pp<lo||pp>hi){t0=1;t1=0}return}let a=(lo-pp)/dd,b=(hi-pp)/dd;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b)});return t1>t0?[[p[0]+d[0]*t0,p[1]+d[1]*t0],[p[0]+d[0]*t1,p[1]+d[1]*t1]]:null}
/* pla vertical que conté una recta, a l'espai */
function vq3(S,a,b,bx,c=C.gr){const s=seg2([a[0],a[1]],[b[0]-a[0],b[1]-a[1]],[bx.x0,bx.x1,-bx.A,0]);if(!s)return;pg(S,[[s[0][0],s[0][1],0],[s[1][0],s[1][1],0],[s[1][0],s[1][1],bx.Z],[s[0][0],s[0][1],bx.Z]],A(c,.13),A(c,.4),1,2)}
const TRS=(B,v)=>SOL(B.V.map(p=>add(p,v)));
/* una lliçó: mk(v) construeix el model (sense dependre del pas), d3 i d2 el dibuixen. En el sistema directe no hi ha LT */
const L2=q=>{const M=v=>memo(q.id+'|'+JSON.stringify({...v,st:0,k:0}),()=>q.mk(v));
  const A3=(v,S)=>{const m=M(v);if(!(typeof q.np==='function'?q.np(v):q.np))planes3(S,m.bx);q.d3(S,m,v);return fin3(S)},B2=(v,S)=>{const m=M(v);S.srt=1;q.d2(S,m,v);return bnd(S,.6)};
  /* fr: valors amb què s'enquadra la vista (marc fix: així es veuen els canvis de mida) */
  return{...q,M,a(v,S){const e=A3(v,S);return q.fr?A3(q.fr(v),sc()):e},
    b(v,S){const e=B2(v,S);return q.fr?B2(q.fr(v),sc()):e},o:v=>q.out?q.out(v,M(v)):[]}};
/* triangle a l'espai amb les projeccions sobre el PH i el PV */
function tri3(S,T,o={}){pg(S,T,A(o.c||C.f2||C.acc,o.a||.55),C.ink,1.8,o.u==null?0:o.u);if(o.lab)T.forEach((p,i)=>pt(S,p,C.ink,o.lab[i],3.4));if(o.pr!==false){pg(S,T.map(fH),A(C.hz,.12),A(C.hz,.7),1.2,1);pg(S,T.map(fV),A(C.vt,.12),A(C.vt,.7),1.2,1)}}
function seg3(S,a,b,c=C.ink,w=2.2,pr=1){ln(S,a,b,c,w);if(pr){ln(S,fH(a),fH(b),A(C.hz,.8),1.3,0,1);ln(S,fV(a),fV(b),A(C.vt,.8),1.3,0,1)}}
const LT3='ABCDEF';


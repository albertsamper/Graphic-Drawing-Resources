/* ---------- controls ---------- */
const sl=(k,l,min,max,st,v,u)=>({t:'s',k,l,min,max,st,v,u}),sg=(k,l,o,v)=>({t:'g',k,l,o,v}),ck=(k,l,v)=>({t:'c',k,l,v});
const ST=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Solució']],0);
const STR=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Pas 3'],[4,'Solució']],0);
const fu=(u,v)=>u==='m'?fmt(v,1)+' m':u==='°'?Math.round(v)+'°':u==='%'?Math.round(v)+' %':String(Math.round(v));
const NS=()=>1+Math.floor(Math.random()*2e9);
const BL=[{n:'Fonaments',i:'<path d="M3 23h22L3 8z"/><path d="M8 23v-4h4" opacity=".55"/>'},{n:'Exàmens',i:'<path d="M7 3h10l5 5v17H7z"/><path d="M17 3v5h5"/><path d="M10 20l4-6 4 6"/>'},{n:'Generador',i:'<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/><circle cx="14" cy="14" r="1.7" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor"/>'}];
const OPT=[[30,'30°'],[45,'45°'],[60,'60°'],[0,'Pla vertical']];
const rectG=v=>{const a=[v.aN,v.aE,v.aS,v.aO];if(a.every(x=>!x))a[2]=30;return memo('rc'+a.join(),()=>roofG([[[-7,-4],[7,-4],[7,4],[-7,4]]],[a.map(x=>x?Math.tan(x*R):0)],['Posterior','Dret','Davanter','Esquerre']))};


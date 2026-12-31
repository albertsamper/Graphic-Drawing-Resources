/* ---------- textos dels passos ---------- */
const SA=['Dades: el volum en axonometria i la direcció de la llum, que indica el pal de referència: el raig de llum l passa per l’extrem del pal, i la seva projecció horitzontal l′, pel peu. Tots els raigs de sol són paral·lels.',
  'Ombra pròpia i separatriu: les cares que no reben llum queden en ombra pròpia (gris clar). La línia que les separa de les il·luminades és la separatriu (en taronja), el contorn que projecta l’ombra.',
  'Raigs de llum: per cada vèrtex de la separatriu traça el raig de llum, paral·lel a l, i pel seu peu la projecció horitzontal, paral·lela a l′. L’ombra del vèrtex és on s’intersequen. Si el raig troba abans una altra superfície, l’ombra cau en aquesta: el pla vertical que conté el raig la interseca, i la vertical que puja des de l′ dona el punt. Les línies auxiliars de construcció (verticals i seccions del pla vertical) van en verd, amb un punt verd a cada intersecció.',
  'Ombra projectada: uneix les ombres dels vèrtexs en el mateix ordre que a la separatriu. L’ombra d’una recta sobre un pla és una recta, i si la recta és paral·lela al pla, l’ombra també li és paral·lela. Quan l’ombra canvia de pla, es trenca a l’aresta comuna.'];
const SD=['Dades: projeccions horitzontal i vertical del volum, davant del pla vertical de projecció PV. La llum ve definida per les projeccions d’un raig: l₁ en projecció horitzontal i l₂ en projecció vertical.',
  'Ombra pròpia i separatriu: en projecció horitzontal i en vertical, identifica les cares que no reben llum. La separatriu (en taronja) separa la part il·luminada de la fosca.',
  'Raigs de llum: per cada vèrtex de la separatriu traça l₁ en projecció horitzontal i l₂ en projecció vertical. Si l₂ arriba a la LT abans que l₁, l’ombra és al PH: baixa per la línia de referència fins a l₁. Si és l₁ el que hi arriba abans, l’ombra és al PV: puja fins a l₂. Si abans troba una cara d’un altre volum, l’ombra cau sobre aquesta cara. Les línies de referència i les seccions auxiliars van en verd.',
  'Ombra projectada: uneix les ombres dels vèrtexs. On l’ombra passa del PH al PV, es trenca sobre la LT. Amb la llum a 45°, un element que sobresurt una distància v fa sobre la façana una ombra desplaçada v cap avall i v cap al costat.'];
const SC=['Dades: el volum en perspectiva, la LT, la LH i la posició del sol.',
  'Ombra pròpia i separatriu: les cares d’esquena al sol queden en ombra pròpia; la separatriu les separa de les il·luminades.',
  'Punts de fuga de la llum: els raigs de sol són paral·lels i fuguen a S; les seves projeccions horitzontals fuguen a S′, sobre la LH i a la vertical de S. L’ombra de cada vèrtex és on s’intersequen la recta que va de S al vèrtex i la que va de S′ al seu peu.',
  'Ombra projectada: uneix les ombres dels vèrtexs. Les ombres de les arestes verticals sobre el terra fuguen a S′; les de les arestes horitzontals paral·leles al terra fuguen al mateix punt que l’aresta.'];
const SPA=['Dades: un pal vertical i la direcció de la llum.',
  'Separatriu: un pal no té cares; la separatriu és el mateix pal, i la seva ombra serà una recta.',
  'Raig de llum: per l’extrem superior A traça el raig l i, pel peu, la projecció horitzontal l′. L’ombra d’A, Aₛ, és on s’intersequen. Si l′ arriba abans a una paret o a un graó, puja per la vertical fins al raig.',
  'Ombra: uneix el peu del pal amb Aₛ. Sobre el terra, l’ombra segueix la direcció de l′; sobre una paret vertical puja en vertical, i sobre un pla horitzontal (l’estesa d’un graó) torna a ser paral·lela a l′. Es trenca a cada canvi de pla.'];
const SPD=['Dades: un pal vertical en projecció horitzontal i vertical, davant del PV, i la llum amb les projeccions l₁ i l₂.',
  'Separatriu: la del pal és el mateix pal.',
  'Raig de llum: per l’extrem A traça l₁ en projecció horitzontal i l₂ en projecció vertical. Mira quin dels dos arriba abans a la LT: si és l₂, l’ombra és al PH i es troba baixant la referència fins a l₁; si és l₁, l’ombra és al PV i es troba pujant fins a l₂.',
  'Ombra: si el pal és prou alt, l’ombra comença al PH, arriba a la LT, s’hi trenca i puja en vertical pel PV fins a Aₛ. Amb la llum a 45°, el pal fa ombra sobre el PV quan és més alt que la distància que l’en separa.'];

const SAI='Raigs de llum: per cada vèrtex de la separatriu traça el raig l i, pel peu, la projecció horitzontal l′ fins a la base del volum inclinat. La traça horitzontal del pla vertical que conté el raig és l′ allargada (en verd). Per trobar la intersecció d’aquest pla amb els plans inclinats, mira on la traça creua la projecció horitzontal de cada aresta de la coberta (la base del pla inclinat i la projecció a terra de l’aresta alta, en verd puntejat) i aixeca una vertical fins a l’aresta. Uneix els punts obtinguts: la recta verda és la intersecció del pla vertical amb el pla inclinat i en dona la direcció. L’ombra del vèrtex és on el raig de llum interseca aquesta recta.';
const SDI='Raigs de llum: el pla vertical que conté el raig de cada vèrtex es veu en projecció horitzontal com la recta l₁. On l₁ creua les arestes de la coberta inclinada, aixeca referències fins a la projecció vertical. La recta que uneix aquests punts (en verd) és la intersecció del pla vertical auxiliar amb el pla inclinat i en dona la direcció a la projecció vertical; en projecció horitzontal es confon amb la traça l₁. L’ombra del vèrtex és on l₂ interseca aquesta recta: baixa-la a la projecció horitzontal amb la referència.';/* ---------- controls ---------- */
const sl=(k,l,min,max,st,v,u)=>({t:'s',k,l,min,max,st,v,u}),sg=(k,l,o,v)=>({t:'g',k,l,o,v}),ck=(k,l,v)=>({t:'c',k,l,v});
const STP=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Solució']],0);
const VW=sg('vw','Axonometria',[['iso','Isomètrica'],['dim','Dimètrica']],'iso');
const AZ=(v,a=100,b=260)=>sl('az','Direcció del sol en projecció horitzontal',a,b,5,v,'°'),ALT=(v=35)=>sl('al','Altura del sol',15,70,1,v,'°');
const LC=sg('lc','Llum',[['c','A 45° (convencional)'],['l','Lliure']],'c');
const sunD=v=>v.lc==='c'?[225,AL45]:[v.az,v.al];
const fu=(u,v)=>u==='m'?fmt(v,1)+' m':u==='°'?Math.round(v)+'°':String(Math.round(v));
const NS=()=>1+Math.floor(Math.random()*2e9);
const DIF=ck('dif','Distingeix l’ombra pròpia (clara) de la projectada (ratllada)',0);
const LEG=v=>[['acc','Separatriu'],['vt','Raig de llum (l, l₂)'],['hz','Projecció horitzontal (l′, l₁)'],['gr','Construcció auxiliar: verticals, referències i pla vertical'],...(v&&v.dif?[['own','Ombra pròpia']]:[]),['sh','Ombra projectada']];
const onSun=(v,k)=>{if(v.lc==null)return;if(k==='az'||k==='al')v.lc='l';if(k==='lc'&&v.lc==='c'){v.az=225;v.al=35}};
const rotP=(p,th,o)=>{const c=Math.cos(th*R),s=Math.sin(th*R);return[o[0]+(p[0]-o[0])*c-(p[1]-o[1])*s,o[1]+(p[0]-o[0])*s+(p[1]-o[1])*c,p[2]]};
/* volum inclinat que rep l'ombra: coberta a una aigua (puja cap a +x), a dues aigües (vessants cap a ±x) o rampa */
const INC=(t,x0,y0,x1,y1,zl,p,d='x')=>{const sp=d==='x'?x1-x0:y1-y0,tg=Math.tan(p*R);return t==='g'?GAB(x0,y0,x1,y1,0,zl,zl+sp/2*tg,d==='x'?'y':'x'):t==='t'?WEDGE(x0,y0,x1,y1,0,sp*tg,d):SHED(x0,y0,x1,y1,0,zl,zl+sp*tg,d)};
const ORI=sg('or','Pendent de la coberta que rep l’ombra',[['y','Cap al fons (de cara a la projecció vertical)'],['x','Cap a la dreta (de perfil a la projecció vertical)']],'y');
const RCI=sg('rc','Element inclinat que rep l’ombra',[['u','Coberta a una aigua'],['g','Coberta a dues aigües'],['t','Rampa']],'u');
const BL=[{n:'Fonaments',i:'<circle cx="9" cy="9" r="3.6"/><path d="M9 2.5v1.6M9 13.9v1.6M2.5 9h1.6M13.9 9h1.6M4.4 4.4l1.1 1.1M12.5 12.5l1.1 1.1M4.4 13.6l1.1-1.1M12.5 5.5l1.1-1.1"/><path d="M16 25V15h5v10zM21 25l5-3" /><path d="M16 25h10" opacity=".6"/>'},
  {n:'Axonomètric',i:'<path d="M14 3l10 5v12l-10 5-10-5V8z"/><path d="M4 8l10 5 10-5M14 13v12"/>'},
  {n:'Dièdric',i:'<path d="M2 14h24"/><rect x="7" y="4" width="10" height="8"/><rect x="7" y="17" width="10" height="7"/><path d="M12 12v5" stroke-dasharray="2 2"/>'},
  {n:'Generador',i:'<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/><circle cx="14" cy="14" r="1.7" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor"/>'}];
/* pal de referència de la llum, a fora del volum */
const refAuto=(sol,sg)=>{const P=sol.flatMap(s=>s.V),m=(k,f)=>f(...P.map(p=>p[k]));return[sg[0]>0?m(0,Math.max)+2:m(0,Math.min)-2,sg[1]>0?m(1,Math.max)+2:m(1,Math.min)-2,1.5]};
const withRef=s=>({...s,ref:refAuto(s.sol,SUN(s.az,s.al))});
/* una lliçó: sc(v) dona l'escena (volums, pals, parets, sol) */
const LZ=q=>{const W=v=>memo(q.id+JSON.stringify({...v,st:0}),()=>WORLD(q.sc(v))),cc=v=>({vx:0,d:v.d,h:v.h});
  const lb=v=>q.lab&&W(v).lands.length<=7?1:0;/* amb molts punts, sense lletres */
  return{on:onSun,...q,W,a:(v,S)=>A3(q.vw,W(v),v,S,lb(v),q.vw==='C'?cc(v):null),b:(v,S)=>q.vw==='D'?B_D(W(v),v,S,lb(v)):q.vw==='C'?B_C(W(v),v,S,cc(v),lb(v)):B_A(W(v),v,S,lb(v)),o:v=>(q.out?q.out(v,W(v)):[]).concat(SO(W(v)))}};
const hdir=(az)=>[-Math.cos(az*R),-Math.sin(az*R)];


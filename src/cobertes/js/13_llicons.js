/* ---------- lliçons ---------- */
const LS=[
{id:'pendent',bk:0,t:'Pendent i interval',three:1,cen:[0,3,1.4],r:6.6,cam:[-.75,.5],l1:'Vessant a l’espai',l2:'Projecció horitzontal en sistema acotat',anim:'p',
 cap:'Una coberta és un conjunt de plans inclinats que arrenquen d’un ràfec horitzontal. En el sistema acotat la dibuixem només en projecció horitzontal, amb les horitzontals (corbes de nivell) acotades. La distància en projecció horitzontal entre dues horitzontals consecutives és l’interval. Si el coneixes, pots trobar l’altura de qualsevol punt: mesura’n la distància al ràfec en projecció horitzontal i compta quants intervals hi caben.',
 key:'<b>Fixa’t:</b> el pendent i l’interval són inversos: i = e / p, on e és l’equidistància i p = tan α. Com més pendent, més juntes van les horitzontals. La recta de màxim pendent és perpendicular a totes elles i baixa cap al ràfec. La cota de P és el nombre d’intervals que hi ha fins al ràfec (d / i) multiplicat per e. A l’esquema del costat la pots llegir sense calcular: porta la distància d a la base i puja fins a la recta.',
 leg:[['ink','Horitzontals acotades'],['acc','Recta de màxim pendent i triangle de pendent'],['ht','Distància al ràfec i altura de P']],
 c:[sl('p','Pendent',20,120,5,50,'%'),sg('e','Equidistància',[[.5,'0,5 m'],[1,'1 m']],1),sl('d','Distància de P al ràfec',.5,6,.1,3.4,'m')],
 a(v,S){const p=v.p/100,Hh=6*p,e=v.e,i=e/p;
  pg(S,[[-5.5,-1,0],[5.5,-1,0],[5.5,7.5,0],[-5.5,7.5,0]],A(C.ink,.04),A(C.ink,.15),1,1);
  pg(S,[[-4,6,0],[4,6,0],[4,0,0],[-4,0,0]],A(C.f2,.25),A(C.f3,.6),1,1);
  pg(S,[[-4,6,0],[-4,0,0],[-4,0,Hh]],A(C.obj,.7),A(C.ink,.4),1);pg(S,[[4,6,0],[4,0,0],[4,0,Hh]],A(C.objd,.7),A(C.ink,.4),1);pg(S,[[-4,0,0],[4,0,0],[4,0,Hh],[-4,0,Hh]],A(C.objd,.5),A(C.ink,.4),1);
  pg(S,[[-4,6,0],[4,6,0],[4,0,Hh],[-4,0,Hh]],A(C.f2,.92),C.f3,1.5);
  for(let z=e;z<Hh-1e-6;z+=e){const y=6-z/p;ln(S,[-4,y,z],[4,y,z],C.ink,1.4);ln(S,[-4,y,0],[4,y,0],A(C.ink,.45),1,1);ln(S,[4,y,z],[4,y,0],A(C.mute,.7),1,'dot');tx(S,[4,y,z],fmt(z,1),C.ink,[8,0])}
  ln(S,[0,6,0],[0,0,Hh],C.acc,2.6);
  if(i<=6){pg(S,[[-4,6,0],[-4,6-i,0],[-4,6-i,e]],A(C.acc,.35),C.acc,2);tx(S,[-4,6-i/2,0],'i',C.acc,[-14,8]);tx(S,[-4,6-i,e/2],'e',C.acc,[-16,0])}
  const d=v.d,F=[3,6,0],B=[3,6-d,0],T=[3,6-d,d*p];for(let k=1;k*i<d-1e-6;k++){ln(S,[3,6-k*i,0],[3,6-k*i,k*e],A(C.ht,.9),1.3,'dot');pt(S,[3,6-k*i,0],C.ht,'',2.6)}
  ln(S,F,B,C.ht,3);ln(S,B,T,C.ht,2.6);ln(S,F,T,C.ht,2);pt(S,T,C.ht,'P',4.6);S.T.push({p:mul(add(F,B),.5),t:'d',c:C.ht,av:1});S.T.push({p:mul(add(T,B),.5),t:fmt(d*p)+' m',c:C.ht,av:1});
  tx(S,[0,6.2,0],'ràfec · cota 0',C.ink,[0,14],'center')},
 b(v,S){const p=v.p/100,Hh=6*p,e=v.e,i=e/p;poly2(S,[[-4,-6],[4,-6],[4,0],[-4,0]],A(C.f2,.55),C.f3,1.5);ln(S,[-4,-6],[4,-6],C.ink,3);tx(S,[-4,-6],'0',C.ink,[-8,0],'right');
  for(let z=e;z<Hh-1e-6;z+=e){const y=-(6-z/p);ln(S,[-4,y],[4,y],C.ink,1.4);tx(S,[-4,y],fmt(z,1),C.ink,[-8,0],'right')}
  tx(S,[-4,0],fmt(Hh,1),C.ink,[-8,0],'right');
  if(i<=6){ln(S,[4.7,-6],[4.7,-6+i],C.acc,1.8);ln(S,[4.45,-6],[4.95,-6],C.acc,1.8);ln(S,[4.45,-6+i],[4.95,-6+i],C.acc,1.8);tx(S,[4.7,-6+i/2],'i',C.acc,[10,0])}
  arr(S,[-3.3,-.4],[-3.3,-5.6],C.acc,2.6);tx(S,[-3.3,-3],'màxim pendent',C.acc,[8,0]);
  const d=v.d,y=-6+d;ln(S,[3,-6],[3,y],C.ht,3);for(let k=1;k*i<d+1e-6;k++)ln(S,[2.78,-6+k*i],[3.22,-6+k*i],C.ht,2);pt(S,[3,y],C.ht,'',4.6);S.T.push({p:[3,y],t:'P',c:C.ht,av:1});tx(S,[3,-6+d/2],'d',C.ht,[9,0]);
  esq(S,6.6,-6,{e,W:6,Hm:Hh,T:[[p,6]],n:{d,tg:p,nm:'P'}});return[-5.4,14,-7.6,Math.max(.6,Hh-5.4)]},
 o(v){const p=v.p/100;return[['Pendent',v.p+' %'],['Angle',fmt(Math.atan(p)/R,1)+'°'],['Interval i = e/p',fmt(v.e/p)+' m'],['Cota de P = (d / i) × e',fmt(v.d)+' / '+fmt(v.e/p)+' × '+fl(v.e)+' = '+fmt(v.d*p)+' m']]}},

{id:'dos',bk:0,t:'Dos vessants amb pendents diferents',three:1,cam:[-.55,.6],l1:'Els dos vessants a l’espai',l2:'Projecció horitzontal: construcció de la intersecció',
 cen:v=>{const g=twoP(v),P=g.RF;return[(Math.min(...P.map(p=>p[0]))+Math.max(...P.map(p=>p[0])))/2,(Math.min(...P.map(p=>p[1]))+Math.max(...P.map(p=>p[1])))/2,g.H/2]},r:v=>{const P=twoP(v).RF;return Math.max(Math.max(...P.map(p=>p[0]))-Math.min(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))-Math.min(...P.map(p=>p[1])))*.62+.8},
 cap:'Dos vessants que arrenquen de ràfecs a la mateixa cota s’intersequen en una recta que passa pel punt on es troben els ràfecs. Cada punt d’aquesta recta té la mateixa cota en tots dos plans: d₁ · tan α₁ = d₂ · tan α₂, on d és la distància en projecció horitzontal al ràfec. Si els pendents són iguals, d₁ = d₂ i la recta és la bisectriu; si no, s’acosta al ràfec del vessant amb més pendent. Amb ràfecs paral·lels passa el mateix: el carener és horitzontal i se situa a d₁ / d₂ = tan α₂ / tan α₁. L’angle φ amb el ràfec 1 compleix tan φ = tan α₂ · sin θ / (tan α₁ + tan α₂ · cos θ).',
 steps:['Dades: dos ràfecs a cota 0 que es troben al punt O formant l’angle θ. Cada vessant té el seu pendent, α₁ i α₂. Prova-ho amb pendents iguals i després fes-los diferents.','Horitzontals: a cada vessant, traça les horitzontals de cota 1, 2, 3… Són paral·leles al ràfec i estan separades l’interval i = e / tan α. Com més pendent té el vessant, més curt és l’interval i més juntes van les horitzontals.','Punts comuns: el punt on s’intersequen dues horitzontals de la mateixa cota, una de cada vessant, pertany als dos plans. Tots aquests punts queden alineats amb O.','Intersecció: uneix O amb els punts comuns. En una cantonada sortint (θ < 180°) és una limatesa; en una d’entrant, un aiguafons. Només és la bisectriu si α₁ = α₂.'],
 leg:[['ink','Ràfecs i horitzontals'],['hz','Limatesa'],['acc','Aiguafons']],
 c:[ST,sg('th','Angle entre ràfecs θ',[[60,'60°'],[90,'90°'],[120,'120°'],[150,'150°'],[210,'210°'],[240,'240°'],[270,'270°'],[300,'300°']],90),sl('a1','Pendent α₁',15,70,1,30,'°'),sl('a2','Pendent α₂',15,70,1,55,'°')],
 a(v,S){const g=twoP(v),st=v.st,P=g.F.flat(),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),col=v.th<180?C.hz:C.acc,Z=(k,p)=>[p[0],p[1],g.z(k,p)];
  pg(S,[[Math.min(...xs)-1,Math.min(...ys)-1,0],[Math.max(...xs)+1,Math.min(...ys)-1,0],[Math.max(...xs)+1,Math.max(...ys)+1,0],[Math.min(...xs)-1,Math.max(...ys)+1,0]],A(C.ink,.05),0,1,1);
  g.F.forEach((F,k)=>{const c=mix(C.f3,C.f2,Math.max(0,Math.min(1,.15+.85*dot(nrm([-g.n[k][0]*g.t[k],-g.n[k][1]*g.t[k],1]),LF))));pg(S,F.map(p=>Z(k,p)),c,A(C.f3,.9),1);pg(S,F.map(p=>[p[0],p[1],0]),A(C.f2,.25),0,1,1)});
  [0,1].forEach(k=>{ln(S,[0,0,0],[g.Ek[k][0],g.Ek[k][1],0],C.ink,2.8);tx(S,[g.Ek[k][0],g.Ek[k][1],0],'ràfec '+(k+1),C.ink,[8,8])});
  if(st>=1)g.lev.forEach(L=>[0,1].forEach(k=>{const a=mul2(g.I,L/g.H),b=add2(g.Ek[k],mul2(g.n[k],L/g.t[k]));ln(S,[a[0],a[1],L],[b[0],b[1],L],A(C.ink,.75),1.3)}));
  if(st>=2)g.lev.forEach(L=>{const a=mul2(g.I,L/g.H);pt(S,[a[0],a[1],L],col,'',3.6)});
  if(st>=3){ln(S,[0,0,0],[g.I[0],g.I[1],g.H],col,3.2);ln(S,[0,0,0],[g.I[0],g.I[1],0],A(col,.6),1.6,1)}
  pt(S,[0,0,0],C.ink,'O',3.5);rotS(S,g.rp)},
 b(v,S){const g=twoP(v),st=v.st,P=g.F.flat(),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),col=v.th<180?C.hz:C.acc,sb=['₁','₂'];
  g.F.forEach((F,k)=>poly2(S,F,A(k?C.f4:C.f2,.4),0,1));
  [0,1].forEach(k=>{ln(S,[0,0],g.Ek[k],C.ink,3);const m=add2(mul2(g.u[k],g.Lk[k]*.55),mul2(g.n[k],-.5));tx(S,m,'α'+sb[k]+' = '+v['a'+(k+1)]+'°',C.ink,[0,0],'center')});
  if(st>=1){g.lev.forEach((L,j)=>[0,1].forEach(k=>{const a=mul2(g.I,L/g.H),b=add2(g.Ek[k],mul2(g.n[k],L/g.t[k])),m=Math.ceil(.6/(g.e/g.t[k]));ln(S,st>=3?a:add2(a,mul2(g.u[k],-.9)),b,A(C.ink,.7),1.2,st>=3?0:1);if((j+1)%m===0)tx(S,add2(b,mul2(g.u[k],.15)),fl(L),C.ink,[0,0],dot2(g.u[k],[1,0])<-.3?'right':'left')}));
    [0,1].forEach(k=>{const a=g.Ek[k],b=add2(a,mul2(g.n[k],g.e/g.t[k])),o=mul2(g.u[k],.45);ln(S,add2(a,o),add2(b,o),C.acc,1.8);tx(S,add2(add2(a,b).map(x=>x/2),mul2(g.u[k],.6)),'i'+sb[k]+' = '+fmt(g.e/g.t[k])+' m',C.acc,[4,0])})}
  if(st>=2)g.lev.forEach(L=>pt(S,mul2(g.I,L/g.H),col,'',3.6));
  if(st>=3){ln(S,[0,0],g.I,col,3.2);const n=28,r=1.35;for(let i=0;i<n;i++){const a0=g.phi*i/n,a1=g.phi*(i+1)/n;ln(S,[r*Math.cos(a0),r*Math.sin(a0)],[r*Math.cos(a1),r*Math.sin(a1)],col,1.6)}
    tx(S,[1.9*Math.cos(g.phi/2),1.9*Math.sin(g.phi/2)],'φ',col,[0,0],'center')}
  pt(S,[0,0],C.ink,'O',3.5);
  return[Math.min(...xs)-.9,Math.max(...xs)+1.6,Math.min(...ys)-.9,Math.max(...ys)+.9]},
 o(v){const g=twoP(v),ph=g.phi/R;return[['Interval i₁ (e = 1 m)',fmt(1/g.t[0])+' m'],['Interval i₂ (e = 1 m)',fmt(1/g.t[1])+' m'],['Angle φ amb el ràfec 1',v.st>=3?fmt(ph,1)+'°':'?'],['Línia',v.th<180?'Limatesa':'Aiguafons']]}},

{id:'rect',bk:0,t:'Pendents diferents i plans verticals',three:1,cam:[-.6,.7],l1:'Model',l2:'Projeccions horitzontal i vertical',
 cen:v=>{const G=rectG(v);return cen3(G,v.st>=2?G.hm/2:0)},r:v=>rad3(rectG(v)),
 cap:'Una mateixa planta rectangular canvia del tot segons el pendent de cada vessant. Si els dos vessants llargs no tenen el mateix pendent, el carener continua sent horitzontal, però es desplaça cap al que en té més. Les limatesses ja no van a 45°. Si un costat és un pla vertical (un capcer o una mitgera), la coberta no hi vessa: s’hi acaba i en dibuixa el perfil.',
 steps:v=>{const G=rectG(v),s=exSteps(G,v);s[0]='Dades: rectangle de 14 × 8 m amb els ràfecs a cota 0. Tria el pendent de cada vessant amb els botons. “Pla vertical” vol dir que aquell costat no té vessant: hi ha un capcer o una mitgera.';return s},
 leg:LEG,
 btn:[BTP],
 c:[STR,sg('aN','Vessant posterior',OPT,45),sg('aS','Vessant davanter',OPT,30),sg('aO','Vessant esquerre',OPT,60),sg('aE','Vessant dret',OPT,0),ck('ct','Horitzontals',1)],
 a(v,S){const G=rectG(v);roof3(S,G,{st:v.st,k:selK(v,G),hc:v.st===2?G.hm*.5:null,ct:v.ct})},
 b(v,S){const G=rectG(v);return plan2(S,G,{st:v.st,k:selK(v,G),hc:v.st===2?G.hm*.5:null,ct:v.ct,alz:1,lab:1})},
 o(v){const G=rectG(v),rg=G.cr.filter(e=>e.ty===0).sort((a,b)=>d2(b.p,b.q)-d2(a.p,a.q))[0],s=v.st>=3;
  return[['Cota màxima',s?fmt(G.hm)+' m':'?'],['Carener: al ràfec posterior',s&&rg?fmt(rg.p[1]+4)+' m':s?'—':'?'],['Carener: al ràfec davanter',s&&rg?fmt(4-rg.p[1])+' m':s?'—':'?'],...altO(v,G)]}},

{id:'front',bk:0,t:'Secció a cota h',three:1,cam:[-.6,.65],l1:'Coberta seccionada a la cota h',l2:'Projecció horitzontal: l’horitzontal de cota h',anim:'h',
 cen:v=>{const G=shG(v.sh,Math.tan(v.al*R));return cen3(G,G.hm/2)},r:v=>rad3(shG(v.sh,Math.tan(v.al*R))),
 cap:'Imagina que secciones la coberta amb un pla horitzontal a la cota h. La secció és un polígon: cada costat és l’horitzontal de cota h d’un vessant, paral·lela al seu ràfec i a la distància h / tan α. A mesura que h puja, el polígon es fa més petit i els seus vèrtexs llisquen per les limatesses i els aiguafons. Per això qualsevol coberta es pot resoldre dibuixant-ne les seccions a diferents cotes.',
 key:'<b>Fixa’t:</b> quan desapareix un costat de la secció, dues arestes es troben en un punt i en neix una de nova. Quan un vèrtex entrant arriba a un costat de l’altra banda, la secció es parteix en dues. Quan dos costats paral·lels coincideixen, la secció desapareix al llarg d’un carener horitzontal.',
 leg:[['ink','Secció a la cota h (discontínua)'],['vt','Carener'],['hz','Limatesa'],['acc','Aiguafons']],
 c:[sg('sh','Planta',PLO,'T'),sl('al','Pendent',20,60,5,45,'°'),sl('h','Cota h (% de la màxima)',0,100,1,45,'%')],
 a(v,S){const G=shG(v.sh,Math.tan(v.al*R)),h=Math.max(1e-4,v.h/100*G.hm);roof3(S,G,{st:2,hc:h})},
 b(v,S){const G=shG(v.sh,Math.tan(v.al*R)),h=Math.max(1e-4,v.h/100*G.hm),cl=CRC(),Pq=H2;
  G.R.forEach(r=>{const c0=mix(C.panel,C.f2,.3);poly2(S,r.t.map(Pq),c0,c0,.8);const P=clipZ(r.t,h);if(P.length>2){const c=rcol(r);poly2(S,P.map(Pq),c,c,.6)}});
  G.cr.forEach(e=>{const s=cutSeg(e,h);ln(S,Pq(e.p),Pq(e.q),A(cl[e.ty],.35),1.2,1);if(s)ln(S,Pq(s[0]),Pq(s[1]),cl[e.ty],2.4)});
  levSeg(G.R,[h],q=>Pq(q)).forEach(s=>ln(S,s[0],s[1],C.ink,2.6,1));
  G.ev.forEach(e=>ln(S,Pq(e.p),Pq(e.q),C.ink,2.2));const b=G.b;return[b[0]-1.3,b[1]+1.3,-b[3]-1.3,-b[2]+1.3]},
 o(v){const G=shG(v.sh,Math.tan(v.al*R)),h=v.h/100*G.hm,sw=G.R.reduce((s,r)=>{const P=clipZ(r.t,h);return s+(P.length>2?area(P):0)},0);return[['Cota h',fmt(h)+' m'],['Distància h / tan α',fmt(h/Math.tan(v.al*R))+' m'],['Planta per cobrir',fmt(Math.max(0,G.ar-sw),1)+' m²']]}},

{id:'linies',bk:0,t:'Arestes i desguàs',three:1,cam:[-.65,.62],l1:'Coberta a l’espai',l2:'Planta de coberta',
 cen:v=>{const G=shG(v.sh,Math.tan(v.al*R));return cen3(G,G.hm/2)},r:v=>rad3(shG(v.sh,Math.tan(v.al*R))),
 cap:'Una coberta es resol amb tres menes d’arestes. La limatesa separa dos vessants que baixen cap a fora (cantonada sortint). L’aiguafons recull l’aigua de dos vessants que hi convergeixen (cantonada entrant). El carener és l’aresta horitzontal més alta, on es troben dos vessants de ràfecs paral·lels.',
 key:'<b>Fixa’t:</b> l’aigua sempre baixa perpendicular a les horitzontals, cap al ràfec del seu vessant. Mai no travessa una limatesa, i sempre acaba en un ràfec, directament o seguint un aiguafons. Als patis, l’aigua baixa cap a dins.',
 leg:[['vt','Carener'],['hz','Limatesa · desguàs'],['acc','Aiguafons'],['ink','Ràfec']],
 c:[sg('sh','Planta',PLO,'L'),sl('al','Pendent',20,60,5,40,'°'),ck('ar','Fletxes de desguàs',1),ck('ct','Horitzontals',0)],
 a(v,S){roof3(S,shG(v.sh,Math.tan(v.al*R)),{st:4,ct:v.ct})},
 b(v,S){return plan2(S,shG(v.sh,Math.tan(v.al*R)),{st:4,ct:v.ct,ar:v.ar})},
 o(v){const G=shG(v.sh,Math.tan(v.al*R)),c=[0,0,0];G.cr.forEach(e=>c[e.ty<3?e.ty:0]+=d2(e.p,e.q));return[['Careners',fmt(c[0],1)+' m'],['Limatesses',fmt(c[1],1)+' m'],['Aiguafons',fmt(c[2],1)+' m'],['Cota màxima',fmt(G.hm)+' m']]}},

{id:'examens',bk:1,t:'Plantes d’examen',ex:1,three:1,cam:[-.6,.8],l1:'Model',l2:'Projeccions horitzontal i vertical',
 cen:v=>{const G=exG(v.pl);return cen3(G,v.st>=2?(G.hm+(v.mu?3:0))/2:0)},r:v=>rad3(exG(v.pl)),
 cap:'Setze plantes reals d’enunciats d’examen i de reculls d’exercicis, ordenades de més senzilla a més complexa. Primer hi ha les irregulars amb un sol pendent; després, les que tenen patis. Al final, una amb un pla vertical (exercici 15) i una altra amb pendents diferents a cada vessant (exercici 16). Resol-les pas a pas i comprova la solució.',
 steps:v=>exSteps(exG(v.pl),v),btn:[BTP],
 leg:LEG,
 c:[STR,sg('pl','Exercici',EXO,'g07'),ck('mu','Murs de la casa (3 m)',1),ck('ct','Horitzontals',1)],
 a(v,S){const G=exG(v.pl);roof3(S,G,{st:v.st,k:selK(v,G),hw:v.mu&&v.st>=2?3:0,hc:v.st===2?G.hm*.5:null,ct:v.ct})},
 b(v,S){const G=exG(v.pl);return plan2(S,G,{st:v.st,k:selK(v,G),hc:v.st===2?G.hm*.5:null,ct:v.ct,alz:1,lab:1})},
 o(v){const G=exG(v.pl);return[['Pendent',G.uni?slopeTxt(G.tg0):'diferent a cada vessant'],['Interval (e = '+fl(G.eq)+' m)',G.uni?fmt(G.eq/G.tg0)+' m':'un per vessant'],['Superfície',fmt(G.ar,1)+' m²'],['Cota màxima',v.st>=3?fmt(G.hm)+' m':'?'],...altO(v,G)]}},

{id:'generador',bk:2,t:'Exercici aleatori',ex:1,three:1,cam:[-.6,.8],l1:'Model',l2:'Projeccions horitzontal i vertical',
 cen:v=>{const G=gG(v);return cen3(G,v.st>=2?(G.hm+(v.mu?3:0))/2:0)},r:v=>rad3(gG(v)),
 cap:'Exercicis nous cada vegada. La dificultat canvia la forma de la planta: 1 ortogonal senzilla, 2 amb ales en T, U o Z, 3 amb angles oblics, 4 amb patis. La complexitat hi afegeix ales, osques i vèrtexs. També pots triar si tots els vessants tenen el mateix pendent o pendents diferents, i si hi ha algun pla vertical (mitgera o capcer). Intenta resoldre’l en paper abans de mirar la solució.',
 steps:v=>{const G=gG(v);return exSteps(G,v)},
 leg:LEG,
 c:[STR,sg('lv','Dificultat',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],2),sg('cx','Complexitat',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],2),sg('pd','Pendents',[[0,'Iguals'],[1,'Diferents']],0),sg('pv','Pla vertical',[[0,'No'],[1,'Sí']],0),ck('mu','Murs de la casa (3 m)',1),ck('ct','Horitzontals',1)],
 btn:[['Nou exercici',v=>{v.seed=NS();v.st=0}],BTP,['− Dificultat',v=>{v.lv=Math.max(1,v.lv-1);v.seed=NS();v.st=0}],['+ Dificultat',v=>{v.lv=Math.min(4,v.lv+1);v.seed=NS();v.st=0}],['− Complexitat',v=>{v.cx=Math.max(1,v.cx-1);v.seed=NS();v.st=0}],['+ Complexitat',v=>{v.cx=Math.min(5,v.cx+1);v.seed=NS();v.st=0}],['Exportar enunciat i solució (PDF)',v=>{savePDF(v)}]],
 a(v,S){const G=gG(v);roof3(S,G,{st:v.st,k:selK(v,G),hw:v.mu&&v.st>=2?3:0,hc:v.st===2?G.hm*.5:null,ct:v.ct})},
 b(v,S){const G=gG(v);return plan2(S,G,{st:v.st,k:selK(v,G),hc:v.st===2?G.hm*.5:null,ct:v.ct,alz:1,lab:1})},
 o(v){const G=gG(v);return[['Dificultat · complexitat',v.lv+' · '+v.cx],['Vessants',String(G.ev.filter(e=>e.tg).length)],['Pendent',G.uni?slopeTxt(G.tg0):'diferent a cada vessant'],['Interval (e = '+fl(G.eq)+' m)',G.uni?fmt(G.eq/G.tg0)+' m':'un per vessant'],['Cota màxima',v.st>=3?fmt(G.hm)+' m':'?'],...altO(v,G)]}}
];


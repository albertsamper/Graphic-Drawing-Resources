/* ---------- lliçons ---------- */
const LS=[
{id:'elements',bk:0,t:'Elements del sistema',l1:'L’observador, el quadre i l’objecte',l2:'El quadre: el que veu l’observador',cam:[-.55,.3],anim:'h',
 cap:'La perspectiva cònica representa l’espai tal com el veu un ull. Des del punt de vista V surten raigs visuals cap a cada punt de l’objecte. La imatge és la intersecció d’aquests raigs amb el quadre, un pla vertical situat entre l’observador i l’objecte. El quadre interseca el terra (el geometral) en la línia de terra LT, i el pla horitzontal que passa per V, en la línia d’horitzó LH, a l’alçada h de l’observador.',
 key:'<b>Fixa’t:</b> el punt principal P és el peu de la perpendicular de V al quadre, i és sobre la LH. La distància principal és d = VP. Els punts de distància D₁ i D₂ són sobre la LH, a la distància d de P. Dins el con visual de 60° (el cercle al voltant de P) la imatge no es deforma. Prova h = 0 (vista de formiga) i h = 10 m (vista d’ocell).',
 leg:[['vt','Punt de vista V i punts de distància'],['hz','Raigs visuals i quadre'],['acc','Con visual de 60°'],['ink','LT i LH']],
 c:[OBJ('capella'),sl('h','Alçada de l’observador h',0,10,.1,1.6,'m'),sl('d','Distància principal d',3,20,.5,12,'m'),sl('x','Posició de l’objecte',-6,6,.5,3,'m'),sl('y','Distància de l’objecte al quadre',0,10,.5,2,'m'),ck('rv','Raigs visuals',1),ck('cv','Con visual de 60°',1)],
 a(v,S){const c={vx:0,d:v.d,h:v.h};scene3(S,elM(v),c,{img:1,rays:v.rv});return fin3(S)},
 b(v,S){const c={vx:0,d:v.d,h:v.h},M=elM(v),img=M.pc.flatMap(q=>q.p.map(p=>PJ(c,p))),r6=c.d*Math.tan(30*R),x0=Math.min(c.vx-c.d,...img.map(p=>p[0]))-1.2,x1=Math.max(c.vx+c.d,...img.map(p=>p[0]))+1.2;
  qbase(S,c,x0,x1);pt(S,[c.vx-c.d,c.h],C.vt,'D₁',3.6);pt(S,[c.vx+c.d,c.h],C.vt,'D₂',3.6);
  if(v.cv)circ(S,[c.vx,c.h],r6,A(C.acc,.9),1.4,1);pic(S,M,c);
  return[x0,x1+2,Math.min(-1,c.h-(v.cv?r6:0)-.8,...img.map(p=>p[1]-.8)),Math.max(c.h+(v.cv?r6:0)+.8,...img.map(p=>p[1]+.8))]},
 o(v){const c={vx:0,d:v.d,h:v.h},M=elM(v),r6=c.d*Math.tan(30*R),inC=M.pc.every(q=>q.p.every(p=>d2(PJ(c,p),[c.vx,c.h])<=r6+1e-9));return[['Alçada h',fmt(v.h,1)+' m'],['Distància principal d',fmt(v.d,1)+' m'],['P → D₁ = P → D₂',fmt(v.d,1)+' m'],['Dins el con de 60°',inC?'Sí':'No']]}},

{id:'foto',bk:0,t:'Relació amb la fotografia',l1:'La càmera a l’espai',l2:'La fotografia (sensor de 36 × 24 mm)',cam:[-.5,.4],anim:'f',
 cap:'Una càmera de fotos és un sistema de perspectiva cònica: l’objectiu és el punt de vista V i el sensor fa de quadre. La distància focal f fa el paper de la distància principal d, a l’escala del sensor de 36 × 24 mm. Canviar la focal només retalla més o menys la mateixa imatge: la perspectiva depèn de la posició de la càmera, no de l’objectiu.',
 key:'<b>Fixa’t:</b> amb la càmera horitzontal el sensor és vertical, com el quadre, i les verticals dels edificis es mantenen paral·leles. Si la inclines, el quadre deixa de ser vertical i les verticals convergeixen en un tercer punt de fuga. Per això a la fotografia d’arquitectura es manté la càmera horitzontal o es fa servir un objectiu descentrable. Gira-la i passaràs de perspectiva frontal (1 punt de fuga) a angulada (2 punts).',
 leg:[['hz','Camp visual i sensor'],['acc','Línia d’horitzó LH'],['vt','Punts de fuga dins la imatge']],
 c:[sl('f','Distància focal f',14,200,1,35,'mm'),sl('yw','Gir de la càmera',-50,50,1,0,'°'),sl('pt','Inclinació de la càmera',-30,30,1,0,'°')],
 a(v,S){const K=camK(v),Vv=K.V;pg(S,[[-17,-16,0],[17,-16,0],[17,60,0],[-17,60,0]],A(C.ink,.035),A(C.ink,.12),1,1);
  PHB.forEach(b=>boxF(b).forEach(fc=>{const g=pg(S,fc.p,FT(fc.n),C.ink,1.2)}));
  const s=7,P3=(X,Y)=>add(Vv,mul(add(add(K.w,mul(K.r,X/K.f)),mul(K.u,Y/K.f)),s)),cor=[[-18,-12],[18,-12],[18,12],[-18,12]].map(([X,Y])=>P3(X,Y));
  pg(S,cor,A(C.hz,.1),C.hz,1.6,2);
  PHB.flatMap(b=>boxF(b)).filter(fc=>dot(fc.n,sub(Vv,fc.p[0]))>0).map(fc=>({fc,d:len(sub(mul(fc.p.reduce((a,p)=>add(a,p),[0,0,0]),.25),Vv))})).sort((a,b)=>b.d-a.d).forEach(({fc})=>{let P=clipZn(fc.p.map(p=>camC(K,p)));if(P.length<3)return;P=clipR(P.map(q=>[K.f*q[0]/q[2],K.f*q[1]/q[2],0]),[-18,18,-12,12]);if(P.length>2)pg(S,P.map(q=>P3(q[0],q[1])),A(FT(fc.n),.9),C.ink,.8,2)});
  cor.forEach(q=>ln(S,Vv,add(Vv,mul(nrm(sub(q,Vv)),30)),A(C.hz,.4),1));pt(S,Vv,C.vt,'V (objectiu)',5);ln(S,Vv,[Vv[0],Vv[1],0],C.mute,1.2,'dot');return fin3(S)},
 b(v,S){const K=camK(v),f=K.f,R0=[-18,18,-12,12],pj=q=>[f*q[0]/q[2],f*q[1]/q[2]],Yh=-f*K.w[2]/K.u[2];
  const sky=clipR([[-18,Yh,0],[18,Yh,0],[18,99,0],[-18,99,0]],R0),gr=clipR([[-18,-99,0],[18,-99,0],[18,Yh,0],[-18,Yh,0]],R0);
  if(sky.length>2)pg(S,sky,A(C.hz,.08),0,1,1);if(gr.length>2)pg(S,gr,A(C.ink,.06),0,1,1);
  const seg3=(a,b)=>{let p=camC(K,a),q=camC(K,b);if(p[2]<.2&&q[2]<.2)return;if(p[2]<.2)p=add(p,mul(sub(q,p),(.2-p[2])/(q[2]-p[2])));else if(q[2]<.2)q=add(q,mul(sub(p,q),(.2-q[2])/(p[2]-q[2])));const s=clipS(pj(p),pj(q),R0);if(s)ln(S,s[0],s[1],A(C.ink,.2),1,0,1)};
  for(let x=-16;x<=16;x+=2)seg3([x,-10,0],[x,80,0]);for(let y=-8;y<=80;y+=4)seg3([-16,y,0],[16,y,0]);
  PHB.forEach(b=>boxF(b).forEach(fc=>{if(dot(fc.n,sub(K.V,fc.p[0]))<=0)return;let P=clipZn(fc.p.map(p=>camC(K,p)));if(P.length<3)return;P=clipR(P.map(q=>[...pj(q),0]),R0);if(P.length<3)return;const ce=mul(fc.p.reduce((a,p)=>add(a,p),[0,0,0]),.25);S.P.push({p:P.map(q=>[q[0],q[1],-len(sub(ce,K.V))]),f:FT(fc.n),s:C.ink,w:1.3})}));
  S.srt=1;[[-18,-12],[18,-12],[18,12],[-18,12]].forEach((p,i,a)=>ln(S,p,a[(i+1)%4],C.ink,2.2));
  if(Math.abs(Yh)<12){ln(S,[-18,Yh],[18,Yh],C.acc,1.6,1);tx(S,[18,Yh],'LH',C.acc,[8,0])}
  ln(S,[-.7,0],[.7,0],C.mute,1.2);ln(S,[0,-.7],[0,.7],C.mute,1.2);let pP=1;
  [[[1,0,0],'F₁'],[[0,1,0],'F₂'],[[0,0,1],'F₃']].forEach(([u,n])=>{const q=camVP(K,u);if(q&&Math.abs(q[0])<=18&&Math.abs(q[1])<=12){const at=Math.hypot(q[0],q[1])<1;if(at)pP=0;pt(S,q,C.vt,at?n+' = P':n,4)}});
  if(pP)tx(S,[0,0],'P',C.mute,[6,-9]);
  return[-19.5,21.5,-13.6,13.6]},
 o(v){const K=camK(v),n=[[1,0,0],[0,1,0],[0,0,1]].filter(u=>Math.abs(dot(u,K.w))>1e-4).length;return[['Angle de visió horitzontal',fmt(2*Math.atan(18/v.f)/R,1)+'°'],['Angle de visió vertical',fmt(2*Math.atan(12/v.f)/R,1)+'°'],['Punts de fuga',n+(n===1?' (frontal)':n===2?(v.pt?' (verticals que convergeixen)':' (angulada)'):' (càmera inclinada)')],['Quadre',v.pt?'inclinat':'vertical']]}},

{id:'fuga',bk:0,t:'Punts de fuga',l1:'Rectes paral·leles a l’espai',l2:'El quadre: les rectes convergeixen',cam:[-.55,.35],anim:'ph',
 cap:'Les rectes paral·leles no s’intersequen a l’espai, però en perspectiva convergeixen en un punt: el seu punt de fuga F. Per trobar-lo, traça per V la paral·lela a aquestes rectes: F és el punt on interseca el quadre. Totes les rectes horitzontals fuguen a la LH, i les perpendiculars al quadre, a P.',
 key:'<b>Fixa’t:</b> si les rectes són horitzontals (β = 0) el punt de fuga és sobre la LH. Si pugen, fuguen per sobre de la LH; si baixen, per sota. Les rectes paral·leles al quadre (φ = 0° o 180°) no tenen punt de fuga: es dibuixen paral·leles entre si.',
 leg:[['hz','Rectes paral·leles'],['vt','Paral·lela per V i punt de fuga F'],['ink','LT i LH']],
 c:[sl('ph','Direcció en projecció horitzontal φ',0,180,5,60,'°'),sl('be','Inclinació β',-30,30,5,0,'°')],
 a(v,S){const c={vx:0,d:8,h:1.6},F=fugF(v,c);scene3(S,null,c,{yb:Math.max(...F.L.flatMap(l=>[l[0][1],l[1][1]])),qx:F.F&&Math.abs(F.F[0])<25?[F.F[0]]:[],qz:F.F&&F.F[1]<15?[F.F[1]]:[]});
  F.L.forEach(([a,b])=>ln(S,a,b,C.hz,2.4));if(F.F){const q=[F.F[0],0,F.F[1]];ln(S,V3(c),q,C.vt,2);pt(S,q,C.vt,'F',4.5)}return fin3(S)},
 b(v,S){const c={vx:0,d:8,h:1.6},F=fugF(v,c),P2=F.L.flatMap(([a,b])=>[PJ(c,a),PJ(c,b)]),okF=F.F&&Math.abs(F.F[0])<40&&Math.abs(F.F[1])<30,xs=[...P2.map(p=>p[0]),okF?F.F[0]:0,-6,6],zs=[...P2.map(p=>p[1]),okF?F.F[1]:0,0,c.h];
  const b=[Math.min(...xs)-1.5,Math.max(...xs)+2,Math.min(...zs)-1.2,Math.max(...zs)+1.2];qbase(S,c,b[0],b[1]-1.5);
  F.L.forEach(([a,q])=>{const p=PJ(c,a),r=PJ(c,q);ln(S,p,r,C.hz,2.4);if(okF)ln(S,r,F.F,A(C.hz,.55),1.1,1)});if(okF)pt(S,F.F,C.vt,'F',4.6);return b},
 o(v){const c={vx:0,d:8,h:1.6},F=fugF(v,c);return F.F?[['Punt de fuga F, respecte de P',fmt(F.F[0]-c.vx,1)+' m'],['F respecte de la LH',(Math.abs(F.F[1]-c.h)<1e-6?'sobre la LH':(F.F[1]>c.h?'+':'−')+fmt(Math.abs(F.F[1]-c.h),1)+' m')],['Distància principal d','8 m']]:[['Punt de fuga','no en té'],['Les rectes són','paral·leles al quadre']]}},

{id:'frontal',bk:1,t:'Perspectiva frontal',l1:'Model a l’espai',l2:'Projecció horitzontal i perspectiva',cam:[-.5,.32],
 cap:'En la perspectiva frontal, l’objecte té unes cares paral·leles al quadre, que es veuen sense deformar, només reduïdes. Les arestes perpendiculars al quadre fuguen totes al punt principal P. Les fondàries es mesuren amb els punts de distància D₁ i D₂, on fuguen les horitzontals a 45°. Per construir-la, inscrivim el volum en un prisma envolupant amb la cara davantera sobre el quadre: aquesta cara es veu en veritable magnitud, i sobre la seva aresta A mesurem totes les alçades.',
 steps:STF,leg:LEGS,
 c:[ST5,OBJ('mirador'),smp(sl('a','Amplada a',2,8,1,5,'m')),smp(sl('b','Fondària b',2,8,1,4,'m')),smp(sl('H','Alçada',1,7,1,3,'m')),sl('x','Posició lateral',-8,4,1,-2,'m'),sl('h','Alçada de l’horitzó h',0,12,.5,5,'m'),sl('d','Distància principal d',5,20,1,12,'m')],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=frM(v);env3(S,M,v.st);scene3(S,M,c,{img:v.st>=4,rays:v.st>=2,qx:[c.vx-c.d,c.vx+c.d]});if(v.st===3)envQ(S,M,c,[[c.vx,c.h]]);if(v.st>=1)[-1,0,1].forEach(k=>{const q=[c.vx+k*c.d,0,c.h];ln(S,V3(c),q,A(C.vt,.8),1.4);pt(S,q,C.vt,k?(k<0?'D₁':'D₂'):'',3.6)});return fin3(S)},
 b(v,S){return sheet(S,frM(v),{vx:0,d:v.d,h:v.h},{st:v.st,fr:1})},
 o(v){return[['Punt principal P','x = 0'],['Punts de distància','P ± '+v.d+' m'],['Cara davantera','sobre el quadre'],['Angle visual horitzontal',fmt(2*Math.atan(Math.max(...frM(v).pc.flatMap(q=>q.p.map(p=>Math.abs(p[0]))))/v.d)/R,0)+'° màx.']]}},

{id:'angulada',bk:1,t:'Perspectiva angulada',l1:'Model a l’espai',l2:'Projecció horitzontal i perspectiva',cam:[-.5,.32],anim:'th',
 cap:'En la perspectiva angulada (o obliqua) cap cara és paral·lela al quadre: les arestes horitzontals del prisma hi formen els angles θ i 90° − θ, i fuguen a dos punts de la LH, F₁ i F₂. Les arestes verticals continuen sent verticals perquè el quadre també ho és. Per construir-la, inscrivim el volum en un prisma envolupant amb una aresta vertical A sobre el quadre: aquesta aresta es veu en veritable magnitud, i tota la resta es construeix a partir d’ella.',
 steps:STA,leg:LEGS,
 c:[ST5,OBJ('capella'),sl('th','Angle amb el quadre θ',20,70,5,35,'°'),smp(sl('a','Costat a (cap a F₁)',2,8,1,5,'m')),smp(sl('b','Costat b (cap a F₂)',2,8,1,3,'m')),smp(sl('H','Alçada',1,7,1,3,'m')),sl('x','Posició del vèrtex A',-6,6,1,-1,'m'),sl('h','Alçada de l’horitzó h',0,12,.5,5,'m'),sl('d','Distància principal d',5,20,1,12,'m')],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=anM(v);env3(S,M,v.st);scene3(S,M,c,{img:v.st>=4,rays:v.st>=2,qx:v.st>=1?[VP(c,M.u1)[0],VP(c,M.u2)[0]]:[]});if(v.st===3)envQ(S,M,c,[VP(c,M.u1),VP(c,M.u2)]);if(v.st>=1)[M.u1,M.u2].forEach((u,k)=>{const F=VP(c,u),q=[F[0],0,F[1]];ln(S,V3(c),q,A(C.vt,.85),1.4);pt(S,q,C.vt,k?'F₂':'F₁',4)});return fin3(S)},
 b(v,S){return sheet(S,anM(v),{vx:0,d:v.d,h:v.h},{st:v.st})},
 o(v){const c={vx:0,d:v.d,h:v.h},M=anM(v),F1=VP(c,M.u1),F2=VP(c,M.u2);return[['P → F₁',fmt(F1[0],2)+' m'],['P → F₂',fmt(-F2[0],2)+' m'],['F₁F₂',fmt(F1[0]-F2[0],2)+' m'],['Angle F₁VF₂','90°']]}},

{id:'tales',bk:1,t:'Tales perspectiu',l1:'Model a l’espai',l2:'El quadre: dividir un segment que fuga',cam:[-.55,.36],anim:'L',
 cap:'El teorema de Tales diu que les rectes paral·leles intersequen dues rectes qualssevol en segments proporcionals. En perspectiva serveix per dividir un segment que fuga en parts iguals o proporcionals sense tornar a la projecció horitzontal. Les rectes paral·leles al quadre (les verticals i les horitzontals paral·leles a la LT) conserven les proporcions: per això les verticals de la façana es poden dividir directament.',
 steps:['Dades: la perspectiva d’una façana. L’aresta de la base, AB, fuga a F₁, i el vèrtex A és sobre la LT. Cal dividir AB en parts iguals (o en una proporció donada), per exemple per situar-hi pilars o finestres. En perspectiva les parts iguals no es veuen iguals: s’escurcen a mesura que s’acosten a F₁.',
  'Recta auxiliar: traça per A una recta paral·lela a la LH. Aquí ens serveix la mateixa LT, que ja passa per A. Les rectes paral·leles al quadre conserven les proporcions: porta-hi les parts a partir d’A, amb la mida que vulguis.',
  'Punt de fuga auxiliar: uneix l’última marca amb B i allarga la recta fins a la LH per trobar el punt T. Totes les rectes paral·leles a aquesta també fuguen a T.',
  'Teorema de Tales: uneix cada marca amb T. Aquestes rectes són paral·leles a l’espai i intersequen AB en parts proporcionals a les de la LT. Des de cada punt, aixeca la vertical de la façana: entre cada dues verticals hi cap una obertura de la façana. Si les marques sumen la mida real d’AB, el punt T és el punt mètric M₁.'],
 leg:[['acc','Marques sobre la LT i rectes cap a T'],['vt','Punts de fuga F₁ i T'],['gr','Divisions de la façana'],['ink','LT i LH']],
 c:[ST,ck('ar','Obertures a la façana',1),sg('pr','Divisió',[['eq','Parts iguals'],['121','1 : 2 : 1'],['2131','2 : 1 : 3 : 1']],'eq'),sl('n','Nombre de parts iguals',2,8,1,5),sl('L','Llargada de les marques sobre la LT',2,14,.5,6,'m'),sl('th','Angle amb el quadre θ',20,70,5,35,'°'),sl('a','Llargada real d’AB',3,10,1,7,'m'),sl('b','Fondària',2,6,1,3,'m'),sl('H','Alçada',1,7,1,4,'m'),sl('x','Posició del vèrtex A',-6,6,1,-2,'m'),sl('h','Alçada de l’horitzó h',.5,10,.5,3,'m'),sl('d','Distància principal d',5,16,1,8,'m')],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=anM(v),G=talG(v,c,M),st=v.st,vs=V3(c);scene3(S,M,c,{img:st>=3,qx:[G.F1[0],...(G.okT?[G.T[0]]:[])]});
  pt(S,G.A3,C.ink,'A',3.6);pt(S,G.B3,C.ink,'B',3.6);ln(S,G.A3,G.B3,C.vt,3);
  if(st>=1){ln(S,G.A3,G.m3[G.m3.length-1],C.acc,3);G.m3.forEach(p=>pt(S,p,C.acc,'',3))}
  if(st>=2){ln(S,G.m3[G.m3.length-1],G.B3,C.acc,2);if(G.okT){const q=[G.T[0],0,G.T[1]];ln(S,vs,q,A(C.vt,.85),1.6);pt(S,q,C.vt,'T',4)}const f=VP(c,M.u1);ln(S,vs,[f[0],0,f[1]],A(C.vt,.6),1.2);pt(S,[f[0],0,f[1]],C.vt,'F₁',3.6)}
  if(st>=3)G.q3.forEach((q,k)=>{ln(S,G.m3[k],q,A(C.acc,.8),1.4);if(k>0&&k<G.q3.length-1)ln(S,q,[q[0],q[1],v.H],C.gr,v.ar?1.2:2.4)});if(st>=3&&v.ar)obrT(v,G,M).forEach(P=>P.forEach((p,i)=>i&&ln(S,P[i-1],p,C.gr,2.4)));
  return fin3(S)},
 b(v,S){const c={vx:0,d:v.d,h:v.h},M=anM(v),G=talG(v,c,M),st=v.st,P0=[c.vx,c.h],u=st>=3?1:0;
  qbase(S,c,G.b[0],G.b[1]-1.5);pic(S,M,c);ln(S,G.A,G.B,C.vt,3.2);ln(S,G.A,G.F1,A(C.vt,.45),1.1,1);pt(S,G.F1,C.vt,'F₁',4.2);pt(S,G.A,C.ink,'A',3.8);pt(S,G.B,C.ink,'B',3.8);
  if(st>=1){ln(S,G.A,G.m[G.m.length-1],C.acc,3.2);G.m.forEach((p,k)=>{ln(S,[p[0],-.18],[p[0],.18],C.acc,2);if(k)tx(S,p,String(k),C.acc,[0,14],'center')});
    G.w.forEach((wk,k)=>{if(v.pr!=='eq')tx(S,[(G.m[k][0]+G.m[k+1][0])/2,0],String(wk),C.acc,[0,-12],'center')})}
  if(st>=2){lineB(S,G.m[G.m.length-1],G.B,[Math.min(G.m[G.m.length-1][0],G.B[0],G.T[0]),Math.max(G.m[G.m.length-1][0],G.B[0],G.T[0]),0,c.h],C.acc,1.8,0,u);if(G.okT)pt(S,G.T,C.vt,v.L===v.a?'T = M₁':'T',4.4)}
  if(st>=3){G.m.forEach((p,k)=>{if(k&&k<G.m.length-1)ln(S,p,G.T,A(C.acc,.7),1.3,0,1)});G.q.forEach((q,k)=>{if(k&&k<G.q.length-1){ln(S,q,PJ(c,[...G.q3[k].slice(0,2),v.H]),C.gr,v.ar?1.2:2.4);pt(S,q,C.gr,'',3)}});if(v.ar)obrT(v,G,M).forEach(P=>P.forEach((p,i)=>i&&ln(S,PJ(c,P[i-1]),PJ(c,p),C.gr,2.4)))}
  return G.b},
 o(v){const c={vx:0,d:v.d,h:v.h},M=anM(v),G=talG(v,c,M),M1=c.vx-c.d*Math.tan(v.th*R/2);return[['Proporció',G.w.join(' : ')],['T respecte de P',G.okT?fmt(G.T[0]-c.vx,2)+' m':'molt lluny'],['Punt mètric M₁',fmt(M1-c.vx,2)+' m'],['T = M₁',Math.abs(v.L-v.a)<1e-9?'Sí (L = AB real)':'No (L ≠ AB real)']]}},

{id:'desplacada',bk:1,t:'Planta desplaçada',l1:'Model a l’espai',l2:'Projecció horitzontal i perspectiva amb la planta desplaçada',cam:[-.6,.22],anim:'k',
 cap:'Quan l’horitzó és a prop del terra, la planta en perspectiva queda tan comprimida entre la LT i la LH que no es pot dibuixar amb precisió. La solució és la planta desplaçada: la construïm sobre un pla horitzontal auxiliar més baix que el geometral, on es veu oberta, i després pugem els punts amb verticals. Funciona perquè les verticals de l’espai continuen sent verticals en perspectiva: un punt i la seva projecció sobre qualsevol pla horitzontal són a la mateixa vertical del dibuix.',
 steps:v=>[(isE(v)?'Dades: '+EDS[v.ob].n.toLowerCase()+', en perspectiva angulada. '+EDS[v.ob].t:'Dades: un edifici en forma de L, amb una torre de 6 m, un cos de 3 m i un graó d’1 m, en perspectiva angulada.')+' L’horitzó és baix, com el d’una persona dempeus: la planta en perspectiva (en negre) queda comprimida entre la LT i la LH, i costa molt situar-hi els vèrtexs amb precisió.',
  'Desplaçar la planta: traça una LT′ paral·lela a la LT, a una distància k per sota. És la recta on el quadre interseca un pla horitzontal auxiliar més baix. Els punts de fuga F₁ i F₂ no canvien, perquè la LH és la mateixa. Situa A′ sobre la LT′, a la vertical d’A, i construeix-hi el prisma envolupant amb els raigs visuals des de V: ara queda molt més obert.',
  'Planta desplaçada: amb els raigs visuals des de V i les rectes cap a F₁ i F₂, completa tota la planta sobre el pla auxiliar. Cada vèrtex de la planta desplaçada és a la mateixa vertical del dibuix que el vèrtex real.',
  'Aixecar el volum: puja la vertical des de cada vèrtex de la planta desplaçada. Mesura les alçades sobre l’aresta A, en veritable magnitud i des de la LT (no des de la LT′), i porta-les cap a F₂ i F₁ fins a cada vertical. Si l’horitzó fos molt alt, faríem el mateix desplaçant la planta cap amunt.'],
 leg:[['vt','Punts de fuga'],['hz','Raigs visuals'],['acc','Planta desplaçada i alçades'],['mute','Verticals de pujada'],['ink','LT, LT′ i LH']],
 c:[ST,sg('ob','Objecte',[['s','Edifici en L'],...Object.keys(EDS).map(k=>[k,EDS[k].n])],'casa'),sl('k','Desplaçament de la planta k',1,12,.5,5,'m'),sl('h','Alçada de l’horitzó h',.5,6,.5,1.5,'m'),sl('th','Angle amb el quadre θ',25,65,5,40,'°'),sl('d','Distància principal d',5,16,1,7,'m'),sl('x','Posició del vèrtex A',-8,4,1,-2,'m'),ck('sq','Mostra la planta sense desplaçar',1)],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=dsM(v),st=v.st,Z=-v.k,K=envK(M),E=K.L,P=M.pc.flatMap(q=>q.p),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)-2,x1=Math.max(...xs)+2,y1=Math.max(...ys)+2;
  scene3(S,M,c,{img:st>=3});
  if(st>=1){pg(S,[[x0,-1,Z],[x1,-1,Z],[x1,y1,Z],[x0,y1,Z]],A(C.acc,.07),A(C.acc,.5),1,1);ln(S,[x0-2,0,Z],[x1+2,0,Z],C.ink,1.8);tx(S,[x1+2,0,Z],'LT′',C.ink,[8,0]);ln(S,[x1+1,0,0],[x1+1,0,Z],C.mute,1.2);tx(S,[x1+1,0,Z/2],'k',C.mute,[8,0])}
  if(st>=2)M.pc.filter(q=>q.n[2]>.15).forEach(q=>pg(S,q.p.map(p=>[p[0],p[1],Z]),A(C.acc,.3),A(C.acc,.3),.6,1));
  if(st>=3)K.N.forEach(n=>{const p=E(n.u,n.v,Z),t=E(n.u,n.v,Math.max(...n.hs));ln(S,p,t,A(C.mute,.8),1.1,'dot')});
  return fin3(S)},
 b(v,S){const c={vx:0,d:v.d,h:v.h},M=dsM(v),st=v.st,Z=-v.k,L=lay(M,c,0),{G,x0,x1}=L,PL=p=>[p[0],G+p[1]],Vp=PL(V3(c)),K=envK(M),E=K.L,A0=E(0,0),F1=VP(c,M.u1),F2=VP(c,M.u2),cn=[E(0,0),E(K.W,0),E(K.W,K.D),E(0,K.D)],
    Pk=p=>PJ(c,[p[0],p[1],Z]),drop=Q=>{const t=PJ(c,Q);ln(S,Vp,PL(Q),A(C.hz,.45),1);ln(S,[t[0],G],Pk(Q),A(C.mute,.55),1,'dot',1);return Pk(Q)},
    tops=M.pc.filter(q=>q.n[2]>.15),edges=(f,col,w)=>tops.forEach(q=>q.p.forEach((p,i)=>{if(q.fl[i])ln(S,f(p),f(q.p[(i+1)%q.p.length]),col,w,0,1)}));
  planP(S,M,PL);
  ln(S,[x0,G],[x1,G],C.ink,1.8);tx(S,[x0,G],'traça del quadre',C.mute,[2,-12]);ln(S,Vp,[c.vx,G],A(C.mute,.8),1.1,'dot');tx(S,[c.vx,G-c.d/2],'d = '+fl(c.d)+' m',C.mute,[7,0]);pt(S,Vp,C.vt,'V',4.6);
  ln(S,[x0,0],[x1,0],C.ink,1.8);tx(S,[x1,0],'LT',C.ink,[8,0]);ln(S,[x0,c.h],[x1,c.h],C.ink,1.2);tx(S,[x1,c.h],'LH',C.ink,[8,0]);
  {const hx=x0+.4;ln(S,[hx,0],[hx,c.h],C.mute,1.2);[0,c.h].forEach(z=>ln(S,[hx-.25,z],[hx+.25,z],C.mute,1.2));tx(S,[hx,c.h/2],'h = '+fl(c.h)+' m',C.mute,[7,0])}
  [F1,F2].forEach((f,i)=>{ln(S,Vp,[f[0],G],A(C.vt,.6),1.1,0,1);ln(S,[f[0],G],f,A(C.vt,.4),1,1,1);pt(S,f,C.vt,i?'F₂':'F₁',4.2)});pt(S,PL(A0),C.acc,'A',3.4);
  if(st===0||v.sq)edges(p=>PJ(c,p.slice(0,2).concat(0)),st===0?C.ink:A(C.ink,.4),st===0?2:1.1);
  if(st>=1){const Ak=[A0[0],Z],kx=x1-.6;ln(S,[x0,Z],[x1,Z],C.ink,1.8);tx(S,[x1,Z],'LT′',C.ink,[8,0]);ln(S,[kx,0],[kx,Z],C.mute,1.2);[0,Z].forEach(z=>ln(S,[kx-.25,z],[kx+.25,z],C.mute,1.2));tx(S,[kx,Z/2],'k = '+fl(v.k)+' m',C.mute,[-8,0],'right');
    ln(S,[A0[0],0],Ak,A(C.acc,.8),1.2,'dot');ln(S,Ak,F1,A(C.acc,.5),1,0,1);ln(S,Ak,F2,A(C.acc,.5),1,0,1);cn.forEach((p,i)=>ln(S,PL(p),PL(cn[(i+1)%4]),C.acc,1.4,1));
    drop(cn[1]);drop(cn[3]);ln(S,Pk(cn[1]),F2,A(C.acc,.35),1,0,1);ln(S,Pk(cn[3]),F1,A(C.acc,.35),1,0,1);const q=cn.map(Pk);q.forEach((p,i)=>ln(S,p,q[(i+1)%4],C.acc,1.4,1,1));pt(S,Ak,C.acc,'A′',3.6)}
  if(st>=2){const iu=[...new Set(K.N.map(n=>n.u))].filter(u=>u>1e-9&&u<K.W-1e-9),iv=[...new Set(K.N.map(n=>n.v))].filter(w=>w>1e-9&&w<K.D-1e-9);
    iu.forEach(u=>{const a=drop(E(u,0));ln(S,a,Pk(E(u,K.D)),A(C.acc,.45),1,0,1);pt(S,a,A(C.acc,.9),'',2.3)});iv.forEach(w=>{const a=drop(E(0,w));ln(S,a,Pk(E(K.W,w)),A(C.acc,.45),1,0,1);pt(S,a,A(C.acc,.9),'',2.3)});
    edges(Pk,C.acc,2.4)}
  if(st>=3){pic(S,M,c);K.N.forEach(n=>{const top=Math.max(...n.hs);ln(S,Pk(E(n.u,n.v)),PJ(c,E(n.u,n.v,top)),A(C.mute,.85),1.1,'dot');
      n.hs.forEach(z=>{const a=[A0[0],z],q=PJ(c,E(0,n.v,z)),e=PJ(c,E(n.u,n.v,z));if(n.v>1e-9)ln(S,a,q,A(C.acc,.4),1);if(n.u>1e-9)ln(S,q,e,A(C.acc,.4),1);pt(S,e,A(C.acc,.9),'',1.8)})});
    ln(S,[A0[0],0],[A0[0],K.Hx],C.acc,3.2);K.lv.forEach(z=>{ln(S,[A0[0]-.2,z],[A0[0]+.2,z],C.acc,2);tx(S,[A0[0],z],'+'+fl(z),C.acc,[-9,0],'right')})}
  return[x0,x1+2.2,Math.min(L.y0,Z-1.2),L.y1]},
 o(v){return[['Desplaçament k',fl(v.k)+' m'],['La planta s’obre',fmt((v.h+v.k)/v.h,1).replace(/,0$/,'')+' vegades'],['Alçades','des de la LT, sobre A'],['F₁ i F₂','no canvien']]}},

{id:'metrics',bk:1,t:'Punts mètrics',l1:'Model a l’espai',l2:'El quadre: mesurar sense projecció horitzontal',cam:[-.5,.32],
 cap:'Els punts mètrics serveixen per mesurar longituds sobre rectes que fuguen, sense dibuixar la projecció horitzontal. M₁ és sobre la LH, a una distància de F₁ igual a la distància real entre V i F₁. Si portem una mida sobre la LT i la unim amb M₁, la recta que fuga a F₁ queda limitada a la mida exacta, perquè el segment real i la mida sobre la LT formen un triangle isòsceles.',
 steps:v=>['Dades: el vèrtex A del prisma '+(isE(v)?'que conté l’edifici ':'')+'és al quadre, sobre la LT. Coneixem l’angle θ amb el quadre, els costats a i b, l’alçada H, l’alçada de l’horitzó h i la distància principal d. No fem servir la projecció horitzontal.',
  'Punts de fuga: abat el punt de vista sobre el quadre (Vₐ), a la distància d sota P. Des de Vₐ, traça dues rectes que formin els angles θ i 90° − θ amb la LH: on la intersequen hi ha F₁ i F₂. L’angle F₁VₐF₂ és recte.',
  'Punts mètrics: amb centre a F₁ i radi F₁Vₐ, porta Vₐ sobre la LH i obtindràs M₁. Fes el mateix amb centre a F₂ per obtenir M₂. Cada punt mètric serveix per mesurar sobre les rectes que fuguen al seu punt de fuga.',
  'Mesura: porta a i b sobre la LT des d’A, cadascun cap a un costat. La recta que va de cada marca al seu punt mètric interseca la recta A–F a la mida justa: B i D. L’alçada H és real sobre A, que és al quadre. '+(isE(v)?'Fes el mateix amb cada divisió de la projecció horitzontal i cada alçada, i acaba l’edifici amb rectes cap a F₁ i F₂.':'Acaba el prisma amb rectes cap a F₁ i F₂.')],
 leg:[['vt','Punts de fuga i Vₐ'],['gr','Arcs i punts mètrics'],['acc','Mesures sobre la LT'],['ink','LT i LH']],
 c:[ST,OBJ('torre'),sl('th','Angle amb el quadre θ',20,70,5,35,'°'),smp(sl('a','Costat a (cap a F₁)',2,8,1,5,'m')),smp(sl('b','Costat b (cap a F₂)',2,8,1,3,'m')),smp(sl('H','Alçada H',1,7,1,3,'m')),sl('x','Posició del vèrtex A',-6,6,1,0,'m'),sl('h','Alçada de l’horitzó h',0,12,.5,5,'m'),sl('d','Distància principal d',4,18,1,12,'m')],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=anM({...v,y:0});scene3(S,M,c,{img:v.st>=3,qx:v.st>=1?[VP(c,M.u1)[0],VP(c,M.u2)[0]]:[]});if(v.st>=1)[M.u1,M.u2].forEach((u,k)=>{const F=VP(c,u),q=[F[0],0,F[1]];ln(S,V3(c),q,A(C.vt,.85),1.4);pt(S,q,C.vt,k?'F₂':'F₁',4)});
  /* V abatut; arcs de F a V sobre el pla de l'horitzó; mides sobre la LT: cada marca es porta a l'aresta real amb una paral·lela a VM */
  {const st=v.st,F1=VP(c,M.u1),F2=VP(c,M.u2),vs=V3(c);if(st>=1&&st<3)abV(S,c,[F1,F2],st===1?1:.5);if(st>=2){const K=envK(M),A0=[v.x,0,0];[[F1,-1,'M₁',K.W,M.u1,1],[F2,1,'M₂',K.D,M.u2,-1]].forEach(([F,s,n,L,u,e])=>{const f=onQ(F),m=[F[0]+s*len(sub(vs,f)),0,c.h];arcE(S,f,vs,m,A(C.gr,st===2?1:.5),1.5,1);pt(S,m,C.gr,n,4);ln(S,vs,m,A(C.gr,st===2?.8:.45),1.2);
    if(st>=3){const g=[v.x+e*L,0,0],B=add(A0,mul(u,L));ln(S,A0,g,C.acc,3);pt(S,g,C.acc,'',3);ln(S,g,B,C.acc,1.6,1);ln(S,g,m,A(C.acc,.8),1.3);pt(S,B,C.acc,e>0?'B':'D',3.2)}})}}
  pt(S,[v.x,0,0],C.ink,'A',3.6);return fin3(S)},
 b(v0,S){const M=anM({...v0,y:0}),v=isE(v0)?{...v0,a:M.X.W,b:M.X.Dp,H:M.Hx}:v0,c={vx:0,d:v.d,h:v.h},th=v.th*R,st=v.st,F1=VP(c,M.u1),F2=VP(c,M.u2),Va=[c.vx,c.h-c.d],M1=[c.vx-c.d*Math.tan(th/2),c.h],M2=[c.vx+c.d*(1-Math.sin(th))/Math.cos(th),c.h],A0=[v.x,0],img=M.pc.flatMap(q=>q.p.map(p=>PJ(c,p)));
  const x0=Math.min(F2[0],M1[0],v.x-v.b,...img.map(p=>p[0]))-1.5,x1=Math.max(F1[0],M2[0],v.x+v.a,...img.map(p=>p[0]))+1.5,y0=Math.min(Va[1],0,...img.map(p=>p[1]))-1.3,y1=Math.max(c.h,...img.map(p=>p[1]))+1.4;
  qbase(S,c,x0,x1);pt(S,A0,C.ink,'A',3.6);const u=st>=3?1:0;
  if(st>=1){ln(S,[c.vx,c.h],Va,A(C.mute,.8),1.1,'dot');tx(S,[c.vx,Va[1]+c.d*.3],'d',C.mute,[7,0]);ln(S,Va,F1,A(C.vt,.85),1.3,0,u);ln(S,Va,F2,A(C.vt,.85),1.3,0,u);
    const e1=nrm2(sub2(F1,Va)),e2=nrm2(sub2(F2,Va)),k=.55;ln(S,add2(Va,mul2(e1,k)),add2(add2(Va,mul2(e1,k)),mul2(e2,k)),C.vt,1.2);ln(S,add2(add2(Va,mul2(e1,k)),mul2(e2,k)),add2(Va,mul2(e2,k)),C.vt,1.2);
    pt(S,Va,C.vt,'Vₐ',4);pt(S,F1,C.vt,'F₁',4.2);pt(S,F2,C.vt,'F₂',4.2)}
  if(st>=2){arcL(S,F1,Va,M1,A(C.gr,.9),1.3,1);arcL(S,F2,Va,M2,A(C.gr,.9),1.3,1);pt(S,M1,C.gr,'M₁',4.2);pt(S,M2,C.gr,'M₂',4.2)}
  if(st>=3){const Ap=[v.x+v.a,0],Dp=[v.x-v.b,0],B=PJ(c,add([v.x,0,0],mul(M.u1,v.a))),Dd=PJ(c,add([v.x,0,0],mul(M.u2,v.b)));
    ln(S,A0,Ap,C.acc,3);ln(S,A0,Dp,C.acc,3);tx(S,[(A0[0]+Ap[0])/2,0],'a',C.acc,[0,12],'center');tx(S,[(A0[0]+Dp[0])/2,0],'b',C.acc,[0,12],'center');
    ln(S,Ap,M1,A(C.acc,.8),1.3,0,1);ln(S,Dp,M2,A(C.acc,.8),1.3,0,1);ln(S,A0,F1,A(C.ink,.35),1,0,1);ln(S,A0,F2,A(C.ink,.35),1,0,1);
    ln(S,A0,[v.x,v.H],C.acc,2.4,0,1);ln(S,[v.x,v.H],F1,A(C.ink,.35),1,0,1);ln(S,[v.x,v.H],F2,A(C.ink,.35),1,0,1);pic(S,M,c);
    if(isE(v)){const K=envK(M),un=k=>[...new Set(K.N.map(n=>n[k]))].filter(x=>x>1e-9);[[un('u').filter(x=>x<v.a),M.u1,M1,1],[un('v').filter(x=>x<v.b),M.u2,M2,-1]].forEach(([L,u,F,s])=>L.forEach(x=>{const m=[v.x+s*x,0],q=PJ(c,add([v.x,0,0],mul(u,x)));ln(S,m,F,A(C.acc,.35),1,0,1);ln(S,[m[0],-.14],[m[0],.14],C.acc,1.6);pt(S,q,A(C.acc,.9),'',2.2)}));
      K.lv.forEach(z=>ln(S,[v.x-.16,z],[v.x+.16,z],C.acc,1.8))}
    pt(S,B,C.acc,'B',3.4);pt(S,Dd,C.acc,'D',3.4)}
  return[x0,x1+1.6,y0,y1]},
 o(v){const th=v.th*R,d=v.d;return[['F₁M₁ = F₁V',fmt(d/Math.sin(th),2)+' m'],['F₂M₂ = F₂V',fmt(d/Math.cos(th),2)+' m'],['P → M₁',fmt(d*Math.tan(th/2),2)+' m'],['P → M₂',fmt(d*(1-Math.sin(th))/Math.cos(th),2)+' m']]}},

{id:'limit',bk:1,t:'Rectes límit',l1:'Model a l’espai',l2:'El quadre: rectes límit dels plans',cam:[-.5,.32],anim:'al',
 cap:'La recta límit d’un pla és la recta on fuguen totes les rectes que conté. És la intersecció del quadre amb el pla paral·lel que passa per V. La LH és la recta límit dels plans horitzontals. Els plans verticals tenen rectes límit verticals, que passen pel punt de fuga de les seves horitzontals.',
 steps:['Dades: una casa amb coberta a dues aigües de pendent α, girada un angle θ respecte del quadre. Coneixem l’alçada de l’horitzó h i la distància principal d. Cal trobar els punts de fuga de les rectes inclinades de la coberta i les rectes límit de tots els seus plans.',
  'Punts de fuga horitzontals: abat V sobre el quadre (Vₐ, a la distància d sota P). Les rectes des de Vₐ a θ i 90° − θ de la LH donen F₁ (carener i ràfecs) i F₂ (horitzontals perpendiculars al carener). La LH és la recta límit dels plans horitzontals, i les verticals per F₁ i F₂ són les de les façanes.',
  'Abatiment: les línies de màxim pendent dels vessants són en plans verticals de direcció VF₂. Abat sobre el quadre el pla vertical que passa per V i F₂, fent-lo girar al voltant de la vertical de F₂: V va a parar a la LH, al punt M₂, amb F₂M₂ = F₂Vₐ (arc amb centre F₂). En aquest pla abatut els angles es veuen en veritable magnitud.',
  'Punts de fuga inclinats: des de M₂ traça les rectes que formen l’angle α amb la LH, una cap amunt i l’altra cap avall. Intersequen la vertical de F₂ a F₃ (les rectes que pugen cap al carener) i a F₄ (les que baixen). Cada vessant conté el carener (F₁) i les seves línies de màxim pendent: les seves rectes límit són F₁F₃ i F₁F₄.'],
 leg:[['ink','Horitzontals: LH'],['hz','Façanes cap a F₁'],['gr','Façanes i frontons cap a F₂'],['vt','Vessant davanter'],['acc','Vessant posterior'],['mute','Construcció: Vₐ, M₂ i angle α']],
 c:[ST,sg('ob','Objecte',[['s','Casa'],['p','Casa amb porxo']],'p'),sg('pl','Pla destacat',PLN,'tot'),sl('al','Pendent de la coberta α',15,55,5,35,'°'),sl('th','Angle amb el quadre θ',20,70,5,30,'°'),sl('a','Llargada a',3,9,1,6,'m'),sl('b','Amplada b',2,7,1,3,'m'),sl('H','Alçada de ràfec',1,6,1,4,'m'),sl('x','Posició del vèrtex A',-6,13,1,10,'m'),sl('h','Alçada de l’horitzó h',0,10,.5,7,'m'),sl('d','Distància principal d',5,16,1,8,'m')],
 a(v,S){const c={vx:0,d:v.d,h:v.h},M=lmM(v),L=limL(v,c,M),st=v.st,vis=limV(st),vs=V3(c);scene3(S,M,c,{img:1,qx:[L.F1[0],L.F2[0]],qz:[L.F3[1]]});
  L.ls.filter(l=>vis[l[0]]&&(v.pl==='tot'||v.pl===l[0])).forEach(l=>{const[p,q]=l[3];ln(S,[p[0],0,p[1]],[q[0],0,q[1]],l[1],2.2)});
  [[L.F1,'F₁',1],[L.F2,'F₂',1],[L.F3,'F₃',3],[L.F4,'F₄',3]].forEach(([p,n,k])=>{if(st<k)return;const q=[p[0],0,p[1]];ln(S,vs,q,A(C.vt,.8),1.4);pt(S,q,C.vt,n,3.6)});
  /* V abatut; el pla vertical VF₂, abatut al voltant de la vertical de F₂; l'angle α, a l'espai i sobre el quadre */
  if(st===1)abV(S,c,[L.F1,L.F2]);if(st>=2){const f=onQ(L.F2),m=onQ(L.M2),t=c.d*Math.tan(v.al*R)/Math.cos(v.th*R),up=[0,0,t];pg(S,[sub(vs,up),sub(f,up),add(f,up),add(vs,up)],A(C.mute,.1),A(C.mute,.5),1,1);arcE(S,f,vs,m,C.mute,1.6,1);pt(S,m,C.ink,'M₂',4);
    if(st>=3)[L.F3,L.F4].forEach(F=>{const q=onQ(F);ln(S,m,q,C.ink,1.5);[[m,f],[vs,f]].forEach(([o,b])=>{const r=Math.min(1.8,len(sub(f,o))*.3),a=add(o,mul(sub(b,o),r/len(sub(b,o)))),e=add(o,mul(sub(q,o),r/len(sub(q,o))));arcE(S,o,a,e,C.ink,1.3);if(F===L.F3)tx(S,add(o,mul(sub(mul(add(a,e),.5),o),1.45)),'α',C.ink,[0,0],'center')})})}
  return fin3(S)},
 b(v,S){const c={vx:0,d:v.d,h:v.h},M=lmM(v),L=limL(v,c,M),st=v.st,vis=limV(st),col={h:C.ink,f1:C.hz,f2:C.gr,v1:C.vt,v2:C.acc},{Va,M2}=L,P0=[c.vx,c.h];
  qbase(S,c,L.b[0],L.b[1]-1.5);L.ls.forEach(l=>{if(!vis[l[0]])return;const on=v.pl==='tot'||v.pl===l[0];lineB(S,l[3][0],l[3][1],L.b,on?l[1]:A(l[1],.25),on?(v.pl==='tot'?1.6:2.6):1,on?0:1)});
  pic(S,M,c,{hl:v.pl==='tot'||st<3?null:q=>plOf(q,M)===v.pl?col[v.pl]:null});
  if(st>=1){ln(S,P0,Va,A(C.mute,.8),1.1,'dot');tx(S,[c.vx,Va[1]+c.d*.3],'d',C.mute,[7,0]);ln(S,Va,L.F1,A(C.vt,.8),1.3);ln(S,Va,L.F2,A(C.vt,.8),1.3);
    const e1=nrm2(sub2(L.F1,Va)),e2=nrm2(sub2(L.F2,Va)),k=.5;ln(S,add2(Va,mul2(e1,k)),add2(add2(Va,mul2(e1,k)),mul2(e2,k)),C.vt,1.2);ln(S,add2(add2(Va,mul2(e1,k)),mul2(e2,k)),add2(Va,mul2(e2,k)),C.vt,1.2);
    pt(S,Va,C.vt,'Vₐ',4);pt(S,L.F1,C.vt,'F₁',4.2);pt(S,L.F2,C.vt,'F₂',4.2)}
  if(st>=2){arcL(S,L.F2,Va,M2,A(C.mute,.95),1.4,1);ln(S,L.F2,Va,A(C.mute,.6),1,'dot');pt(S,M2,C.ink,'M₂',4.2);tx(S,[L.F2[0]+(M2[0]-L.F2[0])*.28,c.h],'F₂M₂ = F₂V',C.mute,[0,-14],'center')}
  if(st>=3){ln(S,M2,L.F3,C.ink,1.5);ln(S,M2,L.F4,C.ink,1.5);const r=Math.min(1.6,d2(L.F2,M2)*.35);[L.F3,L.F4].forEach(F=>{const e=nrm2(sub2(F,M2)),p0=[M2[0]-r,c.h],p1=add2(M2,mul2(e,r));arcL(S,M2,p0,p1,C.ink,1.3);const m=nrm2(add2([-1,0],e));tx(S,add2(M2,mul2(m,r*1.45)),'α',C.ink,[0,0],'center')});
    pt(S,L.F3,C.vt,'F₃',4.2);pt(S,L.F4,C.vt,'F₄',4.2)}
  return L.b},
 o(v){const c={vx:0,d:v.d,h:v.h},tz=c.d*Math.tan(v.al*R)/Math.cos(v.th*R);return[['F₃ sobre la LH','+'+fmt(tz,2)+' m'],['F₄ sota la LH','−'+fmt(tz,2)+' m'],['Carener','fuga a F₁'],['Pendent α',v.al+'°']]}},

{id:'generador',bk:2,t:'Exercici aleatori',ex:1,l1:'Model a l’espai',l2:'Projecció horitzontal i perspectiva',cam:[-.5,.32],
 cap:'Exercicis volumètrics nous cada vegada. La dificultat canvia el volum: 1 un prisma, 2 composicions de prismes en L, T o U, 3 amb osques i graons, 4 amb una coberta a dues aigües, 5 edificis de diversos cossos, amb patis, porxos, ponts i cobertes inclinades, que creixen amb la complexitat. La complexitat hi afegeix peces. Tria perspectiva frontal o angulada i intenta dibuixar-la en paper abans de mirar la solució.',
 steps:v=>gSteps(gV(v)),leg:LEGS,
 c:[ST6,sg('tp','Tipus',[['F','Frontal'],['A','Angulada']],'A'),sg('lv','Dificultat',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],2),sg('cx','Complexitat',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],2),ck('im','Imatge sobre el quadre',1)],
 btn:[['Nou exercici',v=>{v.seed=NS();v.st=0}],['− Dificultat',v=>{v.lv=Math.max(1,v.lv-1);v.seed=NS();v.st=0}],['+ Dificultat',v=>{v.lv=Math.min(5,v.lv+1);v.seed=NS();v.st=0}],['− Complexitat',v=>{v.cx=Math.max(1,v.cx-1);v.seed=NS();v.st=0}],['+ Complexitat',v=>{v.cx=Math.min(5,v.cx+1);v.seed=NS();v.st=0}],['Exportar enunciat i solució (PDF)',v=>{savePDF(v)}]],
 a(v,S){const g=gV(v),c=g.c,fr=g.tp==='F';env3(S,g.M,v.st+1);scene3(S,g.M,c,{noQ:v.st<1,img:v.st>=5&&v.im,rays:v.st>=3,qx:v.st>=2?(fr?[c.vx-c.d,c.vx+c.d]:[VP(c,g.M.u1)[0],VP(c,g.M.u2)[0]]):[]});if(v.st===4)envQ(S,g.M,c,fr?[[c.vx,c.h]]:[VP(c,g.M.u1),VP(c,g.M.u2)]);if(v.st>=2)(fr?[[0,1,0],[-1,1,0],[1,1,0]]:[g.M.u1,g.M.u2]).forEach((u,k)=>{const F=VP(c,u),q=[F[0],0,F[1]];ln(S,V3(c),q,A(C.vt,.85),1.4);pt(S,q,C.vt,(fr?['P','D₁','D₂']:['F₁','F₂'])[k],3.8)});return fin3(S)},
 b(v,S){const g=gV(v);return sheet(S,g.M,g.c,{st:v.st,fr:g.tp==='F',gen:1})},
 o(v){const g=gV(v);return[['Tipus',g.tp==='F'?'Frontal':'Angulada'],['Dificultat · complexitat',v.lv+' · '+v.cx],['Alçada h',fl(g.c.h)+' m'],['Distància d',v.st>=1?fl(g.c.d)+' m':'surt del pas 1'],g.tp==='A'?['Angle amb el quadre',Math.round(g.th/R)+'°']:['Façana','paral·lela al quadre']]}}
];
function fugF(v,c){const ph=v.ph*R,be=v.be*R,u=[Math.cos(ph)*Math.cos(be),Math.sin(ph)*Math.cos(be),Math.sin(be)],q=[-Math.sin(ph),Math.cos(ph),0],z0=be<0?7:0,Lg=be<0?Math.min(24,7/Math.sin(-be)):24,L=[];
  for(let k=-2;k<=2;k++){const s=add([0,4,z0],mul(q,k*2.2));L.push([s,add(s,mul(u,Lg))])}
  return{L,F:Math.abs(u[1])<1e-6?null:VP(c,u)}}
const limV=st=>({h:st>=1,f1:st>=1,f2:st>=1,v1:st>=3,v2:st>=3});function limL(v,c,M){const th=v.th*R,F1=VP(c,M.u1),F2=VP(c,M.u2),tz=c.d*Math.tan(v.al*R)/Math.cos(th),F3=[F2[0],c.h+tz],F4=[F2[0],c.h-tz],img=M.pc.flatMap(q=>q.p.map(p=>PJ(c,p))),Va=[c.vx,c.h-c.d],M2=[F2[0]+c.d/Math.cos(th),c.h];
  const b=[Math.min(F2[0],...img.map(p=>p[0]))-2,Math.max(F1[0],...img.map(p=>p[0]))+5,Math.min(F4[1],Va[1],0,...img.map(p=>p[1]))-1.2,Math.max(F3[1],...img.map(p=>p[1]))+1.2];
  const ls=[['h',C.ink,'LH',[[b[0],c.h],[b[1],c.h]]],['f1',C.hz,'',[[F1[0],b[2]],[F1[0],b[3]]]],['f2',C.gr,'',[[F2[0],b[2]],[F2[0],b[3]]]],['v1',C.vt,'',[F1,F3]],['v2',C.acc,'',[F1,F4]]];
  return{F1,F2,F3,F4,Va,M2,b,ls}}
/* Planta desplaçada: edifici en L amb una torre i un graó */
const DPH=[[3,3,3,3,0,0],[3,3,3,3,0,0],[3,3,3,3,1,1],[3,3,3,3,1,1],[6,6,6,0,0,0],[6,6,6,0,0,0],[6,6,6,0,0,0]];
const dsM=v=>isE(v)?edM(v,v.th*R,v.x):memo('ds'+[v.th,v.x].join(),()=>mkM({Hm:DPH,W:7,Dp:6,th:v.th*R,tx:v.x,ty:0}));
/* Tales perspectiu: marques sobre la LT des d'A, punt auxiliar T sobre la LH i divisions d'AB */
/* obertures rectangulars entre les divisions */
const obrT=(v,G,M)=>G.q3.slice(1).map((q,k)=>{const p=G.q3[k],r=len(sub(q,p))*.34,m=mul(add(p,q),.5),at=(s,z)=>{const t=add(m,mul(M.u1,s));return[t[0],t[1],z]};return[at(-r,0),at(-r,v.H*.6),at(r,v.H*.6),at(r,0)]});
function talG(v,c,M){const w=v.pr==='121'?[1,2,1]:v.pr==='2131'?[2,1,3,1]:Array(v.n).fill(1),sw=w.reduce((s,x)=>s+x,0),f=[0];w.forEach(x=>f.push(f[f.length-1]+x/sw));
  const A3=[v.x,0,0],B3=add(A3,mul(M.u1,v.a)),m3=f.map(t=>[v.x+v.L*t,0,0]),q3=f.map(t=>add(A3,mul(M.u1,v.a*t))),A=[v.x,0],B=PJ(c,B3),m=m3.map(p=>[p[0],0]),q=q3.map(p=>PJ(c,p)),F1=VP(c,M.u1);
  const mn=m[m.length-1],t=c.h/B[1],T=[mn[0]+t*(B[0]-mn[0]),c.h],okT=isFinite(T[0])&&Math.abs(T[0]-c.vx)<5*c.d,img=M.pc.flatMap(q=>q.p.map(p=>PJ(c,p)));
  const xs=[F1[0],mn[0],A[0],...img.map(p=>p[0]),...(okT?[T[0]]:[])],b=[Math.min(...xs)-1.5,Math.max(...xs)+3,-1.2,Math.max(c.h,...img.map(p=>p[1]))+1.2];
  return{w,A3,B3,m3,q3,A,B,m,q,F1,T,okT,b}}


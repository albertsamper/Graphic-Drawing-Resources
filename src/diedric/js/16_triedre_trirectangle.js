/* ---------- triedre trirectangle ----------
   Tres rectes perpendiculars per V tallades per un pla donen un triangle ABC (acutangle), i la projecció de V sobre el pla és l'ortocentre H.
   Base horitzontal: Lm és la projecció horitzontal (triangle en VM) i La la vista en la direcció AB (AB de punta, base de cantell, VC en VM).
   Base de cantell o obliqua: E és la vista on la base és de cantell (la projecció vertical o un únic canvi de pla); la VM surt del gir i l'abatiment sobre la projecció horitzontal.
   Lm és llavors la base abatuda i La el canvi de pla en la direcció (A)(B), totes dues escrites com a vistes de l'espai original (gir inclòs) */
const TRST={r:['Enunciat','Triangle de base','Canvi de pla','Arc capaç de 90°','Projecció vertical','Aresta del cub en VM','Cub i solució'],b:['Enunciat','Base en VM','Ortocentre','Arc capaç de 90°','Vèrtex V','Aresta del cub en VM','Cub i solució'],g:['Enunciat','Base en VM','Ortocentre','Arc capaç de 90°','Desfer el gir: VH','Vèrtex V','Aresta del cub en VM','Cub i solució']};
const T_TRX=['Per encaixar-hi el cub cal mesurar l’aresta x sobre les tres rectes. Sobre VC es mesura directament, perquè la vista en la direcció de AB la mostra en veritable magnitud. Per a VA i VB, gira la cara VAB al voltant de AB fins que quedi sobre el pla de la base: el vèrtex girat, (V), és a l’arc capaç de 90° de diàmetre AB. Porta l’aresta x des de (V) sobre els dos costats i completa el quadrat.',
  'Desfés el gir per tornar els punts a la projecció horitzontal i a la vertical, i completa el cub amb paral·leles a les tres rectes. Solució amb la visibilitat: a la projecció horitzontal es veu el que té més cota; a la projecció vertical, el que té més allunyament.'];
const T_TRR=['Coneixem la projecció horitzontal de tres rectes a, b i c que s’intersequen en el punt V i formen 90° entre elles, i també el punt A, on la recta a interseca el PH. V és per sobre del PH. Cal trobar la projecció vertical de les tres rectes i encaixar-hi un cub d’aresta x.',
  'El PH secciona el triedre segons un triangle ABC. La recta c és perpendicular al pla que formen a i b; per això, a la projecció horitzontal, c₁ és perpendicular al costat AB, i amb les altres dues rectes passa el mateix. Traça per A₁ la perpendicular a c₁ fins que intersequi b₁: és el punt B₁. Traça per A₁ la perpendicular a b₁ fins que intersequi c₁: és el punt C₁. Comprova que BC surt perpendicular a a₁: V₁ és l’ortocentre del triangle.',
  'Canvi de pla en la direcció del costat AB, amb les línies de referència paral·leles a A₁B₁. El costat AB es veu com un punt i el PH queda de cantell. De V, de moment, només en coneixem la línia de referència.',
  'A la nova projecció vertical, la cara VAB queda de cantell i la recta c, que hi és perpendicular, es veu en veritable magnitud: l’angle en V és de 90°. Traça l’arc capaç de 90°, que és la semicircumferència de diàmetre AB–C. El punt on interseca la línia de referència de V és el vèrtex, i la seva altura sobre el PH és la cota que buscàvem.',
  'Porta la cota de V a la projecció vertical, sobre la seva línia de referència. Els punts A, B i C són al PH i tenen cota zero. Uneix-los amb V i ja tens la projecció vertical de les tres rectes.'];
/* base de cantell o obliqua: la VM surt d'un gir i un abatiment; l'arc capaç es traça en un canvi de pla separat, i el segment VH torna de vista en vista fins a la projecció horitzontal i la vertical */
const T_ACB='Fes un canvi de pla en la direcció del costat (A)(B) de la base abatuda, separat de la base en VM. AB es veu com un punt, la base queda de cantell i l’aresta VC es veu en veritable magnitud. La cara VAB també queda de cantell i és perpendicular a VC. Per tant, V és a l’arc capaç de 90° de diàmetre AB–C, sobre la perpendicular a la base que passa per l’ortocentre H. El segment VH, que és l’altura de V sobre la base, també s’hi veu en veritable magnitud.';
const T_TRG=['Per encaixar-hi el cub cal mesurar l’aresta x sobre les tres rectes. Sobre VC es mesura directament al canvi de pla de l’arc capaç, on es veu en veritable magnitud. Per a VA i VB, gira la cara VAB al voltant de AB fins que quedi sobre el pla de la base: el vèrtex girat, [V], és a l’arc capaç de 90° de diàmetre (A)(B). Porta l’aresta x des de [V] sobre els dos costats i completa el quadrat.',
  'Fes amb els punts del cub el mateix camí que amb el segment VH: de la cara girada al canvi de pla de l’arc capaç, d’allà a la base abatuda i a la vista on la base és de cantell, i finalment a la projecció horitzontal i a la vertical, sempre sobre les arestes del triedre. Completa el cub amb paral·leles. Solució amb la visibilitat: a la projecció horitzontal es veu el que té més cota; a la projecció vertical, el que té més allunyament.'];
const T_TRB={0:{h:'La base ABC d’un triedre trirectangle és horitzontal i recolza sobre el PH. En coneixem la projecció horitzontal i la vertical. Cal trobar les dues projeccions del vèrtex V, que és per sobre de la base, i encaixar-hi un cub d’aresta x.',c:'La base ABC d’un triedre trirectangle és en un pla de cantell: a la projecció vertical es veu com una recta. Cal trobar les dues projeccions del vèrtex V, que és per sobre de la base, i encaixar-hi un cub d’aresta x.',o:'La base ABC d’un triedre trirectangle és en un pla oblic. En coneixem la projecció horitzontal i la vertical. Cal trobar les dues projeccions del vèrtex V, que és per sobre de la base, i encaixar-hi un cub d’aresta x.'},
  1:{h:'La base és horitzontal: la projecció horitzontal ja mostra el triangle ABC en veritable magnitud i no cal cap canvi de pla.',c:'La base es veu de cantell a la projecció vertical. Gira-la al voltant d’un eix de punta e, situat al pla de la base, fins que quedi horitzontal: cada vèrtex descriu un arc a la projecció vertical i, a la projecció horitzontal, es desplaça perpendicularment a l’eix. La base abatuda (A)(B)(C) es veu en veritable magnitud a la projecció horitzontal, sense cap canvi de pla.',o:'Traça una recta horitzontal h de la base i fes un canvi de pla en la seva direcció: la base queda de cantell. En aquesta vista, gira-la al voltant d’un eix de punta e, paral·lel a h i situat al pla de la base, fins que quedi horitzontal. Porta els punts girats a la projecció horitzontal: cada vèrtex s’hi desplaça perpendicularment a h, i la base abatuda (A)(B)(C) queda en veritable magnitud.'},
  2:'Traça les altures del triangle en veritable magnitud. Cada altura és la projecció d’una aresta del triedre sobre el pla de la base. Per això el punt on s’intersequen, l’ortocentre H, és la projecció del vèrtex V.',
  3:{h:'Fes un canvi de pla en la direcció del costat AB: AB es veu com un punt, la base queda de cantell i l’aresta VC es veu en veritable magnitud. La cara VAB també queda de cantell i és perpendicular a VC. Per tant, V és a l’arc capaç de 90° de diàmetre AB–C, sobre la perpendicular a la base que passa per l’ortocentre H. El segment VH, que és l’altura de V sobre la base, també s’hi veu en veritable magnitud.',c:T_ACB,o:T_ACB},
  3.5:{c:'Desfés el camí amb el segment VH. A la base abatuda, VH és perpendicular al pla i es veu com un punt: (V) coincideix amb (H). Puja aquest punt a la projecció vertical amb la línia de referència i, des de la base girada, porta-hi la longitud VH del canvi de pla, perpendicularment a la base. El triedre ha girat amb la base; per això (V) hi queda per sota. Ara desfés el gir: (V) i (H) descriuen arcs de centre e fins que la base torna al seu lloc, i ja tens V i H a la projecció vertical.',o:'Desfés el camí amb el segment VH. A la base abatuda, VH és perpendicular al pla i es veu com un punt: (V) coincideix amb (H). Porta aquest punt a la vista on la base és de cantell i, des de la base girada, porta-hi la longitud VH del canvi de pla, perpendicularment a la base. El triedre ha girat amb la base; per això (V) hi queda per sota. Ara desfés el gir: (V) i (H) descriuen arcs de centre e fins que la base torna al seu lloc, i ja tens V i H en aquesta vista.'},
  4:{h:'Passa el segment VH a les projeccions. A la projecció horitzontal és vertical i es veu com un punt: V coincideix amb H. Puja aquest punt a la projecció vertical amb la línia de referència: H és a la base i V, a sobre, a la distància VH mesurada al canvi de pla. Uneix V amb A, B i C.',c:'Passa el segment VH a la projecció horitzontal: V i H són sobre la perpendicular a l’eix traçada pel punt (V)≡(H), allà on la intersequen les línies de referència que baixen de la projecció vertical. Uneix V amb A, B i C a totes dues projeccions.',o:'Passa el segment VH a la projecció horitzontal: V i H són sobre la perpendicular a l’eix traçada pel punt (V)≡(H), allà on la intersequen les línies de referència que venen de la nova projecció vertical. Després puja’ls a la projecció vertical amb les cotes de la nova projecció vertical. Uneix V amb A, B i C a totes dues projeccions.'}};
const trT=v=>v.ty==='r'?T_TRR.concat(T_TRX):(v.bs==='h'?[0,1,2,3,4]:[0,1,2,3,3.5,4]).map(i=>typeof T_TRB[i]==='string'?T_TRB[i]:T_TRB[i][v.bs]).concat(v.bs==='h'?T_TRX:T_TRG);
/* bases que es resolen amb gir i abatiment */
const trGi=v=>v.ty==='b'&&v.bs!=='h';
/* aquestes bases tenen un pas més, el de desfer el gir: internament és el 3.5 i els altres conserven el número */
const trN=v=>TRST[trGi(v)?'g':v.ty],trV=v=>trGi(v)&&v.st>=4?{...v,st:v.st===4?3.5:v.st-1}:v;
/* dos polígons convexos del full separats, com a mínim, g */
const sepO=(P,Q,g)=>[[P,Q],[Q,P]].some(([X,Y])=>X.some((a,i)=>{const b=X[(i+1)%X.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-9)return false;const n=[(b[1]-a[1])/l,(a[0]-b[0])/l],f=q=>q[0]*n[0]+q[1]*n[1];return Math.min(...Y.map(f))-Math.max(...X.map(f))>g}));
const rbW=(W,r0)=>({...W,lv:W.lv+r0-W.r0,r0});
/* tria el costat i la separació de cada nova projecció vertical perquè no s'encavalquin i el dibuix quedi compacte */
function trW(m){const PA=[m.A,m.B,m.C,m.V],hl=(W,P)=>hull2(P.map(p=>VP(W,p))),sz=O=>{const A=O.flat(),xs=A.map(p=>p[0]),ys=A.map(p=>p[1]);return Math.max((Math.max(...xs)-Math.min(...xs))/1.15,Math.max(...ys)-Math.min(...ys))};
  /* vista des de la projecció horitzontal al costat k, amb els punts P; Q són els que ocupen lloc al full */
  const pl=(k,P,Q,id,oc)=>{let W,h,g=2;for(;g<40;g+=.8){W=chg(VH,k,P,g,id);h=hl(W,Q);if(oc.every(o=>sepO(o,h,1.3)))break}return{W,h,g:g-2}},ab=(p,q,s)=>[(q[0]-p[0])*s,(q[1]-p[1])*s];let best=null;const tk=b=>{if(!best||b.c<best.c-1e-9)best=b};
  if(m.bs==='h'){const PR=PA.concat([m.Rv]),O=[hl(VH,PR.concat(m.X||[])),hl(VV,PA)];[1,-1].forEach(s=>{const q=pl(ab(m.A,m.B,s),PR,PR,'3',O);tk({c:sz(O.concat([q.h]))+q.g,Lm:VH,La:rbW(q.W,m.A[2])})});return best}
  /* base de cantell o obliqua: la vista E deixa lloc als arcs del gir, i el canvi de pla de l'arc capaç no toca ni la base en VM ni cap altra vista */
  const f=m.R1,VR=f(m.V),o=m.bs==='o',ar=PA.concat(m.CR,[VR],[.2,.4,.6,.8].flatMap(t=>PA.map(p=>f(p,t)))),PL=m.TR.concat([VR,f(m.Rv),f(m.rt(m.V,.35)),f(m.rt(m.V,.7))],Array.from({length:13},(_,i)=>f(add(m.ac,add(mul(m.cd,m.ar*Math.cos(Math.PI*i/12)),mul(m.n,m.ar*Math.sin(Math.PI*i/12))))))),O=[hl(VH,PA),hl(VH,m.CR),hl(VV,o?PA:ar)];
  (o?[1,-1].map(s=>{const Q=PA.concat(m.CR,[VR]),q=pl([m.u[0]*s,m.u[1]*s],Q,ar,'3',O);return{W:rbW(q.W,m.g.o[2]),h:q.h,g:q.g}}):[{W:VV,g:0}]).forEach(e=>{const O1=e.h?O.concat([e.h]):O;[1,-1].forEach(s=>{const q=pl(ab(m.TR[0],m.TR[1],s),PL,PL,o?'4':'3',O1);tk({c:sz(O1.concat([q.h]))+.75*e.g+.75*q.g,E:e.W,LR:q.W})})});
  /* les vistes de la base abatuda, com a vistes de l'espai original: W(gir(p)) */
  const t=f([0,0,0]),ej=[[1,0,0],[0,1,0],[0,0,1]].map(x=>sub(f(x),t)),bk=a=>ej.map(x=>dot(a,x)),pb=W=>({id:W.id,A:W.A.map(bk),o:W.A.map((a,i)=>W.o[i]+dot(a,t)),n:bk(W.n)});best.Lm=pb(VH);best.La=pb(best.LR);return best}
function TRM(v){const r=v.ty==='r',bs=r?'h':v.bs;let T,u=[1,0,0],w=[0,1,0],X=null;
  const orto=T=>{const[A,B,C]=T,tg=(p,q,s)=>{const a=sub(q,p),b=sub(s,p);return len(cross(a,b))/dot(a,b)},t=[tg(A,B,C),tg(B,C,A),tg(C,A,B)],H=mul(add(add(mul(A,t[0]),mul(B,t[1])),mul(C,t[2])),1/(t[0]+t[1]+t[2])),l=(p,q)=>dot(sub(p,q),sub(p,q)),vc=(l(B,C)+l(C,A)-l(A,B))/2;
    const h=Math.sqrt(vc-l(H,C)),E=T.map(p=>Math.sqrt(h*h+l(H,p)));return{H,h,E,mx:1/E.reduce((s,e)=>s+1/e,0)}};
  if(r){const al=v.al*R,be=v.be*R,ga=TAU-al-be,g=v.gr*R,P=[[Math.PI-be,g+al],[Math.PI-al,g-be],[Math.PI-ga,g]].map(([a,t])=>[2*Math.cos(a)*Math.cos(t),2*Math.cos(a)*Math.sin(t),0]),k=2.15/orto(P).mx;T=P.map(p=>mul(p,k));const L=Math.max(...T.map(len))*1.1;X=T.map(p=>mul(nrm(p),L))}
  else{const c=v.la,a=v.lb,b=v.lc,x=(b*b+c*c-a*a)/(2*c),P=[[0,0],[c,0],[x,Math.sqrt(b*b-x*x)]],g=[(c+x)/3,P[2][1]/3],t=v.rt*R;if(bs==='c')u=[Math.cos(v.ph*R),0,Math.sin(v.ph*R)];if(bs==='o'){const q=PB(v.th,v.ph);u=q.u;w=q.w}
    T=P.map(p=>{const d=[p[0]-g[0],p[1]-g[1]];return add(mul(u,d[0]*Math.cos(t)-d[1]*Math.sin(t)),mul(w,d[0]*Math.sin(t)+d[1]*Math.cos(t)))})}
  let n=nrm(cross(u,w));if(n[2]<0)n=mul(n,-1);const o=orto(T),V0=add(o.H,mul(n,o.h)),R0=(()=>{const[a,b,c]=T,k=nrm(sub(b,a)),M=add(a,mul(k,dot(sub(o.H,a),k)));return sub(M,mul(nrm(sub(c,M)),len(sub(V0,M))))})(),al=T.concat([V0],X||[],bs==='h'?[R0]:[]);
  /* gir de la base (de cantell a la projecció vertical o a la nova projecció vertical) al voltant d'un eix horitzontal e del seu pla. Passa pel vèrtex més baix, o una mica més avall si l'arc capaç de AB o el vèrtex V envairien la zona de l'abatiment.
     El gir es fa pel costat contrari perquè la base abatuda quedi separada de la projecció horitzontal */
  let g=null,CS=[],sl=null;if(bs!=='h'){const[a,b,c]=T,k=bs==='c'?[0,1,0]:u,x=nrm(sub(b,a)),M=add(a,mul(x,dot(sub(o.H,a),x))),y=nrm(sub(c,M)),q=p=>dot(p,sl);sl=bs==='c'?u:w;
    const sm=(P,r,e,f)=>Array.from({length:25},(_,i)=>add(P,add(mul(e,r*Math.cos(Math.PI*i/24)),mul(f,r*Math.sin(Math.PI*i/24)))));CS=T.concat([R0],sm(lerp(a,b,.5),len(sub(b,a))/2,x,mul(y,-1)));
    const lo=T.reduce((p,t)=>q(t)<q(p)-1e-9?t:p),hs=nrm([sl[0],sl[1],0]),bu=q(lo)-Math.min(...CS.map(q))+Math.max(0,dot(sub(lo,V0),hs)),a0=rotTo(n,k,[0,0,1]);g={k,a:a0>0?a0-Math.PI:a0+Math.PI,o:sub(lo,mul(sl,bu>.35?(bu+.9)/(1+Math.cos(v.ph*R)):0))};al.push(g.o)}
  const yR=g?CS.map(p=>rotAx(p,g.o,g.k,g.a)[1]):[],d=[0,-1.4-Math.max(...al.map(p=>p[1]),...yR),(g?1:0)-Math.min(...al.map(p=>p[2]),g?rotAx(V0,g.o,g.k,g.a)[2]:9e9)],mv=p=>add(p,d);
  T=T.map(mv);const[A,B,C]=T,H=mv(o.H),V=mv(V0),ax=nrm(sub(B,A)),M=add(A,mul(ax,dot(sub(H,A),ax))),cd=nrm(sub(C,M)),Rv=sub(M,mul(cd,len(sub(V,M)))),v0=sub(V,M),r0=sub(Rv,M),ga=Math.atan2(dot(cross(v0,r0),ax),dot(v0,r0));
  const ft=(p,q,s)=>{const k=nrm(sub(s,q));return add(q,mul(k,dot(sub(p,q),k)))},x=Math.min(v.x,o.mx),e=T.map(p=>nrm(sub(p,V))),pc=(i,j,k)=>add(V,add(add(mul(e[0],i*x),mul(e[1],j*x)),mul(e[2],k*x))),CV=[0,1].flatMap(i=>[0,1].flatMap(j=>[0,1].map(k=>pc(i,j,k))));
  const m={r,bs,T,A,B,C,H,V,M,n,u,w,Rv,ax,cd,ga,x,mx:o.mx,E:o.E,h:o.h,X:X&&X.map(mv),F:[ft(A,B,C),ft(B,C,A),M],P:[pc(1,0,0),pc(0,1,0),pc(0,0,1)],Q:pc(1,1,0),tet:SOL([A,B,C,V]),cub:SOL(CV)};
  m.rt=(p,k=1)=>rotAx(p,M,ax,ga*k);m.hz=bs==='o'?hfT(T,2):null;m.ac=lerp(M,C,.5);m.ar=len(sub(C,M))/2;
  /* abatiment: R1 porta el pla de la base a l'horitzontal */
  if(g){g.o=mv(g.o);m.g=g;m.sl=sl;m.R1=(p,k=1)=>rotAx(p,g.o,g.k,g.a*k);m.TR=T.map(p=>m.R1(p));m.CR=CS.map(p=>m.R1(mv(p)))}
  const W=trW(m);m.EV=W.E;m.Lm=W.Lm;m.La=W.La;m.LR=W.LR;m.bx=box(T.concat([V],m.X||[],g?m.TR:[Rv]),1.3);return m}
/* arc capaç de 90° de diàmetre MC, al pla de la recta c i de l'altura, a l'espai */
const arcC=(S,m,f,col,w)=>{let q=null;for(let i=0;i<=28;i++){const t=Math.PI*i/28,p=f(add(m.ac,add(mul(m.cd,m.ar*Math.cos(t)),mul(m.n,m.ar*Math.sin(t)))));if(q)ln(S,q,p,col,w,0,1);q=p}};
/* etiqueta al costat d d'un punt (d, direcció al full), per no trepitjar el dibuix */
const lbO=(S,p,t,col,d,r=13)=>{const l=Math.hypot(d[0],d[1])||1,x=d[0]/l,y=d[1]/l,c=Math.abs(x)<.4;tx(S,p,t,col,[x*r,-y*(r+3)],c?'center':x>0?'left':'right');ln(S,p,add2(p,[c?0:(x>0?1:-1)*(.5+.24*t.length),0]),A(C.ink,0),1)};
/* segment VH, el mateix color a totes les vistes perquè se'n pugui seguir el camí */
const sVH=(S,a,b,al=1,d3)=>ln(S,a,b,A(C.acc,al),al<.6?2.2:3.6,0,d3?1:undefined);
/* base de cantell o obliqua, al full: gir a la vista E, base abatuda a la projecció horitzontal i retorn del segment VH */
function trG2(S,m,v){const s=v.st,{T,V,H,EV:E,g,Lm}=m,N='ABC',ink=C.ink,id=SB(E.id),ob=m.bs==='o',fd=k=>s>k?.45:1,k1=KK(v,1),k3=KK(v,3.5),Rk=p=>m.R1(p,k1),ab=p=>VP(VH,Rk(p)),e=p=>VP(E,p),er=p=>VP(E,Rk(p)),eo=e(g.o),eb=nrm2(sub2(e(add(g.o,m.sl)),eo)),V1=VP(VH,V),tt=T.map(p=>dot(sub(p,g.o),m.sl)),it=tt.indexOf(Math.max(...tt)),pv=i=>tt[i]<1e-6;
  {const al=fd(1),c1=s===1?C.acc:ink;if(ob){hfC(S,m.hz,2,'h',.7*al);xfer(S,E,VV,T,{nm:s===1?N:'',al:.7*al})}
   ln(S,add2(eo,mul2(eb,-.5)),add2(eo,mul2(eb,tt[it]+.5)),ob?ink:A(ink,.7),ob?2:1.3);if(ob)T.forEach((p,i)=>pt(S,e(p),ink,N[i]+id,2.6));
   if(k1>0){T.forEach(p=>arcR(S,E,p,g.o,g.k,g.a*k1,al));ln(S,eo,er(T[it]),A(C.acc,s===1?1:.6),s===1?2.6:1.6);
     T.forEach((p,i)=>{if(pv(i))return;pt(S,er(p),A(C.acc,s===1?1:.6),s===1?'('+N[i]+')'+id:'',s===1?2.8:2);gln(S,er(p),ab(p),.75*al);gln(S,VP(VH,p),ab(p),.8*al,1)});
     const P=T.map(ab);pg(S,P,A(c1,s===1?.18:.06),null);P.forEach((p,i)=>ln(S,p,P[(i+1)%3],c1,s===1?2.4:1.7));P.forEach((p,i)=>pt(S,p,c1,pv(i)?'':'('+N[i]+')',3));if(s===1&&k1===1)tx(S,ab(cen(T)),'VM',C.acc,[0,0],'center')}
   pt(S,eo,C.gr,'',4);tx(S,eo,s===1?'e (eix de gir)':'e',C.gr,[-10,18],'right')}
  /* desfer el gir: VH, de punta a la base abatuda, es porta sobre la base girada i torna amb ella */
  if(s>=3.5){const on=s===3.5,al=on?1:.4,h0=er(H),v0=er(V),hv=VP(Lm,H),h=e(H),y=e(V),B1=p=>e(m.R1(p,1-k3));gln(S,hv,h0,al);gln(S,h0,v0,al*.6);sVH(S,h0,v0,on?.75:.35);if(on)rtM(S,h0,sub2(v0,h0),sub2(er(T[it]),eo),.42,A(C.gr,al));
    pt(S,h0,A(C.acc,on?1:.4),'',2.8);pt(S,v0,A(C.acc,on?1:.4),'',2.8);if(on){lbO(S,h0,'(H)'+id,C.acc,sub2(h0,v0));lbO(S,v0,'(V)'+id,C.acc,sub2(v0,h0))}
    if(k3>0){[H,V].forEach(p=>arcR(S,E,m.R1(p),g.o,g.k,-g.a*k3,al));if(k3<1)ln(S,eo,B1(T[it]),A(C.acc,.6),1.4);sVH(S,B1(H),B1(V),on||s===4?1:.45);if(k3===1){rtM(S,h,sub2(y,h),eb,.42,A(C.gr,al));if(ob||on){pt(S,h,on||s===4?C.acc:A(C.acc,.6),'',2.8);if(s<=4)lbO(S,h,'H'+id,C.acc,sub2(h,y));pt(S,y,C.acc,'',3.4);lbO(S,y,'V'+id,C.acc,sub2(y,h))}}}}
  if(s>=4){const al=fd(4),y=e(V),h1=VP(VH,H),hv=VP(Lm,H),fa=d2(hv,h1)>d2(hv,V1)?h1:V1;gln(S,hv,fa,.9*al,1);gln(S,y,V1,.9*al);gln(S,e(H),h1,.9*al);if(ob){gln(S,V1,VP(VV,V),.9*al);gln(S,h1,VP(VV,H),.6*al);xfer(S,E,VV,[V,H],{ref:false,nm:'',al});if(s<6)T.forEach(p=>ln(S,y,e(p),A(ink,.7),1.3))}}
  if(s>=6){m.P.forEach(p=>{gln(S,VP(m.La,p),VP(Lm,p),.4);gpt(S,VP(Lm,p),.7,'',2);gln(S,VP(Lm,p),er(p),.35);arcR(S,E,p,g.o,g.k,g.a,.3);gln(S,e(p),VP(VH,p),.5);gln(S,VP(Lm,p),VP(VH,p),.35,1);if(ob)pt(S,e(p),C.acc,'',2)});if(ob)solV(S,m.cub,E,{a:.55})}}
/* el mateix a l'espai: gir de la base, base abatuda sobre el PH, canvi de pla de l'arc capaç i retorn de VH */
function trG3(S,m,v){const s=v.st,{T,V,H,M,C:Cx,g}=m,N='ABC',k1=KK(v,1);
  if(s===1){if(m.hz)hf3(S,m.hz,'h',0);const Tk=T.map(p=>m.R1(p,k1)),F=m.bs==='o'?auxPl3(S,m.EV,T.concat(k1>0?Tk:[]),{pr:false,L:T,nm:N,G:[[T]]}):v.pr?fV:null;gir3(S,{...g,R:m.TR,T:VH},T,.9,F,k1);if(k1===1)m.TR.forEach((p,i)=>pt(S,fH(p),C.acc,'('+N[i]+')',2.8));return}
  const q=p=>fH(m.R1(p)),al=s===6?.4:1;pg(S,T.map(q),A(C.acc,.12*al),A(C.acc,.65*al),1.3,1);if(s<6)T.forEach((p,i)=>pt(S,q(p),A(C.acc,.8),'('+N[i]+')',2.4));if(s===4||s>5)return;
  T.forEach((p,i)=>ln(S,q(p),q(m.F[i]),A(C.gr,.8),1.1,0,1));pt(S,q(H),s===2?C.gr:C.acc,s===2?'(H)':s<5?'(V)≡(H)':'',2.6);
  /* triedre girat amb la base: es projecta sobre el nou pla, on l'arc capaç dona V i VH es veu en VM */
  if(s===3){const f=p=>m.R1(p),P=T.concat([V]).map(f),F=auxPl3(S,m.LR,P,{g:Math.min(8,3.6/Math.sqrt(1-Math.min(.99,dot(m.LR.n,[-.53,-.74,.41])**2))),tc:1,pr:false,L:P.concat([f(H)])}),n=SB(m.LR.id),G=p=>F(f(p));pg(S,m.TR,A(C.f2||C.acc,.3),C.ink,1.5,0);[M,Cx].forEach(p=>ln(S,f(V),f(p),C.ink,1.8,0,1));ln(S,f(M),f(Cx),A(C.gr,.9),1.3,0,1);sVH(S,f(H),f(V),1,1);gln(S,f(H),q(H),.9);
    ln(S,G(M),G(Cx),C.ink,2.4,0,1);[M,Cx].forEach(p=>ln(S,G(V),G(p),C.ink,1.8,0,1));arcC(S,m,G,C.gr,1.8);sVH(S,G(H),G(V),1,1);[[M,'(A)'+n+'≡(B)'+n],[Cx,'(C)'+n]].forEach(([p,t])=>pt(S,G(p),C.ink,t,2.8));pt(S,G(H),C.acc,'(H)'+n,2.8);pt(S,G(V),C.acc,'(V)'+n,3.2);return}
  /* desfer el gir: la base i VH tornen al seu lloc */
  if(s===3.5){const k=KK(v,3.5),f=p=>m.R1(p,1-k),F=m.bs==='o'?auxPl3(S,m.EV,T.concat(m.TR,[V,m.R1(V)]),{pr:false}):v.pr?fV:null,VR=m.R1(V),HR=m.R1(H),ts=T.map(p=>dot(sub(p,g.o),g.k));
    ln(S,add(g.o,mul(g.k,Math.min(...ts)-.8)),add(g.o,mul(g.k,Math.max(...ts)+.8)),C.gr,2,1);tx(S,add(g.o,mul(g.k,Math.max(...ts)+.8)),'e (eix de gir)',C.gr,[6,0]);pg(S,m.TR,A(C.acc,.08),A(C.acc,.5),1.2,1);frm3(S,[VR,V]);if(k<1)pg(S,T.map(f),A(C.acc,.22),C.acc,1.8,2);
    sVH(S,HR,VR,.45,1);gln(S,VR,q(H),.8);if(k>0){[HR,VR].forEach(p=>{arc3(S,[p],g.o,g.k,-g.a*k,.9);if(F)arc3(S,[p],g.o,g.k,-g.a*k,.7,F)});sVH(S,f(H),f(V),1,1)}
    if(F){const n=SB(m.EV.id);ln(S,F(T.reduce((a,b)=>dot(b,m.sl)>dot(a,m.sl)?b:a)),F(g.o),C.ink,1.8,0,1);sVH(S,F(HR),F(VR),.45,1);if(k>0)sVH(S,F(f(H)),F(f(V)),1,1);if(k===1){pt(S,F(H),C.acc,'H'+n,2.6);pt(S,F(V),C.acc,'V'+n,2.8)}}
    pt(S,HR,A(C.acc,.6),'(H)',2.6);pt(S,VR,A(C.acc,.6),'(V)',2.6);if(k===1){pt(S,H,C.acc,'H',3.2);pt(S,V,C.acc,'V',4)}return}
  if(s===5&&KK(v,5)===1)pg(S,[T[0],T[1],m.rt(V)].map(q),A(C.acc,.1),A(C.acc,.7),1.2,1),pg(S,[V,m.P[0],m.Q,m.P[1]].map(p=>q(m.rt(p))),A(C.acc,.4),C.acc,1.8,1)}
const L_TRI=(()=>{const L=L2({id:'tri',bk:3,t:'Triedre trirectangle',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.62,.42],anim:'k',
 cap:'Un triedre trirectangle és el que formen tres rectes concurrents en un vèrtex V i perpendiculars entre elles, com les tres arestes que es troben en un vèrtex d’un cub. Quan un pla el secciona, hi apareix un triangle ABC, i la projecció de V sobre aquest pla és l’ortocentre del triangle. Amb aquesta propietat, els canvis de pla, el gir i l’abatiment de la base i l’arc capaç de 90° es resolen dos exercicis: trobar la projecció vertical de tres rectes perpendiculars a partir de la projecció horitzontal, i trobar el vèrtex a partir d’una base triangular horitzontal, de cantell o obliqua. Al final hi encaixem un cub. Les mides són en centímetres.',
 steps:trT,leg:LEG,
 c:[STP(...TRST.r),sg('ty','Exercici',[['r','Tres rectes a 90°: trobar la projecció vertical'],['b','Base triangular: trobar el vèrtex']],'r'),
  {...sg('bs','Posició de la base',[['h','Horitzontal'],['c','De cantell'],['o','Obliqua']],'o'),sh:v=>v.ty==='b'},
  {...sl('al','Angle entre a i c a la projecció horitzontal',100,130,5,115,'°'),sh:v=>v.ty==='r'},{...sl('be','Angle entre b i c a la projecció horitzontal',100,130,5,125,'°'),sh:v=>v.ty==='r'},{...sl('gr','Gir de les tres rectes a la projecció horitzontal',0,355,5,260,'°'),sh:v=>v.ty==='r'},
  {...sl('la','Costat AB',9,11,.5,10,'cm'),sh:v=>v.ty==='b'},{...sl('lb','Costat BC',9,11,.5,9,'cm'),sh:v=>v.ty==='b'},{...sl('lc','Costat CA',9,11,.5,10.5,'cm'),sh:v=>v.ty==='b'},{...sl('rt','Gir de la base en el seu pla',0,355,5,290,'°'),sh:v=>v.ty==='b'},
  {...sl('th','Direcció de les horitzontals (projecció horitzontal)',-45,45,5,-35,'°'),sh:v=>v.ty==='b'&&v.bs==='o'},{...sl('ph','Pendent de la base',15,50,5,30,'°'),sh:v=>v.ty==='b'&&v.bs!=='h'},
  sl('x','Aresta del cub (x)',1,2,.25,2,'cm'),{...sl('k','Gir (model i dibuix)',0,100,5,100,'%'),sh:v=>trGi(v)?[1,4,6].includes(v.st):v.st===5},PRP],au:v=>[['k',trGi(v)?[1,4,6]:[5]]],
 mk:TRM,
 d3(S,m,v0){const v=trV(v0),s=v.st,{T,A:Ax,B:Bx,C:Cx,V,H,M,r}=m,N='ABC',sO=r?1:2,sW=r?2:3,sV=trGi(v)?4:3,sP=4,kk=KK(v,5),vm0=m.bs==='h';
   const ab=['a','b','c'];if(r&&s===0){T.forEach((p,i)=>{ln(S,V,p,C.ink,2.4);tx(S,lerp(V,p,.55),ab[i],C.ink,[8,-6]);ln(S,fH(V),m.X[i],C.hz,2,0,1);tx(S,m.X[i],ab[i]+'₁',C.hz,[5,8])});pt(S,V,C.ink,'V',4);pt(S,Ax,C.ink,'A',3.4);pt(S,fH(V),C.hz,'V₁',3);gln(S,V,fH(V),.8);return}
   if(s<6)pg(S,T,A(C.f2||C.acc,.4),C.ink,1.8,0);else T.forEach((p,i)=>line3(S,p,T[(i+1)%3],m.cub.F,A(C.ink,.75),1.4));
   T.forEach((p,i)=>pt(S,p,C.ink,N[i],3.4));
   /* arestes del triedre: al primer exercici ja hi són; al segon apareixen quan es troba V */
   if(s>=sV||r)T.forEach((p,i)=>{if(s>=6)line3(S,V,p,m.cub.F,C.ink,2.2);else ln(S,V,p,s>=sV?C.ink:A(C.ink,.45),s>=sV?2.4:1.4,s>=sV?0:1);if(s<6)tx(S,lerp(V,p,.5),ab[i],C.ink,[7,-6])});
   if(s>=sV||r)pt(S,V,s>=sV?C.acc:C.ink,'V',4.2);
   if(!vm0&&s>=1)trG3(S,m,v);
   if(m.bs!=='h'&&v.pr&&s<6){pg(S,T.map(fH),A(C.hz,.1),A(C.hz,.6),1.2,1);pg(S,T.map(fV),A(C.vt,.1),A(C.vt,.6),1.2,1)}
   if(m.bs==='h'&&!r&&s===1)tx(S,cen(T),'VM',C.acc,[0,0],'center');
   if(s>=sO&&s<=Math.max(sV,r?0:4)&&s!==3.5){T.forEach((p,i)=>ln(S,p,m.F[i],C.gr,1.5,s===sO?0:1));pt(S,H,s>=sV&&!r?C.acc:C.gr,r?'V₁':'H',3.4);if(s>=sV){if(r)gln(S,V,H,1);else sVH(S,H,V,1,1)}}
   if(!vm0&&s===5&&kk>0)arc3(S,[V],M,m.ax,m.ga*kk,.9);
   if(vm0&&s>=sW&&s<=5){const P=s>=sV?[Ax,Bx,Cx,V]:T,F=auxPl3(S,m.La,s===5?P.concat([m.Rv]):P,{tc:1,pr:false,L:s<5?P:[]});ln(S,F(M),F(Cx),C.ink,2.4,0,1);[[M,'A≡B'],[Cx,'C']].concat(s>=sV?[[V,'V']]:[]).forEach(([p,t])=>pt(S,F(p),t==='V'?C.acc:C.ink,t.split('≡').map(x=>x+SB(m.La.id)).join('≡'),2.8));
     if(s>=sV){ln(S,F(V),F(M),C.acc,2,0,1);ln(S,F(V),F(Cx),C.acc,2,0,1);if(s===sV){arcC(S,m,F,C.gr,1.8);if(r)gln(S,F(V),F(H),1);else{sVH(S,F(H),F(V),1,1);pt(S,F(H),C.acc,'H'+SB(m.La.id),2.8)}}}
     if(s===sV){arcC(S,m,p=>p,C.gr,1.8);pg(S,[M,V,Cx],A(C.acc,.16),A(C.acc,.8),1.4,2);ang3(S,V,sub(M,V),sub(Cx,V),1,C.acc,'90°')}
     if(s===5&&kk>0){arc3(S,[V],M,m.ax,m.ga*kk,.9);arc3(S,[V],M,m.ax,m.ga*kk,.7,F);ln(S,F(M),F(m.rt(V,kk)),C.acc,1.6,1,1)}}
   if(s===sP&&v.pr){[[fH,C.hz,'₁'],[fV,C.vt,'₂']].forEach(([f,c,q])=>{T.forEach((p,i)=>ln(S,f(V),f(p),c,2,0,1));if(!r){sVH(S,f(H),f(V),1,1);if(q==='₂'||!vm0)pt(S,f(H),C.acc,'H'+q,2.8);gln(S,H,f(H),.6)}pt(S,f(V),r?c:C.acc,'V'+q+(!r&&vm0&&q==='₁'?'≡H₁':''),3);gln(S,V,f(V),.9)});if(m.bs==='h')pg(S,T.map(fV),A(C.vt,.1),A(C.vt,.6),1.2,1)}
   if(s===5){const q=p=>m.rt(p,kk),K=[Ax,Bx,q(V)];pg(S,K,A(C.acc,.14),C.acc,1.6,2);pg(S,[V,m.P[0],m.Q,m.P[1]].map(q),A(C.acc,.45),C.acc,2.2,2);if(kk>0)pt(S,q(V),C.acc,vm0?'(V)':'[V]',3.4);ln(S,V,m.P[2],C.acc,4);tx(S,lerp(V,m.P[2],.5),'x',C.acc,[8,-8]);ln(S,Ax,Bx,C.gr,2.2);tx(S,lerp(Ax,Bx,.2),'AB (eix de gir)',C.gr,[8,12])}
   if(s>=6){sol3(S,m.cub,{pr:false});if(v.pr){[[fH,C.hz],[fV,C.vt]].forEach(([f,c])=>{T.forEach((p,i)=>{ln(S,f(V),f(p),A(c,.55),1.2,0,1);ln(S,f(p),f(T[(i+1)%3]),A(c,.55),1.2,0,1)})});shp3(S,m.cub,'H');shp3(S,m.cub,'V')}}},
 d2(S,m,v0){const v=trV(v0),s=v.st,{T,A:Ax,B:Bx,C:Cx,V,H,M,r,Lm,La,bs}=m,N='ABC',ink=C.ink,sO=r?1:2,sW=r?2:3,sV=3,sP=4,kk=KK(v,5),fd=k=>s>k?.4:1,vm0=bs==='h',id=W=>SB(W.id),tri=(W,c,w,f)=>{const P=T.map(p=>VP(W,p));if(f)pg(S,P,A(c,f),null);P.forEach((p,i)=>ln(S,p,P[(i+1)%3],c,w))};
   /* dades */
   const V1=VP(VH,V),V2=VP(VV,V),xs=T.concat(m.X||[]).map(p=>p[0]);
   if(r){const y=VP(VV,Ax)[1];ln(S,[Math.min(...xs)-.6,y],[Math.max(...xs)+.6,y],A(C.mute,.95),1.2,'dd');tx(S,[Math.max(...xs)+.6,y],'PH',C.mute,[6,0]);
     T.forEach((p,i)=>{const q=VP(VH,m.X[i]);if(s<6){ln(S,V1,q,C.hz,2);tx(S,q,'abc'[i]+'₁',C.hz,[(q[0]>V1[0]?6:-20),q[1]>V1[1]?-9:10])}});pt(S,V1,s>=sP?C.acc:ink,'V₁',3.4);
     lab12(S,Ax,'A',ink,3.2);if(s<sP)gln(S,V1,[V1[0],V2[1]+.8],.5);if(s>=1)[Bx,Cx].forEach((p,i)=>pt(S,VP(VH,p),ink,'BC'[i]+'₁',3.2))}
   else{if(s<sP)[VH,VV].forEach(W=>tri(W,vcol(W),1.8,.08));T.forEach((p,i)=>lab12(S,p,N[i],ink,3,s<2||s>=sP))}
   if(vm0&&!r&&s===1)tx(S,VP(VH,cen(T)),'VM',C.acc,[0,0],'center');
   /* base de cantell o obliqua: gir i abatiment */
   if(!vm0&&s>=1)trG2(S,m,v);
   /* triangle de base (perpendiculars) o altures: l'ortocentre */
   if(s>=sO){const al=fd(sO);if(r){tri(Lm,s===1?C.gr:A(ink,s<6?.9:.5),s===1?2.2:1.6,s<6?.05:0)}
     T.forEach((p,i)=>{const f=VP(Lm,m.F[i]),q=VP(Lm,p);ln(S,r?VP(Lm,H):q,f,A(C.gr,al),1.2,r?1:0);if(s<=sW)rtM(S,f,sub2(q,f),sub2(VP(Lm,T[(i+1)%3]),f),.42,A(C.gr,al))});
     if(!r)pt(S,VP(Lm,H),s>=sW?C.acc:C.gr,vm0?(s>=sW?'V₁≡H₁':'H₁'):s>=sW?'(V)≡(H)':'(H)',3.4)}
   /* vista en la direcció AB i arc capaç */
   if(s>=sW){const pn=n=>(vm0?n:'('+n+')')+id(La),al=fd(sW),a=VP(La,M),c=VP(La,Cx);T.concat([H]).forEach(p=>gln(S,VP(Lm,p),VP(La,p),.75*al));const e=nrm2(sub2(c,a)),h=VP(La,H),vv=VP(La,V),up=nrm2(sub2(vv,h));ln(S,add2(a,mul2(e,-.5)),add2(c,mul2(e,.5)),ink,2.4);
     pt(S,a,ink,'',3.2);pt(S,c,ink,'',3.2);lbO(S,a,pn('A')+'≡'+pn('B'),ink,add2(mul2(e,-1),mul2(up,vm0?.25:-.9)));lbO(S,c,pn('C'),ink,add2(e,mul2(up,-.5)));if(s<sV)gln(S,h,add2(h,mul2(up,m.h*1.25)),.9);if(s===sW&&r)tx(S,lerp(a,c,.42),'PH de cantell',ink,[-up[0]*12,up[1]*16+2],Math.abs(up[0])<.4?'center':up[0]>0?'right':'left');if(s===(vm0?sV:3)){const d=nrm2(add2(mul2(e,1.1),up));lbO(S,add2(VP(La,m.ac),mul2(d,m.ar)),'arc capaç de 90°',C.gr,d,11)}
     if(s>=sV){const o=VP(La,m.ac),t0=ang2(o,c),t1=ang2(o,a);let d=t1-t0;const mid=t0+Math.PI/2,sg=Math.cos(mid)*up[0]+Math.sin(mid)*up[1]>0?1:-1;arc2(S,o,m.ar,t0,t0+sg*Math.PI,A(C.gr,s===sV?1:.45),1.5,0);gln(S,h,vv,.9);
       ln(S,vv,a,s>=6?A(ink,.6):ink,2);ln(S,vv,c,s>=6?A(ink,.6):ink,2);if(s<=5)rtM(S,vv,sub2(a,vv),sub2(c,vv),.45,C.acc);pt(S,vv,C.acc,'',3.8);lbO(S,vv,pn('V'),C.acc,add2(up,mul2(e,-.45)));if(!r){sVH(S,h,vv,s<=4?1:.45);if(s<=4){rtM(S,h,sub2(vv,h),e,.42,C.gr);pt(S,h,C.acc,'',3);lbO(S,h,pn('H'),C.acc,mul2(up,-1),15)}}
       if(s===sV)gpt(S,o,1,'',2.4)}}
   /* el vèrtex torna a les projeccions */
   if(s>=sP){const al=fd(sP),d=(W,q,p)=>ln(S,VP(W,q),VP(W,p),A(C.gr,.55*al),3.4);if(r){d(La,H,V);d(VV,H,V)}if(vm0)gln(S,V1,V2,.8);
     if(!r&&!vm0)pt(S,V1,C.acc,'V₁',3.8);pt(S,V2,C.acc,'V₂',3.8);
     if(s<6){[VH,VV].forEach(W=>solV(S,m.tet,W,{a:s===sP?1:.6}));if(r)T.forEach((p,i)=>{ln(S,V2,VP(VV,p),C.vt,2.2);if(s===sP)tx(S,VP(VV,lerp(V,p,.6)),'abc'[i]+'₂',C.vt,[7,-7])})}
     /* el segment VH, ja a la projecció horitzontal i a la vertical */
     if(!r)[VH,VV].forEach(W=>{if(vm0&&W===VH)return;sVH(S,VP(W,H),VP(W,V),s===4?1:.4);if(s===4){pt(S,VP(W,H),C.acc,'',2.8);lbO(S,VP(W,H),'H'+id(W),C.acc,sub2(VP(W,H),VP(W,V)))}});
     if(r)[Bx,Cx].forEach((p,i)=>{gln(S,VP(VH,p),VP(VV,p),.6);pt(S,VP(VV,p),ink,'BC'[i]+'₂',3.2)})}
   /* aresta x en VM: a VC directament i a VA, VB amb la cara girada */
   if(s>=5){const al=fd(5),q=p=>m.rt(p,s===5?kk:1),c=mul2(add2(VP(Lm,Ax),VP(Lm,Bx)),.5),rd=d2(VP(Lm,Ax),c),t0=ang2(c,VP(Lm,Bx)),R1=VP(Lm,m.Rv),sg=Math.sin(ang2(c,R1)-t0)>0?1:-1,vr=VP(Lm,q(V)),ar=VP(La,V);
     arcR(S,La,V,M,m.ax,m.ga*(s===5?kk:1),al);gln(S,VP(La,q(V)),vr,.9*al);gln(S,VP(Lm,H),vr,.8*al,1);if(s===5&&kk>.98)arc2(S,c,rd,t0,t0+sg*Math.PI,C.gr,1.5,0);
     if(s===5||kk===1){[Ax,Bx].forEach(p=>ln(S,vr,VP(Lm,p),A(C.acc,al),1.8));const K=[V,m.P[0],m.Q,m.P[1]].map(p=>VP(Lm,q(p)));pg(S,K,A(C.acc,.25*al),null);K.forEach((p,i)=>ln(S,p,K[(i+1)%4],A(C.acc,al),2.4));pt(S,vr,A(C.acc,al),'',3.4);lbO(S,vr,vm0?'(V)':'[V]',A(C.acc,al),sub2(vr,K[2]),15);if(s===5&&kk>.98){rtM(S,vr,sub2(K[1],vr),sub2(K[3],vr),.42,C.acc);const kc=mul2(add2(K[0],K[2]),.5);[1,3].forEach(i=>{const p=mul2(add2(K[0],K[i]),.5),o=nrm2(sub2(p,kc));tx(S,p,'x',C.acc,[o[0]*13,-o[1]*13],'center')})}}
     const p3=VP(La,m.P[2]);ln(S,ar,p3,C.acc,4);pt(S,p3,C.acc,'',3);{const o=nrm2(sub2(ar,VP(La,M)));if(s===5)tx(S,lerp(ar,p3,.62),'x',C.acc,[o[0]*13,-o[1]*13],'center')}
     if(s===5){const a=VP(La,M),h=VP(La,H),E=nrm2(sub2(VP(La,Cx),a)),U=nrm2(sub2(ar,h));if(vm0){const d=nrm2(add2(mul2(E,-1),mul2(U,.25))),c=Math.abs(d[0])<.4;tx(S,a,'eix de gir',C.gr,[d[0]*13,c?-d[1]*33:15-d[1]*16],c?'center':d[0]>0?'left':'right')}else lbO(S,a,'eix de gir',C.gr,add2(mul2(E,.8),mul2(U,-1)),17)}}
   if(s>=6){[m.P[0],m.P[1],m.Q].forEach(p=>{const g=m.rt(p);arcR(S,La,p,M,m.ax,m.ga,vm0?.7:.45);gln(S,VP(La,g),VP(Lm,g),.45);gln(S,VP(Lm,g),VP(Lm,p),.6,1)});solV(S,m.cub,La,{a:.55});
     [VH,VV].forEach(W=>{solV(S,m.cub,W);T.forEach((p,i)=>{lineV(S,V,p,m.cub.F,W,vcol(W),2);lineV(S,p,T[(i+1)%3],m.cub.F,W,A(ink,.8),1.4)})})}},
 out:(v,m)=>[['VA · VB · VC (VM)',m.E.map(f2).join(' · ')+' cm'],['Altura de V sobre la base',f2(m.h)+' cm'],['Aresta del cub',f2(m.x)+' cm'],['Cub més gran que hi cap','aresta '+f2(m.mx)+' cm']]});
 /* els noms dels passos canvien amb el tipus d'exercici */
 L.on=(v,k)=>{if(k!=='ty'&&k!=='bs')return;if(k==='bs'){if(v.bs==='c'&&v.rt===290)v.rt=55;else if(v.bs!=='c'&&v.rt===55)v.rt=290}const n=L.c[0].o.length;L.sty(v);const d=L.c[0].o.length-n;if(k==='ty')v.st=0;else if(d>0&&v.st>=4)v.st++;else if(d<0&&v.st>4)v.st--;if(typeof cur!=='undefined'&&cur===L)buildCtl()};
 L.nst=v=>trN(v).length;
 L.sty=v=>{L.c[0].o=trN(v).map((t,i)=>[i,PN((i+1)+'. '+t)])};const a0=L.a;L.a=(v,S)=>{L.sty(v);const e=a0(v,S);return[e[0],e[1]*1.13]};return L})();



/* ---------- cercles dins del pas a pas: quadrats, abatiment, desfer-lo i el·lipses ----------
   Cada grup reuneix els arcs concèntrics d'un mateix pla i s'abat un sol cop. tw: grups iguals en un altre lloc, que en copien les mides.
   Etapes del motor: 4,1 quadrats · 4,2 i 4,3 abatiment i desfer del grup 1 · 4,4 i 4,5 del grup 2 · 4,9 el·lipses */
const gcG=B=>B.gr||(B.gr=(()=>{const R=[],U=[],mr=c=>Math.max(...c.A.map(a=>a.r));B.arcs.forEach(a=>{const o=ARS[a.ax].map(i=>a.C[0][i]);let c=R.find(r=>r.ax===a.ax&&d2(r.o,o)<1e-6);if(!c)R.push(c={ax:a.ax,o,A:[],tw:[]});c.A.push(a)});
  R.forEach(c=>{const u=U.find(u=>u.ax===c.ax&&Math.abs(mr(u)-mr(c))<1e-6);if(u)u.tw.push(c);else U.push(c)});return U})());
const gcL=B=>[0,1,2,3,4,4.1].concat(gcG(B).flatMap((_,i)=>[4.2+.2*i,4.3+.2*i]),[4.9,5,6]),stC=(B,s)=>B.arcs?gcL(B)[s]:s;
const gcQ=s=>{const k=Math.round((s-4)*10);return k===1?{q:1}:k===9?{e:1}:k>1&&k<9?{g:(k-2)>>1,d:(k-2)%2}:{}};
/* passos on hi ha moviment: les altures i cada abatiment */
const gcA=B=>B.arcs?[4,...gcG(B).map((_,i)=>6+2*i)]:[4];
/* un arc de cada radi, a la cara que es veu */
const gcI=(g,T)=>{const M=new Map();g.A.forEach(a=>{const k=Math.round(a.r*1e4),o=M.get(k);if(!o||o.Q.length<a.Q.length)M.set(k,a)});const Sh=[...M.values()].sort((a,b)=>b.r-a.r),l=Sh[0].C.map(c=>c[g.ax]),L=g.ax===2||(g.ax===0&&T.sd==='D')?Math.max(...l):Math.min(...l);return{L,I:Sh.map(a=>{const c=a.C[0].slice();c[g.ax]=L;return[a,c]})}};
const gcP=(a,c)=>({ct:dedup(a.Q.flatMap(q=>q.map(u=>add(c,mul(u,a.r))))),dg:a.Q.map(([u,v])=>add(c,mul(add(u,v),a.r*Math.SQRT1_2)))});
/* model de l'abatiment d'un grup: es tria el costat sense reducció que deixa el cercle abatut més enfora del dibuix */
const gcM=(B,T,i)=>{const K=B.gm||(B.gm={}),ky=T.ky+i;return K[ky]||(K[ky]=(()=>{const g=gcG(B)[i],{L,I}=gcI(g,T),[U,V]=I[0][0].Q[0],c=I[0][1],f=AXM(T,B),X=I.flatMap(([a,o])=>a.Q.flatMap(([u,v])=>[o,add(o,mul(u,a.r)),add(o,mul(v,a.r)),add(o,mul(add(u,v),a.r))])).map(p=>[dot(sub(p,c),U),dot(sub(p,c),V)]),b=bb2(X),W=(x,y)=>add(c,add(mul(U,x),mul(V,y))),R4=[W(b[0],b[2]),W(b[1],b[2]),W(b[1],b[3]),W(b[0],b[3])],cx=crn(B),bx=cx.map(f),b0=bb2(bx),FB=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].map(q=>q.map(j=>bx[j])),mid=f(W((b[0]+b[1])/2,(b[2]+b[3])/2));let bs=null;
  [[R4[0],U,V,b[1]-b[0]],[R4[3],U,mul(V,-1),b[1]-b[0]],[R4[0],V,U,b[3]-b[2]],[R4[1],V,mul(U,-1),b[3]-b[2]]].forEach(([p0,a,iv,l])=>{const e=sub2(f(add(p0,a)),f(p0)),k=Math.hypot(...e);let n=[-e[1]/k,e[0]/k];const w=sub2(mid,f(p0));if(n[0]*w[0]+n[1]*w[1]>0)n=mul2(n,-1);
    const ds=p=>dot(sub(p,p0),iv),ft=p=>sub(p,mul(iv,ds(p))),Z=F=>{const kk=d2(F(p0),F(add(p0,a)));return p=>add2(F(ft(p)),mul2(n,ds(p)*kk))},z=Z(f),q=R4.map(z),bb=bb2(bx.concat(q));let ins=0;for(let x=1;x<6;x++)for(let y=1;y<6;y++){const p=z(W(b[0]+(b[1]-b[0])*x/6,b[2]+(b[3]-b[2])*y/6));if(FB.some(P=>pip(P,p[0],p[1])))ins++}
    const sc0=(k<.99?100:0)+ins*.4+3*(bb[1]-bb[0])*(bb[3]-bb[2])/((b0[1]-b0[0])*(b0[3]-b0[2]));if(!bs||sc0<bs.sc-1e-6)bs={sc:sc0,p0,p1:add(p0,mul(a,l)),a,iv,n,ds,ft,Z}});
  const nu=nrm(sub(T.d,mul(bs.a,dot(T.d,bs.a)))),cr=cross(bs.a,nu),wd=dot(cr,bs.iv)>0?mul(cr,-1):cr,an=Math.atan2(dot(cross(bs.iv,wd),bs.a),dot(bs.iv,wd));
  return{...bs,g,L,I,R4,vm:(T.id==='cav'&&g.ax===1)||(T.id==='mil'&&g.ax===2),tw:g.tw.map(t=>gcI(t,T)),rot:t=>p=>rotAx(p,bs.p0,bs.a,an*t)}})())};
/* punts abatuts, per reservar-los lloc al full */
const gcX=(B,T,f)=>B.arcs?gcG(B).flatMap((_,i)=>{const m=gcM(B,T,i);return m.R4.map(m.Z(f))}):[];
const gcF=(S,B,T)=>{if(B.arcs)gcG(B).forEach((_,i)=>{const m=gcM(B,T,i);frm3(S,m.R4.map(m.rot(1)))})};
/* quadrat d'un cercle, o la part que toca a l'arc, amb els eixos pel centre */
function gcS(S,a,c,M,col,w=1.6,al=1){const N=new Map(),P=(...L)=>M(L.reduce((p,u)=>add(p,mul(u,a.r)),c));a.Q.forEach(([u,v])=>{ln(S,P(u),P(u,v),A(col,al),w);ln(S,P(u,v),P(v),A(col,al),w);[u,v].forEach(d=>{const k=kp(d),o=N.get(k)||{d,n:0};o.n++;N.set(k,o)})});N.forEach(o=>ln(S,M(c),P(o.d),A(col,o.n<2?al:.8*al),o.n<2?w:1,o.n<2?0:'dd'))}
const gcE=(S,a,c,M,col,w)=>a.Q.forEach(([u,v])=>elp(S,M,c,mul(u,a.r),mul(v,a.r),col,w,0,0,.25));
const gcN=(S,a,c,M,w,al=1)=>a.Q.forEach(([u,v])=>ln(S,M(c),M(add(c,mul(add(u,v),a.r))),A(C.hz,al),w));
/* construcció, igual a l'espai i al full. M porta els punts de l'espai al dibuix; Y(m, t), els abatuts */
function gcD(S,B,T,s,t,M,Y,flat){const G=gcG(B),q=gcQ(s),dots=(L,c,r=3.6)=>L.forEach(p=>pt(S,p,c,'',r)),all=m=>m.I.concat(m.tw.flatMap(t=>t.I));
  if(q.q)G.forEach((_,i)=>all(gcM(B,T,i)).forEach(([a,c])=>{gcS(S,a,c,M,C.gr,2);dots(gcP(a,c).ct.map(M),C.acc)}));
  if(q.g!=null){for(let i=0;i<q.g;i++)all(gcM(B,T,i)).forEach(([a,c])=>{gcS(S,a,c,M,C.gr,1.1,.6);const p=gcP(a,c);dots(p.ct.concat(p.dg).map(M),C.acc,2.8)});
    const m=gcM(B,T,q.g),y=Y(m,q.d?1:t),on=q.d||t>.98;m.I.forEach(([a,c],j)=>{const p=gcP(a,c);gcS(S,a,c,M,C.gr,2);if(!j)a.Q.forEach(([u,v])=>pg(S,[c,add(c,mul(u,a.r)),add(c,mul(add(u,v),a.r)),add(c,mul(v,a.r))].map(y),A(C.vt,.08),null,1,2));
      gcS(S,a,c,y,C.vt,1.6);gcE(S,a,c,y,C.vt,2.1);if(on){gcN(S,a,c,y,1.4);dots(p.dg.map(y),C.hz,3.2)}
      if(q.d){gcN(S,a,c,M,1.4);p.dg.forEach(d=>{const h=M(m.ft(d));gln(S,y(d),h);gln(S,h,M(d));pt(S,h,C.gr,'',2.6)});dots(p.dg.map(M),C.acc)}dots(p.ct.map(M),C.acc)});
    ln(S,M(m.p0),M(m.p1),C.vt,3);if(q.d)m.tw.forEach(w=>w.I.forEach(([a,c])=>{gcS(S,a,c,M,C.gr,1.6);gcN(S,a,c,M,1.2);const p=gcP(a,c);dots(p.ct.concat(p.dg).map(M),C.acc)}));
    if(flat){if(on){const z=bb2(m.R4.map(y)),dn=m.n[1]<-.1,e=[(z[0]+z[1])/2,dn?z[2]:z[3]];tx(S,e,m.I.length>1?'Cercles abatuts':{4:'Cercle abatut',2:'Semicercle abatut',1:'Quart de cercle abatut'}[m.I[0][0].Q.length],C.vt,[0,dn?13:-12],'center')}}
    else if(!q.d)m.R4.forEach(p=>{if(m.ds(p)<1e-6)return;let a=p;for(let j=1;j<=12;j++){const b=m.rot(t*j/12)(p);gln(S,a,b);a=b}})}
  if(q.e)G.forEach((g,i)=>{const m=gcM(B,T,i);[[g,m.L,m.I],...g.tw.map((w,j)=>[w,m.tw[j].L,m.tw[j].I])].forEach(([h,L,I])=>{I.forEach(([a,c])=>{gcS(S,a,c,M,C.gr,1.1,.8);gcN(S,a,c,M,1,.7);gcE(S,a,c,M,C.acc,3);const p=gcP(a,c);dots(p.ct.concat(p.dg).map(M),C.acc)});
    h.A.forEach(a=>a.C.forEach(c=>{if(Math.abs(c[h.ax]-L)<1e-6&&I.some(x=>x[0]===a))return;gcE(S,a,c,M,C.acc,2.4);const p=gcP(a,c);p.ct.concat(p.dg).forEach(d=>{const o=d.slice();o[h.ax]=L;ln(S,M(o),M(d),A(C.gr,.95),1.2,'dot');pt(S,M(d),C.acc,'',2.8)})}))})})}
const gcY2=f=>(m,t)=>{const z=m.Z(f);return t>.999?z:p=>{const a=f(p),b=z(p);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}};
/* la mateixa construcció, a la vista on cada cercle es veu rodó */
function vArc(S,B,T,s,vs){const q=gcQ(s);if(q.q==null&&q.g==null&&!q.e)return;gcG(B).forEach((g,i)=>{if(q.g!=null&&i>q.g)return;const k=g.ax===2?'P':g.ax===1?'A':T.sd;if(!vs.includes(k))return;const m=gcM(B,T,i),M=VMP[k](B),dg=q.e||q.g!=null;m.I.concat(m.tw.flatMap(t=>t.I)).forEach(([a,c])=>{gcS(S,a,c,M,C.gr,1.4);if(dg)gcN(S,a,c,M,1.1);const p=gcP(a,c);p.ct.concat(dg?p.dg:[]).forEach(d=>pt(S,M(d),C.acc,'',2.7))})})}
/* noms i textos dels passos */
const gcW=B=>{const G=gcG(B);return G.map(g=>G.length<2?['Abatiment','Desfer l’abatiment']:g.ax===2?['Abatiment del cercle horitzontal','Desfer l’abatiment del cercle horitzontal']:g.ax===1?['Abatiment del cercle frontal','Desfer l’abatiment del cercle frontal']:['Abatiment del cercle de perfil','Desfer l’abatiment del cercle de perfil'])};
const gcNm=B=>NMS.slice(0,5).concat('Els quadrats',gcW(B).flat(),'Les el·lipses',NMS.slice(5));
function gcTx(B,T,E){const G=gcG(B),N=gcW(B),xs=a=>'XYZ'[a.findIndex(x=>Math.abs(x)>.5)],vm=G.map((_,i)=>gcM(B,T,i)).filter(m=>m.vm)[0];
  return['Els quadrats: dibuixa el quadrat circumscrit a cada cercle, amb les mides que prens a la vista on el cercle es veu rodó. Si és un arc, dibuixa només la part del quadrat que li correspon. El cercle és tangent als costats en els punts mitjans, i aquests punts ja són de la corba.'].concat(G.flatMap((g,i)=>{const m=gcM(B,T,i),n=m.I.length>1?0:m.I[0][0].Q.length,R=m.I.map(([a])=>f2(a.r*E)+' cm');
    return[N[i][0]+': '+{0:'gira els quadrats, tots alhora, al voltant d’un costat paral·lel a ',1:'gira el quadrat del quart de cercle al voltant d’un costat paral·lel a ',2:'gira el mig quadrat al voltant d’un costat paral·lel a ',4:'gira el quadrat al voltant d’un costat paral·lel a '}[n]+xs(m.a)+{0:', que no té reducció, fins a veure’ls de front. Traça-hi les circumferències amb el compàs i les diagonals des del centre: on les intersequen hi ha els punts que falten.',1:', que no té reducció, fins a veure’l de front. Traça-hi l’arc amb el compàs i la diagonal que surt del centre: l’interseca en un punt més.',2:', que no té reducció, fins a veure’l de front. Traça-hi la semicircumferència amb el compàs i les dues diagonals que surten del centre: la intersequen en dos punts més.',4:', que no té reducció, fins a veure’l de front. Traça-hi la circumferència amb el compàs i les dues diagonals: la intersequen en quatre punts més.'}[n]
        +(E===2?(R.length>1?' A escala doble, els radis abatuts fan '+R.join(' i ')+'.':' A escala doble, el radi abatut fa '+R[0]+'.'):'')+(m.vm?' En aquesta terna la cara ja es veu en veritable magnitud: l’abatiment no cal, però serveix per comprovar el mètode.':''),
      N[i][1]+': '+(n===1?'des del punt de la diagonal, traça una perpendicular a la frontissa i, des d’allà, una paral·lela a ':'des de cada punt de les diagonals, traça una perpendicular a la frontissa i, des d’allà, una paral·lela a ')+xs(m.iv)+' fins a trobar la mateixa diagonal al dibuix. Aquest és el punt de la corba.'+(g.tw.length?' L’altre arc és igual: no cal tornar-lo a abatre, només portar-hi les mateixes mides.':'')]}),
    'Les el·lipses: uneix els punts de cada cercle amb una corba suau, tangent als costats als punts de contacte. Per fer la mateixa corba a l’altra cara no cal repetir la construcció: trasllada cada punt paral·lelament a l’eix del cilindre, amb el coeficient d’aquest eix, i torna a unir-los.'+(vm?(vm.g.ax===1?' En aquesta terna, els cercles frontals surten rodons i es poden traçar amb el compàs.':' En aquesta terna, els cercles horitzontals surten rodons i es poden traçar amb el compàs.'):''))}
const kNote=T=>{const r=[['X',T.k[0]],['Y',T.k[1]],['Z',T.k[2]]].filter(x=>Math.abs(x[1]-1)>1e-6);return r.length?'Les mides de l’eix '+r[0][0]+' es redueixen: es multipliquen per '+kTx(r[0][1])+'. Les dels altres dos eixos es porten senceres.':'En aquesta terna tots els coeficients són 1, així que les mides es porten senceres.'};
const stgTx=(B,T,dr,E)=>{const L=stgT0(B,T,dr,E);if(B.arcs){if(dr==='z'&&B.arcs.some(a=>a.ax===2))L[3]+=' Els cercles de la projecció horitzontal, deixa’ls per a després: primer cal abatre’ls.';L.splice(5,0,...gcTx(B,T,E))}return L};
const stgT0=(B,T,dr,E)=>{const z=dr==='z',b={z:'la projecció horitzontal',y:'la projecció vertical',x:'el perfil'}[dr],n3=B.v2?'projeccions horitzontal i vertical':'projecció horitzontal, vertical i perfil';
  return['Les vistes: '+(B.v2?'la figura ve donada per la projecció horitzontal i la vertical':'la figura ve donada per la projecció horitzontal, la vertical i el perfil')+'. Abans de dibuixar, mira quins volums hi ha i quina altura té cadascun. Una línia discontínua indica una aresta que no és visible des d’aquella vista.',
    'Eixos i punt P: dibuixa els tres eixos de la terna pel punt P, que correspon al punt p-p′'+(B.v2?'':'-p″')+' de les vistes. Totes les arestes paral·leles a X, Y o Z seran paral·leles a aquestes tres direccions.',
    'Prisma envolupant: pren les tres mides màximes de la figura, amplada, fondària i altura, porta-les sobre els eixos i tanca el prisma amb paral·leles. '+kNote(T)+(E===2?' Com que l’escala és doble, cada mida es multiplica també per 2.':'')+' La figura hi queda a dins, ajustada.',
    {z:'La base: dibuixa la projecció horitzontal sobre la cara inferior del prisma. Mesura cada punt sobre els eixos X i Y i traça paral·leles. Si una línia de la projecció horitzontal és inclinada, situa’n els dos extrems i uneix-los. En taronja, la part que és a terra.',y:'La base: dibuixa la projecció vertical sobre la cara de davant del prisma, amb les mides sobre X i Z. '+(T.id==='cav'?'A la cavallera aquesta cara és en veritable magnitud, així que la projecció vertical es copia tal com és.':'')+' En taronja, les arestes que són en aquesta cara.',x:'La base: dibuixa el perfil sobre la cara del costat, amb les mides sobre Y i Z. En taronja, les arestes que són en aquesta cara.'}[dr],
    {z:'Les altures: des de cada punt de la projecció horitzontal, aixeca una vertical i porta-hi l’altura que té a la projecció vertical. En una mateixa vertical hi pot haver més d’un vèrtex.',y:'Les fondàries: des de cada punt de la projecció vertical, traça una paral·lela a Y i porta-hi la fondària que té a la projecció horitzontal.',x:'Les amplades: des de cada punt del perfil, traça una paral·lela a X i porta-hi l’amplada que té a la projecció horitzontal.'}[dr],
    'Les arestes: uneix els vèrtexs en el mateix ordre que a les vistes. '+(B.E.some(e=>e.cv==null&&obl(e))?'Les arestes inclinades, en taronja, no segueixen cap eix: no es poden mesurar directament i es dibuixen unint-ne els dos extrems.':B.arcs?'Aquí totes les arestes rectes són paral·leles als eixos.':'Aquí totes les arestes són paral·leles als eixos.')+(B.arcs?' El contorn de les parts cilíndriques es dibuixa amb rectes paral·leles al seu eix, tangents a les dues el·lipses.':''),
    'Visibilitat: reforça les línies visibles i esborra la resta. Són visibles les cares que miren cap amunt, cap endavant i cap a '+(T.sd==='D'?'la dreta':'l’esquerra')+', si no hi ha cap altre volum al davant. A les PAU només es demanen les línies visibles.']};
LS.push(L2({id:'pas',bk:2,t:'De les vistes a l’axonometria',l1:'La figura a l’espai',l2:'Vistes i axonometria',cam:[-.8,.4],
  cap:'El mètode que funciona sempre: primer el prisma envolupant, després la base i finalment les altures. Cada mida es pren d’una vista i es porta sobre l’eix que li correspon, amb el seu coeficient.',
  steps:v=>stgTx(PCT(v.p,tOf(v)),tOf(v),'z',1),leg:LEG,
  c:[sg('p','Figura',PSG,'grada'),sg('t','Terna',TSG,'iso'),STP(...NMS),{...sl('k','Altures',0,100,2,100,'%'),sh:v=>v.st===4},{...ck('hd','Només línies visibles',1),sh:v=>v.st===6}],au:[['k',[4]]],
  mk:v=>PCT(v.p,tOf(v)),
  d3(S,B,v){stg3(S,B,tOf(v),v.st,KK(v,4),'z')},
  d2(S,B,v){const T=tOf(v),y=LAY(B,T);frm2(S,y.fr);vws(S,B,T);vAx(S,B);trn(S,T,y.c,1.3);if(v.st===4)lvl(S,B,T,'z');mrk(S,B,T);stg(S,B,T,v.st,KK(v,4),'z',y.f,{hid:!v.hd})},
  out:(v,B)=>{const T=tOf(v),L=[['Terna',T.nm],['Coeficients X, Y, Z',T.k.map(kTx).join(' · ')]];if(v.st>=2)L.push(['Prisma (X × Y × Z)',[B.a,B.b,B.h].map(f2).join(' × ')+' cm']);if(v.st>=4)L.push(['Altures',[...new Set(B.V.map(p=>p[2]))].filter(z=>z>0).sort((a,b)=>a-b).map(f2).join(' · ')+' cm']);return L}}));
/* punt p-p′-p″ a les vistes */
function mrk(S,B,T,v){const p=B.p0||[B.a,B.b,0];(v||['P','A',T.sd]).forEach(k=>{const q=VMP[k](B)(p);pt(S,q,C.acc,'',3.6);const m=VMP[k](B)([B.a/2,B.b/2,B.h/2]),dx=m[0]>q[0]?1:-1,dy=m[1]>q[1]?1:-1;tx(S,q,k==='P'?'p':k==='A'?'p′':'p″',C.acc,[9*dx,-10*dy],dx>0?'left':'right')})}

const IPS=[['grada','Grada amb rampa'],['portal','Portal'],['torre','Torre i piràmide'],['casa','Casa amb porxo']];
LS.push(L2({id:'ini',bk:2,t:'Per quina cara començo?',l1:'La figura a l’espai',l2:'Vistes i axonometria',cam:[-.8,.4],
  cap:'La base no ha de ser sempre la projecció horitzontal. Convé començar per la cara que dona més feina, i encara més si la terna la deixa en veritable magnitud: a la militar, la projecció horitzontal; a la cavallera, la projecció vertical. Després es porten les mides del tercer eix.',
  steps:v=>{const T=tOf(v),x=stgTx(PCT(v.p,T),T,v.d,1),r={mil:'z',cav:'y'}[v.t];return[x[0]+' '+(r?(r===v.d?'Has triat la cara que en aquesta terna es veu en veritable magnitud: és la més còmoda.':'En aquesta terna convindria començar per '+(r==='z'?'la projecció horitzontal':'la projecció vertical')+', que es veu en veritable magnitud.'):'En aquesta terna cap cara no és en veritable magnitud: tria la vista amb més línies inclinades.')].concat(x.slice(2))},leg:LEG,
  c:[sg('t','Terna',TSG,'cav'),sg('d','Comença per',[['z','La projecció horitzontal'],['y','La projecció vertical'],['x','El perfil']],'y'),sg('p','Figura',IPS,'portal'),STP('Les vistes','Prisma envolupant','La cara de partida','El tercer eix','Les arestes','Visibilitat'),{...sl('k','Tercer eix',0,100,2,100,'%'),sh:v=>v.st===3}],au:[['k',[3]]],
  mk:v=>PCT(v.p,tOf(v)),
  d3(S,B,v){stg3(S,B,tOf(v),v.st?v.st+1:0,KK(v,3),v.d)},
  d2(S,B,v){const T=tOf(v),y=LAY(B,T);frm2(S,y.fr);vws(S,B,T);vAx(S,B);trn(S,T,y.c,1.3);if(v.st===3)lvl(S,B,T,v.d);stg(S,B,T,v.st?v.st+1:0,KK(v,3),v.d,y.f)},
  out:v=>{const T=tOf(v);return[['Terna',T.nm],['Coeficients X, Y, Z',T.k.map(kTx).join(' · ')],['Cara en veritable magnitud',{mil:'Projecció horitzontal (XY)',cav:'Projecció vertical (XZ)'}[v.t]||'Cap cara']]}}));

/* plans inclinats. L: volums sencers; C: plans de tall, amb tres punts i els volums que tallen (si no es diu, tots); X: prolongacions d'una paret a l'altra */
const TLL={c:{n:'De cantell',C:[[[2,0,4],[5,0,1.5],[5,4,1.5]]]},o:{n:'Oblic',C:[[[1.5,0,4],[0,0,1],[0,3,4]]]},e:{n:'Oblic que interseca quatre arestes',C:[[[0,0,1.5],[5,0,2.5],[0,4,3]]]},
  h:{n:'Dos plans que es troben',C:[[[0,0,1.5],[5,0,1.5],[5,2.5,4]],[[0,0,1.5],[0,4,1.5],[2,4,4]]]},
  g:{n:'Un pla oblic que interseca dos volums',L:[[0,0,0,5,4,1.5],[0,2,1.5,5,4,4]],C:[[[0,0,.5],[2,0,1.5],[0,1,1.5]]]},
  u:{n:'Un pla oblic que interseca dues parets',L:[[0,0,0,5,4,1.5],[0,0,1.5,1.5,4,4],[3.5,0,1.5,5,4,4]],C:[[[0,0,1.4],[5,0,3.4],[0,3.25,4]]],X:[[[1.5,0,2],[3.5,0,2.8]],[[1.5,2.5,4],[3.5,1.5,4]]]},
  t:{n:'Dos plans a la torre i un al sòcol',L:[[0,0,0,5,4,1.25],[1,1,1.25,5,4,4]],C:[[[1,1,2.25],[5,1,2.25],[5,3,4],[1]],[[1,1,2.25],[1,4,2.25],[2.5,4,4],[1]],[[1.5,0,1.25],[0,0,.25],[0,1.5,1.25],[0]]]}};
const inM=k=>memo('tll'+k,()=>{const Q=TLL[k],L0=(Q.L||[[0,0,0,5,4,4]]).map(b=>BX(...b));let L=L0.slice();
  const pls=Q.C.map(([p,q,r,w])=>{const n0=nrm(cross(sub(q,p),sub(r,p))),n=mul(n0,n0[2]>0?1:-1),pl={n,d:dot(n,p)};L=L.map((b,i)=>w&&!w.includes(i)?b:cutSol(b,pl));return pl});
  const B=PCB(L),B0=PCB(L0);B.id='tl'+k;const on=(pl,p)=>Math.abs(dot(pl.n,p)-pl.d)<1e-6;
  /* línies i cares del tall: les arestes i les cares de la figura tallada que són sobre cada pla */
  const E=B.E.filter(e=>pls.some(pl=>on(pl,e.a)&&on(pl,e.b))),F=B.F.filter(f=>pls.some(pl=>dot(f.n,pl.n)>1-1e-6&&on(pl,f.p[0]))),
    P=dedup(E.flatMap(e=>[e.a,e.b])).map(p=>{const e=B0.E.find(e=>len(cross(sub(p,e.a),nrm(sub(e.b,e.a))))<1e-6&&dot(sub(p,e.a),sub(p,e.b))<1e-6);
      return{p,lo:e?[e.a,e.b].sort((a,b)=>(a[2]-b[2])||(b[1]-a[1])||(b[0]-a[0]))[0]:null}});
  return{B0,B,E,F,P,cx:!!Q.L,X:Q.X||[]}});
LS.push(L2({id:'inc',bk:2,t:'Plans inclinats',l1:'El volum i els plans secants',l2:'Vistes i axonometria',cam:[-.8,.4],
  cap:'A les figures de les PAU gairebé sempre hi ha algun pla inclinat. La regla és sempre la mateixa: no es mesura cap línia inclinada ni cap angle. Es busquen els punts on el pla interseca les arestes del prisma, que sí que són paral·leles als eixos, i s’uneixen.',
  steps:v=>['Les vistes: '+{c:'a la projecció vertical el pla es veu com una sola línia, perquè és de cantell. En aquesta vista hi ha tota la informació de la secció.',o:'cada vista ensenya una línia inclinada diferent. El pla no es veu de cantell enlloc: és oblic.',e:'el pla interseca les quatre arestes verticals del bloc, cadascuna a una altura diferent.',
      h:'cada pla es veu com una sola línia en una vista: el de l’esquerra, a la projecció vertical, i el de davant, al perfil. La línia inclinada de la projecció horitzontal és l’aresta on es troben tots dos.',
      g:'un sol pla oblic interseca els dos volums, el baix i l’alt. Fixa-t’hi: a cada vista, les línies inclinades són paral·leles entre elles.',
      u:'un sol pla oblic interseca les dues parets del canal. A la projecció vertical i a la horitzontal, les línies de secció de les dues parets són sobre una mateixa recta.',
      t:'hi ha tres plans inclinats. Els dos de la torre es veuen com una sola línia, un a la projecció vertical i l’altre al perfil. El del sòcol és oblic: secciona la cantonada i no es veu de cantell enlloc.'}[v.s],
    TLL[v.s].L?'Prisma envolupant: dibuixa’l i encaixa-hi els volums sencers, com si no hi hagués cap secció.':'Prisma envolupant: dibuixa el bloc sencer, com si no hi hagués cap secció.',
    TLL[v.s].L?'Punts d’intersecció: marca sobre les arestes dels volums els punts que llegeixes a les vistes. Cada punt és sobre una aresta paral·lela a un eix, i per això es pot mesurar.':'Punts d’intersecció: marca sobre les arestes del bloc els punts que llegeixes a les vistes. Cada punt és sobre una aresta paral·lela a un eix, i per això es pot mesurar.',
    (TLL[v.s].L?'Uneix els punts cara per cara: dos punts només s’uneixen si són a la mateixa cara de la figura. ':'Uneix els punts cara per cara: dos punts només s’uneixen si són a la mateixa cara del bloc. ')+{c:'Les línies de secció de la cara de davant i de la del fons són paral·leles.',o:'Surt un triangle: una línia a cada una de les tres cares.',e:'Quan un pla interseca dues cares paral·leles, les dues línies de secció són paral·leles. Aquí passa amb totes dues parelles de cares i surt un paral·lelogram; és una bona manera de comprovar el dibuix.',
      h:'A la cara superior, les línies dels dos plans es creuen en un vèrtex nou, en vermell. Uneix-lo amb la cantonada on comencen els dos plans i tindràs l’aresta comuna.',
      g:'Surt un triangle a cada volum. Comprova-ho: els costats dels dos triangles són paral·lels dos a dos, perquè el pla és el mateix i les cares són paral·leles.',
      u:'A la cara de davant i a la superior, traça la recta sencera d’una paret a l’altra i queda’t només amb els trams que són sobre les parets.',
      t:'Al sòcol surt un triangle. A la torre, les línies dels dos plans es creuen a la cara superior en un vèrtex nou, en vermell. Uneix-lo amb la cantonada on comencen els dos plans i tindràs l’aresta comuna.'}[v.s],
    'Resultat: esborra la part seccionada i reforça les línies visibles. La longitud de les línies inclinades al dibuix no és la real.'],
  leg:LEG,c:[sg('s','Figura',[['c','De cantell'],['o','Oblic'],['e','Quatre arestes'],['h','Dos plans'],['g','Esglaonat'],['u','Canal'],['t','Torre i sòcol']],'o'),sg('t','Terna',TSG,'iso'),STP('Les vistes','Prisma envolupant','Punts d’intersecció','Unir els punts','Resultat')],
  mk:v=>inM(v.s),
  d3(S,m,v){const s=v.st;['P','A','E'].forEach(k=>wall3(S,m.B,k,{a:s?.6:1}));if(!s)return;
    if(s<4){s3D(S,m.B0,{a:.35});if(m.cx)box3(S,m.B0,A(C.gr,s===1?.9:.45),s===1?1.6:1);if(s>1)m.P.forEach(o=>{if(o.lo)pt(S,o.p,C.acc,'',5);else if(s>2)pt(S,o.p,C.vt,'',5.5)});
      if(s>2){m.F.forEach(q=>pg(S,q.p,A(C.acc,.25),null,1,2));m.E.forEach(e=>ln(S,e.a,e.b,C.acc,2.8));m.X.forEach(([a,b])=>ln(S,a,b,A(C.acc,.8),1.4,'dot'))}}else s3D(S,m.B);axsW(S,m.B0)},
  d2(S,m,v){const s=v.st,T=tOf(v),y=LAY(m.B0,T),f=y.f;frm2(S,y.fr);vws(S,m.B,{...T,sd:'E'});vAx(S,m.B0);trn(S,T,y.c,1.3);if(!s)return;
    axBox(S,m.B0,T,f,A(C.gr,s>3?.45:m.cx&&s>1?.6:.95),s===1?1.9:1.1);if(m.cx&&s<4)axSol(S,m.B0,T,f,{fill:0,hid:1,c:C.ink,w:s===1?1.8:1.2,a:s===1?1:.6});
    if(s>1&&s<4)m.P.forEach(o=>{const p=o.p;if(!o.lo&&s<3)return;const c=o.lo?C.acc:C.vt;if(o.lo&&s===2){ln(S,f(o.lo),f(p),C.acc,2.8);const l=len(sub(p,o.lo));if(l>1e-6)tx(S,f(lerp(o.lo,p,.5)),f2(l),C.acc,[-10,-6],'right')}
      pt(S,f(p),c,'',o.lo?4.6:5.4);[VMP.P(),VMP.A(m.B),VMP.E(m.B)].forEach(g=>pt(S,g(p),c,'',3.2))});
    if(s===3){m.F.forEach(q=>pg(S,q.p.map(f),A(C.acc,.18),null,1,2));m.E.forEach(e=>ln(S,f(e.a),f(e.b),C.acc,3));m.X.forEach(([a,b])=>ln(S,f(a),f(b),A(C.acc,.8),1.4,'dot'))}if(s===4)axSol(S,m.B,T,f)},
  out:(v,m)=>{const R=[['Secció',TLL[v.s].n]];if(v.st<3)return R;const f=AXM(tOf(v),m.B0),e=m.E.filter(obl).sort((a,b)=>len(sub(b.a,b.b))-len(sub(a.a,a.b))||0)[0];return R.concat([['Línia de secció més llarga, real',f2(len(sub(e.a,e.b)))+' cm'],['La mateixa línia al dibuix',f2(d2(f(e.a),f(e.b)))+' cm']])}}));

/* =============== BLOC 4 · CERCLES =============== */
/* quadrat d'aresta L en una cara del cub [0,L]³: P0, direccions u i v */
const CL=4;
const FCQ=(pl,T)=>{const x=T.sd==='D'?CL:0;return{XY:{c:[[CL,CL,CL],[0,CL,CL],[0,0,CL],[CL,0,CL]],n:[0,0,1],k:'P'},XZ:{c:[[CL,0,0],[0,0,0],[0,0,CL],[CL,0,CL]],n:[0,-1,0],k:'A'},YZ:{c:[[x,CL,0],[x,0,0],[x,0,CL],[x,CL,CL]],n:[T.sd==='D'?1:-1,0,0],k:T.sd}}[pl]};
/* costat al voltant del qual s'abat el quadrat: el que deixa el cercle fora del cub i no té reducció, si pot ser */
function cerM(pl,T){return memo('cer'+pl+T.ky,()=>{const Q=FCQ(pl,T),cb={a:CL,b:CL,h:CL},f=AXM(T,cb),cc=f([CL/2,CL/2,CL/2]);let bs=null;
  for(let i=0;i<4;i++){const p0=Q.c[i],p1=Q.c[(i+1)%4],p3=Q.c[(i+3)%4],a=f(p0),b=f(p1),d=f(p3),e1=mul2(sub2(b,a),1/CL);let n=[-e1[1],e1[0]];const e2=mul2(sub2(d,a),1/CL);if(n[0]*e2[0]+n[1]*e2[1]>0)n=mul2(n,-1);const m=add2(mul2(add2(a,b),.5),mul2(n,CL/2)),sc0=d2(m,cc)+4*Math.hypot(...e1)-(Math.abs(e1[1])>.99?.2:0);if(!bs||sc0>bs.sc+1e-6)bs={sc:sc0,p0,u:mul(sub(p1,p0),1/CL),w:mul(sub(p3,p0),1/CL),a,e1,e2,n}}
  const r=CL/2,q=r*Math.SQRT1_2,g=bs,T8=[[r,0],[2*r,r],[r,2*r],[0,r]],D8=[[r-q,r-q],[r+q,r-q],[r+q,r+q],[r-q,r+q]],
    F=(x,y)=>add2(g.a,add2(mul2(g.e1,x),mul2(g.e2,y))),Z=(x,y)=>add2(g.a,add2(mul2(g.e1,x),mul2(g.n,y))),W=(x,y)=>add(g.p0,add(mul(g.u,x),mul(g.w,y)));
  /* abatiment a l'espai al voltant del costat: s'obre cap enfora fins que mira tant com pot l'observador */
  const nu=nrm(sub(T.d,mul(g.u,dot(T.d,g.u)))),cr=cross(g.u,nu),wd=dot(cr,g.w)>0?mul(cr,-1):cr,an=Math.atan2(dot(cross(g.w,wd),g.u),dot(g.w,wd));
  return{Q,f,T8,D8,F,Z,W,g,cb,r,rot:t=>p=>rotAx(p,g.p0,g.u,an*t),B:memo('cub4',()=>PCB([BX(0,0,0,CL,CL,CL)]))}})}
const SQ4=[[0,0],[CL,0],[CL,CL],[0,CL]];
const PSQ=(S,M,al,c,w,u)=>SQ4.forEach((p,i)=>ln(S,M(...p),M(...SQ4[(i+1)%4]),A(c,al),w,0,u));
const cerTx=(pl,T)=>{const vm=(pl==='XZ'&&T.id==='cav')||(pl==='XY'&&T.id==='mil');return['Quadrat circumscrit: el cercle és inscrit en un quadrat i és tangent als quatre costats en els punts mitjans. Dibuixa el quadrat en axonometria'+(vm?' (en aquesta cara es veu en veritable magnitud)':', que surt com un paral·lelogram')+', i traça les paral·leles als eixos pel centre. Ja tens quatre punts de l’el·lipse, amb els costats com a tangents.',
    'Abatiment: gira la cara al voltant d’un dels costats fins que la vegis de front. Aquí el quadrat es veu en veritable magnitud i el cercle es traça amb el compàs. Tria un costat que deixi el cercle abatut fora del dibuix.',
    'Diagonals: a la figura abatuda, les dues diagonals intersequen la circumferència en quatre punts més. Traça paral·leles als costats per aquests punts fins a la frontissa.',
    'Desfer l’abatiment: des de la frontissa, continua amb paral·leles a l’altre eix fins a trobar les diagonals del paral·lelogram. Les diagonals es conserven, i per això aquests quatre punts també són de l’el·lipse.',
    'El·lipse: uneix els vuit punts amb una corba suau. Ha de ser tangent als costats en els punts mitjans i, en els punts de les diagonals, paral·lela a l’altra diagonal.'+(vm?' En aquesta terna, aquesta cara és paral·lela al quadre: l’el·lipse és un cercle i es pot traçar directament amb el compàs.':'')]};
LS.push(L2({id:'cer',bk:3,t:'L’el·lipse per les diagonals',l1:'El cercle sobre la cara del cub',l2:'Abatiment i traçat',cam:[-.8,.42],
  cap:'Un cercle paral·lel a un pla coordenat es veu com una el·lipse, tret que la cara sigui paral·lela al quadre. Es dibuixa amb vuit punts: els quatre de tangència amb el quadrat circumscrit i els quatre que té sobre les diagonals, que es troben amb un abatiment. Serveix per a qualsevol terna.',
  steps:v=>cerTx(v.pl,tOf(v)),
  leg:[['gr','Quadrat circumscrit i eixos'],['vt','Figura abatuda'],['hz','Diagonals'],['acc','Punts de l’el·lipse i el·lipse']],
  c:[sg('pl','Pla del cercle',[['XY','XY (horitzontal)'],['XZ','XZ (frontal)'],['YZ','YZ (de perfil)']],'XY'),sg('t','Terna',TSG,'iso'),STP('Quadrat circumscrit','Abatiment','Diagonals','Desfer l’abatiment','El·lipse'),{...sl('k','Abatiment',0,100,2,100,'%'),sh:v=>v.st===1}],au:[['k',[1]]],
  mk:v=>cerM(v.pl,tOf(v)),
  d3(S,m,v){const s=v.st,t=KK(v,1),W=m.W,r=m.r;s3D(S,m.B,{a:.5});const id=(x,y)=>W(x,y);PSQ(S,id,1,C.gr,2.4);cer3(S,m,id,s,0);
    if(s>=1){const rt=m.rot(t),Y=(x,y)=>rt(W(x,y));pg(S,SQ4.map(p=>Y(...p)),A(C.vt,.12),C.vt,1.8,2);elp(S,p=>p,Y(r,r),sub(Y(2*r,r),Y(r,r)),sub(Y(r,2*r),Y(r,r)),C.vt,2.2);if(s>=2&&s<4)DGN(S,m,Y,C.hz);if(s===1)[2,3].forEach(i=>{let a=W(...SQ4[i]);for(let j=1;j<=12;j++){const b=m.rot(t*j/12)(W(...SQ4[i]));gln(S,a,b);a=b}});if(s===2||s===3)m.D8.forEach(p=>gln(S,Y(...p),W(...p)))}
    if(s>=4)elp(S,p=>p,W(r,r),sub(W(2*r,r),W(r,r)),sub(W(r,2*r),W(r,r)),C.acc,3.2);frm3(S,SQ4.map(p=>m.rot(1)(W(...p))))},
  d2(S,m,v){const s=v.st,T=tOf(v),b=bb2(crn(m.cb).map(m.f).concat(SQ4.map(p=>m.Z(...p))));frm2(S,[b[0]-.6,b[1]+4,b[2]-.7,b[3]+.6]);trn(S,T,[b[1]+2.3,m.g.n[0]>.3?b[3]-1.9:b[2]+1.6],1.1);
    axSol(S,m.B,T,m.f,{a:.35});CERD(S,m,s)},
  out:(v,m)=>{const T=tOf(v);if(v.st<4)return[['Terna',T.nm],['Diàmetre del cercle',f2(CL)+' cm']];const c=m.F(m.r,m.r),u=sub2(m.F(2*m.r,m.r),c),w=sub2(m.F(m.r,2*m.r),c),P=u[0]*u[0]+u[1]*u[1]+w[0]*w[0]+w[1]*w[1],q=Math.abs(u[0]*w[1]-u[1]*w[0]),a=(Math.sqrt(P+2*q)+Math.sqrt(Math.max(0,P-2*q)))/2,bb=(Math.sqrt(P+2*q)-Math.sqrt(Math.max(0,P-2*q)))/2;return[['Diàmetre del cercle',f2(CL)+' cm'],['Eix major',f2(2*a)+' cm'],['Eix menor',f2(2*bb)+' cm']]}}));
function DGN(S,m,M,c){ln(S,M(0,0),M(CL,CL),c,1.5);ln(S,M(CL,0),M(0,CL),c,1.5);m.D8.forEach(p=>pt(S,M(...p),c,'',3.4))}
function cer3(S,m,M,s){const r=m.r;ln(S,M(r,0),M(r,CL),A(C.gr,.9),1.1,'dd');ln(S,M(0,r),M(CL,r),A(C.gr,.9),1.1,'dd');m.T8.forEach(p=>pt(S,M(...p),C.acc,'',3.8));if(s>=3){ln(S,M(0,0),M(CL,CL),C.hz,1.3);ln(S,M(CL,0),M(0,CL),C.hz,1.3);m.D8.forEach(p=>pt(S,M(...p),C.acc,'',3.8))}}
/* construcció al full, comuna a la lliçó i al generador */
function CERD(S,m,s){const r=m.r,F=m.F,Z=m.Z;PSQ(S,F,1,C.gr,2.2);
  if(s>=1){PSQ(S,Z,.95,C.vt,1.7);elp(S,p=>p.slice(0,2),[...Z(r,r),0],[...sub2(Z(2*r,r),Z(r,r)),0],[...sub2(Z(r,2*r),Z(r,r)),0],C.vt,1.9);ln(S,Z(r,0),Z(r,CL),A(C.vt,.8),1,'dd');ln(S,Z(0,r),Z(CL,r),A(C.vt,.8),1,'dd');ln(S,F(0,0),F(CL,0),C.vt,2.6);{const n=m.g.n;if(Math.abs(n[0])>.85){const q=Z(0,CL/2),w=Z(CL,CL/2);tx(S,q[1]>w[1]?q:w,'Cercle abatut',C.vt,[0,-13],'center')}else tx(S,Z(CL/2,CL),'Cercle abatut',C.vt,[n[0]*14,-n[1]*14],n[0]<-.3?'right':n[0]>.3?'left':'center')};[2,3].forEach(i=>gln(S,Z(...SQ4[i]),F(...SQ4[i]),s===1?1:.4))}
  if(s>=2){DGN(S,m,Z,C.hz);m.D8.forEach(([x,y])=>gln(S,Z(x,y),Z(x,0)));[...new Set(m.D8.map(p=>Math.round(p[0]*1e6)/1e6))].forEach(x=>pt(S,Z(x,0),C.gr,'',3))}
  cer3(S,m,F,s);
  if(s>=3)[...new Set(m.D8.map(p=>Math.round(p[0]*1e6)/1e6))].forEach(x=>gln(S,F(x,0),F(x,r+r*Math.SQRT1_2)));
  if(s>=4){const c=F(r,r),u=sub2(F(2*r,r),c),w=sub2(F(r,2*r),c);elp(S,p=>p.slice(0,2),[...c,0],[...u,0],[...w,0],C.acc,3);
    m.D8.forEach(([x,y])=>{const k=(x>r)===(y>r)?1:-1,t=.55;ln(S,F(x-t,y+t*k),F(x+t,y-t*k),A(C.acc,.75),1.2)})}}

/* =============== figura amb un cercle sencer o mig cercle, resolta pas a pas ===============
   R: volums de cares planes; c: centre de la primera el·lipse; u, w: direccions del quadrat; e: vector fins a la segona el·lipse;
   h: 1 si és mig cercle; el quadrat s'abat al voltant del costat t = 1 (cercle sencer) o del costat s = 1 (mig cercle) */
const FIC={c:{R:[[0,0,0,5,4,1],[0,1.5,1,1.25,4,2]],cy:()=>CYS(2,[3.5,2.5],1.5,1,3),ar:()=>ARC(2,[3.5,2.5],1.5,[1,3]),c:[3.5,2.5,3],u:[1,0,0],w:[0,1,0],e:[0,0,-2],h:0,k:'P'},
  m:{R:[[0,0,0,5,4,1],[0,2,1,2,4,2],[2,2,1,5,4,2.5]],cy:()=>CYS(1,[3.5,2.5],1.5,2,4,0,2),ar:()=>ARC(1,[3.5,2.5],1.5,[2,4],0,2),c:[3.5,2,2.5],u:[1,0,0],w:[0,0,1],e:[0,2,0],h:1,k:'A'}};
const ficM=(q,T)=>memo('fic'+q+T.ky,()=>{const Q=FIC[q],r=1.5,k=Math.SQRT1_2,R=Q.R.map(b=>BX(...b)),B=memo('ficb'+q,()=>PCC(R.concat([Q.cy()]),[Q.ar()])),Bs=memo('fics'+q,()=>PCB(R));
  const W=(s,t)=>add(Q.c,add(mul(Q.u,s*r),mul(Q.w,t*r))),SQ=Q.h?[[-1,0],[1,0],[1,1],[-1,1]]:[[-1,-1],[1,-1],[1,1],[-1,1]],T4=Q.h?[[-1,0],[0,1],[1,0]]:[[0,-1],[1,0],[0,1],[-1,0]],D4=Q.h?[[k,k],[-k,k]]:[[k,k],[-k,k],[-k,-k],[k,-k]];
  /* frontissa: H porta cada punt al costat fix, q és la distància que en queda */
  const H=Q.h?(s,t)=>[1,t]:(s,t)=>[s,1],ds=Q.h?s=>(1-s)*r:(s,t)=>(1-t)*r,ax=Q.h?Q.w:Q.u,iv=mul(Q.h?Q.u:Q.w,-1),p0=W(1,1);
  const nu=nrm(sub(T.d,mul(ax,dot(T.d,ax)))),cr=cross(ax,nu),wd=dot(cr,iv)>0?mul(cr,-1):cr,an=Math.atan2(dot(cross(iv,wd),ax),dot(iv,wd));
  const f0=AXM(T,B),e1=nrm2(sub2(f0(Q.h?W(1,1):W(1,1)),f0(Q.h?W(1,0):W(-1,1))));let n=[-e1[1],e1[0]];const dn=sub2(f0(W(0,0)),f0(W(...H(0,0))));if(n[0]*dn[0]+n[1]*dn[1]>0)n=mul2(n,-1);
  return{Q,B,Bs,r,W,SQ,T4,D4,H,ds,n,rot:t=>p=>rotAx(p,p0,ax,an*t),Z:f=>(s,t)=>add2(f(W(...H(s,t))),mul2(n,ds(s,t)))}});
/* full: projeccions horitzontal i vertical a l'esquerra i, al costat, l'axonometria amb el quadrat abatut; al mòbil, a sota */
function LAF(m,T){const B=m.B,f0=AXM(T,B),z=m.Z(f0),b=bb2(crn(B).map(f0).concat(m.SQ.map(p=>z(...p)))),tp=B.b+VG+B.h;let o,c,fr;
  if(NRW()){o=[(B.a+4.5)/2-(b[0]+b[1])/2,-2.3-b[3]];c=[B.a+3.7,B.b/2-.1];fr=[Math.min(-.4,b[0]+o[0]-.3),Math.max(B.a+5.7,b[1]+o[0]+.3),b[2]+o[1]-.4,tp+.6]}
  else{o=[B.a+1.9-b[0],(tp-3.2)/2-(b[2]+b[3])/2];c=[B.a/2,-2.75];fr=[-.8,b[1]+o[0]+.4,Math.min(-4.1,b[2]+o[1]-.4),Math.max(tp+.6,b[3]+o[1]+.4)]}return{f:AXM(T,B,1,o),c,fr}}
/* corba en qualsevol pla: M porta (s, t) a l'espai o al full */
const ficC=(S,m,M,c,w,ly)=>{const n=m.Q.h?36:72;let q=null;for(let i=0;i<=n;i++){const a=i/n*(m.Q.h?Math.PI:TAU),p=M(Math.cos(a),Math.sin(a));if(q)ln(S,q,p,c,w,0,ly);q=p}};
const ficS=(S,m,M,c,w,d=0,ly)=>m.SQ.forEach((p,i)=>ln(S,M(...p),M(...m.SQ[(i+1)%4]),c,w,d,ly));
const ficD=(S,m,M,c,w,ly)=>m.Q.h?[[1,1],[-1,1]].forEach(p=>ln(S,M(0,0),M(...p),c,w,0,ly)):[[1,1],[-1,1]].forEach(p=>ln(S,M(...p),M(-p[0],-p[1]),c,w,0,ly));
const ficA=(S,m,M)=>{if(!m.Q.h)ln(S,M(-1,0),M(1,0),A(C.gr,.9),1.1,'dd');ln(S,M(0,m.Q.h?0:-1),M(0,1),A(C.gr,.9),1.1,'dd')};
/* construcció de la corba, igual a l'espai i al full. M: quadrat; Y: quadrat abatut; G: punt desplaçat cap a la segona el·lipse */
function ficK(S,m,s,t,M,Y,G){const P8=m.T4.concat(m.D4);ficS(S,m,M,C.gr,2.2);if(s<6)ficA(S,m,M);
  if(s===3||s===4){pg(S,m.SQ.map(p=>Y(...p)),A(C.vt,.07),null,1,2);ficS(S,m,Y,C.vt,1.7);ficC(S,m,Y,C.vt,2);ln(S,M(...m.H(-1,m.Q.h?0:-1)),M(1,1),C.vt,2.8);if(t>.98){ficD(S,m,Y,C.hz,1.5);m.D4.forEach(p=>pt(S,Y(...p),C.hz,'',3.4))}}
  if(s===4){ficD(S,m,M,C.hz,1.4);m.D4.forEach(p=>{const h=m.H(...p);gln(S,Y(...p),M(...h),1);gln(S,M(...h),M(...p),1);pt(S,M(...h),C.gr,'',2.8)})}
  if(s===5){ficD(S,m,M,A(C.hz,.8),1.2);const k=Math.SQRT1_2,l=.42;m.T4.concat(m.D4).forEach(([x,y])=>ln(S,M(x-y*l,y+x*l),M(x+y*l,y-x*l),A(C.acc,.7),1.2));void k}
  m.T4.forEach(p=>pt(S,M(...p),C.acc,'',4));if(s>=4)m.D4.forEach(p=>pt(S,M(...p),C.acc,'',4));if(s>=5)ficC(S,m,M,C.acc,3);
  if(s===6){P8.forEach(p=>{ln(S,M(...p),G(...p),A(C.gr,.95),1.3,'dot');pt(S,G(...p),C.acc,'',3.2)});ficS(S,m,G,A(C.gr,.6),1.1,1);ficC(S,m,G,C.acc,2.6)}}
const ficTx=(v,T)=>{const h=v.q==='m',vm=h?T.id==='cav':T.id==='mil',ky=T.k[1]<.99;return[
  h?'Les vistes: el semicercle es veu rodó a la projecció vertical, així que és paral·lel al pla XZ. D’aquí surten el centre i el radi, 1,5 cm. La projecció horitzontal dona la fondària de la part corba, 2 cm.':'Les vistes: el cercle es veu rodó a la projecció horitzontal, així que és horitzontal, paral·lel al pla XY. D’aquí surten el centre i el radi, 1,5 cm. A la projecció vertical, el cilindre es veu com un rectangle i dona l’altura, 2 cm.',
  'Prisma envolupant i parts rectes: dibuixa el prisma de tota la figura i, a dins, els volums de cares planes. La part corba es deixa per a després.',
  h?'Quadrat circumscrit: a la cara de davant, situa el centre i dibuixa el mig quadrat circumscrit al semicercle, de 3 × 1,5 cm. La corba surt dels extrems del diàmetre i és tangent al costat de dalt en el punt mitjà: ja tens tres punts, amb les seves tangents.':'Quadrat circumscrit: a l’altura de la cara superior del cilindre, situa el centre i dibuixa el quadrat circumscrit al cercle, de 3 × 3 cm. El cercle és tangent als costats en els punts mitjans: ja tens quatre punts, amb les seves tangents.',
  (h?'Abatiment: gira el mig quadrat al voltant del costat vertical de la dreta, que és paral·lel a Z i no té reducció, fins a veure’l de front. Traça-hi la semicircumferència amb el compàs i les dues diagonals des del centre: la intersequen en dos punts més.':'Abatiment: gira el quadrat al voltant del costat del fons, que és paral·lel a X i no té reducció, fins a veure’l de front. Traça-hi la circumferència amb el compàs i les dues diagonals: la intersequen en quatre punts més.')+(vm?' En aquesta terna la cara ja es veu en veritable magnitud: l’abatiment no cal, però serveix per comprovar el mètode.':''),
  h?'Desfer l’abatiment: des de cada punt de les diagonals, traça una perpendicular a la frontissa i, des d’allà, una paral·lela a X fins a trobar la mateixa diagonal al dibuix. Aquest és el punt de la corba.':'Desfer l’abatiment: des de cada punt de les diagonals, traça una perpendicular a la frontissa i, des d’allà, una paral·lela a Y fins a trobar la mateixa diagonal al dibuix. Aquest és el punt de la corba.',
  (h?'Mitja el·lipse: uneix els cinc punts amb una corba suau. Als tres punts de contacte és tangent als costats i, als de les diagonals, paral·lela a l’altra diagonal.':'El·lipse: uneix els vuit punts amb una corba suau. Als quatre punts de contacte és tangent als costats i, als de les diagonals, paral·lela a l’altra diagonal.')+(vm?(h?' En aquesta terna surt una semicircumferència, i es pot traçar amb el compàs.':' En aquesta terna surt un cercle, i es pot traçar amb el compàs.'):''),
  (h?'Segona corba: és igual que la primera, però a la cara del fons. No cal repetir la construcció: trasllada cada punt paral·lelament a Y una distància igual a la fondària, 2 cm, i uneix els punts nous.':'Segona el·lipse: és igual que la primera, però a la base del cilindre. No cal repetir la construcció: baixa cada punt en vertical l’altura del cilindre, 2 cm, i uneix-los.')+(h&&ky?' En aquesta terna Y es redueix a la meitat: al dibuix és 1 cm.':''),
  h?'Contorn i visibilitat: traça la recta tangent a les dues corbes, paral·lela a Y. És el contorn de la part corba, no una aresta de la figura. Després reforça només les línies visibles.':'Contorn i visibilitat: traça les dues rectes tangents a les el·lipses, paral·leles a Z. Són el contorn del cilindre, no arestes de la figura. Després reforça només les línies visibles.']};
LS.push(L2({id:'fic',bk:3,t:'Una figura amb cercles',l1:'La figura a l’espai',l2:'Vistes i axonometria',cam:[-.8,.42],
  cap:'Com es dibuixa, de principi a fi, una figura amb un cercle o un semicercle. Les parts rectes es fan com sempre. La part corba es dibuixa per punts, amb el quadrat circumscrit al cercle, i després es repeteix a l’altra cara.',
  steps:v=>ficTx(v,tOf(v)),
  leg:[['ink','Parts rectes'],['gr','Quadrat circumscrit i eixos'],['vt','Figura abatuda'],['hz','Diagonals'],['acc','Punts de l’el·lipse i el·lipse']],
  c:[sg('q','Figura',[['c','Cercle sencer'],['m','Semicercle']],'c'),sg('t','Terna',TSG,'iso'),STP('Les vistes','Prisma i parts rectes','Quadrat circumscrit','Abatiment','Desfer l’abatiment','El·lipse','Segona el·lipse','Contorn i visibilitat'),{...sl('k','Moviment',0,100,2,100,'%'),sh:v=>v.st===3||v.st===6}],au:[['k',[3,6]]],
  mk:v=>ficM(v.q,tOf(v)),
  d3(S,m,v){const s=v.st,t=v.k==null?1:v.k/100,B=m.B;['P','A'].forEach(k=>wall3(S,B,k,{a:s&&s<7?.55:1}));axsW(S,B);
    if(s===7)s3D(S,B);else if(s){box3(S,B,A(C.gr,s===1?.95:.4),s===1?1.8:1);s3D(S,m.Bs,{a:s===1?1:.75})}
    if(s>1&&s<7){const rt=m.rot(s===3?t:1),M=m.W,Y=(x,y)=>rt(M(x,y)),G=(x,y)=>add(M(x,y),mul(m.Q.e,s===6?t:1));ficK(S,m,s,t,M,Y,G);if(s===3)m.SQ.forEach(p=>{if(m.ds(...p)<1e-6)return;let a=M(...p);for(let j=1;j<=12;j++){const b=m.rot(t*j/12)(M(...p));gln(S,a,b);a=b}})}
    frm3(S,m.SQ.map(p=>m.rot(1)(m.W(...p))))},
  d2(S,m,v){const s=v.st,t=v.k==null?1:v.k/100,T=tOf(v),B=m.B,y=LAF(m,T),f=y.f;frm2(S,y.fr);vws(S,B,T,{v:['P','A']});vAx(S,B);trn(S,T,y.c,1.1);
    /* el quadrat, a la vista on el cercle es veu rodó */
    if(s>1&&s<7){const g=VMP[m.Q.k](B),g2=(x,y)=>g(m.W(x,y));ficS(S,m,g2,C.gr,1.5);ficA(S,m,g2);if(s>=3)ficD(S,m,g2,C.hz,1.1);m.T4.concat(s>=3?m.D4:[]).forEach(p=>pt(S,g2(...p),C.acc,'',3))}
    if(!s)return;if(s===7){axBox(S,B,T,f,A(C.gr,.35),1,{hid:0});axSol(S,B,T,f);return}
    axBox(S,B,T,f,A(C.gr,s===1?.95:.4),s===1?1.9:1);axSol(S,m.Bs,T,f,{fill:0,hid:s===1?1:0,a:s===1?1:.75,w:s===1?2:1.5});
    if(s>1){const M=(x,y)=>f(m.W(x,y)),Z1=m.Z(f),Z=s===3?(x,y)=>lerp([...M(x,y),0],[...Z1(x,y),0],t).slice(0,2):Z1;ficK(S,m,s,1,M,Z,(x,y)=>f(add(m.W(x,y),mul(m.Q.e,s===6?t:1))));
      if((s===3&&t>.98)||s===4){const zb=bb2(m.SQ.map(p=>Z1(...p))),q=m.Q.h?Z1(-.1,0):[(zb[0]+zb[1])/2,zb[3]];tx(S,q,m.Q.h?'Semicercle abatut':'Cercle abatut',C.vt,m.Q.h?[0,14]:[0,-12],'center')}}},
  out:(v,m)=>{const T=tOf(v),R=[['Terna',T.nm],['Diàmetre del cercle','3 cm']];if(v.st<5)return R;const f=AXM(T,m.B),c=f(m.W(0,0)),u=sub2(f(m.W(1,0)),c),w=sub2(f(m.W(0,1)),c),P=u[0]*u[0]+u[1]*u[1]+w[0]*w[0]+w[1]*w[1],q=Math.abs(u[0]*w[1]-u[1]*w[0]),a=Math.sqrt(P+2*q),b=Math.sqrt(Math.max(0,P-2*q));return R.concat([['Eix major',f2(a+b)+' cm'],['Eix menor',f2(a-b)+' cm']])}}));

/* =============== BLOC 5 · GENERADOR =============== */
/* famílies de figures per dificultat. Cada una torna parts convexes; v2: amb la projecció horitzontal i la vertical n'hi ha prou */
const hex6=(c,r,rot=0)=>NG(6,r,c,rot);
const FAM={
 1:[
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([1,1.5]),x=P([1,1.5,2]),y=P([1,1.5]),h2=P([1,1.5]),L=[BX(0,0,0,a,b,h),BX(x,y,h,a,b,h+h2)];if(P([0,1]))L.push(BX(a-1,P([y,y+.5]),h+h2,a,b,h+h2+1));else L.push(BX(0,b-1,h,x,b,h+.5));return{L,v2:1}},
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([3,3.5]),x=P([1.5,2]),y=P([1.5,2]),h1=P([1,1.5]);let L=SUBT([BX(0,0,0,a,b,h)],BX(-1,-1,h-h1,x,y,9));L=SUBT(L,BX(a-P([1,1.5]),-1,P([.5,1]),9,P([1,2]),9));return{L,v2:1}},
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([2.5,3]),t=P([.5,1]),y=P([0,1]);return{L:[BX(0,0,0,a,b,t),BX(0,y,t,1,b,h),BX(a-1,P([0,1,1.5]),t,a,b,P([h,h-.5,h-1])),BX(1,b-1,t,a-1,b,P([1.5,2]))],v2:1}}],
 2:[
  (P)=>{const a=P([4,5]),b=P([3.5,4]),h=P([1.5,2]),y=P([1,1.5]),k=P([1,1.5]),x=P([2,2.5]),w=P([0,1]);return{L:[BX(0,y,0,a,b,h),XPR(w?[[y,h],[b,h],[(y+b)/2,h+k]]:[[y,h],[b,h],[b,h+k]],0,a),BX(0,0,0,x,y,P([.5,1])),BX(x+.5,0,0,a,y,P([1,1.5]))]}},
  (P)=>{const a=5,b=P([3,4]),x=P([2,2.5]),h=P([1.5,2]),y=P([1,1.5]);return{L:[YPR([[0,0],[x,0],[x,h]],0,y),BX(0,y,0,x,b,P([.5,1])),BX(x,0,0,a,b,h),BX(x+1,P([y,1.5]),h,a,b,h+P([1,1.5]))],v2:1}},
  (P)=>{const a=P([4,5]),b=4,t=P([1,1.5]),k=P([1.5,2]),s=P([.5,1]);return{L:[BX(0,0,0,a,b,.5),BX(0,.5,.5,a,b,t+.5),XPR([[b-1.5,t+.5],[b,t+.5],[b,t+.5+k],[b-s,t+.5+k]],0,a),BX(0,.5,t+.5,P([1,1.5]),b-1.5,t+1)]}},
  (P)=>{const a=5,b=P([3,4]),h=P([1,1.5]),k=P([1.5,2]),x=P([1,1.5]),y=P([1,1.5]);return{L:[BX(0,0,0,a,b,h),YPR([[x,h],[a,h],[a-1,h+k],[x+1,h+k]],y,b),BX(P([1.5,2]),0,h,P([3,3.5]),y,h+.5)],v2:1}}],
 3:[
  (P)=>{const a=5,b=P([3.5,4]),h=P([2,2.5]),k=P([1,1.5]),y=P([.5,1]),g=P([1,1.5]);return{L:[BX(0,0,0,a,y,.5),BX(0,y,0,1,b,h),BX(a-g,y,0,a,b,h),YPR(P([0,1])?[[0,h],[a,h],[a,h+.5],[a/2,h+.5+k],[0,h+.5]]:[[0,h],[a,h],[a,h+.5+k],[0,h+.5]],y,b),BX(1,b-1,0,a-g,b,P([.5,1]))],v2:1}},
  (P)=>{const c=P([1,1.5]),h=P([.5,1]),k=P([1.5,2]),x=P([1,1.5]),b=4,z=h+k,q=[[x,c/1.5],[5-c/1.5,0],[5,c/1.5],[5,b-c/1.5],[5-c/1.5,b],[x+c/1.5,b],[x,b-c/1.5],[x+c/1.5,0]];return{L:[BX(0,0,0,5,b,h),VPR(q,h,z)].concat(P([0,1])?[PYR(x+1,1,4,3,z,P([1,1.5]))]:[BX(x+1,1,z,4,3,z+1)]),v2:1}},
  (P)=>{const a=P([4,5]),b=4,h=P([1.5,2]),k=P([1,1.5]),t=P([.5,1]);let L=[BX(0,0,.5,a,b,h+k)];L=SUBT(L,BX(t,-1,h,a-t,b-1,9));L=SUBT(L,XPR([[-1,h+k],[b-1,h+k],[-1,h+k-(b*.25)]],-1,9));L.push(BX(.5,.5,0,a-.5,b-.5,.5));return{L}},
  (P)=>{const h=P([1.5,2]),k=1.25,L=[BX(0,1.5,0,5,4,h),XPR([[1.5,h],[4,h],[2.75,h+k]],0,5),BX(0,0,0,2.5,1.5,h),YPR([[0,h],[2.5,h],[1.25,h+k]],0,2.75)];L.push(P([0,1])?BX(2.5,0,0,5,1.5,.5):YPR([[2.5,0],[5,0],[2.5,1]],.5,1.5));return{L}}],
 4:[
  (P)=>{const h=P([1.5,2]),k=P([1,1.5]),y=1,m=1.5;const L=[BX(0,y,0,5,4,h),SOL([[0,y,h],[5,y,h],[5,4,h],[0,4,h],[m,2.5,h+k],[5-m,2.5,h+k]]),BX(P([.5,1]),0,0,P([2,2.5]),y,1)];if(P([0,1]))L.push(BX(3.5,0,0,5,y,P([.5,1.5])));return{L,v2:1}},
  (P)=>{const h=P([.5,1]),k=P([1.5,2]),d=P([.5,.75]);return{L:[BX(0,0,0,5,4,h),TRP(.5,.5,3.5,3.5,h,h+k,d),BX(3.5,P([1,1.5]),h,5,4,h+k+P([0,.5,1]))],v2:1}},
  (P)=>{const u=P([1.5,2,2.5]),w=P([2,2.5,3]),z=P([1.5,2,2.5]),h=3.5,n=nrm([-1/u,-1/w,1/z]);let L=[cutSol(BX(0,0,0,5,4,h),{n,d:dot(n,[u,0,h])})];const x=P([3.5,4]);L=SUBT(L,BX(x,-1,P([1,1.5]),9,P([1.5,2]),9));return{L:L.filter(B=>volP(B)>1e-6)}},
  (P)=>{const r=1.25,s=r*Math.sqrt(3),A1=hex6([r,s/2],r),B1=hex6([r*2.5,s],r),C1=hex6([r,s*1.5],r),ct=(Q,h,nx,ny,c)=>{const n=nrm([nx,ny,1]);return cutSol(VPR(Q,0,6),{n,d:dot(n,[...c,h])})};return{L:[ct(A1,P([1,1.5]),P([0,-.25]),-.25,[r,s/2]),ct(B1,P([2,2.5]),P([.25,.4]),0,[r*2.5,s]),ct(C1,P([2.5,3]),0,P([.25,.35]),[r,s*1.5])]}}],
 5:[
  (P)=>{const h=P([1,1.5]),k=P([1.5,2]),x=P([1.5,2]);let L=[BX(x,1,0,4.5,3.5,h),YPR([[0,h+.75],[x,h],[5,h],[5,h+k],[0,h+k+.5]],0,4)];L=SUBT(L,BX(P([.75,1]),-1,h+1,P([2.5,3]),P([1.5,2]),9));L.push(BX(x+.5,0,0,P([3.5,4]),1,P([.5,.75])));return{L}},
  (P)=>{const h=.5,k=P([3,3.25]),y1=P([.5,.75]),w=P([.75,1]);return{L:[BX(0,0,0,5,4,h),YPR([[.5,h],[1.75,h],[4.75,k+h],[3.5,k+h]],y1,y1+w),YPR([[3.25,h],[4.5,h],[1.5,k+h],[.25,k+h]],y1+w,y1+2*w),BX(P([1.5,2]),y1+2*w,h,3.5,4,h+P([.5,1]))],v2:1}},
  (P)=>{const h=P([2.5,3]),q=[[1.5,2],[2.5,1],[3.5,2],[2.5,3]];return{L:[VPR(q,0,h+.5),XPR([[0,0],[1.6,0],[1.6,h-.5],[0,P([.5,1])]],2,3),YPR([[0,0],[2.1,0],[2.1,h-1],[0,P([1,1.5])]],1.5,2.5),YPR([[2.9,0],[5,0],[5,h],[2.9,P([1.5,2])]],1.5,2.5),XPR([[2.4,0],[4,0],[4,1],[2.4,h-.5]],2,3)]}},
  (P)=>{const h=P([1,1.5]),k=P([1,1.5]),r=1.5,c=[2.5,2],z=h+k;return{L:[TRP(.5,0,4.5,4,0,h,P([.25,.5])),VPR([[c[0]-r,c[1]],[c[0],c[1]-r],[c[0]+r,c[1]],[c[0],c[1]+r]],h,z),PYR(c[0]-.75,c[1]-.75,c[0]+.75,c[1]+.75,z,P([1,1.25])),BX(0,1,0,1.5,3,P([.5,.75]))]}}]};
/* famílies amb cercles o arcs. A: fitxes dels arcs. Els eixos dels cilindres són sempre paral·lels a X, Y o Z */
const FAC={
 1:[
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([1,1.5]),r=P([1,1.5]),k=P([1,1.5,2]),c=[a-r-(b-2*r>1e-6?.5:0),b/2],L=[BX(0,0,0,a,b,h),CYS(2,c,r,h,h+k)];if(c[0]-r>=1)L.push(BX(0,0,h,P([.5,1]),b,h+.5));return{L,A:[ARC(2,c,r,[h,h+k])],v2:1}},
  (P)=>{const b=P([2.5,3,3.5]),r=P([1,1.5]),h=r+P([.5,1]),c=2.5;return{L:[BX(0,0,0,c-r,b,h),BX(c+r,0,0,5,b,h),BX(c-r,0,r,c+r,b,h),...CYH(1,[c,0],r,0,b,0,2),BX(P([2,3,3.5]),P([0,1,1.5]),h,5,b,h+P([1,1.5]))],A:[ARC(1,[c,0],r,[0,b],0,2)],v2:1}}],
 2:[
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([.5,1]),r=P([1.5,2]),t=P([1,1.5]),c=a/2,z=h+P([1,1.5]);return{L:[BX(0,0,0,a,b,h),BX(c-r,b-t,h,c+r,b,z),CYS(1,[c,z],r,b-t,b,0,2),BX(0,0,h,P([1,1.5]),1,h+P([.5,1]))],A:[ARC(1,[c,z],r,[b-t,b],0,2)],v2:1}},
  (P)=>{const h=P([.5,1]),r=1.5,c=P([1.5,2.5,3.5]),k=P([1.5,2]),L=[BX(0,0,0,5,4,h),BX(c-r,2,h,c+r,4,h+k),CYS(2,[c,2],r,h,h+k,2,4)];if(c<2)L.push(BX(3,P([2,2.5]),h,5,4,h+P([.5,1])));if(c>3)L.push(BX(0,P([2,2.5]),h,2,4,h+P([.5,1])));return{L,A:[ARC(2,[c,2],r,[h,h+k],2,4)],v2:1}},
  (P)=>{const b=P([3,3.5]),r=P([1,1.5]),h=r+P([.5,1]),x=P([1,1.5]);return{L:[BX(0,0,0,x,b,h),...CYH(1,[x+r,0],r,0,b,1,2),BX(x,0,r,x+r,b,h),YPR([[x+r,r],[5,r],[5,h],[x+r,h]],0,b),BX(4.5,0,0,5,b,r),YPR([[0,h],[x+r,h],[0,h+P([1,1.5])]],P([.5,1]),b)],A:[ARC(1,[x+r,0],r,[0,b],1,2)],v2:1}}],
 3:[
  (P)=>{const a=P([4,5]),b=P([3,4]),h=P([.5,1]),r=1.5,s=P([.5,.75]),c=a/2,z=h+1.5,y=b-1;return{L:[BX(0,0,0,a,b,h),BX(c-r,y,h,c-s,b,z),BX(c+s,y,h,c+r,b,z),BX(c-s,y,h,c+s,b,z-s),...CYH(1,[c,z],s,y,b,2,4),...CYA(1,[c,z],s,r,y,b,0,2),XPR([[y-P([1,1.5]),h],[y,h],[y,z-s]],c-.5,c+.5)],A:[ARC(1,[c,z],r,[y,b],0,2),ARC(1,[c,z],s,[y,b],0,4)]}},
  (P)=>{const a=P([4,5]),r=P([1.5,2]),h=P([.5,1]),y=P([0,.5]),w=P([0,1])?a:a-1.5;return{L:[BX(0,0,0,a,4,h),BX(0,y+r,h,a,4,h+r),CYS(0,[y+r,h],r,0,w,1,2),BX(a-1.5,y+r,h+r,a,4,h+r+P([.5,1]))],A:[ARC(0,[y+r,h],r,[0,w],1,2)]}},
  (P)=>{const h=P([1,1.5]),r=1.5,k=P([1.5,2]),c=[2.5,2];return{L:[BX(0,.5,0,5,3.5,h),CYS(2,c,r,h,h+k),YPR([[0,h],[1,h],[0,h+k-.5]],1.5,2.5),YPR([[4,h],[5,h],[5,h+P([.5,1])]],1,3)],A:[ARC(2,c,r,[h,h+k])],v2:1}}],
 4:[
  (P)=>{const h=P([1,1.5]),l=P([3.5,5]),L=[BX(0,1,0,5,4,h),CYS(0,[2.5,h],1.5,0,l,0,2),BX(P([.5,1]),0,0,P([2,2.5]),1,h)];if(l<5)L.push(BX(l,1,h,5,4,h+P([2,2.5])));else L.push(XPR([[0,0],[1,0],[1,h]],3.5,5));return{L,A:[ARC(0,[2.5,h],1.5,[0,l],0,2)]}},
  (P)=>{const z=.5+P([1,1.5]),k=P([1,1.5]),c=[2.5,2];return{L:[BX(0,0,0,5,4,.5),CYS(2,c,2,.5,z),CYS(2,c,2,z,z+k,0,2),BX(2,P([.5,1]),z,3,2,z+P([.5,1]))],A:[ARC(2,c,2,[.5,z]),ARC(2,c,2,[z+k],0,2)],v2:1}},
  (P)=>{const r=P([1,1.5]),h=r+.5,y=P([1,1.5]),k=P([1,1.5]),c=2.5;return{L:[BX(0,y,0,c-r,4,h),BX(c+r,y,0,5,4,h),BX(c-r,y,r,c+r,4,h),...CYH(1,[c,0],r,y,4,0,2),XPR([[y,h],[4,h],[4,h+k],[(y+4)/2,h+k]],0,5),BX(0,0,0,P([.5,1]),y,P([.5,1])),YPR([[c+r,0],[5,0],[5,r]],.5,y)],A:[ARC(1,[c,0],r,[y,4],0,2)]}}],
 5:[
  (P)=>{const h=P([1.5,2]),l=P([3,3.5]),c=P([1.5,2]);return{L:[BX(0,0,0,c-1,4,h),BX(c+1,0,0,5,4,h),BX(c-1,0,1,c+1,4,h),...CYH(1,[c,0],1,0,4,0,2),CYS(0,[2.5,h],1.5,0,l,0,2),BX(l,1,h,5,4,h+1.5+P([.5,1])),XPR([[0,h],[1,h],[1,h+P([1,1.5])]],l,5)],A:[ARC(1,[c,0],1,[0,4],0,2),ARC(0,[2.5,h],1.5,[0,l],0,2)]}},
  (P)=>{const h=P([.5,1]),c=P([2,3]),r=1.5,s=P([.5,.75]),z=h+1.5,L=[BX(0,1,0,5,4,h),BX(1,0,0,4,1,h),CYS(2,[1,1],1,0,h,2,3),CYS(2,[4,1],1,0,h,3,4),BX(c-r,3,h,c-s,4,z),BX(c+s,3,h,c+r,4,z),BX(c-s,3,h,c+s,4,z-s),...CYH(1,[c,z],s,3,4,2,4),...CYA(1,[c,z],s,r,3,4,0,2)];L.push(c<2.5?YPR([[c+r,h],[5,h],[c+r,z]],3,4):YPR([[0,h],[c-r,h],[c-r,z]],3,4),BX(c-.5,P([1.5,2]),h,c+.5,3,h+P([.25,.5])));return{L,A:[ARC(2,[1,1],1,[0,h],2,3),ARC(2,[4,1],1,[0,h],3,4),ARC(1,[c,z],r,[3,4],0,2),ARC(1,[c,z],s,[3,4],0,4)],v2:1}},
  (P)=>{const h=P([.5,1]),k=P([1.5,2]),r=1.5,z=h+k,q=P([.5,1]);return{L:[BX(0,0,0,5,4,h),BX(0,2,h,3,4,z),CYS(2,[1.5,2],r,h,z,2,4),PYR(.5,2,2.5,4,z,P([1,1.25])),YPR([[3,h],[5,h],[3,z]],2.5,4),BX(3.5,0,h,5,1.5,h+q)],A:[ARC(2,[1.5,2],r,[h,z],2,4)],v2:1}}]};
const TPX={1:['iso'],2:['mil45','cav45'],3:['din','mil30','mil60','cav30','cav60'],4:['din2','cav45D','cav60D','din'],5:['mil90','mil0','cav15D','cav15','din2']};
const TPK={iso:()=>TER.iso(),din:()=>TER.din(),din2:()=>TER.din2(),mil45:()=>TER.mil(45),mil30:()=>TER.mil(30),mil60:()=>TER.mil(60),mil90:()=>TER.mil(90),mil0:()=>TER.mil(0),cav45:()=>TER.cav(45),cav30:()=>TER.cav(30),cav60:()=>TER.cav(60),cav15:()=>TER.cav(15),cav45D:()=>TER.cav(45,.5,'D'),cav60D:()=>TER.cav(60,.5,'D'),cav15D:()=>TER.cav(15,.5,'D')};
const TPF={iso:['iso'],din:['din','din2'],cav:['cav45','cav30','cav60','cav45D','cav60D','cav15D'],mil:['mil45','mil30','mil60','mil90','mil0']};
const genC=v=>memo('gen'+[v.seed,v.lv,v.cx,v.t,v.nv,v.fg].join(),()=>{const r=rng(v.seed),P=a=>pick(r,a);for(let i=0;i<4;i++)r();
  const ks=v.t==='A'?TPX[v.cx]:TPF[v.t].slice(0,Math.max(1,Math.min(TPF[v.t].length,v.cx+1)));const tk=P(ks);const T=TPK[tk]();
  const F=(v.fg==='c'?[]:FAM[v.lv]).concat(v.fg==='p'?[]:FAC[v.lv]);let g=null,B=null;for(let i=0;i<80;i++){const q=P(F)(P);if(v.nv==='2'&&!q.v2&&i<50)continue;let L=q.L,Ar=q.A||[];if(T.sd==='D'){L=MIRX(L,5);Ar=Ar.map(a=>arM(a,p=>[5-p[0],p[1],p[2]],w=>[-w[0],w[1],w[2]]))}const m=bb3(L.flatMap(b=>b.V)),d=[-m[0][0],-m[1][0],-m[2][0]];if(d.some(x=>Math.abs(x)>1e-9)){L=L.map(b=>MVS(b,p=>add(p,d)));Ar=Ar.map(a=>arM(a,p=>add(p,d),w=>w))}const b=PCC(L,Ar);if(b.a>5.01||b.b>4.51||b.h>4.76)continue;const ln=tk!=='mil90'&&tk!=='mil0'&&b.F.some(f=>!f.cv&&Math.abs(dot(f.n,T.d))<.03&&parea(f.p)>.4);if(!B||!ln){g=q;B=b}if(!ln)break}
  B.uid='g'+[v.seed,v.lv,v.cx,v.t,v.nv,v.fg].join();B.v2=g.v2&&(v.nv==='2'||(v.nv==='A'&&v.cx>=3&&r()<.5))?1:0;
  const lo=B.V.filter(p=>p[2]<1e-6&&!(B.arcs||[]).some(a=>onA(a,p))),ex=lo.filter(p=>(p[0]<1e-6||p[0]>B.a-1e-6)&&(p[1]<1e-6||p[1]>B.b-1e-6));/* P sempre en un vèrtex vist, com a les PAU */const oc=mkOcc(B.F,T.d),vs=L=>L.filter(p=>!oc(p)),c0=[vs(ex),vs(lo),vs(B.V)].find(L=>L.length)||lo;B.p0=P(c0);return{T,B}});
const vsK=g=>g.B.v2?['P','A']:['P','A',g.T.sd];
const GNM=v=>['Enunciat'].concat((genC(v).B.arcs?gcNm(genC(v).B):NMS).slice(1));
const gK=(v,g)=>v.k!=null&&gcA(g.B).includes(v.st)?v.k/100:1;
const genSync=v=>{const N=GNM(v),c=LS.find(l=>l.id==='gen').c.find(c=>c.k==='st');if(v.st>N.length-1)v.st=N.length-1;const t=N.map((n,i)=>[i,(i+1)+'. '+n]);if(c.o.map(x=>x[1]).join()===t.map(x=>x[1]).join())return false;c.o=t;return true};
const genUI=v=>{if(genSync(v)&&typeof cur!=='undefined'&&cur&&cur.id==='gen'){buildCtl();setTimeout(()=>syncCtl(),0)}};
const tAn=T=>T.id==='mil'?' (X a '+f2(T.gx)+'° i Y a '+f2(T.gy)+'° de l’horitzontal)':T.id==='cav'?' (Y a '+f2(T.gy>90?180-T.gy:T.gy)+'° de l’horitzontal)':'';
/* enunciat: [dades, què es demana] */
function GDQ(v,g){const T=g.T;
  return[[(g.B.v2?'La figura ve donada per la projecció horitzontal i la vertical':'La figura ve donada per la projecció horitzontal, la vertical i el perfil '+(T.sd==='D'?'dret':'esquerre'))+', a escala 1:1 i en centímetres.','Terna: '+T.nl+tAn(T)+'.'],
    'Interpreta la figura i dibuixa’n l’axonometria amb la terna indicada, a escala doble, de manera que el punt '+(g.B.v2?'p-p′':'p-p′-p″')+' quedi situat a P. Pren les mides en les direccions dels eixos i representa només les línies visibles.'+(g.B.arcs?' Troba les el·lipses per punts, abatent cada cercle amb el quadrat circumscrit i les seves diagonals, i deixa la construcció a la vista.':'')]}
const genStp=(v,g)=>stgTx(g.B,g.T,'z',2).slice(1);
/* dibuix al full del pas s (0: enunciat). o.E: escala; o.only: només l'axonometria */
function gen2(S,v,g,st,t){const T=g.T,E=2,s=stC(g.B,st);
  const B=g.B,y=LAY(B,T,E,!B.v2,0,gcX(B,T,AXM(T,B,E))),f=y.f;frm2(S,y.fr);vws(S,B,T,{v:vsK(g)});vAx(S,B);mrk(S,B,T,vsK(g));trn(S,T,y.c,1.5,{an:T.id==='mil'||T.id==='cav'?1:0,d5:1});if(s===4)lvl(S,B,T,'z');if(B.arcs)vArc(S,B,T,s,vsK(g));
  if(!s)pt(S,f(B.p0),C.acc,'P',5);else stg(S,B,T,s,t,'z',f,{E})}
LS.push({id:'gen',bk:4,t:'Exercici aleatori',ex:1,l1:'La figura a l’espai',l2:'Enunciat i resolució',cam:[-.8,.4],pad:.6,
  cap:'Exercicis nous cada vegada, amb el format de les PAU de Catalunya: la figura ve donada per les vistes i s’ha de dibuixar amb una terna concreta, a escala doble i situant un punt a P. La dificultat canvia la figura (de prismes rectes a plans oblics i volums que se superposen), que també pot tenir cercles, semicercles i arcs; la complexitat, la terna i les vistes que es donen. Resol-lo a mà abans de mirar la solució.',
  steps:v=>{const g=genC(v),Q=GDQ(v,g);return['<span class="gq"><span class="gp">'+Q[0].join(' ')+'</span><span class="gh">'+'Es demana'+'</span><span class="gp">'+Q[1]+'</span><span class="gt">'+'Resol-lo en paper i després avança pas a pas fins a la solució.'+'</span></span>'].concat(genStp(v,g))},leg:LEG.map(l=>l[0]==='hz'?['hz','Projecció horitzontal i diagonals']:l[0]==='vt'?['vt','Projecció vertical i cercle abatut']:l),
  c:[STP('Enunciat',...NMS.slice(1)),sg('lv','Dificultat',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],2),sg('cx','Complexitat',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],2),sg('t','Terna',[['A','Qualsevol'],...TSG],'A'),sg('fg','Figures',[['A','Totes'],['c','Amb cercles o arcs'],['p','Sense cercles']],'A'),sg('nv','Vistes donades',[['A','Qualsevol'],['3','Projecció horitzontal, vertical i perfil'],['2','Projeccions horitzontal i vertical']],'A'),{...sl('k','Moviment',0,100,2,100,'%'),sh:v=>gcA(genC(v).B).includes(v.st)}],
  au:v=>[['k',gcA(genC(v).B)]],
  btn:[['Nou exercici',v=>{v.seed=NS();v.st=0}],['− Dificultat',v=>{v.lv=Math.max(1,v.lv-1);v.seed=NS();v.st=0}],['+ Dificultat',v=>{v.lv=Math.min(5,v.lv+1);v.seed=NS();v.st=0}],['− Complexitat',v=>{v.cx=Math.max(1,v.cx-1);v.seed=NS();v.st=0}],['+ Complexitat',v=>{v.cx=Math.min(5,v.cx+1);v.seed=NS();v.st=0}],['Exportar enunciat i solució (PDF)',v=>{savePDF(v)}]],
  on(v,k){if(k==='k')return;if(k!=='st')v.st=0},
  a(v,S){genUI(v);const g=genC(v);stg3(S,g.B,g.T,stC(g.B,v.st),gK(v,g),'z',{v:vsK(g)});gcF(S,g.B,g.T);const cm=[g.T.sd==='D'?.8:-.8,.4];if(this.sd!==g.T.sd){this.sd=g.T.sd;this.cam=cm;cam.yaw=cm[0];cam.pitch=cm[1]}return fit3(S,cm)},
  b(v,S){S.srt=1;const g=genC(v);gen2(S,v,g,v.st,gK(v,g));return bnd(S,.6)},
  o(v){const g=genC(v),T=g.T,L=[['Terna',T.nm],['Coeficients X, Y, Z',T.k.map(kTx).join(' · ')],['Escala','2:1']];if(v.st>=2)L.push(['Prisma a escala doble',[g.B.a*T.k[0]*2,g.B.b*T.k[1]*2,g.B.h*T.k[2]*2].map(f2).join(' × ')+' cm']);L.push(['Dificultat · complexitat',v.lv+' · '+v.cx]);return L}});
const gnm=v=>genC(v).B.arcs?'Figura amb cercles a partir de les vistes':'Figura a partir de les vistes';


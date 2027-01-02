/* ---------- lliçons ---------- */

/* etiquetes de dos punts que poden coincidir en una vista */
function lab2p(S,V,a,b,na,nb,c=C.ink){const p=VP(V,a),q=VP(V,b);if(d2(p,q)<1e-6)pt(S,p,c,na+SB(V.id)+' ≡ '+nb+SB(V.id),3.2);else{pt(S,p,c,na+SB(V.id),3.2);pt(S,q,c,nb+SB(V.id),3.2)}}
/* angle entre la recta pq i una direcció u del full */
function angL(S,p,q,u,r,lab,col){if((q[0]-p[0])*u[0]+(q[1]-p[1])*u[1]<0)u=[-u[0],-u[1]];ln(S,p,add2(p,mul2(u,r+.5)),A(C.mute,.95),1.1,'dd');angM(S,p,Math.atan2(u[1],u[0]),a2(p,q),r,lab,col)}
const RTN={h:'Horitzontal',f:'Frontal',v:'Vertical',p:'De punta',l:'De perfil',o:'Obliqua'};
const PLN={h:'Horitzontal',f:'Frontal',v:'Vertical (projectant horitzontal)',c:'De cantell (projectant vertical)',l:'De perfil',o:'Oblic'},PLD={t:'Tres punts (triangle)',p:'Dues rectes paral·leles',s:'Dues rectes secants'};
function plB(tp,th,ph){const t=th*R,f=ph*R;switch(tp){case'h':return{u:[Math.cos(t),-Math.sin(t),0],w:[Math.sin(t),Math.cos(t),0]};case'f':return{u:[Math.cos(t),0,Math.sin(t)],w:[-Math.sin(t),0,Math.cos(t)]};
  case'v':return{u:[Math.cos(t),-Math.sin(t),0],w:[0,0,1]};case'c':return{u:[Math.cos(f),0,Math.sin(f)],w:[0,1,0]};case'l':return{u:[0,-1,0],w:[0,0,1]};default:return PB(th,ph)}}
const FIGT=[[-1.9,-1.1],[2,-1.4],[.3,1.6]],FIGP=[[[-1.9,-1.4],[-.7,1.5]],[[.6,-1.6],[1.8,1.3]]],FIGS=(()=>{const I=[0,.1],u=nrm2([1,.55]),w=nrm2([-.45,1]);return[[add2(I,mul2(u,-2.1)),add2(I,mul2(u,2.1))],[add2(I,mul2(w,-1.6)),add2(I,mul2(w,1.6))]]})();
/* recta de nivell (cota o allunyament constant) d'un pla donat per rectes */
function levL(lines,ax){let val=lines.flat().reduce((s,p)=>s+p[ax],0)/lines.flat().length;const P=[];/* si totes les rectes es tallen a aquesta altura, se'n tria una altra */{const c=lines.map(([a,b])=>Math.abs(b[ax]-a[ax])<1e-9?null:lerp(a,b,(val-a[ax])/(b[ax]-a[ax]))).filter(Boolean);if(c.length>=2&&len(sub(c[0],c[1]))<1e-6)val+=.6*Math.min(...lines.map(([a,b])=>Math.abs(b[ax]-a[ax])/2).filter(x=>x>1e-9))}lines.forEach(([a,b])=>{const da=b[ax]-a[ax];if(Math.abs(da)<1e-9)return;const t=(val-a[ax])/da;P.push({p:lerp(a,b,t),t,a,b})});return P.length>=2&&len(sub(P[0].p,P[1].p))>1e-6?{P:P[0].p,Q:P[1].p,X:P}:null}
function levC(S,h,ax,nm){if(!h)return;hfC(S,h,ax,nm);const Va=ax===2?VV:VH,Vb=ax===2?VH:VV;gln(S,VP(Va,h.P),VP(Vb,h.P));gpt(S,VP(Va,h.P),1,'',2.4);gpt(S,VP(Vb,h.P),1,'',2.4);
  if(h.X)h.X.forEach(x=>{if(x.t<-1e-6||x.t>1+1e-6){const e=x.t<0?x.a:x.b;[VH,VV].forEach(V=>gln(S,VP(V,e),VP(V,x.p),.8,1))}})}
const LS=[
L2({id:'punt',bk:0,t:'El punt: projeccions i sistema directe',l1:'Els punts i els plans de projecció',l2:'Dièdric directe',cam:[-.55,.32],anim:'g',np:1,
 cap:'El sistema dièdric representa l’espai amb dues projeccions ortogonals: la projecció horitzontal, sobre el pla horitzontal, i la projecció vertical, sobre el pla vertical. Totes dues es dibuixen al mateix full, unides per línies de referència. En el sistema directe no es dibuixa la línia de terra, perquè la posició dels plans de projecció no importa: les mides es prenen com a increments d’altura (cotes) i de distància (allunyaments) entre punts.',
 steps:T_PUNT,leg:[['ink','Punts'],['hz','Projecció horitzontal'],['vt','Projecció vertical (₂)'],['gr','Projectants, referències i increments'],['mute','Plans de referència (traç i punt)']],
 c:[STP('Els punts a l’espai','Projeccions horitzontal i vertical al full','Increments d’altura i de distància'),sl('aA','Allunyament d’A',.5,4,.5,1.5,'m'),sl('cA','Cota d’A',.5,4,.5,3,'m'),sl('aB','Allunyament de B',.5,4,.5,3,'m'),sl('cB','Cota de B',.5,4,.5,1,'m'),sl('g','Gir del PV cap al PH (model)',0,90,5,0,'°')],au:[['g',[1],0]],
 mk:v=>({A:Q(-1.6,v.aA,v.cA),B:Q(1.6,v.aB,v.cB)}),
 d3(S,m,v){const g=v.g*R,rv=p=>[p[0],p[2]*Math.sin(g),p[2]*Math.cos(g)],K=3.6;
   pg(S,[[-K,-4.8,0],[K,-4.8,0],[K,0,0],[-K,0,0]],A(mix(C.panel,C.mute,.35),.4),A(C.mute,.5),1,1);
   pg(S,[rv([-K,0,0]),rv([K,0,0]),rv([K,0,4.6]),rv([-K,0,4.6])],A(mix(C.panel,C.hz,.3),.4),A(C.hz,.5),1,1);
   tx(S,rv([-K,0,4.6]),'PV',C.hz,[6,12]);tx(S,[-K,-4.8,0],'PH',C.mute,[6,-10]);
   if(v.st>=2){const a=m.A[2]>m.B[2]?m.A:m.B,z=Math.min(m.A[2],m.B[2]);if(a[2]-z>1e-6){ln(S,[a[0],a[1],z],a,A(C.gr,.6),3.2);tx(S,[a[0],a[1],(a[2]+z)/2],'increment d’altura',C.gr,[a[0]<0?-10:10,0],a[0]<0?'right':'left')}const n=m.A[1]<m.B[1]?m.A:m.B,y=Math.max(m.A[1],m.B[1]);if(y-n[1]>1e-6){ln(S,[n[0],n[1],0],[n[0],y,0],A(C.gr,.6),3.2);tx(S,[n[0],(n[1]+y)/2,0],'increment de distància',C.gr,[n[0]<0?-10:10,6],n[0]<0?'right':'left')}}
   [[m.A,'A'],[m.B,'B']].forEach(([P,n])=>{const h=fH(P),w=fV(P);pt(S,P,C.ink,n,4.2);gln(S,P,h);gln(S,P,w);pt(S,h,C.hz,n+'₁',3);pt(S,rv(w),C.vt,n+'₂',3);
     if(g){let q=w;for(let i=1;i<=14;i++){const gi=g*i/14,r=[w[0],w[2]*Math.sin(gi),w[2]*Math.cos(gi)];gln(S,q,r,.7);q=r}}
     if(v.st>=1){gln(S,h,fL(P),.5);gln(S,rv(w),fL(P),.5)}})},
 d2(S,m,v){[[m.A,'A'],[m.B,'B']].forEach(([p,n])=>lab12(S,p,n,C.ink,3.6,v.st>=1));
   const ya=Math.max(m.A[1],m.B[1]),yb=Math.min(m.A[1],m.B[1]),za=Math.min(m.A[2],m.B[2]),zb=Math.max(m.A[2],m.B[2]);
   tx(S,[-3,(ya+yb)/2],'proj. horitzontal',C.mute,[0,0],'right');tx(S,[-3,(za+zb)/2],'proj. vertical',C.mute,[0,0],'right');
   if(v.st>=2){const hi=m.A[2]>m.B[2]?m.A:m.B,fr=m.A[1]<m.B[1]?m.A:m.B,side=p=>p[0]<0?[[-10,0],'right']:[[10,0],'left'];
     ln(S,[-2.6,za],[2.6,za],A(C.mute,.95),1.1,'dd');ln(S,[-2.6,ya],[2.6,ya],A(C.mute,.95),1.1,'dd');tx(S,[-2.6,za],'pla horitzontal de referència',C.mute,[0,-11]);tx(S,[-2.6,ya],'pla frontal de referència',C.mute,[0,12]);
     if(zb-za>1e-6){ln(S,[hi[0],za],[hi[0],zb],A(C.gr,.6),3.2);const s=side(hi);tx(S,[hi[0],(za+zb)/2],'increment d’altura: '+f2(zb-za)+' m',C.gr,s[0],s[1])}
     if(ya-yb>1e-6){ln(S,[fr[0],ya],[fr[0],yb],A(C.gr,.6),3.2);const s=side(fr);tx(S,[fr[0],(ya+yb)/2],'increment de distància: '+f2(ya-yb)+' m',C.gr,s[0],s[1])}}},
 out:(v,m)=>[['Increment d’altura (B − A)',f2(v.cB-v.cA)+' m'],['Increment de distància (B − A)',f2(v.aB-v.aA)+' m'],['Distància AB',f2(len(sub(m.B,m.A)))+' m']]}),

L2({id:'recta',bk:0,t:'La recta: tipus i veritable magnitud',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.3],
 cap:'Una recta es dibuixa amb les seves dues projeccions, r₁ i r₂. Segons la posició, s’anomena horitzontal (cota constant), frontal (allunyament constant), vertical, de punta (perpendicular al PV), de perfil (en un pla perpendicular als dos plans de projecció) o obliqua. De la posició depèn en quina vista es veu en veritable magnitud i quins angles s’hi poden mesurar.',
 steps:v=>[T_RECTA[0],T_RECTA[1],T_RECTA[2]+(T_RECTA9[v.tp]||'')],leg:LEG,
 c:[STP('La recta a l’espai','Projeccions','VM i angles'),sg('tp','Tipus de recta',[['h','Horitzontal'],['f','Frontal'],['v','Vertical'],['p','De punta'],['l','De perfil'],['o','Obliqua']],'o'),sl('L','Longitud d’AB',2,5,.5,4,'m'),sl('th','Direcció en projecció horitzontal',10,80,5,35,'°'),sl('ph','Pendent (angle amb el PH)',10,80,5,35,'°'),PRP],
 mk:v=>{const L=v.L,t=v.th*R,f=v.ph*R;let A0,d;
   switch(v.tp){case'h':A0=Q(-1.6,1,2.6);d=[Math.cos(t),-Math.sin(t),0];break;case'f':A0=Q(-1.6,2.2,.8);d=[Math.cos(f),0,Math.sin(f)];break;case'v':A0=Q(0,2,.6);d=[0,0,1];break;
     case'p':A0=Q(0,.8,2.4);d=[0,-1,0];break;case'l':A0=Q(0,.8,.8);d=[0,-Math.cos(f),Math.sin(f)];break;default:A0=Q(-1.6,1,.8);d=[Math.cos(f)*Math.cos(t),-Math.cos(f)*Math.sin(t),Math.sin(f)]}
   const B=add(A0,mul(d,L)),aH=Math.asin(Math.min(1,Math.abs(d[2])))/R,aV=Math.asin(Math.min(1,Math.abs(d[1])))/R,vm={h:'1',f:'2',v:'2',p:'1',l:'3',o:'3'}[v.tp];
   let W=null;if(v.tp==='l')W=chg(VV,[1,0],[A0,B],1.4,'3');else if(v.tp==='o')W=chg(VH,pk(prp([B[0]-A0[0],B[1]-A0[1]])),[A0,B],1.2,'3');
   return{A:A0,B,d,W,aH,aV,vm,tp:v.tp,bx:box([A0,B,Q(-2.6,.4,.3),Q(2.6,3.6,4.4)],1)}},
 d3(S,m,v){const c=v.st>=2?C.acc:C.ink;if(v.pr&&v.st>=1){seg3(S,m.A,m.B,c,2.4);proj3(S,m.A,'A',C.ink,.6);proj3(S,m.B,'B',C.ink,.6)}else{ln(S,m.A,m.B,c,2.4);pt(S,m.A,C.ink,'A',3.6);pt(S,m.B,C.ink,'B',3.6)}
   if(v.st>=2&&m.W){const F=auxPl3(S,m.W,[m.A,m.B],{nm:'AB',t:m.tp==='l'?'pla de perfil':'nou pla de projecció'});const a=F(m.A),b=F(m.B),d=sub(b,a);ln(S,a,b,C.acc,3);ang3(S,a,[d[0],d[1],0],d,.9,C.acc,fg(m.aH));tx(S,lerp(a,b,.5),'VM',C.acc,[-10,-10],'right')}
   /* la projecció que és en VM, amb l'angle que s'hi veu */
   if(v.st>=2&&!m.W){const h=m.vm==='1',f=h?fH:fV,a=f(m.A),b=f(m.B),d=sub(b,a);ln(S,a,b,C.acc,3.2);gln(S,m.A,a,.9);gln(S,m.B,b,.9);tx(S,lerp(a,b,.5),'VM',C.acc,[-10,-10],'right');if(m.tp==='h'||m.tp==='f')ang3(S,a,[d[0],0,0],d,.9,C.acc,fg(h?m.aV:m.aH));
     /* l'altra projecció forma 90° amb les línies de referència */
     if(m.tp==='h'||m.tp==='f')[m.A,m.B].forEach((p,i)=>{const g=h?fV:fH,q=g(p),e=h?[0,0,-1]:[0,1,0],w=[i?-1:1,0,0],s=.26,x=add(q,mul(w,s)),y=add(q,mul(e,s)),z=add(x,mul(e,s));ln(S,q,add(q,mul(e,.8)),A(C.gr,.9),1.2,'dot');ln(S,x,z,C.acc,1.6);ln(S,z,y,C.acc,1.6);if(!i)tx(S,add(q,mul(add(w,e),s)),'90°',C.acc,[12,10])})}},
 d2(S,m,v){const A0=m.A,B=m.B,vm=v.st>=2;[VH,VV].forEach(V=>lab2p(S,V,A0,B,'A','B'));gln(S,VP(VH,A0),VP(VV,A0),.7);gln(S,VP(VH,B),VP(VV,B),.7);
   if(v.st>=1)[VH,VV].forEach(V=>{const p=VP(V,A0),q=VP(V,B),is=vm&&m.vm===V.id;if(d2(p,q)>1e-6){ln(S,p,q,is?C.acc:vcol(V),is?2.8:2);tx(S,q,'r'+SB(V.id),vcol(V),[10,10])}else tx(S,p,'r'+SB(V.id)+' és un punt',vcol(V),[10,12])});
   if(!vm)return;const p1=VP(VH,A0),q1=VP(VH,B),p2=VP(VV,A0),q2=VP(VV,B);
   /* la projecció paral·lela a la direcció de les vistes forma 90° amb les línies de referència */
   if(m.tp==='h'||m.tp==='f')[[m.A,1],[m.B,-1]].forEach(([p,s])=>{const h=m.tp==='h',q=VP(h?VV:VH,p),e=[0,h?-1:1];rtM(S,q,[s,0],e,.26);if(s>0)tx(S,[q[0]+.3,q[1]+e[1]*.3],'90°',C.acc,[6,h?8:-8])});
   if(m.tp==='h'){angL(S,p1,q1,[1,0],.9,fg(m.aV));tx(S,mul2(add2(p1,q1),.5),'VM',C.acc,[-14,-10],'right')}
   if(m.tp==='f'){angL(S,p2,q2,[1,0],.9,fg(m.aH));tx(S,mul2(add2(p2,q2),.5),'VM',C.acc,[-12,-10],'right')}
   if(m.tp==='v')tx(S,mul2(add2(p2,q2),.5),'VM',C.acc,[10,0]);if(m.tp==='p')tx(S,mul2(add2(p1,q1),.5),'VM',C.acc,[10,0]);
   if(m.W){const W=m.W;xfer(S,W,m.tp==='l'?VH:VV,[A0,B],{nm:'AB'});const p3=VP(W,A0),q3=VP(W,B);ln(S,p3,q3,C.acc,2.8);pt(S,p3,C.ink,'A₃',3.2);pt(S,q3,C.ink,'B₃',3.2);tx(S,mul2(add2(p3,q3),.5),'r₃ en VM',C.acc,[10,8]);
     if(m.tp==='l'){angL(S,p3,q3,[1,0],.8,fg(m.aH));tx(S,p3,'perfil',C.mute,[0,26],'center')}else angL(S,p3,q3,prp(W.k),.8,fg(m.aH))}},
 out:(v,m)=>[['Tipus',RTN[v.tp]],['Veritable magnitud a',{'1':'projecció horitzontal (r₁)','2':'projecció vertical (r₂)','3':v.tp==='l'?'perfil (r₃)':'nova proj. vertical (r₃)'}[m.vm]],['Longitud real d’AB',f2(v.L)+' m'],['Angle amb el PH',fg(m.aH)],['Angle amb el PV',fg(m.aV)]]}),

L2({id:'pla',bk:0,t:'El pla: tipus i maneres de definir-lo',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.3],
 cap:'En el sistema directe, un pla es defineix amb tres punts (un triangle), amb dues rectes paral·leles o amb dues rectes secants, mai amb les traces. Segons la posició, s’anomena horitzontal, frontal, vertical, de cantell, de perfil o oblic. Per treballar-hi fem servir les seves rectes horitzontals i frontals.',
 steps:T_PLA,leg:LEG,
 c:[STP('El pla a l’espai','Projeccions','Rectes h i f','Característiques'),sg('tp','Tipus de pla',[['h','Horitzontal'],['f','Frontal'],['v','Vertical'],['c','De cantell'],['l','De perfil'],['o','Oblic']],'o'),sg('df','Definit per',[['t','Tres punts'],['p','Dues rectes paral·leles'],['s','Dues rectes secants']],'t'),sl('th','Direcció en projecció horitzontal',0,60,5,25,'°'),sl('ph','Pendent',15,75,5,40,'°'),PRP],
 mk:v=>{const b=plB(v.tp,v.th,v.ph),O=Q(0,2.9,2.4),M=L=>PT(O,b,L);let T=null,lines;
   if(v.df==='t'){T=M(FIGT);lines=[[T[0],T[1]],[T[1],T[2]],[T[2],T[0]]]}else lines=(v.df==='p'?FIGP:FIGS).map(s=>M(s));
   const pts=T||lines.flat(),n=nrm(cross(b.u,b.w)),hz=Math.abs(n[2])>.999?null:T?hfT(T,2):levL(lines,2),fr=Math.abs(n[1])>.999?null:T?hfT(T,1):levL(lines,1),vm={h:'1',f:'2',l:'3'}[v.tp]||'';
   let W=null;if(v.tp==='l')W=chg(VV,[1,0],pts,1.4,'3');else if(v.tp==='o'&&hz)W=chg(VH,pk([hz.Q[0]-hz.P[0],hz.Q[1]-hz.P[1]]),pts,1.2,'3');
   return{T,lines,pts,n,hz,fr,vm,W,tp:v.tp,aH:Math.acos(Math.min(1,Math.abs(n[2])))/R,aV:Math.acos(Math.min(1,Math.abs(n[1])))/R,bx:box(pts,1.3)}},
 d3(S,m,v){const pr=!!v.pr&&v.st>=1;if(pr&&v.st===1)m.pts.forEach((p,i)=>proj3(S,p,m.T?'ABC'[i]:'',C.ink,.7));if(m.T)tri3(S,m.T,{lab:'ABC',pr});else{pg(S,ordP(m.pts,m.n),A(C.f2||C.acc,.25),null,1,0);m.lines.forEach((s,i)=>{seg3(S,s[0],s[1],C.ink,2.4,pr);tx(S,s[1],'rs'[i],C.ink,[6,0])})}
   if(v.st>=2){hf3(S,m.hz,'h',pr);hf3(S,m.fr,'f',pr)}
   if(v.st>=3&&m.W){const F=auxPl3(S,m.W,m.pts,{nm:m.T?'ABC':'',t:m.tp==='l'?'pla de perfil':'nou pla de projecció'});if(m.T)pg(S,m.T.map(F),A(C.acc,.3),C.acc,1.8,2);else m.lines.forEach(s=>ln(S,F(s[0]),F(s[1]),C.acc,2))}
   /* pla paral·lel o perpendicular a un pla de projecció: en VM, o com una recta */
   if(v.st>=3&&!m.W&&m.tp!=='o'){const h=m.tp==='h'||m.tp==='v',f=h?fH:fV,P=m.pts.map(f);P.forEach((p,i)=>gln(S,m.pts[i],p,.9));if(m.vm){if(m.T)pg(S,P,A(C.acc,.35),C.acc,2.4,1);else m.lines.forEach(s=>ln(S,f(s[0]),f(s[1]),C.acc,2.8));tx(S,cen(P),'VM',C.acc,[0,0],'center')}
     else{let a=P[0],b=P[0],dm=-1;P.forEach(p=>P.forEach(q=>{const d=len(sub(p,q));if(d>dm){dm=d;a=p;b=q}}));ln(S,a,b,C.acc,3.4);tx(S,b,'es veu com una recta',C.acc,[8,12])}}},
 d2(S,m,v){const fig=(V,c,w,lab)=>{if(m.T)triV(S,m.T,V,{c,w,lab:lab?'ABC':null,fa:c===C.acc?.2:.1});else m.lines.forEach((s,i)=>{ln(S,VP(V,s[0]),VP(V,s[1]),c,w);if(lab)tx(S,VP(V,s[1]),'rs'[i]+SB(V.id),c,[8,8])})};
   const vm3=v.st>=3;if(!v.st){m.pts.forEach((p,i)=>lab12(S,p,m.T?'ABC'[i]:'',C.ink,3.2,.6));return}[VH,VV].forEach(V=>fig(V,vm3&&m.vm===V.id?C.acc:vcol(V),vm3&&m.vm===V.id?2.6:1.9,1));
   m.pts.forEach(p=>gln(S,VP(VH,p),VP(VV,p),v.st===1?.9:.5));
   if(v.st>=2){levC(S,m.hz,2,'h');levC(S,m.fr,1,'f')}
   if(vm3){if(m.tp==='v'||m.tp==='c'){const V=m.tp==='v'?VH:VV,P=m.pts.map(p=>VP(V,p));let a=0,b=0,dm=-1;P.forEach((p,i)=>P.forEach((q,j)=>{const dd=d2(p,q);if(dd>dm){dm=dd;a=i;b=j}}));ln(S,P[a],P[b],C.acc,3);tx(S,P[b],'es veu com una recta',C.acc,[10,10])}
     if(m.vm==='1'||m.vm==='2'){const V=m.vm==='1'?VH:VV;tx(S,VP(V,m.pts[0]),'VM',C.acc,[-12,14],'right')}
     if(m.W){const W=m.W;xfer(S,W,m.tp==='l'?VH:VV,m.pts,{ms:!!m.T,nm:m.T?'ABC':''});fig(W,C.acc,2.6,m.tp==='l');
       if(m.tp==='o'){const P=m.pts.map(p=>VP(W,p)),t=prp(W.k);P.sort((p,q)=>(p[0]*t[0]+p[1]*t[1])-(q[0]*t[0]+q[1]*t[1]));angL(S,P[0],P[P.length-1],t,.8,fg(m.aH));tx(S,P[P.length-1],'pla de cantell',C.acc,[10,10])}
       else tx(S,VP(W,m.pts[0]),'VM al perfil',C.acc,[-10,16],'right')}}},
 out:(v,m)=>[['Tipus',PLN[v.tp]],['Definit per',PLD[v.df]],['Veritable magnitud a',{'1':'projecció horitzontal','2':'projecció vertical','3':'perfil'}[m.vm]||'nova projecció vertical'],['Angle amb el PH',fg(m.aH)],['Angle amb el PV',fg(m.aV)]]}),

L2({id:'perp',bk:0,t:'Perpendicularitat i distàncies',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.55,.3],
 cap:'Una recta és perpendicular a un pla quan ho és a dues rectes del pla que s’intersequen. En dièdric fem servir l’horitzontal h i la frontal f del pla: n₁ ⟂ h₁ i n₂ ⟂ f₂. Per veure en veritable magnitud les distàncies mínimes (d’un punt a un pla, d’un punt a una recta o entre plans paral·lels), fem canvis de pla que deixen el pla de cantell o la recta de punta.',
 steps:v=>T_PERP[v.cs],leg:LEG,
 c:[STP('Enunciat','Pas 1','Pas 2','Resultat'),sg('cs','Cas',[['rp','Recta perpendicular a un pla'],['pe','Recta perpendicular donat un punt extern al pla'],['pr','Pla perpendicular a una recta'],['dpp','Distància punt–pla'],['dpr','Distància punt–recta'],['dll','Distància entre plans paral·lels']],'rp'),sl('th','Direcció en projecció horitzontal',-40,40,5,-20,'°'),sl('ph','Pendent',25,70,5,50,'°'),{...sl('dd','Distància',1,3,.25,2,'m'),sh:v=>v.cs!=='rp'},{...sl('mv','Situació de la perpendicular n',0,100,1,10,'%'),sh:v=>v.cs==='rp'&&v.st===3},PRP],
 anim:'mv',pl:v=>v.cs==='rp',au:v=>v.cs==='rp'?[['mv',[3],10]]:[],mk:v=>{const b=PB(v.th,v.ph),O=Q(.2,3,2.3);
   /* t0, f0, fi, ro i bk només els posa el generador: direcció i pendent de r, situació del peu I sobre AB, gir de P al voltant de r i costat */
   if(v.cs==='dpr'||v.cs==='pr'){const gn=v.t0!=null,t=(gn?v.t0:v.th+30)*R,f=(gn?v.f0:v.ph-15)*R,fi=gn?v.fi:.45,d=[Math.cos(f)*Math.cos(t),-Math.cos(f)*Math.sin(t),Math.sin(f)],A0=Q(-2.2,t<0?1.2+4.6*d[1]:1.2,f<0?.8-4.6*d[2]:.8),B=add(A0,mul(d,4.6)),F=lerp(A0,B,fi);let o=rotAx(nrm(cross(d,[0,0,1])),[0,0,0],d,(gn?v.ro:50)*R);if(o[1]>0)o=mul(o,-1);if(v.bk)o=mul(o,-1);
     const P=add(F,mul(o,v.dd)),W=chg(VH,pk(prp([B[0]-A0[0],B[1]-A0[1]])),[A0,B,P],1.2,'3'),a3=VP(W,A0),b3=VP(W,B),c1=[0,0];[A0,B,P].forEach(p=>{const q=VP(VH,p);c1[0]+=q[0]/3;c1[1]+=q[1]/3});
     const k4=pk([b3[0]-a3[0],b3[1]-a3[1]],sub2(a3,c1));let W2=chg(W,k4,[A0,B,P],1.2,'4');
     /* al generador, la segona vista va al costat on no trepitja les altres ni les seves referències */
     if(gn){const X=[A0,B,P,F],z=V=>X.map(p=>VP(V,p)),ok=V=>sepV(z(V),z(VH).concat(z(W)))&&sepV(z(V),z(VV));if(!ok(W2)){const Y=chg(W,[-k4[0],-k4[1]],[A0,B,P],1.2,'4');if(ok(Y))W2=Y}}
     /* pla perpendicular a r per P: triangle amb un costat sobre l'horitzontal h i un altre sobre la frontal f */
     if(v.cs==='pr'){const hd=nrm(cross(d,[0,0,1])),fd=nrm(cross(d,[0,1,0])),q=sub(F,P),c=dot(hd,fd),a=dot(q,hd),e=dot(q,fd),k=1-c*c,x=(a-c*e)/k,y=(e-c*a)/k,g=z=>(z<0?-1:1)*Math.max(1.2,2.1*Math.abs(z)),H1=add(P,mul(hd,g(x))),F1=add(P,mul(fd,g(y))),W3=chg(VH,pk(prp([B[0]-A0[0],B[1]-A0[1]])),[A0,B,P,H1,F1],1.2,'3');
       return{gn,cs:'pr',A:A0,B,P,I:F,H1,F1,T:[P,H1,F1],W:W3,d,x,y,dist:v.dd,bx:box([A0,B,P,F,H1,F1],1.2)}}
     return{gn,cs:'dpr',A:A0,B,P,I:F,W,W2,fi,dist:v.dd,bx:box([A0,B,P,F],1.2)}}
   if(v.cs==='dll'){if(v.oz)O[2]=v.oz;const[L1,L2]=v.tl||[[[-2.6,-1.1],[.5,-1.4],[-.9,1.5]],[[-.9,-.3],[2.5,-1],[1.5,1.5]]],T=PT(O,b,TGV(L1,v.tg)),n0=nT(T),n=n0[2]<0?mul(n0,-1):n0,gd=v.dd*(v.sg||1),T2=PT(add(O,mul(n,gd)),b,TGV(L2,v.tg)),J=sub(T2[0],mul(n,gd)),h=hfT(T,2),h2=hfT(T2,2),W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),T.concat(T2),1.2,'3');
     return{gn:v.tg!=null,cs:'dll',T,T2,h,h2,W,n,D:T2[0],J,dist:v.dd,bx:box(T.concat(T2),1.2)}}
   if(v.oz)O[2]=v.oz;const T=PT(O,b,TGV([[-2,-1.2],[2.1,-.8],[-.2,1.6]],v.tg)),n0=nT(T),n=n0[2]<0?mul(n0,-1):n0,I=PT(O,b,[v.io||[.15,.05]])[0],P=add(I,mul(n,v.dd*(v.sg||1))),hz=hfT(T,2),fr=hfT(T,1),E0=add(P,mul(n,.7)),E1=sub(I,mul(n,1.3));
   const W=chg(VH,pk([hz.Q[0]-hz.P[0],hz.Q[1]-hz.P[1]]),T.concat([P,I]),1.2,'3');
   /* recta n en moviment sobre el pla i unes quantes perpendiculars més */
   const ta=(v.mv||0)/100*TAU,N0=PT(O,b,TGV([[.75*Math.cos(ta),-.2+.55*Math.sin(ta)]],v.tg))[0],NS7=PT(O,b,[[-1.25,-.9],[-.9,-.1],[-.3,.9],[.15,.05],[.1,-.8],[.75,.35],[1.35,-.65]]);
   return{N0,NS7,sg:v.sg||1,cs:v.cs,gn:v.tg!=null,T,n,I,P,hz,fr,E0,E1,W,dist:v.dd,bx:box(T.concat([P,E1]),1.2)}},
 d3(S,m,v){if(m.cs==='pr'){const T=m.T,pr=!!v.pr;if(v.st>=3){tri3(S,T,{pr:false,c:C.acc,a:.35});line3(S,m.A,m.B,triF(T),C.ink,2.4);if(pr)seg3(S,m.A,m.B,'rgba(0,0,0,0)',1)}else seg3(S,m.A,m.B,C.ink,2.4,pr);tx(S,m.B,'r',C.ink,[6,0]);proj3(S,m.P,'P',C.ink,pr?.8:0);
     if(v.st>=1)[[m.H1,'h'],[m.F1,'f']].forEach(([q,n])=>{const a=lerp(m.P,q,-.35),c=lerp(m.P,q,1.15);ln(S,a,c,C.gr,2.2);tx(S,c,n,C.gr,[6,0]);if(pr)[[fH,'₁'],[fV,'₂']].forEach(([f,s])=>{ln(S,f(a),f(c),A(C.gr,.9),1.5);tx(S,f(c),n+s,C.gr,[6,-4])})});
     if(v.st===2){const F=auxPl3(S,m.W,[m.A,m.B,m.P],{E:[[m.A,m.B,C.ink,2.2],...tE(T).map(e=>[...e,C.acc,2.4])],nm:'ABP'});pt(S,F(m.I),C.acc,'I₃',3.2)}
     if(v.st>=2)proj3(S,m.I,'I',C.acc,pr&&v.st>=3?.8:0);if(v.st>=3)rt3(S,m.I,m.d,nrm(sub(m.P,m.I)),.3);return}
   if(m.cs==='dpr'){seg3(S,m.A,m.B,C.ink,2.4,!!v.pr);tx(S,m.B,'r',C.ink,[6,0]);proj3(S,m.P,'P',C.ink,v.pr?.8:0);if(v.st===1){const F=auxPl3(S,m.W,[m.A,m.B,m.P],{E:[[m.A,m.B,C.ink,2.2]],nm:'ABP'});tx(S,F(lerp(m.A,m.B,.5)),'r₃ (VM)',C.ink,[8,10])}
     if(v.st>=2){const F=auxPl3(S,m.W2,[m.A,m.B,m.P],{t:'pla perpendicular a r'}),a=F(m.A),p=F(m.P);ln(S,p,a,C.acc,3);pt(S,a,C.ink,'r₄',4);pt(S,p,C.ink,'P₄',3.2);tx(S,lerp(a,p,.5),'d',C.acc,[8,10])}if(v.st>=3){if(m.fi<0||m.fi>1)ln(S,m.fi<0?m.A:m.B,m.I,C.gr,1.6,1);seg3(S,m.P,m.I,C.acc,3,!!v.pr);pt(S,m.I,C.acc,'I',4)}return}
   if(m.cs==='dll'){tri3(S,m.T,{lab:'ABC',pr:!!v.pr});tri3(S,m.T2,{lab:'DEF',pr:!!v.pr,c:C.f3});if(v.st>=1){hf3(S,m.h,'h',!!v.pr);hf3(S,m.h2,'k',!!v.pr)}if(v.st>=2){const F=auxPl3(S,m.W,m.T.concat(m.T2),{pr:false,nm:'ABCDEF',G:[[m.T],[m.T2,C.f3]],L:v.st===2?m.T.concat(m.T2):[]});if(v.st>=3){const D=m.D,q=m.J;seg3(S,D,q,C.acc,3,0);if(v.pr){[fH,fV].forEach(f=>{ln(S,f(D),f(q),C.acc,2.8);gln(S,D,f(D),.6);gln(S,q,f(q),.6)});pt(S,fH(q),C.acc,'I₁',2.8);pt(S,fV(q),C.acc,'I₂',2.8)}pt(S,q,C.acc,'I',3.8);gln(S,D,F(D),.9);gln(S,q,F(q),.9);ln(S,F(D),F(q),C.acc,3);pt(S,F(q),C.acc,'I₃',3);tx(S,lerp(D,q,.5),'d',C.acc,[9,0]);tx(S,F(lerp(D,q,.5)),'d (VM)',C.acc,[9,0])}}return}
   tri3(S,m.T,{lab:'ABC',pr:!!v.pr});if(m.cs==='sp'){const pr=!!v.pr;proj3(S,m.I,'O',C.ink,pr?.8:0);if(v.st>=1){hf3(S,m.hz,'h',pr);hf3(S,m.fr,'f',pr);const e=add(m.I,mul(m.n,(m.dist+.9)*m.sg));ln(S,m.I,e,A(C.ink,.7),1.5);tx(S,e,'n',C.ink,[6,-4])}
     if(v.st===2){const F=auxPl3(S,m.W,m.T.concat([m.I,m.P]),{G:[[m.T]],nm:['A','B','C','O','S']});ln(S,F(m.I),F(m.P),C.acc,2.8)}if(v.st>=2){seg3(S,m.I,m.P,C.acc,3,0);proj3(S,m.P,'S',C.acc,pr&&v.st>=3?.8:0)}if(v.st>=3&&pr)[fH,fV].forEach(f=>ln(S,f(m.I),f(m.P),C.acc,2.6));return}
   if(m.cs!=='rp')proj3(S,m.P,'P',C.ink,v.pr?.8:0);
   if(m.cs==='rp'||m.cs==='pe'){const all=v.st>=3?m.NS7:[],pe=m.cs==='pe';if(v.st>=1){hf3(S,m.hz,'h',!!v.pr);hf3(S,m.fr,'f',!!v.pr)}if(!pe&&v.st>=2){const E=p=>[add(p,mul(m.n,2)),sub(p,mul(m.n,1))];all.forEach(p=>{const[a,b]=E(p);line3(S,a,b,triF(m.T),A(C.ink,.38),1.3);pt(S,p,A(C.ink,.45),'',2)});const[a,b]=E(m.N0);line3(S,a,b,triF(m.T),C.acc,3);pt(S,m.N0,C.acc,'',3.6);tx(S,a,'n',C.acc,[6,-4]);rt3(S,m.N0,m.n,nrm(sub(m.hz.Q,m.hz.P)),.3);if(v.pr)[[fH,'n₁'],[fV,'n₂']].forEach(([f,t])=>{all.forEach(p=>{const q=E(p);ln(S,f(q[0]),f(q[1]),A(C.ink,.25),1,0,1)});ln(S,f(a),f(b),C.acc,2,0,1);tx(S,f(b),t,C.acc,[6,8])})}
     if(pe&&v.st>=2){line3(S,m.E0,m.E1,triF(m.T),C.ink,2);tx(S,m.E0,'n',C.ink,[6,-4]);if(v.pr)[[fH,C.hz,'n₁'],[fV,C.vt,'n₂']].forEach(([f,c,t])=>{ln(S,f(m.E0),f(m.E1),c,1.6,0,1);tx(S,f(m.E1),t,c,[6,8])})}if(pe&&v.st>=3){seg3(S,m.P,m.I,C.acc,3,0);proj3(S,m.I,'I',C.acc,v.pr?.8:0)}}
   else{if(v.st>=1)hf3(S,m.hz,'h',!!v.pr);if(v.st>=2){const F=auxPl3(S,m.W,m.T.concat([m.P]),{G:[[m.T]],nm:'ABCP'});if(v.st>=3){ln(S,F(m.P),F(m.I),C.acc,2.6);pt(S,F(m.I),C.acc,'I₃',2.8)}}if(v.st>=3){seg3(S,m.P,m.I,C.acc,3,!!v.pr);pt(S,m.I,C.acc,'I',4)}}},
 d2(S,m,v){if(m.cs==='pr'){const W=m.W,T=m.T,F=triF(T);[VH,VV].forEach(V=>{if(v.st>=3){pg(S,T.map(p=>VP(V,p)),A(C.acc,.12),A(C.acc,.7),1.4);lineV(S,m.A,m.B,F,V,vcol(V),2.2)}else ln(S,VP(V,m.A),VP(V,m.B),vcol(V),2);tx(S,VP(V,m.B),'r'+SB(V.id),vcol(V),[8,8])});lab12(S,m.A,'A');lab12(S,m.B,'B');lab12(S,m.P,'P');
     if(v.st>=1)[[m.H1,'h',VH],[m.F1,'f',VV]].forEach(([q,n,Vp])=>{const a=lerp(m.P,q,-.35),b=lerp(m.P,q,1.15);[VH,VV].forEach(V=>{ln(S,VP(V,a),VP(V,b),C.gr,1.7);tx(S,VP(V,b),n+SB(V.id),C.gr,[6,-8])});gln(S,VP(VH,q),VP(VV,q),.6);
       const A2=VP(Vp,m.A),d=sub2(VP(Vp,m.B),A2),p=VP(Vp,m.P),u=sub2(VP(Vp,q),p),c=x2(A2,d,p,u);if(c){gln(S,VP(Vp,d2(c,p)>d2(c,VP(Vp,b))?b:a),c,.5);rtM(S,c,d,sub2(p,c),.24)}});
     if(v.st>=2){xfer(S,W,VV,[m.A,m.B,m.P],{nm:'ABP',al:v.st>=3?.5:1});ln(S,VP(W,m.A),VP(W,m.B),C.ink,2.2);tx(S,VP(W,m.B),'r₃ (VM)',C.ink,[8,8]);const c=cantE(W,T),p3=VP(W,m.P),i3=VP(W,m.I);ln(S,add2(c.a,mul2(c.e,-.5)),add2(c.b,mul2(c.e,.5)),C.acc,2.6);tx(S,add2(c.b,mul2(c.e,.5)),'pla de cantell',C.acc,[8,-10]);[m.A,m.B,m.P].forEach((p,i)=>pt(S,VP(W,p),C.ink,'ABP'[i]+'₃',3));pt(S,i3,C.acc,'I₃',3.6);rtM(S,i3,sub2(VP(W,m.B),i3),c.e,.24)}
     if(v.st>=3){gln(S,VP(W,m.I),VP(VH,m.I),1);lab12(S,m.I,'I',C.acc,3.8)}return}
   if(m.cs==='dpr'){const W=m.W,W2=m.W2,r=[m.A,m.B];[VH,VV].forEach(V=>{ln(S,VP(V,m.A),VP(V,m.B),vcol(V),2);tx(S,VP(V,m.B),'r'+SB(V.id),vcol(V),[8,8])});lab12(S,m.A,'A');lab12(S,m.B,'B');lab12(S,m.P,'P');
     if(v.st>=1){xfer(S,W,VV,[m.A,m.B,m.P],{nm:'ABP',al:v.st>=2?.55:1});ln(S,VP(W,m.A),VP(W,m.B),C.ink,2);tx(S,VP(W,m.B),'r₃ (VM)',C.ink,[8,8]);pt(S,VP(W,m.A),C.ink,'A₃',3);pt(S,VP(W,m.B),C.ink,'B₃',3);pt(S,VP(W,m.P),C.ink,'P₃',3)}
     if(v.st>=2){xfer(S,W2,VH,[m.A,m.B,m.P],{nm:['','','P'],al:.8});const r4=VP(W2,m.A),p4=VP(W2,m.P);const ou=nrm2(sub2(r4,p4));pt(S,r4,C.ink,'',3.6);tx(S,r4,'r₄ ≡ A₄ ≡ B₄',C.ink,[ou[0]*12+(ou[0]<0?-4:4),-ou[1]*12-4],ou[0]<0?'right':'left');pt(S,p4,C.ink,'P₄',3);ln(S,p4,r4,C.acc,3);if(m.gn)txS(S,p4,r4,'d = '+f2(m.dist)+' m (VM)',C.acc,W2.k);else tx(S,mul2(add2(p4,r4),.5),'d = '+f2(m.dist)+' m (VM)',C.acc,[0,20],'center')}
     if(v.st>=3){const i3=VP(W,m.I),p3=VP(W,m.P);if(m.fi<0||m.fi>1)[W,VH,VV].forEach(V=>gln(S,VP(V,m.fi<0?m.A:m.B),VP(V,m.I),1,1));ln(S,p3,i3,C.acc,2.6);rtM(S,i3,sub2(VP(W,m.B),i3),sub2(p3,i3));pt(S,i3,C.acc,'I₃',3.4);gln(S,i3,VP(VH,m.I),1);lab12(S,m.I,'I',C.acc,3.6);[VH,VV].forEach(V=>ln(S,VP(V,m.P),VP(V,m.I),C.acc,2.6))}return}
   if(m.cs==='dll'){const W=m.W;const F2=triF(m.T).concat(triF(m.T2));[VH,VV].forEach(V=>{triV(S,m.T,V,{lab:'ABC',F:F2});triV(S,m.T2,V,{lab:'DEF',F:F2})});m.T.concat(m.T2).forEach(p=>gln(S,VP(VH,p),VP(VV,p),.35));
     if(v.st>=1){hfC(S,m.h,2,'h');hfC(S,m.h2,2,'k')}
     if(v.st>=2){xfer(S,W,VV,m.T.concat(m.T2),{nm:v.st>=3?['','','','D','','']:'ABCDEF',al:v.st>=3?.5:.7});[[m.T,'ABC'],[m.T2,'DEF']].forEach(([T,nm])=>{const P=T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s));ln(S,P[i0],P[i1],C.ink,2.6);P.forEach((p,i)=>pt(S,p,C.ink,nm[i]+'₃',2.8));tx(S,P[i1],'pla '+nm,C.ink,[10,12])})}
     if(v.st>=3){const D3=VP(W,m.D),I3=VP(W,m.J),c=cantE(W,m.T);if((I3[0]-c.b[0])*c.e[0]+(I3[1]-c.b[1])*c.e[1]>0)gln(S,c.b,I3,1,1);if((I3[0]-c.a[0])*c.e[0]+(I3[1]-c.a[1])*c.e[1]<0)gln(S,c.a,I3,1,1);
       ln(S,D3,I3,C.acc,3);rtM(S,I3,c.e,sub2(D3,I3));pt(S,I3,C.acc,'I₃',3.6);txS(S,D3,I3,'d = '+f2(m.dist)+' m (VM)',C.acc,mul2(c.e,-1));
       gln(S,I3,VP(VH,m.J),1);gln(S,D3,VP(VH,m.D),1);gln(S,VP(VH,m.D),VP(VV,m.D),.9);[VH,VV].forEach(V=>lineV(S,m.D,m.J,F2,V,C.acc,3));lab12(S,m.J,'I',C.acc,3.8)}return}
   const T=m.T,W=m.W;[VH,VV].forEach(V=>triV(S,T,V,{lab:'ABC'}));T.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.4));
   if(m.cs==='sp'){lab12(S,m.I,'O');const E=add(m.I,mul(m.n,(m.dist+.9)*m.sg));if(v.st>=1){hfC(S,m.hz,2,'h');hfC(S,m.fr,1,'f');[[VH,m.hz],[VV,m.fr]].forEach(([V,h])=>{const a=VP(V,m.I),b=VP(V,E),hp=VP(V,h.P),hq=VP(V,h.Q),c=x2(a,sub2(b,a),hp,sub2(hq,hp));ln(S,a,b,A(vcol(V),.75),1.5);tx(S,b,'n'+SB(V.id),vcol(V),[8,-6]);if(c){if(d2(c,a)>.05)gln(S,c,a,.9,1);rtM(S,c,sub2(hq,hp),sub2(b,a),.24)}})}
     if(v.st>=2){xfer(S,W,VV,T.concat([m.I]),{nm:['A','B','C','O'],al:v.st>=3?.5:1});const c=cantE(W,T),o3=VP(W,m.I),s3=VP(W,m.P);ln(S,add2(c.a,mul2(c.e,-.6)),add2(c.b,mul2(c.e,.6)),C.ink,2.6);T.forEach((p,i)=>pt(S,VP(W,p),C.ink,'ABC'[i]+'₃',2.8));tx(S,add2(c.b,mul2(c.e,.6)),'pla de cantell',C.ink,[10,12]);ln(S,o3,s3,C.acc,3);rtM(S,o3,c.e,sub2(s3,o3));pt(S,o3,C.ink,'O₃',3.2);pt(S,s3,C.acc,'S₃',3.8);txS(S,o3,s3,'OS = '+f2(m.dist)+' m (VM)',C.acc,mul2(c.e,-1))}
     if(v.st>=3){gln(S,VP(W,m.P),VP(VH,m.P),1);xfer(S,W,VV,[m.P],{ref:false,pl:false,nm:['S']});lab12(S,m.P,'S',C.acc,3.8);[VH,VV].forEach(V=>lineV(S,m.I,m.P,triF(T),V,C.acc,2.8))}return}
   if(m.cs!=='rp')lab12(S,m.P,'P');
   if(m.cs==='rp'||m.cs==='pe'){const all=v.st>=3?m.NS7:[],pe=m.cs==='pe';if(v.st>=1){hfC(S,m.hz,2,'h');hfC(S,m.fr,1,'f')}
     if(!pe&&v.st>=2){const F=triF(T),E=p=>[add(p,mul(m.n,1.8)),sub(p,mul(m.n,.9))];[[VH,m.hz],[VV,m.fr]].forEach(([V,h])=>{all.forEach(p=>{const q=E(p);lineV(S,q[0],q[1],F,V,A(vcol(V),.42),1.2);pt(S,VP(V,p),A(vcol(V),.5),'',1.8)});const q=E(m.N0),a=VP(V,q[0]),b=VP(V,q[1]),hp=VP(V,h.P),hq=VP(V,h.Q),c=x2(a,sub2(b,a),hp,sub2(hq,hp));if(c)gln(S,c,VP(V,m.N0),.7,1);lineV(S,q[0],q[1],F,V,C.acc,2.8);pt(S,VP(V,m.N0),C.acc,'',3.4);tx(S,a,'n'+SB(V.id),C.acc,[8,-6]);if(c)rtM(S,c,sub2(hq,hp),sub2(a,b),.26)});gln(S,VP(VH,m.N0),VP(VV,m.N0),.7)}
     if(pe&&v.st>=2){const F=triF(T);[[VH,m.hz],[VV,m.fr]].forEach(([V,h])=>{const a=VP(V,m.E0),b=VP(V,m.E1);if(v.st>=3)lineV(S,m.E0,m.E1,F,V,vcol(V),2);else ln(S,a,b,vcol(V),2);tx(S,b,'n'+SB(V.id),vcol(V),[8,8]);const hp=VP(V,h.P),hq=VP(V,h.Q),c=x2(a,sub2(b,a),hp,sub2(hq,hp));if(c)rtM(S,c,sub2(hq,hp),sub2(a,c),.24,C.gr)})}
     if(pe&&v.st>=3){projPl(S,T,m.E0,m.E1,VH,VV,.85);lab12(S,m.I,'I',C.acc,3.8);[VH,VV].forEach(V=>ln(S,VP(V,m.P),VP(V,m.I),C.acc,2.8))}}
   else{if(v.st>=1)hfC(S,m.hz,2,'h');
     if(v.st>=2){xfer(S,W,VV,T.concat([m.P]),{nm:'ABCP',al:v.st>=3?.6:1});const P=T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s)),e=nrm2(sub2(P[i1],P[i0]));
       ln(S,add2(P[i0],mul2(e,-.6)),add2(P[i1],mul2(e,.6)),C.ink,2.6);P.forEach((p,i)=>pt(S,p,C.ink,'ABC'[i]+'₃',2.8));tx(S,P[i1],'pla de cantell',C.ink,[10,12]);pt(S,VP(W,m.P),C.ink,'P₃',3.2)}
     if(v.st>=3){const p3=VP(W,m.P),i3=VP(W,m.I);ln(S,p3,i3,C.acc,3);rtM(S,i3,sub2(VP(W,T[0]),i3),sub2(p3,i3));pt(S,i3,C.acc,'I₃',3.4);if(m.gn){const c=cantE(W,T);txS(S,p3,i3,'d = '+f2(m.dist)+' m (VM)',C.acc,mul2(c.e,-1))}else tx(S,mul2(add2(p3,i3),.5),'d = '+f2(m.dist)+' m (VM)',C.acc,[10,0]);
       gln(S,i3,VP(VH,m.I),1);lab12(S,m.I,'I',C.acc,3.6);[VH,VV].forEach(V=>lineV(S,m.P,m.I,triF(T),V,C.acc,2.6))}}},
 out:(v,m)=>m.cs==='rp'?[['Perpendiculars al pla','infinites, totes paral·leles']]:m.cs==='pe'?(v.st>=3?[['Peu I (x; allunyament; cota)',crd(m.I)],['Longitud PI',f2(m.dist)+' m']]:[['Perpendiculars al pla que passen per P','només una']]):m.cs==='sp'?[['Longitud OS',f2(m.dist)+' m'],['Punt S (x; allunyament; cota)',crd(m.P)]]:m.cs==='pr'?[['Punt I (x; allunyament; cota)',crd(m.I)],['Distància de P a r',f2(m.dist)+' m']]:[['Distància mínima',f2(m.dist)+' m'],['Mètode',m.cs==='dpr'?'Dos canvis de pla: recta de punta':'Canvi de pla: pla de cantell']]}),

L2({id:'form',bk:0,t:'Prismes i piràmides sobre una base',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.36],
 cap:'Partim de la base, un polígon regular en un pla qualsevol, per construir un prisma o una piràmide rectes. L’altura i les arestes laterals són perpendiculars al pla de la base: a la projecció horitzontal, perpendiculars a les horitzontals del pla (n₁ ⟂ h₁); a la projecció vertical, a les frontals (n₂ ⟂ f₂). Per mesurar l’altura en veritable magnitud cal un canvi de pla que deixi la base de cantell.',
 steps:v=>T_FORM[v.so],leg:LEG,
 c:[STP('Base','Perpendicular al pla','Altura en VM','Sòlid','Visibilitat'),sg('so','Sòlid',[['q','Piràmide recta'],['p','Prisma recte']],'q'),sl('n','Costats de la base',3,6,1,4,''),sl('r','Radi de la base',.8,1.5,.1,1.1,'m'),sl('hh','Altura',1.5,3.5,.25,2.5,'m'),sl('th','Direcció de les horitzontals (projecció horitzontal)',-50,50,5,-20,'°'),sl('ph','Pendent del pla de la base',15,55,5,35,'°'),PRP],
 mk:v=>{const b=PB(v.th,v.ph),n0=nrm(cross(b.u,b.w)),n=n0[2]<0?mul(n0,-1):n0,O=Q(0,3.2,1.3+v.r*Math.sin(v.ph*R)),N=+v.n,
   Bs=Array.from({length:N},(_,i)=>add(O,add(mul(b.u,v.r*Math.cos(i*TAU/N+.3)),mul(b.w,v.r*Math.sin(i*TAU/N+.3))))),V=add(O,mul(n,v.hh)),Tp=Bs.map(p=>add(p,mul(n,v.hh))),
   B=v.so==='q'?SOL(Bs.concat([V])):SOL(Bs.concat(Tp)),fd=nrm(cross(n,[0,1,0])),fr=fd[0]<0?mul(fd,-1):fd,
   hz={P:add(O,mul(b.u,-v.r*1.25)),Q:add(O,mul(b.u,v.r*1.25))},fz={P:add(O,mul(fr,-v.r*1.25)),Q:add(O,mul(fr,v.r*1.25))},
   W=chg(VH,pk([b.u[0],b.u[1]]),Bs.concat([V],Tp),2.2,'3'),E0=add(O,mul(n,-.6)),E1=add(O,mul(n,v.hh+.7));
   return{b,n,O,Bs,V,Tp,B,hz,fz,W,E0,E1,so:v.so,hh:v.hh,bx:box(Bs.concat([V],Tp),1.2)}},
 d3(S,m,v){const s=v.st;if(s>=4)sol3(S,m.B,{pr:!!v.pr});else if(s===3){pg(S,m.Bs,A(C.acc,.25),null,1,1);m.B.E.forEach(e=>{ln(S,e.a,e.b,C.ink,1.9);if(v.pr){ln(S,fH(e.a),fH(e.b),A(C.hz,.8),1.2,0,1);ln(S,fV(e.a),fV(e.b),A(C.vt,.8),1.2,0,1)}})}else{pg(S,m.Bs,A(C.acc,.35),C.acc,2,0);m.Bs.forEach((p,i)=>pt(S,p,C.ink,VNM[i],3));pt(S,m.O,C.ink,'O',3)}
   const tp=m.so==='q'?[m.V]:m.Tp;if(s>=1){hf3(S,m.hz,'h',!!v.pr&&s<3);hf3(S,m.fz,'f',!!v.pr&&s<3);ln(S,m.E0,m.E1,C.gr,2);tx(S,m.E1,'n',C.gr,[6,0])}
   if(s>=2)auxPl3(S,m.W,m.Bs.concat(tp),{pr:false,E:bE(m.B),G:[[m.Bs]],nm:m.so==='q'?VNM.slice(0,m.Bs.length)+(m.vn||'V'):VNM,L:m.Bs.concat(tp)});
   if(s>=3)m.B.V.forEach((p,i)=>pt(S,p,C.ink,m.so==='q'?(i<m.Bs.length?VNM[i]:(m.vs||['V'])[i-m.Bs.length]):VNM[i],2.6));
   if(s===2){if(m.so==='q')pt(S,m.V,C.acc,m.vn||'V',4);else{pg(S,m.Tp,A(C.acc,.2),C.acc,1.6,0);m.Bs.forEach((p,i)=>ln(S,p,m.Tp[i],C.acc,1.4))}}},
 d2(S,m,v){const s=v.st,W=m.W,N=m.Bs.length,top=m.so==='q'?[m.V]:m.Tp,tn=i=>m.so==='q'?(m.vn||'V'):VNM[i+N];
   if(s<3){[VH,VV].forEach(V=>{const P=m.Bs.map(p=>VP(V,p));pg(S,P,A(vcol(V),.12),null);P.forEach((p,i)=>ln(S,p,P[(i+1)%N],vcol(V),2))});m.Bs.forEach((p,i)=>lab12(S,p,VNM[i],C.ink,2.8));lab12(S,m.O,'O',C.ink,3)}
   if(s>=1){const al=s>=2?.55:1;hfC(S,m.hz,2,'h',al);hfC(S,m.fz,1,'f',al);[[VH,m.hz],[VV,m.fz]].forEach(([V,h])=>{const a=VP(V,m.E0),b=VP(V,m.E1),c=VP(V,m.O);ln(S,a,b,A(vcol(V),s>=3?.5:1),1.8,s>=3?1:0);tx(S,b,'n'+SB(V.id),vcol(V),[8,6]);rtM(S,c,sub2(VP(V,h.Q),VP(V,h.P)),sub2(b,c),.22,C.gr)})}
   if(s>=2){const n0=m.Bs.map(()=>'');xfer(S,W,VV,m.Bs.concat([m.O],top),{al:s>2?.5:.8,nm:n0.concat(['O'],m.so==='q'?[m.vn||'V']:[])});if(s>=3)solV(S,m.B,W,{hid:s>=4,fill:s>=4});const c=cantE(W,m.Bs);ln(S,add2(c.a,mul2(c.e,-.5)),add2(c.b,mul2(c.e,.5)),C.ink,2.2);if(s===2)tx(S,add2(c.b,mul2(c.e,.5)),'base de cantell',C.ink,[8,10]);
     const o3=VP(W,m.O),e1=VP(W,m.E1),e0=VP(W,m.E0),t3=VP(W,add(m.O,mul(m.n,m.hh)));ln(S,e0,e1,C.ink,1.4);tx(S,e1,'n₃ (VM)',C.ink,[8,6]);rtM(S,o3,c.e,sub2(e1,o3),.22,C.acc);pt(S,o3,C.ink,'O₃',3);
     ln(S,o3,t3,C.acc,3.2);if(s<4||!m.ck){const ng=m.ck?-1:1,q=lerp([...o3,0],[...t3,0],m.ck?.72:.5);tx(S,[q[0],q[1]],'altura '+f2(m.hh)+' m (VM)',C.acc,[ng*(c.e[0]>=0?1:-1)*12,m.ck?-8:0],ng*c.e[0]<0?'right':'left')}
     if(m.so==='q')pt(S,t3,C.acc,(m.vn||'V')+'₃',3.6);else{const ct=cantE(W,m.Tp);ln(S,ct.a,ct.b,C.acc,2.2);m.Bs.forEach((p,i)=>ln(S,VP(W,p),VP(W,m.Tp[i]),A(C.acc,.6),1.2))}
     top.forEach((p,i)=>{gln(S,VP(W,p),VP(VH,p),.9);if(s===2)lab12(S,p,tn(i),C.acc,3.4);if(m.so!=='q')pt(S,VP(W,p),C.acc,tn(i)+'₃',2.4)});m.Bs.forEach((p,i)=>pt(S,VP(W,p),C.ink,VNM[i]+'₃',2.4))}
   if(s===3){[VH,VV].forEach(V=>m.B.E.forEach(e=>ln(S,VP(V,e.a),VP(V,e.b),A(C.ink,.85),1.6)));m.Bs.concat(top).forEach(p=>gln(S,VP(VH,p),VP(VV,p),.4))}
   if(s>=4)sol2(S,m.B);
   if(s>=3){m.Bs.forEach((p,i)=>lab12(S,p,VNM[i],C.ink,2.6,0));top.forEach((p,i)=>lab12(S,p,tn(i),C.acc,3,0))}},
 out:(v,m)=>[['Altura (VM)',f2(v.hh)+' m'],['Aresta lateral (VM)',f2(m.so==='q'?len(sub(m.V,m.Bs[0])):v.hh)+' m'],['Àrea de la base (VM)',f2(v.n*v.r*v.r*Math.sin(TAU/v.n)/2)+' m²']]}),

L2({id:'peca',bk:0,np:1,t:'Peces a l’espai: cub de projecció i perspectives',l1:'La peça a l’espai',l2:'Representació',cam:[-.6,.42],anim:'ob',
 cap:'Imagina la peça dins d’un cub: a cada cara del cub s’hi projecta una vista, i quan el cub es desplega totes queden al mateix full, ordenades i unides per les línies de referència. També se’n pot dibuixar una nova projecció vertical en qualsevol direcció obliqua, o una perspectiva que la mostri en una sola imatge: cavallera, militar, isomètrica o dimètrica DIN 5.',
 steps:v=>T_PECA[v.pj],leg:[['ink','Arestes vistes (contínues) i ocultes (discontínues)'],['hz','Cares del cub de projecció'],['gr','Línies de referència i eixos'],['acc','Construcció del pas i nova projecció'],['mute','Pla de referència (traç i punt)']],
 c:[STP('La peça','Pas 1','Pas 2','Pas 3','Resultat i visibilitat'),sg('pj','Representació',[['d','Cub de projecció (sis vistes)'],['o','Nova projecció vertical obliqua'],['c','Cavallera'],['m','Militar'],['i','Isomètrica'],['n','Dimètrica DIN 5']],'d'),sg('fm','Peça',Object.entries(ARN),'casa'),
   {...sl('ob','Obertura del cub',0,100,2,100,'%'),sh:v=>v.pj==='d'},{...sl('dr','Direcció de la visual (a la projecció horitzontal)',0,355,5,300,'°'),sh:v=>v.pj==='o'},{...sl('cr','Coeficient de reducció (cavallera)',50,100,5,70,'%'),sh:v=>v.pj==='c'},{...sl('ga','Gir de la projecció horitzontal (militar)',15,75,5,30,'°'),sh:v=>v.pj==='m'},PRP],
 btn:[['Nova peça aleatòria',v=>{v.fm='r';v.seed=NS()}]],
 mk:v=>{const K=5.6,B0=memo('arq|'+v.fm+(v.fm==='r'?v.seed:''),()=>{const L=v.fm==='r'?ARQR(v.seed):ARQ[v.fm](),B=UNI(L),b=bb3(B.V);return{B,b}}),b=B0.b,h=b[2][1]-b[2][0],cb=v.pj==='d',B=mvS(B0.B,[-(b[0][0]+b[0][1])/2,-K/2-(b[1][0]+b[1][1])/2,cb?(K-h)/2:0]);
   const P=B.V,bx=box(P,1),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),zs=P.map(p=>p[2]),O=[Math.min(...xs),Math.min(...ys),0],X=Math.max(...xs)-O[0],Y=Math.max(...ys)-O[1],Z=Math.max(...zs),o={B,bx,O,X,Y,Z,K,pj:v.pj,h};
   if(cb){const c=K/2,f=(id,n,a,e,o,r,nm)=>({id,n,A:[a,e],o,r,nm});o.C=[f('V',[0,-1,0],[1,0,0],[0,0,1],[0,0],[-c,0],'proj. vertical'),f('H',[0,0,1],[1,0,0],[0,1,0],[0,0],[-c,-K],'proj. horitzontal'),f('L',[-1,0,0],[0,-1,0],[0,0,1],[c,0],[c,0],'perfil esquerre'),f('R',[1,0,0],[0,1,0],[0,0,1],[-c,0],[-c-K,0],'perfil dret'),f('I',[0,0,-1],[1,0,0],[0,-1,0],[0,K],[-c,K],'proj. horitzontal inferior'),f('P',[0,1,0],[-1,0,0],[0,0,1],[2*K,0],[c+K,0],'proj. vertical posterior')]}
   else if(v.pj==='o'){const a=v.dr*R,k=[-Math.sin(a),Math.cos(a)],S2=P.concat(),bb=Z0=>{const q=P.map(p=>VP(Z0,p)),x=q.map(p=>p[0]),y=q.map(p=>p[1]);return[Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)]},e=bb(VV);let g=1,W;do{W=chg(VH,k,S2,g,'3');const w=bb(W);if(w[1]<e[0]-.5||w[0]>e[1]+.5||w[3]<e[2]-.5||w[2]>e[3]+.5)break;g+=.4}while(g<14);o.W=W;o.k=k;o.Vo=W;
     const hi=P.reduce((a,b)=>b[2]>a[2]+1e-9?b:a);o.hi=hi}
   else{let A0,A1;if(v.pj==='c'){const k=v.cr/100;A0=[1,k*Math.cos(45*R),0];A1=[0,k*Math.sin(45*R),1]}else if(v.pj==='m'){const g=v.ga*R;A0=[Math.cos(g),-Math.sin(g),0];A1=[Math.sin(g),Math.cos(g),1]}
     else if(v.pj==='n'){const a=7.18*R,b=41.41*R;A0=[Math.cos(a),.5*Math.cos(b),0];A1=[-Math.sin(a),.5*Math.sin(b),1]}else{const nn=nrm([1,-1,1]),rr=nrm(cross([0,0,1],nn));A0=rr;A1=cross(nn,rr)}o.Vo={id:'o',A:[A0,A1],o:[0,0],n:nrm(cross(A0,A1))};const n=o.Vo.n;if(v.pj==='c'||v.pj==='m'){/* pla frontal darrere de la peça, o pla horitzontal a sota, i projecció obliqua */const i=v.pj==='c'?1:2,c0=v.pj==='c'?Math.max(...ys)+2.5:-Z-1;o.F=p=>sub(p,mul(n,(p[i]-c0)/n[i]));const q=P.map(o.F),j=3-i,mn=[],mx=[];[0,j].forEach(t=>{mn[t]=Math.min(...q.map(p=>p[t]))-1;mx[t]=Math.max(...q.map(p=>p[t]))+1});o.Pq=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>{const p=[0,0,0];p[i]=c0;p[0]=(a?mx:mn)[0];p[j]=(b?mx:mn)[j];return p})}}
   return o},
 d3(S,m,v){const B=m.B,s=v.st,K=m.K,c=K/2;if(m.pj!=='d'){if(m.pj==='o'||!s)planes3(S,m.bx);sol3(S,B,{pr:!!v.pr&&(m.pj==='o'||!s)});if(m.pj!=='o'&&s>=1)prj3(S,m,s);if(m.pj==='o'&&s>=1){const l=1.1,a=add([0,-c,.02],mul(m.W.n,c+1.9)),b=add([0,-c,.02],mul(m.W.n,c+.4)),t=prp([m.W.n[0],m.W.n[1]]);ln(S,a,b,C.acc,3);[1,-1].forEach(q=>ln(S,b,add(b,add(mul(m.W.n,.45),[t[0]*q*.25,t[1]*q*.25,0])),C.acc,3));tx(S,a,'direcció de la visual',C.acc,[0,16],'center');
       if(s>=2)auxPl3(S,m.W,B.V,{pr:false,E:bE(B).concat(silE(B,m.W.n).map(e=>[e.a,e.b])),c:C.acc,L:s===3?B.V:[]})}return}
   const t=s>=3?v.ob/100*Math.PI/2:0,sn=Math.sin(t),cs=Math.cos(t),s2=Math.sin(2*t-Math.PI/2),c2=Math.cos(2*t-Math.PI/2),
     U=(id,q)=>{const[X,Y]=q;if(id==='V')return[X,0,Y];if(id==='H')return[X,Y*cs,Y*sn];if(id==='L'){const d=X-c;return[c+d*sn,-d*cs,Y]}if(id==='R'){const d=-c-X;return[-c-d*sn,-d*cs,Y]}if(id==='I'){const d=Y-K;return[X,-d*cs,K+d*sn]}const e=X-c-K;return[c+K*sn+e*s2,-K*cs-e*c2,Y]};
   const op=s>=3&&v.ob>0;m.C.forEach((V,i)=>{const[x,y]=V.r,q=[[x,y],[x+K,y],[x+K,y+K],[x,y+K]].map(p=>U(V.id,p)),bk=i<3||op,on=s>=(i<2?1:2);pg(S,q,A(mix(C.panel,C.hz,.35),bk?.32:.07),A(C.hz,bk?.75:.5),bk?1.4:1,bk?1:2);
     if(on&&(v.pr||op)){if(bk)B.F.forEach(f=>{if(dot(f.n,V.n)>1e-6)pg(S,f.p.map(p=>U(V.id,VP(V,p))),A(FC(f.n),.75),null,1,1)});visE(B,vkey(V),V.n).forEach(([p,r,h])=>{if(!h||s>=4)ln(S,U(V.id,VP(V,p)),U(V.id,VP(V,r)),A(C.ink,(h?.4:.85)*(bk?1:.35)),h?.9:1.4,h?1:0,bk?1:0)})}
     if(on||s===0)tx(S,U(V.id,[x+K/2,i===1?y+.35:y+K-.35]),V.nm,A(C.hz,bk?1:.7),[0,0],'center',10)});
   {const e=K*.62,z=K/2;[[-1,-1],[1,1]].forEach(([i,j])=>ln(S,[i*e,-c+i*e,z+j*e],[i*e,-c+i*e,z+j*e],A(C.ink,0),1))}sol3(S,B,{pr:false});if(s===1||s===2)B.V.forEach(p=>{if(Math.abs(p[2]-Math.max(...B.V.map(q=>q[2])))>1e-6)return;gln(S,p,[p[0],p[1],0],.7);gln(S,p,[p[0],0,p[2]],.7);if(s===2)gln(S,p,[c,p[1],p[2]],.7)})},
 d2(S,m,v){const s=v.st,B=m.B,K=m.K,c=K/2;if(m.pj==='d'){m.C.forEach((V,i)=>{const[x,y]=V.r,on=s>=(i<2?1:i<4?2:3);pg(S,[[x,y],[x+K,y],[x+K,y+K],[x,y+K]],A(C.hz,on?.05:.02),A(C.hz,on?.6:.22),1.1,1);tx(S,[x+.15,y+K-.3],V.nm,on?C.hz:C.mute,[0,0],'left',10);if(on)solV(S,B,V,{hid:s>=4})});
     if(s>=1&&s<4){const hi=Math.max(...B.V.map(p=>p[2]));B.V.forEach(p=>{const top=Math.abs(p[2]-hi)<1e-6;gln(S,VP(m.C[1],p),VP(m.C[0],p),top?.9:.3);if(s>=2){gln(S,VP(m.C[3],p),VP(m.C[s>=3?5:2],p),top?.7:.18)}if(s>=3)gln(S,VP(m.C[0],p),VP(m.C[4],p),.25)})}return}
   const V=m.Vo,O=m.O;if(m.pj==='o'){const W=m.W,k=m.k;if(!s){tx(S,[0,0],'(mira el model a l’espai)',C.mute,[0,0],'center');return}[VH,VV].forEach(Z=>solV(S,B,Z,{hid:s>=4}));const xl=Math.min(...B.V.map(p=>p[0]))-.5;tx(S,[xl,-c],'proj. horitzontal',C.mute,[0,0],'right');tx(S,[xl,m.Z/2],'proj. vertical',C.mute,[0,0],'right');B.V.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.2));
     if(s>=2){const q=[0,-c],r=Math.hypot(m.X,m.Y)/2,a=sub2(q,mul2(k,r+1.6)),b=sub2(q,mul2(k,r+.25)),t=prp(k);ln(S,a,b,C.acc,2.6);[1,-1].forEach(j=>ln(S,b,add2(sub2(b,mul2(k,.35)),mul2(t,.2*j)),C.acc,2.6));tx(S,a,'direcció de la visual',C.acc,[a[0]<0?-8:8,14],a[0]<0?'left':'right');xfer(S,W,VV,B.V,{ms:false,al:s===2?.55:.3});}
     if(s>=3){const hs=[...new Map(B.V.map(p=>[p[2].toFixed(3),p])).values()];if(s===3)xfer(S,W,VV,hs,{ref:false,pl:false,al:.8});xfer(S,W,VV,[m.hi],{ref:false,pl:false,nm:['1']});solV(S,B,W,{hid:s>=4});const w=B.V.map(p=>VP(W,p)),f=q=>q[0]*k[0]+q[1]*k[1],g=w.reduce((a,b)=>f(b)>f(a)?b:a);tx(S,add2(g,mul2(k,.6)),'nova projecció vertical',C.acc,[0,0],'center')}return}
   const pj=p=>VP(V,p),ax=[[[1,0,0],m.X+.8,'x'],[[0,1,0],m.Y+.8,'y'],[[0,0,1],m.Z+.8,'z']];
   if(s>=1&&s<4)ax.forEach(([d,L,nm])=>{const a=pj(O),b=pj(add(O,mul(d,L)));ln(S,a,b,C.gr,1.6);tx(S,b,nm,C.gr,[6,-6]);if(m.pj==='n'&&s===1){const u=nm==='y'?.5:1;for(let i=1;i<=L;i++){const q=pj(add(O,mul(d,i)));gpt(S,q,1,'',2.2)}tx(S,mul2(add2(a,b),.5),nm==='y'?'1 : 2':'1 : 1',C.gr,nm==='z'?[-10,0]:[0,nm==='x'?16:-14],nm==='z'?'right':'center')}});
   if(m.pj==='n'&&s===1){const o=pj(O),h=m.X+1;ln(S,o,[o[0]+h,o[1]],A(C.mute,.9),1,'dd');angM(S,o,0,-7.18*R,1.9,'7°',C.gr);angM(S,o,0,41.41*R,1.3,'42°',C.gr)}
   if(s>=1){const k=m.pj==='c'?'eix y a 45° · coeficient '+fmt(v.cr/100,2):m.pj==='m'?'projecció horitzontal girada '+v.ga+'° · alçades verticals':m.pj==='n'?'DIN 5: x 1 · y 1/2 · z 1':'tres eixos a 120° · coeficient 0,82';tx(S,pj(add(O,[m.X/2,0,0])),k,C.gr,[0,m.pj==='n'?46:30],'center')}
   const E=B.E.concat(silE(B,V.n));if(s===2||s===3){const lo=b=>Math.abs(b[2])<1e-9;E.filter(e=>lo(e.a)&&lo(e.b)).forEach(e=>ln(S,pj(e.a),pj(e.b),C.acc,s===2?2.4:1.4));if(s===2)B.V.filter(p=>!lo(p)).forEach(p=>gpt(S,pj([p[0],p[1],0]),.7,'',1.8))}
   if(s===3){E.forEach(e=>ln(S,pj(e.a),pj(e.b),A(C.ink,.75),1.4));B.V.forEach(p=>{if(p[2]>1e-6)gln(S,pj([p[0],p[1],0]),pj(p),.6)})}
   if(s>=4)solV(S,B,V,{hid:true})},
 out:(v,m)=>[['Peça',ARN[v.fm]],['Mides (x · y · z)',f2(m.X)+' · '+f2(m.Y)+' · '+f2(m.h)+' m'],['Representació',{d:'Cub de projecció',o:'Nova projecció vertical',c:'Cavallera',m:'Militar',i:'Isomètrica',n:'Dimètrica DIN 5'}[v.pj]]]}),

L2({id:'canvi',bk:1,t:'Canvi de pla',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.7,.32],
 cap:'Un canvi de pla és una projecció nova, presa en una direcció perpendicular a la d’una de les vistes que ja tenim. Les línies de referència surten paral·leles a la direcció triada, i les distàncies es mesuren a l’altra vista des d’un pla de referència. Serveix per veure rectes i figures en veritable magnitud, o per deixar una recta de punta o un pla de cantell.',
 steps:v=>T_CANVI[v.tp],leg:LEG,
 c:[STP('Enunciat','Nova projecció','Trasllat d’altures','Resultat'),sg('tp','Canvi',[['v','Des de la projecció horitzontal: AB en VM'],['h','Des de la projecció vertical: AB en VM'],['p','Dos canvis: AB de punta']],'v'),sl('aA','Allunyament d’A',.5,4,.5,1.5,'m'),sl('cA','Cota d’A',.5,5,.5,1,'m'),sl('aB','Allunyament de B',.5,4,.5,3.5,'m'),sl('cB','Cota de B',.5,5,.5,3.5,'m'),sl('g','Separació de la nova projecció',.6,3,.2,1.2,'m'),PRP],
 mk:v=>{const A0=Q(-2,v.aA,v.cA),B=Q(1.8,v.aB,v.cB),P=[A0,B],d=sub(B,A0);let W,W2=null;
   if(v.tp==='h')W=chg(VV,pk(prp([d[0],d[2]]),[.3,1]),P,v.g,'3');else W=chg(VH,pk(prp([d[0],d[1]])),P,v.g,'3');
   if(v.tp==='p'){const a3=VP(W,A0),b3=VP(W,B),c1=mul2(add2(VP(VH,A0),VP(VH,B)),.5);W2=chg(W,pk(sub2(b3,a3),sub2(mul2(add2(a3,b3),.5),c1)),P,v.g,'4')}
   const vm=len(d);return{A:A0,B,W,W2,vm,aH:Math.asin(Math.abs(d[2])/vm)/R,aV:Math.asin(Math.abs(d[1])/vm)/R,tp:v.tp,bx:box(P,1.3)}},
 d3(S,m,v){seg3(S,m.A,m.B,C.ink,2.4,!!v.pr);proj3(S,m.A,'A',C.ink,v.pr?.7:0);proj3(S,m.B,'B',C.ink,v.pr?.7:0);
   /* pas a pas: el nou pla i les projectants; les altures traslladades, en verd; el segment en VM amb l'angle real */
   if(v.st>=1){const p=m.tp==='p',s=p?v.st+1:v.st,F=auxPl3(S,m.W,[m.A,m.B],{nm:s>=2?'AB':''}),a=F(m.A),b=F(m.B);if(s>=2)ln(S,a,b,s>=3&&!p?C.acc:C.ink,s>=3&&!p?3.2:2);if(s===2)hgt3(S,m.W,m.tp==='h'?VH:VV,F,[m.A,m.B],'AB');
     if(s>=3&&!p){const nv=m.W.par.n,d=sub(b,a),u=sub(d,mul(nv,dot(d,nv)));ang3(S,a,u,d,.9,C.acc,fg(m.tp==='h'?m.aV:m.aH));tx(S,lerp(a,b,.5),'VM',C.acc,[-10,-10],'right')}}
   if(m.W2&&v.st>=2){const F=auxPl3(S,m.W2,[m.A,m.B],{t:'pla perpendicular a AB',g:1.6});pt(S,F(m.A),v.st>=3?C.acc:C.ink,v.st>=3?'A₄ ≡ B₄':'',v.st>=3?5:3.4)}},
 d2(S,m,v){const W=m.W,M=m.tp==='h'?VH:VV;[VH,VV].forEach(V=>{ln(S,VP(V,m.A),VP(V,m.B),vcol(V),2)});lab12(S,m.A,'A');lab12(S,m.B,'B');
   if(v.st>=1){xfer(S,W,M,[m.A,m.B],{nm:'AB',ms:m.tp==='p'||v.st>=2,al:m.tp==='p'&&v.st>=2?.6:1});if(v.st>=2||m.tp==='p'){const a=VP(W,m.A),b=VP(W,m.B),fin=m.tp!=='p'&&v.st>=3;ln(S,a,b,fin||m.tp==='p'?C.acc:C.ink,fin?2.8:2);pt(S,a,C.ink,'A₃',3.2);pt(S,b,C.ink,'B₃',3.2);
     if(fin||m.tp==='p'){tx(S,mul2(add2(a,b),.5),'VM',C.acc,[10,-8]);if(m.tp!=='p')angL(S,a,b,prp(W.k),.8,fg(m.tp==='h'?m.aV:m.aH))}}}
   if(m.W2&&v.st>=2){const W2=m.W2;xfer(S,W2,VH,[m.A,m.B],{nm:'AB'});const a=VP(W2,m.A);pt(S,a,v.st>=3?C.acc:C.ink,'A₄ ≡ B₄',v.st>=3?5:3.4);if(v.st>=3)tx(S,a,'recta de punta',C.acc,[10,14])}},
 out:(v,m)=>[['Veritable magnitud d’AB',f2(m.vm)+' m'],['Angle d’AB amb el PH',fg(m.aH)],['Angle d’AB amb el PV',fg(m.aV)]]}),

L2({id:'gir',bk:1,t:'Girs: punt, recta i plans projectants',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.3],anim:'k',
 cap:'Un gir mou un element al voltant d’un eix perpendicular a un pla de projecció. A la vista on l’eix és un punt, cada punt descriu un arc en veritable magnitud; a l’altra vista es mou paral·lelament a la direcció de les vistes. Si girem una recta o un pla projectant fins que queda paral·lel a un pla de projecció, s’hi veu en veritable magnitud.',
 steps:v=>T_GIR[v.ex],leg:LEG,
 c:[STP('Enunciat','Eix de gir','Gir','Resultat'),sg('ex','Element',[['p','Punt'],['r','Recta'],['c','Pla de cantell'],['v','Pla vertical']],'r'),{...sg('ax','On es fa el gir',[['v','A la projecció horitzontal (eix vertical): la recta queda frontal'],['p','A la projecció vertical (eix de punta): la recta queda horitzontal']],'v'),sh:v=>v.ex==='p'||v.ex==='r'},{...sl('ag','Angle de gir del punt',-180,180,15,90,'°'),sh:v=>v.ex==='p'},{...sl('ph','Inclinació del pla',20,70,5,40,'°'),sh:v=>v.ex==='c'||v.ex==='v'},{...sl('k','Gir (model i dibuix)',0,100,5,100,'%'),sh:v=>v.st===2},PRP],au:[['k',[2]]],
 mk:v=>{const ex=v.ex;let P,O,k,a,lab;
   if(ex==='p'){P=[Q(1.4,3.2,1.2)];O=v.ax==='v'?Q(-.6,1.6,0):Q(-.6,0,2.6);k=v.ax==='v'?[0,0,1]:[0,-1,0];a=v.ag*R;lab='P'}
   else if(ex==='r'){const A0=Q(-1.8,1.2,.8),B=Q(1.6,3.4,3.4),d=sub(B,A0);P=[A0,B];O=A0;k=v.ax==='v'?[0,0,1]:[0,1,0];a=v.ax==='v'?rotTo([d[0],d[1],0],k,[1,0,0]):rotTo([d[0],0,d[2]],k,[1,0,0]);lab='AB'}
   else if(ex==='c'){const f=v.ph*R;P=PT(Q(0,2.8,2.2),{u:[Math.cos(f),0,Math.sin(f)],w:[0,1,0]},FIGT);O=P[0];k=[0,1,0];a=rotTo(nT(P),k,[0,0,1]);lab='ABC'}
   else{const t=v.ph*R;P=PT(Q(0,2.8,2.2),{u:[Math.cos(t),-Math.sin(t),0],w:[0,0,1]},FIGT);O=P[0];k=[0,0,1];a=rotTo(nT(P),k,[0,1,0]);lab='ABC'}
   const P1=P.map(p=>rotAx(p,O,k,a)),vt=Math.abs(k[2])>.5,all=P.concat(P1,[O]);return{ex,P,P1,O,k,a,lab,vt,bx:box(all,1.3),zr:[Math.min(...all.map(p=>p[2]))-.4,Math.max(...all.map(p=>p[2]))+.4],yr:[Math.min(...all.map(p=>p[1]))-.4,Math.max(...all.map(p=>p[1]))+.4]}},
 d3(S,m,v){const s=v.st,kk=KK(v,2),Pk=m.P.map(p=>rotAx(p,m.O,m.k,m.a*kk)),pr=!!v.pr,mv=m.P.map((p,i)=>len(sub(p,m.P1[i]))>1e-6),n=m.P.length,
   /* E: pla on l'eix és un punt i es veuen els arcs; T: l'altre pla, on el resultat és en VM */
   E=m.vt?{f:fH,c:C.hz,t:'₁'}:{f:fV,c:C.vt,t:'₂'},T=m.vt?{f:fV,c:C.vt,t:'₂'}:{f:fH,c:C.hz,t:'₁'},
   sh=(P,f,c,w,fa,u=1)=>{const q=P.map(f);if(n===2)ln(S,q[0],q[1],c,w,0,u);if(n===3)pg(S,q,A(c,fa),c,w,u)};
   if(n===2)ln(S,m.P[0],m.P[1],kk>0?A(C.ink,.55):C.ink,kk>0?1.7:2.4);if(n===3)tri3(S,m.P,{pr:false,a:kk>0?.22:.55});m.P.forEach((p,i)=>pt(S,p,C.ink,m.lab[i],3.4));
   if(pr)[E,T].forEach(V=>{sh(m.P,V.f,A(V.c,kk>0?.5:.85),kk>0?1.2:1.7,kk>0?.06:.14);m.P.forEach((p,i)=>{gln(S,p,V.f(p),kk>0?.35:.7);pt(S,V.f(p),V.c,kk>0&&mv[i]?'':m.lab[i]+V.t,2.6)})});
   if(s>=1){const e0=m.vt?[m.O[0],m.O[1],0]:[m.O[0],0,m.O[2]],e1=m.vt?[m.O[0],m.O[1],m.bx.Z]:[m.O[0],-m.bx.A,m.O[2]];ln(S,e0,e1,C.gr,2.2,1);if(s<3||m.vt)tx(S,e1,'eix e',C.gr,[6,0]);
     if(pr){pt(S,e0,C.gr,'e'+E.t,3.6);ln(S,T.f(e0),T.f(e1),A(C.gr,.9),1.5,1);tx(S,T.f(e1),'e'+T.t,C.gr,[6,0])}
     /* al pas de l'eix: el radi i el camí que farà cada punt, en un pla perpendicular a l'eix */
     if(s===1)m.P.forEach((p,i)=>{if(!mv[i])return;const c=add(m.O,mul(m.k,dot(sub(p,m.O),m.k)));gln(S,c,p,1,1);gpt(S,c,1,'',2.2);arc3(S,[p],m.O,m.k,m.a,.5)})}
   if(kk>0){const on=s===2?1:.4;arc3(S,m.P,m.O,m.k,m.a*kk,on);if(n===1)pt(S,Pk[0],C.acc,'',4.2);if(n===2)ln(S,Pk[0],Pk[1],C.acc,2.8);if(n===3)tri3(S,Pk,{pr:false,a:.5,c:C.acc});
     if(pr){arc3(S,m.P,m.O,m.k,m.a*kk,on,E.f);arc3(S,m.P,m.O,m.k,m.a*kk,on,T.f);sh(Pk,E.f,C.acc,2,.15);sh(Pk,T.f,C.acc,s>=3?3.2:2,s>=3?.4:.15);
       Pk.forEach((p,i)=>{if(!mv[i])return;[E,T].forEach(V=>{gln(S,p,V.f(p),s>=3&&V===T?1:.35);pt(S,V.f(p),C.acc,'('+m.lab[i]+')'+V.t,2.8)})});
       if(s>=3&&n>1)tx(S,T.f(cen(Pk)),'VM',C.acc,n===2?[-10,-12]:[0,0],n===2?'right':'center')}
     Pk.forEach((p,i)=>{if(mv[i])pt(S,p,C.acc,'('+m.lab[i]+')',3.4)})}},
 d2(S,m,v){const kk=v.st>=3?1:v.st===2?v.k/100:0,Pk=m.P.map(p=>rotAx(p,m.O,m.k,m.a*kk)),fig=(P,c,w,lb)=>{[VH,VV].forEach(V=>{const col=c||vcol(V);if(P.length===2)ln(S,VP(V,P[0]),VP(V,P[1]),col,w);else if(P.length===3)triV(S,P,V,{c:col,w,fa:c?.18:.08})});P.forEach((p,i)=>{if(lb)lab12(S,p,lb[i],c||C.ink,3.2)})};
   fig(m.P,null,kk>0?1.3:2,m.lab);
   if(v.st>=1){const O=m.O;if(m.vt){gpt(S,VP(VH,O),1,'e₁',3.4);ln(S,[O[0],m.zr[0]],[O[0],m.zr[1]],A(C.gr,.95),1.6,1);tx(S,[O[0],m.zr[1]],'e₂',C.gr,[6,0])}else{gpt(S,VP(VV,O),1,'e₂',3.4);ln(S,[O[0],m.yr[0]],[O[0],m.yr[1]],A(C.gr,.95),1.6,1);tx(S,[O[0],m.yr[0]],'e₁',C.gr,[6,0])}}
   if(kk>0){m.P.forEach(p=>{if(len(sub(p,m.O))<1e-6)return;[VH,VV].forEach(V=>arcR(S,V,p,m.O,m.k,m.a*kk))});fig(Pk,C.acc,2.4,null);Pk.forEach((p,i)=>{if(len(sub(p,m.P[i]))>1e-6)lab12(S,p,'('+m.lab[i]+')',C.acc,3.4)})}
   if(v.st>=3&&m.ex!=='p'){const V=(m.ex==='r'&&m.vt)||m.ex==='v'?VV:VH,c=m.ex==='r'?mul2(add2(VP(V,Pk[0]),VP(V,Pk[1])),.5):mul2(Pk.map(p=>VP(V,p)).reduce((a,p)=>add2(a,p),[0,0]),1/3);tx(S,c,m.ex==='r'?(m.vt?'VM (recta frontal)':'VM (recta horitzontal)'):'VM',C.acc,m.ex==='r'?[-6,-10]:[0,0],m.ex==='r'?'right':'center');if(m.ex==='r')angL(S,VP(V,Pk[0]),VP(V,Pk[1]),[1,0],.8,fg(Math.asin(Math.abs(sub(Pk[1],Pk[0])[V===VV?2:1])/len(sub(Pk[1],Pk[0])))/R))}},
 out:(v,m)=>{const kk=v.st>=3?1:v.st===2?v.k/100:0,o=[['Angle de gir',fg(Math.abs(m.a*kk)/R)]];if(m.ex==='r'){const d=sub(m.P[1],m.P[0]);o.push(['Veritable magnitud d’AB',f2(len(d))+' m'],[m.vt?'Angle amb el PH':'Angle amb el PV',fg(Math.asin(Math.abs(d[m.vt?2:1])/len(d))/R)])}
   if(m.P.length===3){const s=i=>f2(len(sub(m.P[(i+1)%3],m.P[i])));o.push(['Costats en VM',s(0)+' · '+s(1)+' · '+s(2)+' m'])}return o}}),

L2({id:'abat',bk:1,t:'Abatiment (mètode directe)',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.38],anim:'k',
 cap:'En el sistema directe, per veure en veritable magnitud una figura plana en qualsevol posició: 1) traça una recta horitzontal del pla; 2) fes un canvi de pla en la direcció d’aquesta recta perquè el pla quedi de cantell; 3) gira el pla de cantell, al voltant d’un eix paral·lel a l’horitzontal que passi per un dels seus extrems, fins que quedi horitzontal; 4) torna a la projecció horitzontal, on la figura ja es veu en veritable magnitud.',
 steps:T_ABAT,leg:LEG,
 c:[STP('Enunciat','Recta horitzontal','Canvi de pla','Gir','Veritable magnitud'),sg('ps','Posició de la figura abatuda',[['s','Separada de la projecció horitzontal'],['o','Superposada a la projecció horitzontal']],'s'),sl('th','Direcció de les horitzontals (projecció horitzontal)',-50,50,5,-25,'°'),sl('ph','Pendent del pla',20,70,5,45,'°'),{...sl('k','Gir (model i dibuix)',0,100,5,100,'%'),sh:v=>v.st===3}],au:[['k',[3]]],
 mk:v=>{const b=PB(v.th,v.ph),T=PT(Q(.2,3,2.4),b,[[-2.1,-1.2],[2.2,-.6],[-.4,1.5]]),h=hfT(T,2),e=axE(T,h),a=v.ps==='o'?flatA(T,e):flatO(T,e),T1=T.map(p=>ra(p,e,a)),W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),T.concat(T1),1.2,'3');return{T,h,e,W,a,T1,bx:box(T.concat(T1),1.3)}},
 d3(S,m,v){const kk=KK(v,3),fi=v.st>=4;tri3(S,m.T,{lab:'ABC',a:fi?.25:.55});if(v.st>=1)hf3(S,m.h,'h',v.st===1);
   if(v.st>=2){const Tk=m.T.map(p=>ra(p,m.e,m.a*kk)),F=auxPl3(S,m.W,m.T.concat(kk>0?Tk:[]),{nm:'ABC',pr:false,L:m.T,E:tE(m.T).map(s=>[s[0],s[1],C.ink,1.8])});if(kk>0){const dh=nrm(sub(m.e.Q,m.e.P));tE(Tk).forEach(s=>ln(S,F(s[0]),F(s[1]),C.acc,2.2));arc3(S,m.T,m.e.P,dh,m.a*kk,fi?.4:.9,F);pg(S,Tk.map(fH),A(C.acc,fi?.4:.1),A(C.acc,fi?1:.6),fi?2.8:1.2,1);Tk.forEach((p,i)=>{gln(S,fH(m.T[i]),fH(p),fi?.9:.5,1);
       /* veritable magnitud: la figura girada es projecta sobre el PH sense deformar-se */
       if(fi){gln(S,p,fH(p),.9);pt(S,fH(p),C.acc,(i===m.e.i?'ABC'[i]:'('+'ABC'[i]+')')+'₁',3)}});if(fi)tx(S,fH(cen(Tk)),'VM',C.acc,[0,0],'center')}}
   if(v.st>=3){ln(S,lerp(m.e.P,m.e.Q,-.4),lerp(m.e.P,m.e.Q,1.4),C.gr,1.8,1);tx(S,lerp(m.e.P,m.e.Q,1.4),'e (eix de gir)',C.gr,[6,0])}
   if(kk>0){const Tk=m.T.map(p=>ra(p,m.e,m.a*kk));pg(S,Tk,A(C.acc,.35),C.acc,2.2,2);arc3(S,m.T,m.e.P,nrm(sub(m.e.Q,m.e.P)),m.a*kk,fi?.35:.9);if(!fi)Tk.forEach((p,i)=>{if(i!==m.e.i)pt(S,p,C.acc,'('+'ABC'[i]+')',3)})}},
 d2(S,m,v){const T=m.T,W=m.W,h=m.h,dh=nrm(sub(h.Q,h.P)),kk=v.st>=4?1:v.st===3?v.k/100:0;[VH,VV].forEach(V=>triV(S,T,V,{lab:'ABC'}));T.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.5));
   if(v.st>=1)hfC(S,h,2,'h',v.st>=2?.7:1);
   if(v.st>=2){xfer(S,W,VV,T,{nm:'ABC',al:v.st>=3?.5:1});const P=T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s)),e=nrm2(sub2(P[i1],P[i0]));
     ln(S,add2(P[i0],mul2(e,-.5)),add2(P[i1],mul2(e,.5)),C.ink,2.6);P.forEach((p,i)=>pt(S,p,C.ink,'ABC'[i]+'₃',2.8));gpt(S,VP(W,h.P),1,'h₃',4);tx(S,P[i1],'pla de cantell',C.ink,[10,12])}
   if(v.st>=3){const e3=VP(W,m.e.P);pt(S,e3,C.gr,'',4.4);tx(S,e3,'e₃ (eix de gir per l’extrem)',C.gr,[-10,18],'right')}
   if(kk>0){const Tk=T.map(p=>ra(p,m.e,m.a*kk)),P=Tk.map(p=>VP(W,p));T.forEach(p=>arcR(S,W,p,m.e.P,dh,m.a*kk));const t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s));ln(S,P[i0],P[i1],C.acc,2.4);P.forEach((p,i)=>{if(i!==m.e.i)pt(S,p,C.acc,'('+'ABC'[i]+')₃',3)});
     /* relació amb la projecció horitzontal: cada punt girat baixa per la seva referència i, a la projecció horitzontal, es mou perpendicularment a h */
     if(v.st===3){const H=Tk.map(p=>VP(VH,p));Tk.forEach((p,i)=>{if(i===m.e.i)return;gln(S,VP(W,p),H[i],.9);gln(S,VP(VH,T[i]),H[i],.9,1);pt(S,H[i],C.acc,'('+'ABC'[i]+')₁',3)});H.forEach((p,i)=>ln(S,p,H[(i+1)%3],A(C.acc,.8),1.5))}}
   if(v.st>=4){const P1=m.T1.map(p=>VP(VH,p));m.T1.forEach((p,i)=>{if(i===m.e.i)return;gln(S,VP(W,p),VP(VH,p),.9);gln(S,VP(VH,T[i]),VP(VH,p),.9,1)});pg(S,P1,A(C.acc,.18),null);P1.forEach((p,i)=>ln(S,p,P1[(i+1)%3],C.acc,2.8));P1.forEach((p,i)=>pt(S,p,C.acc,(i===m.e.i?'ABC'[i]:'('+'ABC'[i]+')')+'₁',3.4));tx(S,cen(m.T1.map(p=>VP(VH,p).slice(0,2).concat([0]))).slice(0,2),'VM',C.acc,[0,0],'center')}},
 out:(v,m)=>{const t=m.T,s=i=>f2(len(sub(t[(i+1)%3],t[i])));return[['AB · BC · CA en VM',s(0)+' · '+s(1)+' · '+s(2)+' m'],['Àrea del triangle',f2(len(cross(sub(t[1],t[0]),sub(t[2],t[0])))/2)+' m²'],['Pendent del pla',fg(v.ph)],['Angle de gir',fg(Math.abs(m.a)/R)]]}}),

L2({id:'fig',bk:1,t:'Figures planes: polígon regular en un pla',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.4],
 cap:'Problema invers de l’abatiment: coneixem el pla (el triangle ABC) i les projeccions d’algunes dades del polígon, per exemple el centre i un vèrtex, o bé un costat. Portem el pla a una vista on es vegi en veritable magnitud, hi construïm el polígon amb les mides reals i el tornem a la projecció horitzontal i a la vertical. Amb el doble canvi de pla, la vista en VM queda separada de la projecció horitzontal; amb l’abatiment (gir), queda al costat, sense superposar-s’hi.',
 steps:v=>T_FIG[v.mt],leg:LEG,
 c:[STP('Dades','Pla de cantell','Pla en VM','Polígon en VM','Projecció horitzontal','Projecció vertical'),sg('dt','Dades del polígon',[['c','Centre O i un vèrtex'],['s','Un costat']],'c'),sg('mt','Mètode',[['d','Doble canvi de pla'],['g','Abatiment (gir)']],'d'),sl('n','Nombre de costats',3,8,1,5,''),sl('r','Radi de la circumferència circumscrita',.6,1.3,.1,1.1,'m'),sl('rot','Direcció del vèrtex o del costat',0,180,5,30,'°'),sl('th','Direcció de les horitzontals (projecció horitzontal)',-50,50,5,-25,'°'),sl('ph','Pendent del pla',20,70,5,45,'°')],
 mk:v=>{const b=PB(v.th,v.ph),O0=Q(.2,3,2.4),T=PT(O0,b,TGV([[-2.3,-1.5],[2.4,-1.1],[-.2,2]],v.tg)),G=PT(O0,b,TGV([[0,-.1]],v.tg))[0],n=+v.n,e=t=>add(mul(b.u,Math.cos(t)),mul(b.w,Math.sin(t))),t0=v.rot*R,f0=v.dt==='s'?-Math.PI/2-Math.PI/n:0,
   P=Array.from({length:n},(_,i)=>add(G,mul(e(t0+f0+i*TAU/n),v.r))),D=v.dt==='s'?[P[0],P[1]]:[G,P[0]],DN=v.dt==='s'?['1','2']:['O','1'],h=hfT(T,2),ex=axE(T,h),a=flatO(T,ex),PR=P.map(p=>ra(p,ex,a)),TR=T.map(p=>ra(p,ex,a)),GR=ra(G,ex,a),
   W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),T.concat(P,[G],PR,TR,[GR]),1.6,'3'),ce=cantE(W,T),W2=chg(W,pk(prp(ce.e),W.k),T.concat(P,[G]),1.6,'4');
   return{T,G,P,D,DN,h,ex,W,W2,a,PR,TR,GR,mt:v.mt,dt:v.dt,s:2*v.r*Math.sin(Math.PI/n),bx:box(T.concat(P),1.3)}},
 d3(S,m,v){tri3(S,m.T,{lab:'ABC',a:.35});m.D.forEach((p,i)=>pt(S,p,C.ink,m.DN[i],3.2));if(v.st===1)hf3(S,m.h,'h',1);if(v.st>=1&&v.st<3)auxPl3(S,m.W,m.T.concat(m.D),{pr:false,G:[[m.T]],nm:['A','B','C',...m.DN],L:m.T});
   if(m.mt==='d'){if(v.st>=2&&v.st<4){const F=auxPl3(S,m.W2,m.T,{pr:false,nm:'ABC',t:'pla paral·lel a ABC (vista ‴)'});pg(S,m.T.map(F),A(C.ink,.05),A(C.ink,.5),1,1);if(v.st>=3)pg(S,m.P.map(F),A(C.acc,.25),C.acc,1.6,2)}}
   else{const ab=v.st<4?1:.5,ex=m.ex,k=nrm(sub(ex.Q,ex.P));if(v.st>=2){pg(S,m.TR,A(C.acc,.1*ab),A(C.acc,.6*ab),1.2,2);ln(S,lerp(ex.P,ex.Q,-.4),lerp(ex.P,ex.Q,1.4),A(C.gr,ab),1.8,1);tx(S,lerp(ex.P,ex.Q,1.4),'e (eix de gir)',A(C.gr,ab),[6,0])}if(v.st===2)arc3(S,m.T.concat(m.D),ex.P,k,m.a,.8);if(v.st>=3)pg(S,m.PR,A(C.acc,.3*ab),A(C.acc,ab),1.6,2);if(v.st===4)arc3(S,m.PR,ex.P,k,-m.a,.8)}
   /* el polígon a l'espai i, a cada pas, la seva projecció: primer la projecció horitzontal i després la projecció vertical */
   if(v.st>=4){pg(S,m.P,A(C.acc,.5),C.acc,2.2,2);[[4,fH,C.hz,'₁'],[5,fV,C.vt,'₂']].forEach(([s,f,c,t])=>{if(v.st<s)return;pg(S,m.P.map(f),A(c,.28),c,2.2,1);m.P.forEach((p,i)=>{if(v.st===s){gln(S,p,f(p),.8);pt(S,f(p),c,(i+1)+t,2.4)}})})}},
 d2(S,m,v){const T=m.T,W=m.W,W2=m.W2,h=m.h,dh=nrm(sub(h.Q,h.P)),n=m.P.length,st=v.st,dm=m.mt==='d',fd=k=>st>k?.45:1,ex=m.ex,DR=m.D.map(p=>ra(p,ex,m.a));
   [VH,VV].forEach(V=>triV(S,T,V,{lab:'ABC',fa:.06,w:1.5}));T.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.35));if(st<4)m.D.forEach((p,i)=>lab12(S,p,m.DN[i],C.ink,3));const gn=v.tg!=null;if(gn&&m.dt==='s'&&st<4)[VH,VV].forEach(V=>ln(S,VP(V,m.D[0]),VP(V,m.D[1]),C.ink,2.2));
   if(st>=1){const al=fd(1),c=cantE(W,T);hfC(S,h,2,'h',.7*al);xfer(S,W,VV,T.concat(m.D),{nm:gn&&st>3?'':'ABC',al:.6*al});ln(S,add2(c.a,mul2(c.e,-.8)),add2(c.b,mul2(c.e,.8)),C.ink,2.2);T.forEach((p,i)=>pt(S,VP(W,p),C.ink,'ABC'[i]+'₃',2.6));
     m.D.forEach((p,i)=>pt(S,VP(W,p),C.ink,st===1?m.DN[i]+'₃':'',2.4));tx(S,add2(c.b,mul2(c.e,.8)),'pla de cantell',C.ink,[8,10])}
   if(st>=2){const al=fd(2);if(dm){xfer(S,W2,VH,T.concat(m.D),{al:.6*al});const P=T.map(p=>VP(W2,p));pg(S,P,A(C.ink,.06),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%3],C.ink,1.6);pt(S,p,C.ink,'ABC'[i]+'₄',2.6)});m.D.forEach((p,i)=>pt(S,VP(W2,p),C.ink,m.DN[i]+'₄',3));tx(S,P[0],'pla ABC en VM',C.ink,[-8,16],'right')}
     else{const e3=VP(W,ex.P);pt(S,e3,A(C.gr,al),'',4);tx(S,e3,gn&&st>2?'e₃':'e₃ (eix de gir per l’extrem)',A(C.gr,al),[-10,18],'right');T.concat(m.D).forEach(p=>arcR(S,W,p,ex.P,dh,m.a,.7*al));const c=cantE(W,m.TR);ln(S,add2(c.a,mul2(c.e,-.5)),add2(c.b,mul2(c.e,.5)),A(C.acc,.8*al),1.5);
       m.TR.concat(DR).forEach((r,i)=>{const p=i<3?T[i]:m.D[i-3];gln(S,VP(W,r),VP(VH,r),.7*al);gln(S,VP(VH,p),VP(VH,r),.7*al,1)});const P=m.TR.map(p=>VP(VH,p));P.forEach((p,i)=>{ln(S,p,P[(i+1)%3],A(C.acc,.8),1.4);pt(S,p,C.acc,'('+'ABC'[i]+')',2.6)});DR.forEach((p,i)=>pt(S,VP(VH,p),C.acc,'('+m.DN[i]+')',3))}}
   if(st>=3){const Z=dm?W2:VH,Q=(dm?m.P:m.PR).map(p=>VP(Z,p)),c=VP(Z,dm?m.G:m.GR),rad=d2(c,Q[0]),al=fd(3),lb=i=>dm?(i+1)+'₄':'('+(i+1)+')';
     if(st===3){arc2(S,c,rad,0,TAU,A(C.gr,.9),1.2,'dot');if(m.dt==='s'){const mp=mul2(add2(Q[0],Q[1]),.5),u=nrm2(sub2(c,mp));ln(S,add2(mp,mul2(u,-.4)),add2(c,mul2(u,.4)),A(C.gr,.9),1.3,1);rtM(S,mp,sub2(Q[1],Q[0]),u,.18,C.gr)}gpt(S,c,1,m.dt==='s'?(dm?'O₄':'(O)'):'',3)}
     pg(S,Q,A(C.acc,.16*al),null);Q.forEach((p,i)=>{ln(S,p,Q[(i+1)%n],A(C.acc,al),st===3?2.6:1.6);if(st===3)pt(S,p,C.acc,lb(i),2.8)})}
   if(st>=4){const al=fd(4);if(dm){xfer(S,W2,VH,m.P,{pl:false,al:.85*al});m.P.forEach(p=>{pt(S,VP(W,p),C.acc,'',2);gln(S,VP(W,p),VP(VH,p),.75*al)})}
     else m.P.forEach((p,i)=>{const r=m.PR[i];if(st===4)arcR(S,W,r,ex.P,dh,-m.a,.6);gln(S,VP(W,p),VP(VH,p),.7*al);gln(S,VP(VH,r),VP(VH,p),.7*al,1)});
     const P=m.P.map(p=>VP(VH,p));pg(S,P,A(C.hz,.14),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.hz,2.4);pt(S,p,C.hz,(i+1)+'₁',2.6)})}
   if(st>=5){xfer(S,W,VV,m.P,{ref:false,pl:false,al:.8});m.P.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.6));const P=m.P.map(p=>VP(VV,p));pg(S,P,A(C.vt,.14),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.vt,2.4);pt(S,p,C.vt,(i+1)+'₂',2.6)})}},
 out:(v,m)=>[['Costat (VM)',f2(m.s)+' m'],['Radi (VM)',f2(v.r)+' m'],['Àrea (VM)',f2(v.n*v.r*v.r*Math.sin(TAU/v.n)/2)+' m²']]}),

L2({id:'irr',bk:2,t:'Posició de dues rectes',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.32],
 cap:'Dues rectes de l’espai poden ser secants, paral·leles o encreuar-se, quan ni s’intersequen ni són paral·leles. Si s’intersequen, els punts on es creuen les projeccions són sobre la mateixa línia de referència. També es pot comprovar amb canvis de pla: quan r queda de punta, s pot passar pel seu punt (s’intersequen), veure’s com un altre punt (paral·leles) o quedar-ne separada (s’encreuen); aquesta separació és la distància mínima.',
 steps:v=>v.mt==='c'?T_IRRC.concat([T_IRRF[v.tp]]):T_IRR[v.tp],leg:LEG,
 c:[STP('Enunciat','Primer pas','Segon pas','Conclusió'),sg('tp','Cas',[['t','S’intersequen'],['p','Paral·leles'],['e','S’encreuen']],'t'),sg('mt','Mètode',[['p','Projeccions'],['c','Canvis de pla (r de punta)']],'p'),sl('sa','Direcció de s',30,150,10,120,'°'),PRP],
 mk:v=>{let A0=Q(-2.4,1,.8),B=Q(2.2,3.4,3.6),C0,D;const I=lerp(A0,B,.45),t=v.sa*R,d=nrm([Math.cos(t),-.5,Math.sin(t)]);
   if(v.tp==='p'){const o=[.5,-1.6,-.5];C0=add(A0,o);D=add(B,o)}else{C0=sub(I,mul(d,2.2));D=add(I,mul(d,2.2));if(v.tp==='e'){C0=add(C0,[0,-1.1,0]);D=add(D,[0,-1.1,0])}}
   /* q4 només el posa el generador: extrems de r i de s */
   if(v.q4)[A0,B,C0,D]=v.q4;
   const X=V=>x2(VP(V,A0),sub2(VP(V,B),VP(V,A0)),VP(V,C0),sub2(VP(V,D),VP(V,C0))),I1=v.tp==='p'?null:X(VH),I2=v.tp==='p'?null:X(VV),on=(a,b,V,q)=>{const p=VP(V,a),r=VP(V,b),dd=sub2(r,p),t=((q[0]-p[0])*dd[0]+(q[1]-p[1])*dd[1])/(dd[0]*dd[0]+dd[1]*dd[1]);return lerp(a,b,t)};
   let cr=null;if(v.tp==='e'&&I1&&I2){cr={r1:on(A0,B,VH,I1),s1:on(C0,D,VH,I1),r2:on(A0,B,VV,I2),s2:on(C0,D,VV,I2)}}
   const P4=[A0,B,C0,D],W=chg(VH,pk(prp(sub2(VP(VH,B),VP(VH,A0)))),P4,1.2,'3'),k4=pk(sub2(VP(W,B),VP(W,A0)),W.k);let W2=chg(W,k4,P4,1.2,'4');
   if(v.q4){const z=V=>P4.map(p=>VP(V,p)),ok=V=>sepV(z(V),z(VH).concat(z(W)))&&sepV(z(V),z(VV));if(!ok(W2)){const Y=chg(W,[-k4[0],-k4[1]],P4,1.2,'4');if(ok(Y))W2=Y}}
   const u=sub(B,A0),w=sub(D,C0),q0=sub(A0,C0),aa=dot(u,u),bb=dot(u,w),cc=dot(w,w),dd=dot(u,q0),ee=dot(w,q0),den=aa*cc-bb*bb,t1=den>1e-9?(bb*ee-cc*dd)/den:0,s1=den>1e-9?(aa*ee-bb*dd)/den:ee/cc,t2=v.tp==='p'?.5:t1,Fr=add(A0,mul(u,t2)),Fs=v.tp==='p'?add(C0,mul(w,dot(w,sub(Fr,C0))/cc)):add(C0,mul(w,s1));
   return{A:A0,B,C:C0,D,I,I1,I2,cr,tp:v.tp,mt:v.mt,W,W2,Fr,Fs,dist:len(sub(Fs,Fr)),bx:box([A0,B,C0,D],1.3)}},
 d3(S,m,v){seg3(S,m.A,m.B,C.ink,2.4,!!v.pr);seg3(S,m.C,m.D,C.f3||C.ink,2.4,!!v.pr);tx(S,m.B,'r',C.ink,[6,0]);tx(S,m.D,'s',C.ink,[6,0]);
   if(m.mt==='c'){const rs={E:[[m.A,m.B,A(C.ink,.8),1.8],[m.C,m.D,A(C.f3||C.ink,.8),1.8]],L:[m.A,m.B,m.C,m.D]};if(v.st===1){const F=auxPl3(S,m.W,[m.A,m.B,m.C,m.D],{pr:false,...rs});tx(S,F(m.B),'r₃',C.acc,[6,0]);tx(S,F(m.D),'s₃',C.acc,[6,0])}if(v.st>=2){const F=auxPl3(S,m.W2,[m.A,m.B,m.C,m.D],{pr:false,t:'pla perpendicular a r',...rs});pt(S,F(m.A),C.acc,'r₄',4);if(m.tp!=='p')tx(S,F(m.D),'s₄',C.acc,[6,0]);if(v.st>=3&&m.tp!=='t')ln(S,F(m.Fr),F(m.Fs),C.acc,2.6)}if(v.st>=3){if(m.tp==='t')pt(S,m.I,C.acc,'I',4.4);else{seg3(S,m.Fr,m.Fs,C.acc,3,0);tx(S,lerp(m.Fr,m.Fs,.5),'d',C.acc,[6,0]);proj3(S,m.Fr,'M',C.acc,v.pr?.7:0);proj3(S,m.Fs,'N',C.acc,v.pr?.7:0);if(v.pr)[fH,fV].forEach(f=>ln(S,f(m.Fr),f(m.Fs),C.acc,2.6))}}return}
   /* les projeccions es ressalten al primer pas; paral·leles: plans projectants paral·lels i, al final, el pla que defineixen */
   const pj=(f,c,w)=>[[m.A,m.B],[m.C,m.D]].forEach(([a,b])=>ln(S,f(a),f(b),c,w,0,1));if(v.st===1){pj(fH,C.hz,2.8);pj(fV,C.vt,2.8)}
   if(m.tp==='p'){if(v.st>=1)[[fH,'r₁ ∥ s₁'],[fV,'r₂ ∥ s₂']].forEach(([f,t])=>tx(S,f(lerp(lerp(m.A,m.B,.5),lerp(m.C,m.D,.5),.5)),t,C.acc,[0,0],'center'));if(v.st===2){vq3(S,m.A,m.B,m.bx);vq3(S,m.C,m.D,m.bx)}if(v.st>=3){pg(S,[m.A,m.B,m.D,m.C],A(C.acc,.28),null,1,1);tx(S,lerp(lerp(m.A,m.B,.5),lerp(m.C,m.D,.5),.5),'r ∥ s',C.acc,[0,0],'center')}}
   if(v.st>=3&&m.tp==='t')pg(S,[m.A,m.C,m.B,m.D],A(C.acc,.2),null,1,1);
   if(v.st>=1&&m.I1){const a=[m.I1[0],m.I1[1],0],b=[m.I2[0],0,m.I2[1]];pt(S,a,v.st===1?C.acc:C.gr,'',v.st===1?5:3.4);pt(S,b,v.st===1?C.acc:C.gr,'',v.st===1?5:3.4);if(v.st>=2){const c=m.tp==='t'?C.acc:C.gr;ln(S,a,[a[0],0,0],c,1.5,1);ln(S,b,[b[0],0,0],c,1.5,1);if(m.tp==='t'){gln(S,m.I,a);gln(S,m.I,b)}}}
   if(v.st>=3){if(m.tp==='t')proj3(S,m.I,'I',C.acc,.8);if(m.cr){ln(S,m.cr.r1,m.cr.s1,C.gr,1.6,1);ln(S,m.cr.r2,m.cr.s2,C.gr,1.6,1);[[m.cr.r1,'1'],[m.cr.s1,'2'],[m.cr.r2,'3'],[m.cr.s2,'4']].forEach(([p,t])=>pt(S,p,C.acc,t,3))}}},
 d2(S,m,v){[VH,VV].forEach(V=>{ln(S,VP(V,m.A),VP(V,m.B),vcol(V),2.2);ln(S,VP(V,m.C),VP(V,m.D),vcol(V),2.2);tx(S,VP(V,m.B),'r'+SB(V.id),vcol(V),[8,8]);tx(S,VP(V,m.D),'s'+SB(V.id),vcol(V),[8,8])});
   [m.A,m.B,m.C,m.D].forEach(p=>gln(S,VP(VH,p),VP(VV,p),.35));
   if(m.mt==='c'){const P4=[m.A,m.B,m.C,m.D],W=m.W,W2=m.W2;
     if(v.st>=1){xfer(S,W,VV,P4,{nm:'ABCD',al:v.st>=2?.4:.85});ln(S,VP(W,m.A),VP(W,m.B),C.ink,2.2);ln(S,VP(W,m.C),VP(W,m.D),C.ink,1.8);tx(S,VP(W,m.B),'r₃ (VM)',C.ink,[8,8]);tx(S,VP(W,m.D),'s₃',C.ink,[8,8])}
     if(v.st>=2){xfer(S,W2,VH,P4,{al:v.st>=3?.4:.85});const r4=VP(W2,m.A),c4=VP(W2,m.C),d4=VP(W2,m.D);pt(S,r4,C.ink,'',3.4);tx(S,r4,'r₄',C.ink,[-8,-10],'right');if(d2(c4,d4)>1e-6){ln(S,c4,d4,C.ink,1.8);tx(S,d4,'s₄',C.ink,[8,8])}else{pt(S,c4,C.ink,'',3.4);tx(S,c4,'s₄',C.ink,[8,-10])}}
     if(v.st>=3){if(m.tp==='t'){pt(S,VP(W2,m.I),C.acc,'',4.4);tx(S,VP(W2,m.I),'I₄ ≡ r₄',C.acc,[10,14]);gln(S,VP(W,m.I),VP(W2,m.I),.9);gln(S,VP(W,m.I),VP(VH,m.I),.9);pt(S,VP(W,m.I),C.acc,'I₃',3.6);lab12(S,m.I,'I',C.acc,4)}
       else{const a=VP(W2,m.Fr),b=VP(W2,m.Fs);ln(S,a,b,C.acc,3);if(m.tp==='e')rtM(S,b,sub2(VP(W2,m.D),VP(W2,m.C)),sub2(a,b),.2);pt(S,a,C.acc,'',3.6);pt(S,b,C.acc,m.tp==='e'?'N₄':'',3.4);txS(S,a,b,'d = '+f2(m.dist)+' m (VM)',C.acc,W2.k);
         const M3=VP(W,m.Fr),N3=VP(W,m.Fs);gln(S,b,N3,.9);ln(S,M3,N3,C.acc,2.6);rtM(S,M3,sub2(VP(W,m.B),VP(W,m.A)),sub2(N3,M3),.2);pt(S,M3,C.acc,'M₃',3.4);pt(S,N3,C.acc,'N₃',3.4);gln(S,M3,VP(VH,m.Fr),.9);gln(S,N3,VP(VH,m.Fs),.9);[VH,VV].forEach(V=>ln(S,VP(V,m.Fr),VP(V,m.Fs),C.acc,3));lab12(S,m.Fr,'M',C.acc,3.6);lab12(S,m.Fs,'N',C.acc,3.6)}}
     return}
   if(m.tp==='p'){if(v.st>=1)[VH,VV].forEach(V=>{tx(S,midV(V,m.A,m.B),'∥',C.acc,[-10,0]);tx(S,midV(V,m.C,m.D),'∥',C.acc,[-10,0]);if(v.st>=2)tx(S,mul2(add2(midV(V,m.A,m.B),midV(V,m.C,m.D)),.5),'r'+SB(V.id)+' ∥ s'+SB(V.id),C.acc,[0,0],'center')});if(v.st>=3)tx(S,midV(VV,m.C,m.D),'r i s paral·leles',C.acc,[12,14]);return}
   if(v.st>=1){gpt(S,m.I1,1,'',3.4);gpt(S,m.I2,1,'',3.4)}
   if(v.st>=2){const y0=Math.min(m.I1[1],-m.bx.A+1)-.3,y1=Math.max(m.I2[1],m.bx.Z-1)+.3;[m.I1,m.I2].forEach(p=>ln(S,[p[0],y0],[p[0],y1],A(m.tp==='t'?C.acc:C.gr,.9),1.4,1));if(m.tp==='e')tx(S,[(m.I1[0]+m.I2[0])/2,y1],'referències diferents',C.gr,[0,-12],'center')}
   if(v.st>=3){if(m.tp==='t')lab12(S,m.I,'I',C.acc,4);else{const c=m.cr,up=c.r1[2]>c.s1[2],fr=c.r2[1]<c.s2[1];gln(S,VP(VH,c.r1),VP(VV,c.r1),.8);gln(S,VP(VH,c.r2),VP(VV,c.r2),.8);
     pt(S,VP(VV,c.r1),C.acc,'1₂',3);pt(S,VP(VV,c.s1),C.acc,'2₂',3);pt(S,VP(VH,c.r2),C.acc,'3₁',3);pt(S,VP(VH,c.s2),C.acc,'4₁',3);tx(S,m.I1,'1₁ ≡ 2₁',C.acc,[10,14]);tx(S,m.I2,'3₂ ≡ 4₂',C.acc,[-12,-14],'right');
     tx(S,m.I1,'a la projecció horitzontal es veu '+(up?'r':'s'),C.acc,[10,30]);tx(S,m.I2,'a la projecció vertical es veu '+(fr?'r':'s'),C.acc,[-12,-30],'right')}}},
 out:(v,m)=>[['Posició',{t:'S’intersequen en I',p:'Paral·leles',e:'S’encreuen'}[v.tp]],m.tp==='t'?['Punt I (x; allunyament; cota)',crd(m.I)]:['Distància mínima',f2(m.dist)+' m']]}),

L2({id:'irp',bk:2,t:'Intersecció de recta i pla',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.32],
 cap:'Per trobar la intersecció d’una recta amb el pla d’un triangle, fem passar per la recta un pla auxiliar projectant. A la vista on és projectant, aquest pla es confon amb la recta i interseca dos costats del triangle. A l’altra vista, la recta que uneix aquests dos punts interseca la recta donada al punt que busquem. També es pot fer un canvi de pla que deixi el pla de cantell.',
 steps:v=>T_IRP[v.mt],leg:LEG,
 c:[STP('Enunciat','Pla auxiliar','Punt d’intersecció','Visibilitat'),sg('mt','Mètode',[['v','Pla auxiliar vertical'],['f','Pla auxiliar de cantell'],['c','Canvi de pla']],'v'),sl('th','Direcció de les horitzontals del pla',-45,45,5,-20,'°'),sl('ph','Pendent del pla',25,70,5,50,'°'),sl('ra','Direcció de la recta en projecció horitzontal',0,150,10,20,'°'),PRP],
 mk:v=>{const b=PB(v.th,v.ph),O=Q(0,3,2.4),T=PT(O,b,[[-2.4,-1.5],[2.4,-1.2],[-.2,1.9]]),I=PT(O,b,[[.1,.05]])[0],d=nrm([Math.cos(v.ra*R),-Math.sin(v.ra*R)*.8,-.6]),M0=sub(I,mul(d,2.6)),N=add(I,mul(d,2.4)),h=hfT(T,2),W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),T.concat([M0,N]),1.2,'3');
   return{T,I,M:M0,N,h,W,F:triF(T),mt:v.mt,bx:box(T.concat([M0,N]),1.2)}},
 d3(S,m,v){tri3(S,m.T,{lab:'ABC',pr:!!v.pr});if(v.st>=3)line3(S,m.M,m.N,m.F,C.ink,2.4);else ln(S,m.M,m.N,C.ink,2.4);tx(S,m.N,'r',C.ink,[6,0]);
   pt(S,m.M,C.ink,'M',3);pt(S,m.N,C.ink,'N',3);if(v.pr){ln(S,fH(m.M),fH(m.N),C.hz,1.6,0,1);ln(S,fV(m.M),fV(m.N),C.vt,1.6,0,1);tx(S,fH(m.N),'r₁',C.hz,[6,6]);tx(S,fV(m.N),'r₂',C.vt,[6,-4])}
   if(v.st>=1){if(m.mt==='c'){hf3(S,m.h,'h',!!v.pr&&v.st===1);const F=auxPl3(S,m.W,m.T.concat([m.M,m.N]),{pr:false,G:[[m.T]],E:[[m.M,m.N,A(C.ink,.8),1.8]],nm:'ABCMN',L:m.T.concat([m.M,m.N])});if(v.st>=2){pt(S,F(m.I),C.acc,'I₃',3.4);gln(S,F(m.I),m.I,1)}}
     else aux3(S,m.T,m.M,m.N,m.mt==='v'?VH:VV,m.bx,{i:v.st>=2?'i':'',al:v.st>=3?.6:1})}
   if(v.st>=2)proj3(S,m.I,'I',C.acc,.9)},
 d2(S,m,v){const T=m.T,W=m.W;[VH,VV].forEach(V=>triV(S,T,V,{lab:'ABC'}));T.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.4));
   [VH,VV].forEach(V=>{if(v.st>=3)lineV(S,m.M,m.N,m.F,V,vcol(V),2.2);else ln(S,VP(V,m.M),VP(V,m.N),vcol(V),2.2);tx(S,VP(V,m.N),'r'+SB(V.id),vcol(V),[8,8])});lab12(S,m.M,'M',C.ink,2.8);lab12(S,m.N,'N',C.ink,2.8);
   if(v.st>=1){if(m.mt==='c'){hfC(S,m.h,2,'h',.8);xfer(S,W,VV,T.concat([m.M,m.N]),{nm:'ABCMN',al:v.st>=2?.5:1});const P=T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s)),e=nrm2(sub2(P[i1],P[i0]));
       ln(S,add2(P[i0],mul2(e,-.5)),add2(P[i1],mul2(e,.5)),C.ink,2.6);P.forEach((p,i)=>pt(S,p,C.ink,'ABC'[i]+'₃',2.8));ln(S,VP(W,m.M),VP(W,m.N),C.ink,2);tx(S,VP(W,m.N),'r₃',C.ink,[8,8]);
       if(v.st>=2){gln(S,VP(W,m.I),VP(VH,m.I),1);pt(S,VP(W,m.I),C.acc,'I₃',3.6)}}
     else{const V=m.mt==='v'?VH:VV,M=m.mt==='v'?VV:VH;if(v.st>=2)projPl(S,T,m.M,m.N,V,M,.9);else{const nb=nrm(cross(sub(m.N,m.M),V.n)),db=dot(nb,m.M);ln(S,VP(V,m.M),VP(V,m.N),A(C.gr,.35),5);tx(S,VP(V,m.M),(m.mt==='v'?'β₁ ≡ r₁':'β₂ ≡ r₂'),C.gr,[-8,12],'right');T.forEach((p,i)=>{const q=T[(i+1)%3],u=dot(nb,p)-db,w=dot(nb,q)-db;if(u*w<0)gpt(S,VP(V,lerp(p,q,u/(u-w))),1,'',2.8)})}}}
   if(v.st>=2)lab12(S,m.I,'I',C.acc,3.8)},
 out:(v,m)=>[['Punt I (x; allunyament; cota)',crd(m.I)],['Mètode',{v:'Pla auxiliar vertical',f:'Pla auxiliar de cantell',c:'Canvi de pla (ABC de cantell)'}[v.mt]]]}),

L2({id:'ipp',bk:2,t:'Intersecció de dos plans',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.5,.3],
 cap:'Dos plans definits per triangles s’intersequen en una recta, i per trobar-la n’hi ha prou amb dos punts comuns. Es poden buscar amb plans auxiliars projectants, un per a cada costat d’un triangle, o amb un canvi de pla que deixi un dels plans de cantell: aleshores els punts comuns es llegeixen directament. A cada vista, el segment comú separa les parts que queden davant de les que queden darrere.',
 steps:v=>v.mt==='c'?T_IPPC:T_IPP,leg:LEG,
 c:[STP('Enunciat','Construcció 1','Construcció 2','Intersecció i visibilitat'),sg('mt','Mètode',[['p','Plans auxiliars projectants'],['c','Canvi de pla']],'p'),sl('th','ABC: direcció de les horitzontals',-45,45,5,-15,'°'),sl('ph','ABC: pendent',25,65,5,45,'°'),sl('ga','Direcció de la intersecció en el pla ABC',0,150,10,20,'°'),sl('dq','Inclinació del triangle DEF',-1.5,1.5,.25,.5,'m'),PRP],
 mk:v=>{const b=PB(v.th,v.ph),O=Q(0,3,2.5),T=PT(O,b,[[-2.6,-1.6],[2.6,-1.3],[-.2,2]]),n0=nT(T),n=n0[2]<0?mul(n0,-1):n0,G=PT(O,b,[[0,0]])[0],e=nrm(add(mul(b.u,Math.cos(v.ga*R)),mul(b.w,Math.sin(v.ga*R)))),J=add(G,mul(e,-1.1)),K=add(G,mul(e,1.2)),q=nrm(cross(n,e)),D=add(add(lerp(J,K,.5),mul(n,1.9)),mul(q,v.dq)),E=add(J,mul(sub(J,D),.8)),F=add(K,mul(sub(K,D),.8)),T2=[D,E,F];
   const h=hfT(T,2),W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),T.concat(T2),1.2,'3');return{T,T2,J,K,h,W,mt:v.mt,FF:triF(T).concat(triF(T2)),bx:box(T.concat(T2),1.2)}},
 d3(S,m,v){tri3(S,m.T,{lab:'ABC',pr:!!v.pr});tri3(S,m.T2,{lab:'DEF',pr:!!v.pr,c:C.f3});if(m.mt==='c'&&v.st>=1){hf3(S,m.h,'h',!!v.pr&&v.st===1);const F=auxPl3(S,m.W,m.T.concat(m.T2),{pr:false,G:[[m.T],[m.T2,C.f3]],nm:'ABCDEF',L:v.st<3?m.T.concat(m.T2):[]});if(v.st>=2)[[m.J,'J₃'],[m.K,'K₃']].forEach(([p,t])=>{pt(S,F(p),C.acc,t,3.2);gln(S,F(p),p,.9)})}
   const jk=(p,t)=>v.pr?proj3(S,p,t,C.acc,.8):pt(S,p,C.acc,t,4);
   if(m.mt==='c'){if(v.st>=2){jk(m.J,'J');jk(m.K,'K')}}else{if(v.st===1||v.st===2)aux3(S,m.T,m.T2[0],m.T2[v.st],VH,m.bx,{i:'i',nm:v.st===1?['1','2']:['3','4'],pr:v.pr?1:0});if(v.st>=1)jk(m.J,'J');if(v.st>=2)jk(m.K,'K')}if(v.st>=3)seg3(S,m.J,m.K,C.acc,3.2,!!v.pr)},
 d2(S,m,v){const vis=v.st>=3,W=m.W;[VH,VV].forEach(V=>{triV(S,m.T,V,{lab:'ABC',F:vis?m.FF:null,fa:.08});triV(S,m.T2,V,{lab:'DEF',F:vis?m.FF:null,fa:.08,c:vis?vcol(V):A(vcol(V),.8)})});m.T.concat(m.T2).forEach(p=>gln(S,VP(VH,p),VP(VV,p),.3));
   if(m.mt==='c'){if(v.st>=1){const c=cantE(W,m.T);hfC(S,m.h,2,'h',v.st>=2?.5:.9);xfer(S,W,VV,m.T.concat(m.T2),{nm:'ABCDEF',al:v.st>=2?.4:.85});ln(S,add2(c.a,mul2(c.e,-.6)),add2(c.b,mul2(c.e,.6)),C.ink,2.4);m.T.forEach((p,i)=>pt(S,VP(W,p),C.ink,'ABC'[i]+'₃',2.4));tx(S,add2(c.b,mul2(c.e,.6)),'ABC de cantell',C.ink,[8,10]);triV(S,m.T2,W,{lab:'DEF',c:C.ink,fa:.06,w:1.5})}
     if(v.st>=2)[[m.J,'J'],[m.K,'K']].forEach(([p,t])=>{pt(S,VP(W,p),C.acc,t+'₃',3.4);gln(S,VP(W,p),VP(VH,p),.9);lab12(S,p,t,C.acc,3.6)});
     if(vis)[VH,VV].forEach(V=>ln(S,VP(V,m.J),VP(V,m.K),C.acc,3));return}
   if(v.st>=1){projPl(S,m.T,m.T2[0],m.T2[1],VH,VV,v.st===1?1:.45,['1','2']);lab12(S,m.J,'J',C.acc,3.6)}
   if(v.st>=2){projPl(S,m.T,m.T2[0],m.T2[2],VH,VV,v.st===2?1:.45,['3','4']);lab12(S,m.K,'K',C.acc,3.6)}
   if(vis)[VH,VV].forEach(V=>ln(S,VP(V,m.J),VP(V,m.K),C.acc,3))},
 out:(v,m)=>[['Punt J (x; allunyament; cota)',crd(m.J)],['Punt K (x; allunyament; cota)',crd(m.K)],['Longitud de JK',f2(len(sub(m.K,m.J)))+' m']]}),

L2({id:'irs',bk:2,t:'Intersecció de recta i sòlid',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.32],
 cap:'Una recta que travessa un sòlid hi entra per un punt i en surt per un altre. Per trobar-los, fem passar per la recta un pla auxiliar: el pla secciona el sòlid segons un polígon, i la recta interseca aquest polígon als punts d’entrada i de sortida. Si fem un canvi de pla amb la referència paral·lela a r₁, el pla vertical que conté la recta es veu en veritable magnitud i la secció s’hi dibuixa directament.',
 steps:v=>v.mt==='c'?T_IRSC:T_IRS,leg:LEG,
 c:[STP('Enunciat','Pla auxiliar','Secció del sòlid','Entrada, sortida i visibilitat'),sg('mt','Mètode',[['p','Pla auxiliar projectant'],['c','Canvi de pla']],'p'),sg('so','Sòlid',[['p','Prisma recte'],['po','Prisma oblic'],['q','Piràmide recta'],['qo','Piràmide obliqua'],['h','Prisma horitzontal']],'p'),sl('n','Costats de la base',3,6,1,5,''),sl('aA','Allunyament de M',.5,5,.5,1,'m'),sl('cA','Cota de M',0,5,.5,3.5,'m'),sl('aB','Allunyament de N',.5,5,.5,4.5,'m'),sl('cB','Cota de N',0,5,.5,1,'m'),PRP],
 mk:v=>{const c=[0,-2.8],B=v.so==='q'?PIR(NG(v.n,1.9,c,90),0,[0,-2.8,4.6]):v.so==='qo'?PIR(NG(v.n,1.8,c,90),0,[1.5,-1.5,4.6]):v.so==='po'?OBP(NG(v.n,1.5,c,90),[1.5,1,4]):v.so==='h'?PRH(NG(v.n,1.3,[0,2.2],90),[0,-2.8],[1,.25],5.6):PRI(NG(v.n,1.7,c,90),0,4.2);
   const A0=Q(-4,v.aA,v.cA),Bp=Q(4,v.aB,v.cB),iv=segIn(A0,Bp,B.pl),E=iv&&iv[1]-iv[0]>1e-6?lerp(A0,Bp,iv[0]):null,So=E?lerp(A0,Bp,iv[1]):null,d=sub(Bp,A0),nb=nrm(cross(d,[0,0,1])),sec=secPl(B,nb,dot(nb,A0));
   const W=chg(VH,pk(prp(sub2(VP(VH,Bp),VP(VH,A0)))),B.V.concat([A0,Bp]),1.2,'3');
   return{B,A:A0,Bp,E,So,sec,W,mt:v.mt,bx:box(B.V.concat([A0,Bp]),1.2)}},
 d3(S,m,v){sol3(S,m.B,{pr:!!v.pr,a:v.st>=2?.85:1});proj3(S,m.A,'M',C.ink,.6);proj3(S,m.Bp,'N',C.ink,.6);
   if(v.st>=3&&m.E){line3(S,m.A,m.E,m.B.F,C.ink,2.4);line3(S,m.So,m.Bp,m.B.F,C.ink,2.4);proj3(S,m.E,'E',C.acc,v.pr?.8:0);proj3(S,m.So,'S',C.acc,v.pr?.8:0)}else line3(S,m.A,m.Bp,m.B.F,C.ink,2.4);
   if(v.st>=1){if(v.pr){ln(S,fH(m.A),fH(m.Bp),C.hz,1.6,0,1);ln(S,fV(m.A),fV(m.Bp),C.vt,1.6,0,1);m.sec.forEach(p=>gpt(S,fH(p),1,'',2.4));if(v.st>=2&&m.mt!=='c'&&m.sec.length>=3)pg(S,m.sec.map(fV),A(C.gr,.15),C.gr,1.6,1)}if(v.st>=2)m.sec.forEach(p=>gpt(S,p,1,'',2.6));if(m.mt==='c'){{const F=auxPl3(S,m.W,m.B.V.concat([m.A,m.Bp]),{pr:false,E:bE(m.B).concat([[m.A,m.Bp,A(C.ink,.85),2]]),L:[m.A,m.Bp]});if(v.st>=2&&m.sec.length>=3)pg(S,m.sec.map(F),A(C.gr,.25),C.gr,1.6,1);if(v.st>=3&&m.E)[[m.E,'E₃'],[m.So,'S₃']].forEach(([p,t])=>pt(S,F(p),C.acc,t,3.2))}}else vq3(S,m.A,m.Bp,m.bx)}if(v.st>=2&&m.sec.length>=3)pg(S,m.sec,A(C.gr,.3),C.gr,2,2)},
 d2(S,m,v){sol2(S,m.B);const W=m.W,cm=m.mt==='c';
   if(cm&&v.st>=1){xfer(S,W,VV,m.B.V.concat([m.A,m.Bp]),{al:v.st>=2?.35:.8});solV(S,m.B,W,{a:.6});ln(S,VP(W,m.A),VP(W,m.Bp),C.ink,2.2);pt(S,VP(W,m.A),C.ink,'M₃',2.8);pt(S,VP(W,m.Bp),C.ink,'N₃',2.8);tx(S,VP(W,lerp(m.A,m.Bp,.12)),'r₃',C.ink,[-4,-10],'right')}
   if(v.st>=1){ln(S,pH(m.A),pH(m.Bp),A(C.gr,.35),5);if(!cm)tx(S,pH(m.A),'β₁ ≡ r₁',C.gr,[-8,14],'right');m.sec.forEach(p=>gpt(S,pH(p),1,'',2.6))}
   if(v.st>=2&&m.sec.length){if(cm){const P=m.sec.map(p=>VP(W,p));pg(S,P,A(C.gr,.18),C.gr,1.9);m.sec.forEach(p=>{gln(S,pH(p),VP(W,p),.6);gpt(S,VP(W,p),1,'',2.2)});tx(S,P[0],'secció en VM',C.gr,[-8,-10],'right')}
     else{pg(S,m.sec.map(pV),A(C.gr,.12),C.gr,1.9);m.sec.forEach(p=>{gln(S,pH(p),pV(p),.6);gpt(S,pV(p),1,'',2.2)})}}
   if(cm&&v.st>=3&&m.E)[[m.E,'E'],[m.So,'S']].forEach(([p,t])=>{pt(S,VP(W,p),C.acc,t+'₃',3.6);gln(S,VP(W,p),VP(VH,p),.9)});
   if(v.st>=3&&m.E){[[m.A,m.E],[m.So,m.Bp]].forEach(([a,b])=>{line2(S,a,b,m.B.F,'H',C.hz);line2(S,a,b,m.B.F,'V',C.vt)});[pH,pV].forEach((pj,i)=>ln(S,pj(m.E),pj(m.So),A(i?C.vt:C.hz,.35),1,'dot'))}else[pH,pV].forEach((pj,i)=>ln(S,pj(m.A),pj(m.Bp),i?C.vt:C.hz,2));
   tx(S,pH(lerp(m.A,m.Bp,.12)),'r₁',C.hz,[-4,12],'right');tx(S,pV(lerp(m.A,m.Bp,.12)),'r₂',C.vt,[-4,-10],'right');lab12(S,m.A,'M',C.ink,2.8);lab12(S,m.Bp,'N',C.ink,2.8);
   if(v.st>=3&&m.E){lab12(S,m.E,'E',C.acc,3.8);lab12(S,m.So,'S',C.acc,3.8)}},
 out:(v,m)=>m.E?[['Entrada E (x; allunyament; cota)',crd(m.E)],['Sortida S (x; allunyament; cota)',crd(m.So)],['Longitud dins del sòlid',f2(len(sub(m.So,m.E)))+' m']]:[['Resultat','La recta no travessa el sòlid']]}),

L2({id:'ips',bk:2,t:'Intersecció de pla i sòlid: seccions planes',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.34],
 cap:'Quan un pla secciona un sòlid, la secció és el polígon que formen els punts on les arestes travessen el pla. En el sistema directe, un canvi de pla en la direcció d’una recta horitzontal del pla el deixa de cantell: a la nova projecció vertical els punts de la secció es llegeixen directament i després es porten a la projecció horitzontal i a la vertical. Si girem el pla de cantell, obtenim la secció en veritable magnitud.',
 steps:T_IPS,leg:LEG,
 c:[STP('Enunciat','Pla de cantell','Punts de la secció','Secció i visibilitat','Gir','Secció en VM'),sg('so','Sòlid',[['p','Prisma recte'],['po','Prisma oblic'],['q','Piràmide recta'],['o','Piràmide obliqua'],['T','Tetraedre'],['C','Cub'],['O','Octaedre']],'p'),{...sl('n','Costats de la base',3,6,1,4,''),sh:v=>!'TCO'.includes(v.so)},sl('th','Direcció de les horitzontals del pla',-50,50,5,-25,'°'),sl('ph','Pendent del pla',20,60,5,35,'°'),sl('zc','Altura del pla al centre',1.5,3,.1,2.3,'m'),{...sl('k','Gir (model i dibuix)',0,100,5,100,'%'),sh:v=>v.st===4},ck('tr','Treu la part que queda sobre el pla',1),PRP],anim:'k',au:[['k',[4]]],
 mk:v=>{const c=[0,-2.8],B='TCO'.includes(v.so)?(()=>{const B0=REGM({pk:v.so,pos:v.so==='O'?'v':'c',inc:0,a:{T:4.2,C:3,O:3}[v.so],gir:25}).B,q=cen(B0.V);return TRS(B0,[-q[0],-2.8-q[1],0])})():v.so==='q'?PIR(NG(v.n,1.7,c,45),0,[0,-2.8,4.8]):v.so==='o'?PIR(NG(v.n,1.7,c,45),0,[1.4,-1.8,4.8]):v.so==='po'?OBP(NG(v.n,1.45,c,45),[1.4,.9,4.3]):PRI(NG(v.n,1.6,c,45),0,4.4),b=PB(v.th,v.ph),O=Q(0,2.8,v.zc),T=PT(O,b,[[-3.2,-2.1],[3.3,-1.8],[.1,2.6]]),n0=nT(T),n=n0[2]<0?mul(n0,-1):n0,pl={n,d:dot(n,O)},sec=secPl(B,n,pl.d),Bc=sec.length>=3?cutSol(B,pl):B,h=hfT(T,2),dh=nrm(sub(h.Q,h.P)),a0=rotTo(n,dh,[0,0,1]),a=a0>0?a0-Math.PI:a0+Math.PI,ex=sec.length?axE(sec,h).P:h.P,secR=sec.map(p=>rotAx(p,ex,dh,a));
   const W=chg(VH,pk([h.Q[0]-h.P[0],h.Q[1]-h.P[1]]),B.V.concat(T,secR),1.2,'3');return{B,Bc,T,n,pl,sec,h,dh,a,ex,secR,W,bx:box(B.V.concat(T),1.2)}},
 d3(S,m,v){const B=v.st>=3&&v.tr?m.Bc:m.B;sol3(S,B,{pr:!!v.pr});triO(S,m.T,B,{lab:'ABC',a:.3});const ns=m.sec.length,g4=v.st===4,kk=KK(v,4),Rk=kk<1?m.sec.map(p=>rotAx(p,m.ex,m.dh,m.a*kk)):m.secR;
   const F=v.st>=1?auxPl3(S,m.W,m.B.V.concat(m.T,m.secR),{pr:false,E:bE(m.B),G:[[m.T]],X:v.st>=2?m.sec:[],xc:C.acc,nm:'ABC'}):null;if(v.st===1)hf3(S,m.h,'h',!!v.pr);
   if(v.st>=2)m.sec.forEach((p,i)=>{pt(S,p,C.acc,v.st===2?String(i+1):'',3);if(v.st===2)gln(S,p,F(p),.7);if(v.pr&&v.st<4){pt(S,fH(p),C.acc,'',2.2);pt(S,fV(p),C.acc,'',2.2)}});if(v.pr&&v.st===3&&ns>=3){pg(S,m.sec.map(fH),A(C.acc,.14),A(C.acc,.8),1.3,1);pg(S,m.sec.map(fV),A(C.acc,.14),A(C.acc,.8),1.3,1)}if(v.st>=3&&ns>=3)pg(S,m.sec,A(C.acc,.45),C.acc,2.4,2);
   if(v.st>=4&&ns>=3){const ts=m.sec.map(p=>dot(sub(p,m.ex),m.dh)),e0=add(m.ex,mul(m.dh,Math.min(...ts)-.8)),e1=add(m.ex,mul(m.dh,Math.max(...ts)+.8));
     ln(S,e0,e1,C.gr,g4?2:1.4,1);tx(S,e1,'e (eix de gir)',C.gr,[6,0]);gln(S,F(e0),F(e1),.5);pt(S,F(m.ex),C.gr,'e₃',3);
     arc3(S,m.sec,m.ex,m.dh,m.a*kk,g4?.9:.35);arc3(S,m.sec,m.ex,m.dh,m.a*kk,g4?.8:.3,F);frm3(S,m.secR);
     pg(S,Rk,A(C.acc,g4?.35:.22),C.acc,g4?2.2:1.8,2);Rk.forEach((p,i)=>ln(S,F(p),F(Rk[(i+1)%ns]),C.acc,1.8));
     /* secció en VM: la secció girada, horitzontal, es projecta sobre el PH sense deformar-se */
     if(v.st>=5){pg(S,m.secR.map(fH),A(C.acc,.4),C.acc,2.8,1);m.secR.forEach((p,i)=>{gln(S,p,fH(p),.9);gln(S,fH(m.sec[i]),fH(p),.6,1);pt(S,fH(p),C.acc,'('+(i+1)+')₁',2.6)});tx(S,fH(cen(m.secR)),'VM',C.acc,[0,0],'center')}}},
 d2(S,m,v){const Bd=v.st>=3&&v.tr?m.Bc:m.B,W=m.W,ns=m.sec.length;sol2(S,Bd);[VH,VV].forEach(V=>triV(S,m.T,V,{lab:'ABC',fa:.05,w:1.4}));m.T.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.35));
   if(v.st>=1){hfC(S,m.h,2,'h',.8);xfer(S,W,VV,m.T,{nm:'ABC',al:v.st>=2?.45:.9});m.B.V.forEach(p=>gln(S,VP(VH,p),VP(W,p),.25));solV(S,m.B,W,{a:.9});const P=m.T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),i0=s.indexOf(Math.min(...s)),i1=s.indexOf(Math.max(...s)),e=nrm2(sub2(P[i1],P[i0]));
     ln(S,add2(P[i0],mul2(e,-.4)),add2(P[i1],mul2(e,.4)),C.ink,2.4);P.forEach((p,i)=>pt(S,p,C.ink,'ABC'[i]+'₃',2.6));tx(S,P[i1],'pla de cantell',C.ink,[10,12])}
   if(v.st>=2)m.sec.forEach((p,i)=>{const lb=v.st===2?String(i+1):'';pt(S,VP(W,p),C.acc,lb,2.8);gln(S,VP(W,p),VP(VH,p),.75);gln(S,VP(VH,p),VP(VV,p),.6);pt(S,VP(VH,p),C.acc,lb,3);pt(S,VP(VV,p),C.acc,lb,3)});
   if(v.st>=3&&ns>=3)m.sec.forEach((p,i)=>{const q=m.sec[(i+1)%ns];lineV(S,p,q,Bd.F,VH,C.acc,2.6);lineV(S,p,q,Bd.F,VV,C.acc,2.6)});
   if(v.st>=4&&ns>=3){const g4=v.st===4,kk=KK(v,4),e3=VP(W,m.ex);pt(S,e3,C.gr,'',4);tx(S,e3,g4?'e₃ (eix de gir per l’extrem)':'e₃',C.gr,[-10,18],'right');
     m.sec.forEach((p,i)=>{arcR(S,W,p,m.ex,m.dh,m.a*kk,g4?1:.55);if(g4)pt(S,VP(W,p),C.acc,(i+1)+'₃',2.6)});
     const R3=(kk<1?m.sec.map(p=>rotAx(p,m.ex,m.dh,m.a*kk)):m.secR).map(p=>VP(W,p));let i0=0,i1=0,dm=-1;R3.forEach((p,i)=>R3.forEach((q,j)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>dm){dm=d;i0=i;i1=j}}));
     ln(S,R3[i0],R3[i1],C.acc,g4?2.6:1.6);R3.forEach((p,i)=>pt(S,p,C.acc,g4?'('+(i+1)+')₃':'',g4?3:2.2));if(g4&&kk===1)tx(S,R3[i1],'pla girat, horitzontal',C.acc,[10,-10])}
   if(v.st>=5&&ns>=3){m.sec.forEach((p,i)=>{gln(S,VP(W,m.secR[i]),VP(VH,m.secR[i]),.7);gln(S,VP(VH,p),VP(VH,m.secR[i]),.7,1)});const P=m.secR.map(p=>VP(VH,p));pg(S,P,A(C.acc,.2),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%ns],C.acc,2.6);pt(S,p,C.acc,'('+(i+1)+')₁',2.8)});tx(S,P[0],'secció en VM',C.acc,[10,14])}},
 out:(v,m)=>[['Vèrtexs de la secció',String(m.sec.length)],['Àrea de la secció (VM)',m.sec.length>=3?f2(parea(m.sec))+' m²':'—'],['Pendent del pla',fg(v.ph)]]}),

L2({id:'pol',bk:3,t:'Poliedres: nomenclatura, Euler i secció principal',l1:'El poliedre a l’espai',l2:'Projeccions horitzontal i vertical',cam:[-.55,.32],np:v=>v.st===2||v.st===4,
 cap:'Un poliedre és un sòlid limitat per polígons. Els cinc poliedres regulars convexos, o platònics, tenen totes les cares regulars i iguals, i el mateix nombre de cares a cada vèrtex. Tots compleixen el teorema d’Euler, C + V = A + 2. La secció principal, que fa un pla de simetria, en dona les mides clau.',
 steps:T_POL,leg:[['ink','Arestes vistes (contínues) i ocultes (discontínues)'],['acc','Cara, aresta i vèrtex destacats; secció principal'],['mute','Pla de la secció']],
 c:[STP('Nomenclatura','Teorema d’Euler','Els cinc platònics','Secció principal','Les cinc seccions'),sg('pk','Poliedre',[['T','Tetraedre'],['C','Cub'],['O','Octaedre'],['D','Dodecaedre'],['I','Icosaedre']],'C'),{...sg('sm','Secció del tetraedre',[['p','Principal'],['m','Mitjana']],'p'),sh:v=>v.pk==='T'&&v.st===3},{...sl('d','Desenvolupament del poliedre triat',0,100,2,60,'%'),sh:v=>v.st===2},sl('a','Aresta',1.5,3,.25,2.25,'m'),PRP],
 anim:'d',mk:v=>POLS(v.pk==='T'&&v.sm==='m'?'Tm':v.pk,v.a),fr:v=>v.st===2||v.st===4?v:({...v,a:3}),
 d3(S,m,v){if(v.st===2||v.st===4){PLAT3(S,v);return}vlab3(S,m.B.V);if(v.st===3){sol3(S,m.B,{pr:!!v.pr,a:.55});pg(S,m.sec,A(C.acc,.5),C.acc,2.4,2);pg(S,m.sec.map(fV),A(C.acc,.28),C.acc,2,1);m.sec.forEach(p=>gln(S,p,fV(p),.7));const xs=m.B.V.map(p=>p[0]),zs=m.B.V.map(p=>p[2]),y=m.yc;pg(S,[[Math.min(...xs)-.6,y,-.2],[Math.max(...xs)+.6,y,-.2],[Math.max(...xs)+.6,y,Math.max(...zs)+.6],[Math.min(...xs)-.6,y,Math.max(...zs)+.6]],A(C.mute,.12),A(C.mute,.5),1,1);return}
   sol3(S,m.B,{pr:!!v.pr});if(v.st===0){pg(S,m.f.p,A(C.acc,.45),null,1,2);ln(S,m.e.a,m.e.b,C.acc,4);pt(S,m.vx,C.acc,'',5.5);tx(S,cen(m.f.p),'cara',C.acc,[0,0],'center');tx(S,lerp(m.e.a,m.e.b,.5),'aresta',C.acc,[8,-10]);tx(S,m.vx,'vèrtex',C.acc,[10,24])}
   if(v.st===1)m.B.V.forEach(p=>pt(S,p,C.acc,'',3))},
 d2(S,m,v){if(v.st===2||v.st===4){(v.st===2?PLAT2:SEC5)(S,v);return}
   sol2(S,m.B,{a:v.st===3?.6:1});if(v.st<=1)m.B.V.forEach(p=>gln(S,pH(p),pV(p),.25));
   if(v.st===0){[pH,pV].forEach(pj=>{pg(S,m.f.p.map(pj),A(C.acc,.3),null);ln(S,pj(m.e.a),pj(m.e.b),C.acc,3.4);pt(S,pj(m.vx),C.acc,'',4.4)})}
   if(v.st!==2){vlab2(S,m.B.V,pH,'₁',v.st===1?C.acc:C.ink);if(v.st!==3)vlab2(S,m.B.V,pV,'₂',v.st===1?C.acc:C.ink)}
   if(v.st===3){const xs=m.B.V.map(p=>p[0]);ln(S,[Math.min(...xs)-.8,m.yc],[Math.max(...xs)+.8,m.yc],C.acc,2.2);tx(S,[Math.max(...xs)+.8,m.yc],'pla frontal',C.acc,[8,0]);const P=m.sec.map(pV),c0=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];pg(S,P,A(C.acc,.28),null);
     m.si.S.forEach(s=>{const p=pV(s.p),q=pV(s.q),mp=mul2(add2(p,q),.5),u=nrm2(sub2(mp,c0));ln(S,p,q,C.acc,2.8);tx(S,mp,s.t+' '+f2(s.L),C.acc,[u[0]*10,-u[1]*12],u[0]<-.3?'right':u[0]>.3?'left':'center')});
     const xr=Math.max(...P.map(p=>p[0]))+2.4,yt=Math.max(...P.map(p=>p[1]))+.3;if(m.si.D.length)pt(S,[xr+5.2,yt],'rgba(0,0,0,0)','',0);m.si.D.forEach((s,i)=>{const p=pV(s.p),q=pV(s.q),mk=lerp(p.concat(0),q.concat(0),.25+.5*i/Math.max(1,m.si.D.length)).slice(0,2);ln(S,p,q,C.gr,2,1);tx(S,mk,'D'+(i+1),C.gr,[0,0],'center');tx(S,[xr,yt-.5*i],'D'+(i+1)+': '+s.t+' '+f2(s.L),C.gr,[0,0])});
     const top=P.reduce((a,b)=>b[1]>a[1]?b:a);tx(S,top,(v.pk==='T'&&v.sm==='m'?'secció mitjana':'secció principal')+' en VM',C.acc,[0,-30],'center')}},
 out:(v,m)=>{const c=RPC[v.pk];if(v.st===1)return[['Cares (C)',String(c[0])],['Vèrtexs (V)',String(c[2])],['Arestes (A)',String(c[1])],['C + V = A + 2',(c[0]+c[2])+' = '+(c[1]+2)]];
   if(v.st===4)return['T','C','O','D','I'].map(k=>{const q=POLS(k,v.a);return[RPN[k],q.sn+': '+q.si.cs]});if(v.st===2)return[['Cares regulars',m.fc],['Cares per vèrtex',String(m.fv)],['Angle diedre',fg(m.dh)]];
   if(v.st===3)return[[v.pk==='T'&&v.sm==='m'?'Secció mitjana':'Secció principal',m.sn],['Costats',m.si.cs],['Diagonals per l’eix',m.si.cd||'—']];
   return[['Poliedre',RPN[v.pk]],['Cares · vèrtexs · arestes',c[0]+' · '+c[2]+' · '+c[1]],['Angle diedre',fg(m.dh)]]}}),

L_MIT,

L2({id:'reg',bk:3,t:'Poliedres regulars i projeccions característiques',l1:'El poliedre a l’espai',l2:'Projeccions horitzontal i vertical',cam:[-.6,.35],anim:'gir',
 cap:'Cada poliedre regular té unes projeccions característiques segons com recolza sobre el PH: el cub sobre un vèrtex, amb la diagonal vertical, es veu a la projecció horitzontal com un hexàgon regular, i l’octaedre sobre una cara, també. Gairebé sempre cal un canvi de pla: en una nova projecció vertical ben triada, el poliedre mostra el seu perfil real i s’hi llegeixen les cotes dels vèrtexs. A partir d’aquí es dibuixen la projecció horitzontal i la vertical.',
 steps:v=>REGTX(REGM(v),v),leg:LEG,
 c:[STP('El poliedre','Canvi de pla','Projecció horitzontal','Projecció vertical','Visibilitat'),sg('pk','Poliedre',[['T','Tetraedre'],['C','Cub'],['O','Octaedre'],['D','Dodecaedre'],['I','Icosaedre']],'C'),sg('pos','Recolza sobre el PH per',[['c','Una cara'],['a','Una aresta'],['v','Un vèrtex']],'c'),{...sl('inc','Inclinació d’una cara (0 = simètric)',0,60,5,0,'°'),sh:v=>v.pos==='a'},sl('a','Aresta',1.5,3.5,.25,2.5,'m'),sl('gir','Gir en projecció horitzontal',0,90,5,15,'°'),PRP],
 mk:v=>REGM(v),fr:v=>({...v,a:3.5}),
 d3(S,m,v){const s=v.st;sol3(S,m.B,{pr:false,a:s===1?.85:s===2?.35:1});vlab3(S,m.B.V);
   /* la projecció horitzontal i la vertical apareixen al seu pas, i al final amb les arestes amagades */
   if(v.pr){if(s>=2)shp3(S,m.B,'H',{pl:s===2,hid:s>=4,a:s===3?.6:1});if(s>=3)shp3(S,m.B,'V',{pl:s===3,hid:s>=4})}
   if(v.st>=1&&v.st<=3){const F=auxPl3(S,m.W,m.B.V,{pr:false,E:bE(m.B),L:v.st===1?m.B.V:[]});
     if(v.st===1&&m.ps){pg(S,m.ps,A(C.acc,.3),C.acc,2,2);pg(S,m.ps.map(F),A(C.acc,.22),C.acc,2,1)}}},
 d2(S,m,v){const rec=()=>{const L=m.lo;if(L.length>=3)pg(S,L.map(pH),A(C.acc,.15),C.acc,2.2);else if(L.length===2)ln(S,pH(L[0]),pH(L[1]),C.acc,2.6);else pt(S,pH(L[0]),C.acc,'',4)};
   const st=v.st,W=m.W,pw=p=>VP(W,p);
   if(st===0){rec();if(m.lo.length>=3)tx(S,pH(mul(m.lo.reduce((a,p)=>add(a,p),[0,0,0]),1/m.lo.length)),'recolzament',C.acc,[0,4],'center');else tx(S,pH(m.lo[0]),'recolzament',C.acc,[8,14])}
   if(st>=1){refL(S,W.k,W.lv,m.B.V.map(pw),'PH');solV(S,m.B,W,{a:st===1?1:.5});vlab2(S,m.B.V,pw,'₃',st===1?C.ink:A(C.ink,.55))}
   if(st===1){m.lo.forEach(p=>gln(S,pH(p),pw(p),.8));rec();tx(S,pH(m.lo[0]),'recolzament',C.acc,[8,14]);
     const Lw=m.lo.map(pw);let i0=0,i1=0,dm=-1;Lw.forEach((p,i)=>Lw.forEach((q,j)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>dm){dm=d;i0=i;i1=j}}));
     if(dm>1e-3)ln(S,Lw[i0],Lw[i1],C.acc,3);else pt(S,Lw[0],C.acc,'',4.5);
     if(v.pos==='a'&&v.inc)tx(S,Lw[0],m.inc+'°',C.acc,[14,-12]);
     if(m.ps){const Q=m.ps.map(p=>{const q=pw(p);return[q[0],q[1]]}),t=prp(W.k),s=Q.map(q=>q[0]*t[0]+q[1]*t[1]),j=s.indexOf(Math.max(...s));pg(S,Q,A(C.acc,.16),null);Q.forEach((q,i)=>ln(S,q,Q[(i+1)%Q.length],C.acc,2.4));
       const jb=Q.reduce((a,q,i)=>q[1]<Q[a][1]?i:a,0);tx(S,Q[jb],'secció principal (VM)',C.acc,[0,34],'center')}
     if(m.cd){const a3=pw(m.cd.A),g3=pw(m.cd.G),c=mul2(add2(a3,g3),.5),r=Math.hypot(g3[0]-a3[0],g3[1]-a3[1])/2,e=nrm2(prp(sub2(g3,a3)));
       for(let i=0;i<72;i+=2){const a0=i*Math.PI/36,a1=(i+1)*Math.PI/36;ln(S,[c[0]+r*Math.cos(a0),c[1]+r*Math.sin(a0)],[c[0]+r*Math.cos(a1),c[1]+r*Math.sin(a1)],A(C.gr,.9),1.1)}
       ln(S,a3,g3,C.gr,1.5);gpt(S,c,1,'',2.2);const hc=r*Math.sqrt(8/9);
       [1/3,2/3].forEach((f,i)=>{const p=add2(a3,mul2(sub2(g3,a3),f));ln(S,add2(p,mul2(e,-hc)),add2(p,mul2(e,hc)),A(C.gr,.85),1.1,'dot');ln(S,add2(p,mul2(e,-.12)),add2(p,mul2(e,.12)),C.gr,1.8);tx(S,p,['1/3','2/3'][i],C.gr,[8,10])})}}
   if(st===2){m.B.V.forEach(p=>gln(S,pw(p),pH(p),.5));const c=m.pc;m.rs.forEach(r=>{for(let i=0;i<72;i+=2){const a0=i*Math.PI/36,a1=(i+1)*Math.PI/36;ln(S,[c[0]+r*Math.cos(a0),c[1]+r*Math.sin(a0)],[c[0]+r*Math.cos(a1),c[1]+r*Math.sin(a1)],A(C.gr,.85),1.1)}});
     ln(S,[c[0]-.18,c[1]],[c[0]+.18,c[1]],C.gr,1.2);ln(S,[c[0],c[1]-.18],[c[0],c[1]+.18],C.gr,1.2);tx(S,c,'O',C.gr,[-10,12])}
   if(st>=2)sol2(S,m.B,{vw:st>=3?'HV':'H',hid:st>=4});if(st===2)rec();
   if(st===3){m.B.V.forEach(p=>gln(S,pH(p),pV(p),.45));xfer(S,W,VV,m.B.V,{al:.8,ref:false});const x0=Math.min(...m.B.V.map(p=>p[0]))-.7;
     m.zs.forEach(z=>{ln(S,[x0,z],[x0+.5,z],A(C.gr,.8),1);tx(S,[x0,z],(z<1e-6?'0':f2(z))+' m',C.gr,[-6,4],'right')})}
   if(st>=2)vlab2(S,m.B.V,pH,'₁');if(st>=3)vlab2(S,m.B.V,pV,'₂')},
 out:(v,m)=>{const z=Math.max(...m.B.V.map(p=>p[2])),c=RPC[v.pk];return[['Cares · arestes · vèrtexs',c.join(' · ')],['Alçada',f2(z)+' m'],['Poliedre',RPN[v.pk]]]}}),

L_ARQ,L_TRI,
L2({id:'mac',bk:3,t:'Macla, buidat i sòlid comú',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.38],
 cap:'Quan dos sòlids es penetren, les seves superfícies s’intersequen en la línia d’intersecció. A partir d’aquesta línia es poden obtenir tres sòlids: la macla (la unió de tots dos), el buidat (el primer menys el segon) i el sòlid comú (la part que comparteixen). La línia és la mateixa en els tres casos; el que canvia són les arestes i les cares que queden. Per trobar-ne els punts fem canvis de pla que deixen de cantell les cares travessades.',
 steps:v=>MACTX(v,0),leg:LEG,
 c:[STP('Enunciat','Canvi de pla','Punts de la intersecció','Línia d’intersecció','Resultat'),sg('op','Operació',[['u','Macla'],['d','Buidat (A − B)'],['c','Sòlid comú']],'u'),sg('cb','Sòlids',[['pp','Dos prismes'],['pq','Prisma i piràmide'],['cc','Dos cubs'],['oc','Cub i octaedre']],'pp'),sl('dx','Desplaçament de B',-1.5,1.5,.25,0,'m'),sl('rot','Gir de B en projecció horitzontal',0,60,5,20,'°'),PRP],
 mk:v=>MACM(v),d3(S,m,v){MAC3(S,m,v,[1,2,3,4])},d2(S,m,v){MAC2(S,m,v,0,[1,2,3,4])},
 out:(v,m)=>[['Operació',{u:'Macla (unió)',d:'Buidat: A menys B',c:'Sòlid comú'}[v.op]],['Vèrtexs de la línia d’intersecció',String(m.pts.length)]]}),

L2({id:'ipr',bk:3,t:'Intersecció entre prismes',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.35],
 cap:'La intersecció de dos prismes és una línia poligonal tancada. Els seus vèrtexs són els punts on les arestes d’un prisma travessen les cares de l’altre. El prisma vertical ja és projectant a la projecció horitzontal. Amb un canvi de pla en la direcció de les arestes del prisma horitzontal, aquest també queda de punta, i tots els punts es llegeixen directament a la projecció horitzontal o a la nova projecció vertical.',
 steps:v=>MACTX(v,1),leg:LEG,
 c:[STP('Enunciat','Canvi de pla','Punts de la intersecció','Línia d’intersecció i visibilitat'),sg('n1','Prisma vertical',[[3,'Triangular'],[4,'Quadrat'],[5,'Pentagonal'],[6,'Hexagonal']],5),sg('n2','Prisma horitzontal',[[3,'Triangular'],[4,'Quadrat']],3),sl('ang','Direcció del prisma horitzontal en projecció horitzontal',0,60,5,20,'°'),sl('dy','Desplaçament lateral (mossegada o penetració)',-1.5,1.5,.25,0,'m'),sl('zc','Alçada de l’eix del prisma horitzontal',1.2,3,.1,2,'m'),PRP],
 mk:v=>{const A0=PRI(NG(+v.n1,1.5,[0,-3.2],v.n1==4?45:90),0,4),a=v.ang*R,d=[Math.cos(a),-Math.sin(a)],w=[Math.sin(a),Math.cos(a)],c=[w[0]*v.dy,-3.2+w[1]*v.dy],B=PRH(NG(+v.n2,.95,[0,v.zc],90),c,d,7.5);return MACX(A0,B,'u')},
 d3(S,m,v){MAC3(S,m,{...v,op:'u'},[1,2,3,3])},d2(S,m,v){MAC2(S,m,{...v,op:'u'},1,[1,2,3,3])},
 out:(v,m)=>[['Vèrtexs de la línia d’intersecció',String(m.pts.length)],['Tipus',m.loops>1?'Penetració (2 línies)':'Mossegada (1 línia)']]}),

L2({id:'desq',bk:3,t:'Desenvolupament de piràmides',l1:'Model a l’espai',l2:'Dièdric directe i desenvolupament',cam:[-.6,.32],
 cap:'Desenvolupar un sòlid vol dir estendre’n totes les cares sobre un pla, unides per les arestes i en veritable magnitud. A la piràmide, les arestes laterals es posen en veritable magnitud amb girs (a la projecció horitzontal, al voltant de l’eix vertical que passa pel vèrtex; a la projecció vertical, al voltant d’un eix de punta), i les cares formen un ventall de triangles. Si és truncada, girem la secció, que es veu de cantell, fins a tenir-la en veritable magnitud, i la portem al desenvolupament, on el seu contorn és la transformada.',
 steps:v=>v.gi==='p'?[T_DESQ[0],T_DESQP[0],T_DESQ[2],T_DESQ[3],T_DESQP[1]]:T_DESQ,leg:LEG,
 c:[STP('Enunciat','Girs de les arestes','Desenvolupament','Gir de la secció: VM','Transformada de la secció'),sg('so','Piràmide',[['q','Recta'],['o','Obliqua']],'q'),sl('n','Costats de la base',3,8,1,5,''),sl('h','Alçada',3,6,.5,4.5,'m'),sg('gi','Gir de les arestes',[['v','A la projecció horitzontal (eix vertical)'],['p','A la projecció vertical (eix de punta)']],'v'),ck('tr','Truncada per un pla de cantell',1),sl('zc','Altura del pla secant',1,4,.25,2.25,'m'),sl('ang','Pendent del pla secant',5,40,5,20,'°'),{...sl('k','Gir o desplegament',0,100,2,100,'%'),sh:v=>v.st>=1},PRP],anim:'k',au:[['k',[1,2,3,4]]],
 mk:v=>DQM(v),d3(S,m,v){DQ3(S,m,v)},d2(S,m,v){DQ2(S,m,v)},
 out:(v,m)=>[['Àrea lateral',f2(m.alat)+' m²'],['Arestes laterals en VM',(u=>u.length>3?'de '+f2(Math.min(...m.L))+' a '+f2(Math.max(...m.L))+' m':u.join(' · ')+' m')([...new Set(m.L.map(f2))])]]}),

L2({id:'desp',bk:3,t:'Desenvolupament de prismes: secció recta',l1:'Model a l’espai',l2:'Dièdric directe i desenvolupament',cam:[-.6,.32],
 cap:'Per desenvolupar un prisma fem servir la secció recta, perpendicular a les arestes: 1) seccionem el prisma amb un pla perpendicular a les arestes; 2) girem la secció, que es veu de cantell, fins que queda en veritable magnitud; 3) en rectifiquem el perímetre sobre una recta; 4) per cada punt tracem l’aresta en veritable magnitud, perpendicular a aquesta recta. N’estudiem tres casos: prisma recte, prisma en posició horitzontal o frontal, i prisma oblic.',
 steps:T_DESP,leg:LEG,
 c:[STP('Enunciat','Secció recta','Gir de la secció: VM','Perímetre rectificat','Desenvolupament'),sg('cs','Prisma',[['r','Recte'],['f','Frontal'],['h','Horitzontal'],['o','Oblic']],'f'),sl('n','Costats de la base',3,6,1,4,''),sl('L','Longitud de les arestes',3,5,.5,4,'m'),sl('ang','Inclinació de les arestes',40,75,5,55,'°'),sl('th','Direcció de les arestes en projecció horitzontal',20,60,5,35,'°'),{...sl('k','Gir o desplegament',0,100,2,100,'%'),sh:v=>v.st>=2},PRP],anim:'k',au:[['k',[2,3,4]]],
 mk:v=>DPM(v),d3(S,m,v){DP3(S,m,v)},d2(S,m,v){DP2(S,m,v)},
 out:(v,m)=>[['Perímetre de la secció recta',f2(m.per)+' m'],['Arestes laterals (VM)',f2(m.dl)+' m'],['Àrea lateral',f2(m.per*m.dl)+' m²']]}),
L_CARA,L_TRN
];


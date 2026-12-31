/* ---------- axonometries inferiors: V per sota del pla XY ---------- */
/* terna inferior: Z continua amunt, i X i Y pugen el mateix angle que baixen a la superior */
const TRI={iso:()=>mkT({id:'iso',nm:'Isomètrica inferior',o:1,inf:1,gx:-30,gy:-30,k:[1,1,1]}),din:()=>mkT({id:'din',nm:'DIN 5 inferior',o:1,inf:1,gx:-D5A,gy:-D5B,k:[1,.5,1]}),
  cav:()=>mkT({id:'cav',nm:'Cavallera inferior',o:0,inf:1,gx:0,gy:-45,k:[1,.5,1],an:45}),mil:()=>mkT({id:'mil',nm:'Militar inferior',o:0,inf:1,gx:-45,gy:-45,k:[1,1,1],an:45})};
/* isomètrica quan t = ±35,26°; entremig, la terna que surt d'inclinar la mirada t graus */
const ISA=Math.atan(Math.SQRT1_2)/R,TEL=t=>{const s=Math.sin(t*R),c=Math.cos(t*R),E=Math.sqrt(1.5),k=E*Math.sqrt((1+s*s)/2);return mkT({id:'el',nm:'',o:1,inf:1,gx:Math.atan(s)/R,gy:Math.atan(s)/R,k:[k,k,E*c]})};
const CMI0=[-1.2,.16],CMI1=[-.62,-.38];
const infA=v=>ISA*(1-v.h/50);
const CB2=()=>memo('cub2',()=>PCB([BX(0,0,0,2,2,2)]));
/* marquesina amb mènsules: des de dalt només se'n veu la llosa */
const MRQ=()=>memo('mrq',()=>PCB([BX(0,2.4,0,5,3,2.5),BX(0,0,2.5,5,3,3),...[.25,2.25,4.25].map(x=>XPR([[2.4,1],[2.4,2.5],[.4,2.5]],x,x+.5))]));
const FVI=[[[0,0,0],[2,0,0],[2,2,0],[0,2,0],[0,0,-1],'vt'],[[0,0,0],[2,0,0],[2,0,2],[0,0,2],[0,-1,0],'acc'],[[0,0,0],[0,2,0],[0,2,2],[0,0,2],[-1,0,0],'f3']];
/* fila de dibuixos (al mòbil, un sota l'altre): col·loca cada dibuix i torna el desplaçament de cadascun */
const ROW=(BB,g,vt)=>{let c=0;return BB.map(b=>{const o=vt?[-(b[0]+b[1])/2,c-b[3]]:[c-b[0],-(b[2]+b[3])/2];c+=vt?-(b[3]-b[2]+g):b[1]-b[0]+g;return o})};
const TXI={iso:'A la isomètrica inferior, X i Y pugen 30°. Per això X i Z formen 60°, igual que Y i Z. Els angles de 120° surten si es prolonga l’eix Z cap avall, que és el costat que queda de cara a V.',
  din:'A la DIN 5 inferior, X puja 7° i Y, 42°. X i Z es mesuren sense reducció, i Y, a la meitat, com sempre.',
  cav:'A la cavallera inferior, X continua horitzontal i només canvia Y, que puja 45°. La cara de davant es manté en veritable magnitud.',
  mil:'A la militar inferior, X i Y continuen formant 90° i la base es veu en veritable magnitud. Ara bé, vista des de baix és simètrica de com es veu des de dalt.'};
const TXF=['El prisma envolupant: dibuixa els eixos, amb X i Y cap amunt, i porta-hi les tres mides. Les cares visibles són la base, la de davant i la de l’esquerra.',
  'La base: dibuixa-hi la projecció horitzontal inferior, és a dir, la figura vista des de baix. Es mesura sobre X i Y, com sempre. Si només tens la superior, recorda que l’una és simètrica de l’altra i que canvien les línies visibles.',
  'Les altures: des de cada punt de la base, aixeca una vertical i porta-hi l’altura. El mètode és el mateix que en una axonometria superior.',
  'La figura: uneix els punts i repassa les línies visibles. El que és més avall queda més a prop de V i oculta el que hi ha a sobre.'];
LS.push(L2({id:'inf',bk:0,t:'Axonometries inferiors',l1:'La figura, el quadre i les projectants',l2:'Axonometria',cam:[-1.2,.16],lo:-1.2,pad:.6,cm:v=>v.st===1?CMI1:CMI0,
  cap:'Fins ara hem mirat la figura des de dalt: són axonometries superiors. Si el punt de vista és per sota del pla horitzontal, les projectants arriben des de baix i el dibuix ensenya la base en lloc de la cara superior. És una axonometria inferior. La figura no es mou ni es gira: només canvia el lloc des d’on es mira.',
  steps:v=>['El punt de vista: V és a l’infinit, i per això només compta la direcció de les projectants. Mou el control. Mentre V és per sobre del pla XY, es veu la cara superior. Quan les projectants són horitzontals, el pla XY es veu com una sola línia. Quan V és per sota, la cara superior desapareix i es veu la base.',
    'Per què es veu la base: una cara es veu quan està girada cap a V. La base mira avall; si les projectants arriben des de baix, la base queda de cara a V i el mateix cos oculta la cara superior. Compara els tres dibuixos: amb totes les arestes, el cub isomètric és igual vist des de dalt que des de baix. El que diu des d’on es mira són les línies visibles.',
    'La terna: Z continua vertical i cap amunt. X i Y formen amb l’horitzontal els mateixos angles que a la superior, però pugen en lloc de baixar, i els coeficients no canvien. '+TXI[v.t],
    'La mateixa figura: una marquesina amb mènsules. Des de dalt, la llosa oculta bona part de les mènsules; des de baix es veuen senceres, amb el mur i la cara inferior de la llosa. Per això l’axonometria inferior serveix per explicar sostres, voladissos i cornises. Auguste Choisy la va fer coneguda a finals del segle XIX: en un sol dibuix ensenyava la forma de la base de l’edifici i l’espai interior.',
    TXF[v.f]],
  leg:[['ink','Figura'],['gr','Eixos i projectants'],['hz','Quadre'],['acc','Projecció i elements destacats'],['vt','Base i punt de vista V']],
  c:[STP('El punt de vista','Per què es veu la base','La terna inferior','La mateixa figura','Com es dibuixa'),{...sl('h','Baixa el punt de vista',0,100,2,100,'%'),sh:v=>v.st===0},
    {...sg('t','Terna',TSG,'iso'),sh:v=>v.st>1},{...sg('f','Construcció',[[0,'Prisma'],[1,'Base'],[2,'Altures'],[3,'Figura']],3),sh:v=>v.st===4}],au:[['h',[0],100]],
  mk:v=>({T:v.st<2?TRI.iso():TRI[v.t](),S:v.st<2?TER.iso():TER[v.t](),C:CB2(),G:MRQ()}),
  d3(S,m,v){const s=v.st,B=s>2?m.G:m.C,T=s===0?TEL(infA(v)):TRI[s===1?'iso':v.t](),d=T.d,c=[B.a/2,B.b/2,B.h/2],id=s<2?'iso':v.t,ob=id==='cav'?[0,-1,0]:id==='mil'?[0,0,-1]:d,big=s>2?1.45:1,D=(id==='mil'?2.5:3.1)*big;
    const gZ=[[-1.6,-1.6],[B.a+1.6,-1.6],[B.a+1.6,B.b+1.6],[-1.6,B.b+1.6]].map(p=>[...p,0]);
    if(s!==1){pg(S,gZ,A(C.mute,.1),A(C.mute,.55),1,1);tx(S,gZ[0],'Pla XY',C.mute,[4,12]);
      const pj=(dd,o,W)=>{const p0=sub(c,mul(o,D)),q=p=>add(p,mul(dd,-dot(sub(p,p0),o)/dot(dd,o))),pc=q(c),up=Math.abs(o[2])>.98?[0,1,0]:[0,0,1],e1=nrm(cross(up,o)),e2=cross(o,e1);return{q,P:[[-W,-W],[W,-W],[W,W],[-W,W]].map(([a,b])=>add(pc,add(mul(e1,a),mul(e2,b))))}},W=s>2?3.7:2.3,g=pj(d,ob,W),eye=add(c,mul(d,5.6*big)),e2=add(c,mul(d,4.3*big));
      pg(S,g.P,A(C.hz,.08),A(C.hz,.6),1.2,1);tx(S,g.P[3],'Quadre',C.hz,[6,12]);B.F.forEach(f=>{if(dot(f.n,d)>1e-6)pg(S,f.p.map(g.q),mix(mix(C.panel,C.hz,.08),f.n[2]<-.9?C.vt:C.acc,.2),null,1,1)});visE(B,'t'+T.ky,d).forEach(([a,b,h])=>{if(!h)ln(S,g.q(a),g.q(b),C.acc,2,0,1)});
      (s>2?crn(B):B.V).forEach(p=>gln(S,add(p,mul(d,2.4*big)),g.q(p),.7));
      ln(S,eye,e2,C.vt,2.6);frm3(S,[eye,add(eye,mul(d,.5*big))]);const n=nrm(cross(d,[0,0,1])),w=Math.abs(d[2])>.98?[1,0,0]:n;[1,-1].forEach(k=>ln(S,e2,add(e2,add(mul(d,.45),mul(w,k*.2))),C.vt,2.6));tx(S,eye,VINF,C.vt,[0,d[2]<-.05?15:-13],'center');
      if(s===0){const E=[ISA,-ISA].map(t=>TEL(t).d);E.forEach(q=>{const z=pj(q,q,W);frm3(S,[z.P[0],z.P[2],add(c,mul(q,5.6))])})}
      axs3(S,B,s>2?1.3:1)}
    s3D(S,B);if(s===1){FVI.forEach(f=>{const n=f[4],q=cen(f.slice(0,4)),e=add(q,mul(n,1.1));if(dot(n,camD())>0)pg(S,f.slice(0,4),A(C[f[5]],.3),C[f[5]],1.6,2);ln(S,q,e,C[f[5]],2.4);pt(S,e,C[f[5]],'',3.4)});tx(S,[1,1,-1.1],'La base mira cap a V',C.vt,[0,16],'center');B.V.forEach(p=>gln(S,add(p,mul(d,2)),p,.6))}},
  d2(S,m,v){const s=v.st,vt=NRW(),ttl=(b,o,t,c=C.ink)=>tx(S,[(b[0]+b[1])/2+o[0],b[3]+o[1]],t,c,[0,-16],'center');
    const axs=(T,c,r)=>[T.ex,T.ey,T.ez].forEach((e,i)=>{const u=nrm2(e),b=add2(c,mul2(u,r));arw(S,c,b,C.gr,2,.2);tx(S,b,'XYZ'[i],C.gr,[u[0]*12,-u[1]*12],'center')});
    const bas0=(B,f,al=.28)=>{const F=B.F.filter(q=>q.n[2]<-.9&&q.p.every(p=>Math.abs(p[2])<1e-6));F.forEach(q=>pg(S,q.p.map(f),A(C.vt,al),C.vt,1.8,2))};
    if(s===0){const t=infA(v),T=TEL(t),f=AXM(T,m.C,1,[0,0]);frm2(S,[-2.4,5.2,-2.4,4.2]);axSol(S,m.C,T,f);if(t<-1)bas0(m.C,f);if(Math.abs(t)<1)ln(S,f([0,2,0]),f([2,0,0]),C.vt,3.4);axs(T,[4.1,-1],1.1);tx(S,[0,4.2],t>1?'Superior':t<-1?'Inferior':'El pla XY, de cantell',t>1?C.ink:C.vt,[0,-14],'center');return}
    if(s===1){const f0=AXM(m.S,m.C),f1=AXM(m.T,m.C),b0=bb2(crn(m.C).map(f0)),b1=bb2(crn(m.C).map(f1)),o=vt?[[-2.1,0],[0,-5.6],[2.1,-2]]:ROW([b0,b0,b1],1.5,0),fs=AXM(m.S,m.C,1,o[0]),fm=AXM(m.S,m.C,1,o[1]),fi=AXM(m.T,m.C,1,o[2]);
      axSol(S,m.C,m.S,fs);ttl(b0,o[0],'Des de dalt');m.C.E.forEach(e=>ln(S,fm(e.a),fm(e.b),C.ink,1.8));ttl(b0,o[1],'Totes les arestes');axSol(S,m.C,m.T,fi);bas0(m.C,fi);ttl(b1,o[2],'Des de baix',C.vt);return}
    if(s===2){const w=v.t==='mil'||v.t==='cav'?1:1,r=2.1*w,dx=vt?0:7.4,dy=vt?-6.2:0;frm2(S,vt?[-3.4,3.4,-8.2,3]:[-3.4,dx+3.4,-2.7,3]);
      ln(S,[-2.5,0],[2.5,0],A(C.mute,.7),1,1);ln(S,[dx-2.5,dy],[dx+2.5,dy],A(C.mute,.7),1,1);trn(S,m.S,[0,0],r,{an:1});trn(S,m.T,[dx,dy],r,{an:1});
      ln(S,[dx,dy],[dx,dy-1.7],C.gr,1.4,1);tx(S,[dx,dy-1.7],'−Z',C.gr,[0,10],'center');tx(S,[0,3],'Superior',C.ink,[0,-14],'center');tx(S,[dx,dy+3],'Inferior',C.vt,[0,-14],'center');return}
    if(s===3){const f0=AXM(m.S,m.G),f1=AXM(m.T,m.G),b0=bb2(crn(m.G).map(f0)),b1=bb2(crn(m.G).map(f1)),o=ROW([b0,b1],vt?1.7:1.9,vt),fs=AXM(m.S,m.G,1,o[0]),fi=AXM(m.T,m.G,1,o[1]);
      axSol(S,m.G,m.S,fs);ttl(b0,o[0],'Des de dalt');axSol(S,m.G,m.T,fi);bas0(m.G,fi);ttl(b1,o[1],'Des de baix',C.vt);return}
    const B=m.G,T=m.T,g=p=>[p[0],B.b-p[1]],f1=AXM(T,B),b1=bb2(crn(B).map(f1)),b0=[-1.1,B.a+.2,0,B.b+1.1],o=ROW([b0,b1],vt?2:2.2,vt),f=AXM(T,B,1,o[1]),h=p=>add2(g(p),o[0]),z0=p=>f([p[0],p[1],0]),PI=visE(B,'inf',[0,0,-1]),k=v.f;
    B.F.forEach(q=>{if(q.n[2]<-1e-6)pg(S,q.p.map(h),A(C.hz,.12),null)});PI.forEach(([a,b,x])=>{if(!x)ln(S,h(a),h(b),C.ink,1.9)});const O=h([B.a,B.b,0]);[[[-B.a-.8,0],'X'],[[0,B.b+.8],'Y']].forEach(([u,n])=>{const e=add2(O,u);arw(S,O,e,C.gr,1.6,.2);tx(S,e,n,C.gr,[u[0]?0:10,u[0]?-11:0],'center')});tx(S,[o[0][0]+B.a/2,o[0][1]],'Projecció horitzontal inferior',C.hz,[0,15],'center');
    axBox(S,B,T,f,A(C.gr,k===3?.35:k?.7:1),k?1.1:1.8,{hid:k?0:1});axs(T,vt?[o[0][0]+B.a+2.4,o[0][1]+.9]:[o[0][0]+B.a/2,o[0][1]+B.b+2.6],1.2);
    if(k===1||k===2){pg(S,[[0,0,0],[B.a,0,0],[B.a,B.b,0],[0,B.b,0]].map(f),A(C.hz,.08),null);PI.forEach(([a,b,x])=>{if(!x&&len(sub(a,b))>1e-4)ln(S,z0(a),z0(b),k===1?C.acc:A(C.hz,.9),k===1?2.4:1.5)})}
    if(k===2){const M=new Map();B.V.forEach(p=>{const q=p.slice(0,2).map(x=>x.toFixed(3)).join();if(!M.has(q)||M.get(q)[2]<p[2])M.set(q,p)});M.forEach(p=>{if(p[2]>1e-6)ln(S,z0(p),f(p),C.acc,1.7)});B.V.forEach(p=>{if(p[2]>1e-6)pt(S,f(p),C.acc,'',2.8)})}
    if(k===3)axSol(S,B,T,f)},
  out(v,m){const s=v.st,g=t=>fmt(t,Math.abs(t-Math.round(t))<.05?0:1)+'°';if(s===0){const t=infA(v),z=Math.abs(t)<1;return[['Tipus',z?'Frontal':t>0?'Superior':'Inferior'],['Posició de V',z?'A l’altura del pla XY':t>0?'Per sobre del pla XY':'Per sota del pla XY'],['Es veu',z?'Ni la base ni la cara superior':t>0?'La cara superior':'La base']]}
    if(s===1)return[['Cares visibles','La base, la de davant i l’esquerra']];const T=m.T;return[['Tipus',T.o?'Ortogonal':'Obliqua'],['X i Y amb l’horitzontal',[-T.gx,-T.gy].map(t=>g(t)).join(' · ')],['Coeficients X, Y, Z',T.k.map(kTx).join(' · ')]]}}));

/* =============== BLOC 2 · LA FIGURA I EL CUB =============== */
const FTK=['P','A','E'];
/* cares de la capsa on es dibuixa cada vista en axonometria: projecció horitzontal a la tapa, projecció vertical a la cara de davant i perfil a la del costat */
const TFM={P:m=>p=>[p[0],p[1],m.h],A:()=>p=>[p[0],0,p[2]],E:()=>p=>[0,p[1],p[2]],D:m=>p=>[m.a,p[1],p[2]]};
LS.push(L2({id:'cub',bk:1,t:'La figura dins del cub',l1:'Cub de projecció',l2:'Les vistes i l’axonometria',cam:[-.8,.4],
  cap:'Imagina la figura dins d’un cub de cares transparents. Projectem-la perpendicularment sobre tres cares del cub: sobre la de sota surt la projecció horitzontal; sobre la del fons, la projecció vertical, i sobre la de la dreta, el perfil esquerre. En desplegar el cub, les tres vistes queden al mateix full.',
  steps:v=>['La figura dins del prisma envolupant. Les tres mides del prisma són les més grans de la figura: l’amplada (X), la fondària (Y) i l’altura (Z).',
    'Projecció horitzontal: mirem la figura des de dalt. Les projectants baixen verticals fins al pla horitzontal. A la projecció horitzontal s’hi llegeixen X i Y, però no les altures.',
    'Projecció vertical: mirem la figura de front. Les projectants van cap al fons, fins al pla vertical. A la projecció vertical s’hi llegeixen X i Z, però no la fondària.',
    'Perfil: mirem la figura des de l’esquerra, i per això la vista es dibuixa a la dreta. Al perfil s’hi llegeixen Y i Z. Amb dues vistes ja hi ha les tres mides; el perfil és necessari quan amb la projecció horitzontal i la vertical hi ha dubtes sobre la forma.',
    'Desplegament: el pla de la projecció horitzontal gira cap avall i el del perfil s’obre cap a la dreta, fins que tots tres són al mateix pla. Per això la projecció horitzontal queda sota la projecció vertical i el perfil al costat, a la mateixa altura.'],
  leg:LEG,c:[sg('p','Figura',PSG,'grada'),STP('Figura i prisma','Projecció horitzontal','Projecció vertical','Perfil','Desplegament'),{...sl('k','Desplegament',0,100,2,100,'%'),sh:v=>v.st===4}],au:[['k',[4]]],
  mk:v=>PC(v.p),
  d3(S,B,v){const s=v.st,t=KK(v,4);FTK.forEach((k,i)=>{if(s>i)wall3(S,B,k,{t,pr:s===i+1})});s3D(S,B);if(s<4)box3(S,B,A(C.gr,.75),1.2);frm3(S,[[-GG,-GG,-GG-(s===4?B.b+2*GG:0)],[B.a+GG+(s===4?B.b+2*GG:0),B.b+GG,B.h+GG]])},
  d2(S,B,v){const s=v.st,T=TER.iso(),y=LAY(B,T,1,1,1),f=y.f;frm2(S,y.fr);if(s>0)vws(S,B,T,{v:FTK.slice(0,Math.min(3,s))});
    if(s>=1)gln(S,[0,B.b],[0,B.b+VG],s>1?1:0);if(s>=2)[0,B.a].forEach(x=>gln(S,[x,B.b],[x,B.b+VG]));if(s>=3){[0,B.h].forEach(z=>gln(S,[B.a,B.b+VG+z],[B.a+VG,B.b+VG+z]));[0,B.b].forEach(q=>{const x=B.a+VG+B.b-q;gln(S,[B.a,q],[B.a+VG+B.b-q,q],.7);gln(S,[x,q],[x,B.b+VG],.7)});ln(S,[B.a+VG,B.b],[B.a+VG+B.b,0],A(C.mute,.8),1,'dd')}
    axSol(S,B,T,f,{a:s?1:1});axBox(S,B,T,f,A(C.gr,.85),1.2);if(s>0){const k=FTK[Math.min(2,s-1)];(s===4?FTK:[k]).forEach(q=>{const g=p=>f(TFM[q](B)(p)),a=B.a,b=B.b,h=B.h;pg(S,(q==='P'?[[0,0,h],[a,0,h],[a,b,h],[0,b,h]]:q==='A'?[[0,0,0],[a,0,0],[a,0,h],[0,0,h]]:[[0,0,0],[0,b,0],[0,b,h],[0,0,h]]).map(g),A(VCL(q),.1),null,1,2);vwL(S,B,q,g,{fill:0,hid:0,w:1.7})})}
    const O=f([B.a,B.b,0]);[T.ex,T.ey,T.ez].forEach((e,i)=>{const L=[B.a,B.b,B.h][i],a=add2(O,mul2(e,L)),b=add2(O,mul2(e,L+.8));ln(S,a,b,C.gr,2);tx(S,b,'XYZ'[i],C.gr,[0,-10],'center')})},
  out:(v,B)=>[['Amplada (X)',f2(B.a)+' cm'],['Fondària (Y)',f2(B.b)+' cm'],['Altura (Z)',f2(B.h)+' cm']]}));

/* vèrtexs ordenats: de baix a dalt i de davant a darrere */
const VSO=B=>B.vo||(B.vo=B.V.slice().sort((p,q)=>q[2]-p[2]||p[1]-q[1]||p[0]-q[0]));
LS.push(L2({id:'pun',bk:1,t:'Un punt a les tres vistes',l1:'El punt a l’espai',l2:'Projeccions p, p′ i p″ i punt P',cam:[-.8,.4],
  cap:'Cada vèrtex de la figura té tres coordenades, i cada vista n’ensenya dues. Si reconeixes el mateix vèrtex a la projecció horitzontal (p), a la projecció vertical (p′) i al perfil (p″), ja el pots situar a l’axonometria.',
  steps:v=>{return['El vèrtex a les tres vistes: p i p′ són a la mateixa vertical, i p′ i p″, a la mateixa horitzontal. La fondària passa de la projecció horitzontal al perfil amb una línia a 45°. Mou el control per canviar de vèrtex.',
    'Coordenades X i Y: es mesuren a la projecció horitzontal, des de la cantonada O. Porta X sobre el seu eix i, des d’allà, porta Y paral·lelament al seu eix. S’obté el punt p a la base del dibuix.',
    'Coordenada Z: és l’altura, i es mesura a la projecció vertical. Aixeca-la des de p, en vertical, i ja tens el punt P.',
    'Tots els vèrtexs es troben igual. La figura no és res més que aquests punts units en el mateix ordre que a les vistes.']},
  leg:LEG,c:[sg('p','Figura',PSG,'casa'),sl('i','Vèrtex',1,24,1,3,'n'),STP('El vèrtex a les vistes','X i Y a la base','Z en vertical','Tota la figura')],
  on(v){v.i=Math.min(v.i,PC(v.p).V.length)},
  mk:v=>{const B=PC(v.p),V=VSO(B);return{B,P:V[(v.i-1)%V.length]}},
  d3(S,m,v){const B=m.B,P=m.P,s=v.st;FTK.forEach(k=>{wall3(S,B,k,{fa:.1});const q=FW[k](B)(P);gln(S,P,q);pt(S,q,VCL(k),k==='P'?'p':k==='A'?'p′':'p″',4)});s3D(S,B,{a:s===3?1:.35});axs3(S,B,.8);
    if(s>=1&&s<3){const o=o3(B),x=[P[0],B.b,0],q=[P[0],P[1],0];ln(S,o,x,C.acc,3);ln(S,x,q,C.acc,3);pt(S,q,C.acc,'p',4);if(s>1)ln(S,q,P,C.acc,3)}pt(S,P,C.acc,'P',5)},
  d2(S,m,v){const B=m.B,P=m.P,s=v.st,T=TER.iso(),y=LAY(B,T,1,1,1),f=y.f;frm2(S,y.fr);vws(S,B,T,{fill:0});vAx(S,B);
    const a=VMP.P()(P),b=VMP.A(B)(P),c=VMP.E(B)(P),q=B.a+VG+B.b-P[1];gln(S,a,b);gln(S,b,c);gln(S,a,[q,P[1]]);gln(S,[q,P[1]],c);ln(S,[B.a+VG,B.b],[B.a+VG+B.b,0],A(C.mute,.8),1,'dd');
    if(s===1||s===2){const o=[B.a,B.b];ln(S,o,[P[0],B.b],C.acc,3);ln(S,[P[0],B.b],a,C.acc,3);if(s===2)ln(S,[P[0],B.b+VG],b,C.acc,3)}
    pt(S,a,C.hz,'p',4.5);pt(S,b,C.vt,'p′',4.5);pt(S,c,C.f3,'p″',4.5);
    axBox(S,B,T,f,A(C.gr,.7),1.1);if(s===3)axSol(S,B,T,f);else axSol(S,B,T,f,{a:.3});
    const O=f([B.a,B.b,0]);[T.ex,T.ey,T.ez].forEach((e,i)=>{const L=[B.a,B.b,B.h][i],w=add2(O,mul2(e,L+.8));ln(S,O,w,C.gr,1.6);tx(S,w,'XYZ'[i],C.gr,[0,-10],'center')});
    if(s>=1&&s<3){const x=f([P[0],B.b,0]),z=f([P[0],P[1],0]);ln(S,O,x,C.acc,3);ln(S,x,z,C.acc,3);pt(S,z,C.hz,'p',4);if(s>1)ln(S,z,f(P),C.acc,3)}if(s!==1)pt(S,f(P),C.acc,'P',5)},
  out:(v,m)=>[['Vèrtex',v.i+' de '+m.B.V.length],['X (projecció horitzontal)',f2(m.B.a-m.P[0])+' cm'],['Y (projecció horitzontal)',f2(m.B.b-m.P[1])+' cm'],['Z (projecció vertical)',f2(m.P[2])+' cm']]}));

/* =============== BLOC 3 · DIBUIXAR LA FIGURA =============== */
/* motor del pas a pas: vistes → eixos i P → prisma envolupant → base → altures → arestes → visibilitat.
   dr: 'z' (projecció horitzontal i altures), 'y' (projecció vertical i fondàries), 'x' (perfil i amplades). B.p0: vèrtex que se situa a P */
const DRI={z:{i:2,k:'P'},y:{i:1,k:'A'},x:{i:0,k:null}};
const drB=(dr,B,T)=>dr==='x'&&T.sd==='D'?B.a:0;
const drP=(dr,B,T,p)=>{const q=p.slice();q[DRI[dr].i]=drB(dr,B,T);return q};
/* segments que surten de la base: un per cada punt de la vista, fins al vèrtex més allunyat */
const drU=(dr,B,T)=>memo('dru'+dr+T.sd+(B.id||B.uid),()=>{const M=new Map(),b0=drB(dr,B,T),i=DRI[dr].i;B.V.filter(p=>!B.VC||!B.VC.has(kp(p))).forEach(p=>{const q=drP(dr,B,T,p),k=kp(q),h=Math.abs(p[i]-b0);if(!M.has(k))M.set(k,{q,v:[]});M.get(k).v.push({p,h})});M.forEach(o=>{o.v.sort((a,b)=>a.h-b.h);o.t=o.v[o.v.length-1]});return[...M.values()]});
const obl=e=>[0,1,2].filter(i=>Math.abs(e.a[i]-e.b[i])>1e-6).length>1;
/* arestes de la figura que són a la cara de la base */
const drE=(dr,B,T)=>B.E.filter(e=>{if(e.cv!=null)return false;const i=DRI[dr].i,b=drB(dr,B,T);return Math.abs(e.a[i]-b)<1e-6&&Math.abs(e.b[i]-b)<1e-6});
function stg(S,B,T,s,t,dr,f,o={}){const E=o.E||1,G=o.G||E,k=DRI[dr].k||T.sd,p0=B.p0||[B.a,B.b,0],P=f(p0),D=[[B.a,T.ex],[B.b,T.ey],[B.h,T.ez]];
  if(s>=2)axBox(S,B,T,f,A(C.gr,s===2?.95:s>=6?.35:.6),s===2?1.9:1,{hid:s>=6?0:1});
  if(s===1||s===2){const O=f([B.a,B.b,0]);/* al pas 1 l'eix passa per P: gruixut en el seu sentit i fi cap a l'altra banda de la figura */D.forEach(([L,e],i)=>{const en=s===1&&i<2?p0[i]:L,b=add2(s===1?P:O,mul2(e,G*Math.max(en,L*.3)+(s===1?.6:.9)/Math.hypot(...e)));if(s===1&&i<2&&L-en>1e-6)ln(S,P,add2(P,mul2(e,-G*(L-en))),A(C.gr,.65),1.3);if(s===1)arw(S,P,b,C.gr,2.4,.2);else ln(S,O,b,C.gr,1.5);tx(S,b,'XYZ'[i]+' ('+kTx(T.k[i])+')',C.gr,[0,-10],'center')});
    if(s===2){[[[B.a/2,0,0],[0,-1],B.a,T.k[0],'X'],[[T.sd==='D'?B.a:0,B.b/2,0],[0,-1],B.b,T.k[1],'Y'],[[T.sd==='D'?B.a:0,B.b,B.h/2],[T.sd==='D'?1:-1,0],B.h,T.k[2],'Z']].forEach(([p,u,L,kk])=>{const q=f(p);tx(S,q,f2(L*kk*E),C.acc,[u[0]*12,u[1]*-15],u[0]>0?'left':u[0]<0?'right':'center')})}}
  if(s>=1&&(s<6||!mkOcc(B.F,T.d)(p0)))pt(S,P,C.acc,'P',4.5);
  if(s>=3&&s<6){vwL(S,B,k,p=>f(drP(dr,B,T,p)),{a:s===3?1:s>4&&s<5?.4:.75,nc:B.arcs?1:0,pu:1,fa:.13,w:s===3?2:1.3,hid:1});if(s===3)drE(dr,B,T).forEach(e=>ln(S,f(e.a),f(e.b),C.acc,3))}
  if(s>=4&&s<6)drU(dr,B,T).forEach(u=>{const l=s===4?t:1;if(u.t.h>1e-6)ln(S,f(u.q),f(lerp(u.q,u.t.p,l)),s===4?C.acc:A(C.gr,.55),s===4?1.9:1,s===4?0:1);if(s===4)u.v.forEach(w=>{if(w.h<=u.t.h*l+1e-6&&w.h>1e-6)pt(S,f(w.p),C.acc,'',3)})});
  if(s>4&&s<5)gcD(S,B,T,s,t,f,gcY2(f),1);
  if(s===5)B.E.concat(B.Es?silE(B,T.d):[]).forEach(e=>{const w=e.cv==null&&!e.n1&&obl(e);ln(S,f(e.a),f(e.b),w?C.acc:C.ink,w?2.8:1.5)});
  if(s>=6)axSol(S,B,T,f,{hid:o.hid})}
/* el mateix a l'espai */
function stg3(S,B,T,s,t,dr,o={}){const k=DRI[dr].k||T.sd,vs=o.v||['P','A',T.sd];if(s===0){vs.forEach(q=>wall3(S,B,q));return frm3(S,[[-GG,-GG,-GG],[B.a+GG,B.b+GG,B.h+GG]])}
  vs.forEach(q=>wall3(S,B,q,{a:q===k||s<3?1:.45}));const p0=B.p0||[B.a,B.b,0];if(s<6)axs3(S,B,.8);if(s>=2)box3(S,B,A(C.gr,s===2?1:.5),s===2?2:1);
  if(s>=3&&s<6){vwL(S,B,k,p=>drP(dr,B,T,p),{pu:1,fa:.24,w:2,nc:B.arcs?1:0,a:s>4&&s<5?.5:1});if(s===3)drE(dr,B,T).forEach(e=>ln(S,e.a,e.b,C.acc,3))}
  if(s===3)B.V.filter(p=>!B.VC||!B.VC.has(kp(p))).forEach(p=>{const b=drP(dr,B,T,p);if(dr==='z')gln(S,FW.P()(p),b,.7)});
  if(s>=4&&s<6)drU(dr,B,T).forEach(u=>{const l=s===4?t:1;if(u.t.h>1e-6)ln(S,u.q,lerp(u.q,u.t.p,l),s===4?C.acc:A(C.gr,.6),s===4?2:1,s===4?0:1);if(s===4)u.v.forEach(w=>{if(w.h<=u.t.h*l+1e-6&&w.h>1e-6)pt(S,w.p,C.acc,'',3)})});
  if(s>4&&s<5)gcD(S,B,T,s,t,p=>p,(m,t)=>m.rot(t));
  if(s===5)B.E.concat(B.Es?silE(B,camD()):[]).forEach(e=>{const w=e.cv==null&&!e.n1&&obl(e);ln(S,e.a,e.b,w?C.acc:C.ink,w?2.8:1.6)});if(s>=6)s3D(S,B);else pt(S,p0,C.acc,'P',4.5)}
/* altures marcades a la projecció vertical (o fondàries a la projecció horitzontal) */
function lvl(S,B,T,dr){const i=DRI[dr].i,b0=drB(dr,B,T),L=[...new Set(B.V.map(p=>Math.round(Math.abs(p[i]-b0)*100)/100))].filter(x=>x>1e-6).sort((a,b)=>a-b);
  L.forEach((h,j)=>{const x=-.35-j*.34;if(dr==='z'){const y=B.b+VG;ln(S,[x,y],[x,y+h],C.acc,1.6);ln(S,[x,y+h],[0,y+h],A(C.acc,.5),1,'dot')}else if(dr==='y'){ln(S,[x,0],[x,h],C.acc,1.6);ln(S,[x,h],[0,h],A(C.acc,.5),1,'dot')}else{const y=-.35-j*.34,x0=b0;ln(S,[x0,y],[x0+(b0?-h:h),y],C.acc,1.6)}});return L}
const NMS=['Les vistes','Eixos i punt P','Prisma envolupant','La base','Les altures','Les arestes','Visibilitat'];

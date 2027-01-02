/* ---------- seccions mitjanes: quadrat del tetraedre, hexàgons regulars del cub i de l'octaedre ----------
   ax: segment perpendicular al pla de la secció, que el talla pel punt mitjà (tetraedre: entre arestes oposades; cub: diagonal; octaedre: entre cares oposades) */
const MITN={T:'Quadrat',C:'Hexàgon regular',O:'Hexàgon regular'};
const MITM=v=>{const pk=v.pk,a=v.a,B0=REGM({pk,pos:'c',inc:0,a,gir:v.gir}).B,q0=cen(B0.V),B=TRS(B0,[-q0[0],-a*1.15-.9-q0[1],0]),V=B.V,c=mul(V.reduce((s,p)=>add(s,p),[0,0,0]),1/V.length),up=p=>p[2]>1e-6,bs=V.filter(p=>!up(p));
  const pf=L=>L.reduce((m,x)=>{const d=sub(x[1],x[0]),s=-d[1]+.35*d[0];return!m||s>m.s+1e-9?{x,s}:m},null).x;let ax;
  if(pk==='C')ax=pf(bs.map(p=>[p,sub(mul(c,2),p)]));
  else if(pk==='T'){const D=V.find(up);ax=pf(bs.map(p=>{const o=bs.filter(q=>q!==p);return[lerp(o[0],o[1],.5),lerp(p,D,.5)]}))}
  else ax=pf(B.F.filter(f=>f.n[2]>1e-6&&f.n[2]<.99).map(f=>{const g=mul(f.p.reduce((s,p)=>add(s,p),[0,0,0]),1/f.p.length);return[sub(mul(c,2),g),g]}));
  const n=nrm(sub(ax[1],ax[0])),h=nrm(cross(n,[0,0,1])),z=x=>Math.abs(x)<1e-7?0:x,cut=(n,d)=>{const Q=[];B.E.forEach(e=>{const s=z(dot(n,e.a)-d),t=z(dot(n,e.b)-d);if(!s)Q.push(e.a);if(!t)Q.push(e.b);if(s*t<0)Q.push(lerp(e.a,e.b,s/(s-t)))});return ordP(dedup(Q),n)};
  const sec=cut(n,dot(n,c)),ps=cut(h,dot(h,c)),w=cross(n,h),r=Math.max(...sec.map(p=>len(sub(p,c))))*1.25,T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>add(c,add(mul(h,i*r),mul(w,j*r))));
  const hl={P:c,Q:add(c,h)},a0=rotTo(n,h,[0,0,1]),an=a0>0?a0-Math.PI:a0+Math.PI,ex=axE(sec,hl).P,secR=sec.map(p=>rotAx(p,ex,h,an)),W=chg(VH,pk2(h),V.concat(secR),1.4,'3');
  /* l'octaedre: les dues cares paral·leles al pla de la secció */
  const fo=pk==='O'?B.F.filter(f=>Math.abs(dot(f.n,n))>.999).map(f=>f.p):[];
  return{B,c,ax,n,h,sec,ps,T,fo,an,ex,secR,W,sd:len(sub(sec[1],sec[0])),bx:box(V.concat(T.map(p=>[p[0],Math.min(p[1],-.2),Math.max(0,p[2])])),1)}};
const pk2=h=>pk([h[0],h[1]]);
const L_MIT=(()=>L2({id:'mit',bk:3,t:'Seccions mitjanes: tetraedre, cub i octaedre',l1:'El poliedre a l’espai',l2:'Dièdric directe',cam:[-.6,.34],
 cap:'La secció mitjana és la que fa un pla equidistant de dos elements oposats del poliedre: dues arestes oposades al tetraedre, els dos extrems d’una diagonal al cub i dues cares oposades a l’octaedre. El pla passa sempre pels punts mitjans de les arestes que talla, i per això la secció és un polígon regular: un quadrat al tetraedre i un hexàgon al cub i a l’octaedre. En dièdric, un canvi de pla deixa el pla de la secció de cantell, i un gir la mostra en veritable magnitud.',
 steps:v=>T_MIT[v.pk],leg:LEG,
 c:[STP('El poliedre','Canvi de pla','Pla de la secció','Projeccions de la secció','Gir','Secció en VM'),sg('pk','Poliedre',[['T','Tetraedre'],['C','Cub'],['O','Octaedre']],'C'),sl('a','Aresta',2,3.5,.25,3,'m'),sl('gir','Gir en projecció horitzontal',0,90,5,20,'°'),{...sl('k','Gir de la secció',0,100,5,100,'%'),sh:v=>v.st===4},PRP],anim:'k',au:[['k',[4]]],
 mk:MITM,
 d3(S,m,v){const s=v.st,pr=!!v.pr;sol3(S,m.B,{pr,a:s>=2?.5:1});if(s<=1)vlab3(S,m.B.V);if(!s)return;
   const F=auxPl3(S,m.W,m.B.V.concat(m.secR),{pr:false,E:bE(m.B),L:s===1?m.B.V:[]});
   if(s===1){pg(S,m.ps,A(C.acc,.3),C.acc,2,2);pg(S,m.ps.map(F),A(C.acc,.22),C.acc,2,1)}
   if(s>=2){triO(S,m.T,m.B,{a:.22});ln(S,m.ax[0],m.ax[1],C.gr,2,1);m.ax.forEach(p=>pt(S,p,C.gr,'',3));pt(S,m.c,C.gr,'O',3.4);if(s===2){rt3(S,m.c,m.n,cross(m.n,m.h),.3,C.gr);ln(S,F(m.ax[0]),F(m.ax[1]),C.gr,1.8,1);m.fo.forEach(p=>pg(S,p,A(C.gr,.2),C.gr,1.8,2))}
     pg(S,m.sec,A(C.acc,.45),C.acc,2.6,2);m.sec.forEach((p,i)=>{pt(S,p,C.acc,s<=3?String(i+1):'',3.2);if(s===2){gln(S,p,F(p),.6);pt(S,F(p),C.acc,'',2.4)}});const E=m.sec.map(F),t=E.map(p=>p[2]);ln(S,E[t.indexOf(Math.min(...t))],E[t.indexOf(Math.max(...t))],C.acc,2.6)}
   if(s===3&&pr)[fH,fV].forEach(f=>{pg(S,m.sec.map(f),A(C.acc,.2),C.acc,1.8,1);m.sec.forEach(p=>gln(S,p,f(p),.5))});
   if(s>=4){const k=KK(v,4),g=s===4,n=m.sec.length,R=k<1?m.sec.map(p=>rotAx(p,m.ex,m.h,m.an*k)):m.secR,ts=m.sec.map(p=>dot(sub(p,m.ex),m.h)),e0=add(m.ex,mul(m.h,Math.min(...ts)-.8)),e1=add(m.ex,mul(m.h,Math.max(...ts)+.8));
     ln(S,e0,e1,C.gr,g?2:1.4,1);tx(S,e1,'e (eix de gir)',C.gr,[6,0]);pt(S,F(m.ex),C.gr,'e₃',3);arc3(S,m.sec,m.ex,m.h,m.an*k,g?.9:.35);arc3(S,m.sec,m.ex,m.h,m.an*k,g?.8:.3,F);
     pg(S,R,A(C.acc,g?.35:.22),C.acc,g?2.2:1.8,2);R.forEach((p,i)=>ln(S,F(p),F(R[(i+1)%n]),C.acc,1.8));
     if(s>=5){pg(S,m.secR.map(fH),A(C.acc,.4),C.acc,2.8,1);m.secR.forEach(p=>gln(S,p,fH(p),.9));tx(S,fH(cen(m.secR)),'VM',C.acc,[0,0],'center')}}},
 d2(S,m,v){const s=v.st,W=m.W,B=m.B,n=m.sec.length,pw=p=>VP(W,p);sol2(S,B,{a:s>=3?.75:1});B.V.forEach(p=>gln(S,pH(p),pV(p),s<=1?.4:.2));if(s<=1){vlab2(S,B.V,pH,'₁');vlab2(S,B.V,pV,'₂')}if(!s)return;
   B.V.forEach(p=>gln(S,pH(p),pw(p),s===1?.5:.22));refL(S,W.k,W.lv,B.V.map(pw),'PH');solV(S,B,W,{a:s===1?1:.7});
   const seg=(Q,c,w)=>{const P=Q.map(pw),t=prp(W.k),u=P.map(p=>p[0]*t[0]+p[1]*t[1]);let i=0,j=0,dm=-1;P.forEach((p,a)=>P.forEach((q,b)=>{const d=d2(p,q);if(d>dm){dm=d;i=a;j=b}}));ln(S,P[i],P[j],c,w);return[P[i],P[j]]};
   if(s===1){vlab2(S,B.V,pw,'₃');const Q=m.ps.map(p=>pw(p).slice(0,2));pg(S,Q,A(C.acc,.16),null);Q.forEach((q,i)=>ln(S,q,Q[(i+1)%Q.length],C.acc,2.6));tx(S,mul2(Q.reduce((a,b)=>add2(a,b),[0,0]),1/Q.length),'secció principal (VM)',C.acc,[0,0],'center')}
   if(s>=2){const a=pw(m.ax[0]),b=pw(m.ax[1]),o=pw(m.c);
     if(s===2){m.fo.forEach(f=>seg(f,C.gr,2.6));ln(S,a,b,C.gr,1.8,'dd');pt(S,a,C.gr,'',3);pt(S,b,C.gr,'',3);const e=nrm2(prp(sub2(b,a)));[.25,.75].forEach(t=>{const p=add2(a,mul2(sub2(b,a),t));[-.05,.05].forEach(g=>{const q=add2(p,mul2(nrm2(sub2(b,a)),g));ln(S,add2(q,mul2(e,-.12)),add2(q,mul2(e,.12)),C.gr,1.5)})})}
     const q=seg(m.T,A(C.acc,.55),1.4);seg(m.sec,C.acc,3.2);if(s===2){rtM(S,o,sub2(q[1],o),sub2(b,o),.24);tx(S,q[1],'pla de cantell',C.acc,[8,10])}pt(S,o,C.gr,s===2?'O₃':'',3)}
   if(s>=2&&s<=4)m.sec.forEach((p,i)=>pt(S,pw(p),C.acc,'',3));if(s===2){/* els punts que coincideixen es numeren junts */const G=[];m.sec.forEach((p,i)=>{const q=pw(p),g=G.find(g=>d2(g.q,q)<.05);if(g)g.n.push((i+1)+'₃');else G.push({q,n:[(i+1)+'₃']})});const o=pw(m.c);G.forEach(g=>{const r=g.q[0]-o[0]>.05;tx(S,g.q,g.n.join('≡'),C.acc,[r?9:-9,-11],r?'left':'right')})}
   if(s>=3){m.sec.forEach((p,i)=>{const q=m.sec[(i+1)%n];if(s===3){gln(S,pw(p),pH(p),.8);gln(S,pH(p),pV(p),.6)}[VH,VV].forEach(V=>lineV(S,p,q,B.F,V,C.acc,2.6))});if(s===3){const g=p=>[p[0],p[1]];[[pH,'₁'],[pV,'₂']].forEach(([f,x])=>{const P=m.sec.map(f).map(g),c0=mul2(P.reduce((a,b)=>add2(a,b),[0,0]),1/n);P.forEach((p,i)=>{const u=nrm2(sub2(p,c0));pt(S,p,C.acc,'',3);tx(S,p,(i+1)+x,C.acc,[u[0]*13,-u[1]*13],'center')})})}}
   if(s>=4){const g=s===4,k=KK(v,4),e3=pw(m.ex);pt(S,e3,C.gr,'',4);tx(S,e3,'e₃',C.gr,[-10,16],'right');m.sec.forEach(p=>arcR(S,W,p,m.ex,m.h,m.an*k,g?1:.5));const R=k<1?m.sec.map(p=>rotAx(p,m.ex,m.h,m.an*k)):m.secR;const q=seg(R,C.acc,g?2.8:1.8);R.forEach(p=>pt(S,pw(p),C.acc,'',2.8));if(g&&k===1)tx(S,d2(q[0],e3)>d2(q[1],e3)?q[0]:q[1],'secció girada, horitzontal',C.acc,[8,-10])}
   if(s>=5){m.sec.forEach((p,i)=>{gln(S,pw(m.secR[i]),pH(m.secR[i]),.7);gln(S,pH(p),pH(m.secR[i]),.6,1)});const P=m.secR.map(pH),c0=mul2(P.reduce((a,b)=>add2(a,b),[0,0]),1/n);pg(S,P,A(C.acc,.25),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.acc,3);const u=nrm2(sub2(p,c0));pt(S,p,C.acc,'',3);tx(S,p,'('+(i+1)+')₁',C.acc,[u[0]*17,-u[1]*14],'center')});tx(S,c0,'VM',C.acc,[0,0],'center');
     let j=0;P.forEach((p,i)=>{const a=mul2(add2(p,P[(i+1)%n]),.5),b=mul2(add2(P[j],P[(j+1)%n]),.5);if(a[1]<b[1])j=i});txS(S,P[j],P[(j+1)%n],f2(m.sd)+' m',C.acc,sub2(mul2(add2(P[j],P[(j+1)%n]),.5),c0))}},
 out:(v,m)=>[['Secció mitjana',MITN[v.pk]],['Costat',f2(m.sd)+' m ('+(v.pk==='C'?'mitja diagonal de cara':'mitja aresta')+')'],['Arestes que talla el pla',m.sec.length+', pel punt mitjà'],['Àrea (VM)',f2(parea(m.sec))+' m²']]}))();

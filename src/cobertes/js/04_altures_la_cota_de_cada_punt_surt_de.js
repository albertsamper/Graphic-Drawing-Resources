/* ---------- altures: la cota de cada punt surt de l'interval ----------
   Cada punt es mesura des del ràfec d'un dels seus vessants (perpendicularment, en projecció horitzontal): d / i intervals, de e metres cadascun. */
const SBN=n=>String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
function nods(G){if(G.nd)return G.nd;const N=[];
  G.cr.forEach(e=>[e.p,e.q].forEach(p=>{if(p[2]>1e-3&&!N.some(n=>d2(n.p,p)<1e-3))N.push({p})}));
  N.forEach(n=>{const p=n.p,F=new Set(),near=q=>d2(q,p)<2e-3&&Math.abs(q[2]-p[2])<2e-3;G.R.forEach(r=>{if(r.t.some(near))F.add(r.e)});let b=null;
    F.forEach(k=>{const E=G.ev[k],l=d2(E.p,E.q),u=nrm2(sub2(E.q,E.p)),s=dot2(sub2(p,E.p),u),o=Math.max(0,-s,s-l),d=dot2(sub2(p,E.p),E.n),sc=(o>1e-3?1e3+o:0)-l;if(!b||sc<b.sc)b={sc,k,d,o,s}});
    if(!b)return;const E=G.ev[b.k];n.e=b.k;n.tg=E.tg;n.d=b.d;n.i=G.eq/E.tg;n.f=add2(p,mul2(E.n,-b.d));n.x=b.o>1e-3?(b.s<0?E.p:E.q):null});
  const o=N.filter(n=>n.tg).sort((a,b)=>Math.abs(b.p[2]-a.p[2])>1e-3?b.p[2]-a.p[2]:a.p[0]-b.p[0]);o.forEach((n,k)=>n.nm='P'+SBN(k+1));return G.nd=o}
const selK=(v,G)=>{if(v.npG!==G){v.npG=G;v.np=0}return(v.np||0)%nods(G).length};
/* punts de la mateixa cota agrupats: P₁, P₂ o P₁–P₄ */
const grN=(G,same)=>{const o=[];nods(G).forEach((n,k)=>{const l=o[o.length-1];if(l&&Math.abs(l.z-n.p[2])<.005&&(!same||Math.abs(l.n.tg-n.tg)<1e-9)){l.N.push(n)}else o.push({z:n.p[2],n,N:[n]})});return o.map(g=>({z:g.z,n:g.n,t:g.N.length>2?g.N[0].nm+'–'+g.N[g.N.length-1].nm:g.N.map(n=>n.nm).join(', ')}))};
const NB='\u00a0m';
const altO=(v,G)=>{if(v.st===3){const n=nods(G)[selK(v,G)];return[['Cota de '+n.nm+' = (d / i) × e',fmt(n.d)+' / '+fmt(n.i)+' × '+fl(G.eq)+' = '+fmt(n.p[2])+' m']]}
  return v.st>3?[['Cotes dels punts',grN(G).map(g=>g.t.replace(/ /g,'\u00a0')+':\u00a0'+fmt(g.z)+NB).join(' · ')]]:[]};
const BTP=['Un altre punt',v=>{if(v.st===3)v.np=(v.np||0)+1;else v.st=3}];
/* esquema del pendent: a la base, els intervals; en vertical, l'equidistància; la recta té el pendent real del vessant */
function esq(S,x0,y0,o){const Q=(x,z)=>[x0+x,y0+z],ht=C.ht,e=o.e,n=o.n,xe=o.W+.6,tM=Math.max(...o.T.map(t=>t[0]));
  levs(e,o.Hm+2e-6).forEach(z=>ln(S,Q(z/tM,z),Q(xe,z),A(C.ink,.35),1,1));
  if(n){const i=e/n.tg;if(i<=o.W+1e-6){pg(S,[Q(0,0),Q(i,0),Q(i,e)],A(ht,.22),0,1);if(!o.N)for(let k=1;k*i<n.d-1e-6;k++)ln(S,Q(k*i,k*e),Q(k*i,0),A(ht,.8),1.2,'dot');ln(S,Q(i,0),Q(i,e),ht,2);tx(S,Q(i,e/2),'e',ht,[6,0]);tx(S,Q(i/2,0),'i',ht,[0,13],'center')}}
  if(o.N)o.N.forEach(m=>ln(S,Q(m.d,m.p[2]),Q(m.d,0),A(C.mute,.7),1,'dot'));
  ln(S,Q(-.4,0),Q(xe,0),C.ink,1.6);
  o.T.forEach(([t,L])=>{ln(S,Q(0,0),Q(L,L*t),C.ink,2.2);const q=o.T.length>1?.93:.5;S.T.push({p:Q(L*q,L*q*t),t:slopeTxt(t),c:C.mute,av:o.T.length>1?3:1})});
  if(n&&!o.N){ln(S,Q(0,0),Q(n.d,0),ht,3.4);ln(S,Q(n.d,0),Q(n.d,n.d*n.tg),ht,2.6);pt(S,Q(n.d,n.d*n.tg),ht,'',4.2);S.T.unshift({p:Q(n.d,n.d*n.tg),t:n.nm,c:ht,av:1});tx(S,Q(n.d/2,0),'d = '+fmt(n.d)+' m',ht,[0,30],'center')}
  const yc=n&&!o.N?47:n?30:15;S.T.push({p:Q(o.W/2,0),t:'esquema del pendent',c:C.mute,av:3,cs:[[0,yc,'center'],[18,yc,'right',Q(xe,0)],[0,yc+16,'center'],[18,yc+16,'right',Q(xe,0)]]});
  levs(e,o.Hm+2e-6).forEach(z=>S.T.push({p:Q(xe,z),t:fl(z),c:C.ink,o:[6,0],av:2}))}
/* pas d'altures a la projecció horitzontal i pas de la solució, amb l'esquema al costat de la projecció vertical */
function alt2(S,G,k,all,Pq,x0){const N=nods(G),n=N[k],ht=C.ht,e=G.eq,W=Math.max(...N.map(m=>m.d)),TT=[...new Set(N.map(m=>m.tg))],T=(all?TT:[n.tg]).map(t=>[t,Math.max(...N.filter(m=>m.tg===t).map(m=>m.d))*1.05]);
  if(!all){const E=G.ev[n.e],u=nrm2(sub2(E.q,E.p)),P=Pq(n.p),F=Pq(n.f);if(n.x)ln(S,Pq(n.x),F,C.ink,1.2,1);
    ln(S,F,P,ht,3);for(let j=1;j*n.i<n.d+1e-6;j++){const c=add2(n.f,mul2(E.n,j*n.i));ln(S,Pq(add2(c,mul2(u,-.22))),Pq(add2(c,mul2(u,.22))),ht,2);S.T.push({p:Pq(c),t:fl(j*e),c:ht,o:[8,-8],av:2})}
    const r=.3,a=add2(n.f,mul2(u,r)),c=add2(a,mul2(E.n,r)),d=add2(n.f,mul2(E.n,r));ln(S,Pq(a),Pq(c),ht,1.2);ln(S,Pq(c),Pq(d),ht,1.2);
    ln(S,P,[n.p[0],n.p[2]],A(C.mute,.8),1.1,'dot');ln(S,[n.p[0],n.p[2]],[x0+n.d,n.p[2]],ht,1.3,1);
    N.slice(0,k).forEach(m=>{pt(S,[m.p[0],m.p[2]],C.mute,'',3);S.T.push({p:[m.p[0],m.p[2]],t:m.nm,c:C.mute,av:1})});
    pt(S,[n.p[0],n.p[2]],ht,'',4.4);tx(S,[n.p[0],n.p[2]],n.nm+' · cota '+fmt(n.p[2])+' m',ht,[0,-14],'center')}
  N.forEach((m,j)=>{const s=!all&&j===k;pt(S,Pq(m.p),s?ht:C.ink,'',s?4.6:3);S.T[s?'unshift':'push']({p:Pq(m.p),t:m.nm,c:s?ht:C.ink,av:1})});
  esq(S,x0,0,{e,W,Hm:G.hm,T,n:!all||TT.length===1?n:null,N:all?N:null});
  if(all)grN(G,1).forEach(g=>{pt(S,[x0+g.n.d,g.z],C.ink,'',3.4);S.T.push({p:[x0+g.n.d,g.z],t:g.t,c:C.ink,av:3})});
  return x0+W+1.6}
function alt3(S,G,k,hw){const n=nods(G)[k],E=G.ev[n.e],ht=C.ht,B=[n.p[0],n.p[1],hw],T=[n.p[0],n.p[1],n.p[2]+hw],F=[n.f[0],n.f[1],hw];
  levSeg(G.R.filter(r=>r.e===n.e),levs(G.eq,G.hm),(q,L)=>[q[0],q[1],L+hw]).forEach(s=>ln(S,s[0],s[1],A(C.ink,.6),1.2));
  if(n.x)ln(S,[n.x[0],n.x[1],hw],F,C.ink,1.2,1);
  for(let j=1;j*n.i<n.d-1e-6;j++){const c=add2(n.f,mul2(E.n,j*n.i));ln(S,[c[0],c[1],hw],[c[0],c[1],hw+j*G.eq],A(ht,.9),1.3,'dot');pt(S,[c[0],c[1],hw],ht,'',2.6)}
  ln(S,F,B,ht,3);ln(S,B,T,ht,2.6);ln(S,F,T,ht,2.2);pt(S,F,ht,'',3.2);pt(S,T,ht,n.nm,4.6);S.T.push({p:mul(add(F,B),.5),t:'d',c:ht,av:1});S.T.push({p:mul(add(T,B),.5),t:'cota '+fmt(n.p[2])+' m',c:ht,av:1})}


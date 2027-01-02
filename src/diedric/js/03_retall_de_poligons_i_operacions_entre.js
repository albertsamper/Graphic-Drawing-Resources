/* ---------- retall de polígons i operacions entre sòlids convexos ---------- */
const clipC=(P,pls,e=1e-9)=>{let o=P;for(const pl of pls){if(o.length<3)return[];const I=o;o=[];I.forEach((p,i)=>{const q=I[(i+1)%I.length],a=dot(pl.n,p)-pl.d,b=dot(pl.n,q)-pl.d;if(a<=e)o.push(p);if((a<=e)!==(b<=e))o.push(lerp(p,q,a/(a-b)))})}return o.length>=3?o:[]};
const neg=pl=>({n:mul(pl.n,-1),d:-pl.d});
const parea=P=>len(P.reduce((s,p,i)=>add(s,cross(p,P[(i+1)%P.length])),[0,0,0]))/2;
function minusC(P,pls){const out=[];let r=P;for(const pl of pls){if(r.length<3)break;const o=clipC(r,[neg(pl)]);if(o.length>=3&&parea(o)>1e-7)out.push(o);r=clipC(r,[pl])}return out}
function segIn(a,b,pls){let t0=0,t1=1;const d=sub(b,a);for(const pl of pls){const num=pl.d-dot(pl.n,a),den=dot(pl.n,d);if(Math.abs(den)<1e-12){if(num<-1e-9)return null;continue}const t=num/den;if(den>0)t1=Math.min(t1,t);else t0=Math.max(t0,t);if(t0>t1-1e-9)return null}return[t0,t1]}
const segP=(e,iv)=>({a:lerp(e.a,e.b,iv[0]),b:lerp(e.a,e.b,iv[1])});
function segOut(e,pls){const iv=segIn(e.a,e.b,pls);if(!iv)return[e];const r=[];if(iv[0]>1e-6)r.push(segP(e,[0,iv[0]]));if(iv[1]<1-1e-6)r.push(segP(e,[iv[1],1]));return r}
const segInS=(e,pls)=>{const iv=segIn(e.a,e.b,pls);return iv&&iv[1]-iv[0]>1e-6?[segP(e,iv)]:[]};
/* línia d'intersecció de dos sòlids convexos */
function iLine(A,B){const L=[];A.F.forEach(f=>{const P=clipC(f.p,B.pl);P.forEach((p,i)=>{const q=P[(i+1)%P.length];if(len(sub(p,q))<1e-7)return;if(B.pl.some(pl=>Math.abs(dot(pl.n,p)-pl.d)<1e-7&&Math.abs(dot(pl.n,q)-pl.d)<1e-7))L.push({a:p,b:q})})});return L}
/* u: macla (unió), d: buidat (A menys B), c: sòlid comú */
function BOOL(A,B,op){const F=[],E=[],I=iLine(A,B);
  const fo=(X,Y)=>X.F.forEach(f=>minusC(f.p,Y.pl).forEach(p=>F.push({p,n:f.n,s:f.s}))),fi=(X,Y,r)=>X.F.forEach(f=>{const p=clipC(f.p,Y.pl);if(p.length>=3)F.push(r?{p:p.slice().reverse(),n:mul(f.n,-1),s:f.s}:{p,n:f.n,s:f.s})});
  const eo=(X,Y)=>X.E.forEach(e=>E.push(...segOut(e,Y.pl))),ei=(X,Y)=>X.E.forEach(e=>E.push(...segInS(e,Y.pl)));
  if(op==='u'){fo(A,B);fo(B,A);eo(A,B);eo(B,A)}else if(op==='d'){fo(A,B);fi(B,A,1);eo(A,B);ei(B,A)}else{fi(A,B);fi(B,A);ei(A,B);ei(B,A)}
  return{F,E:E.concat(I),I}}
/* punts on les arestes d'un sòlid travessen l'altre: els vèrtexs de la línia d'intersecció */
function pierce(A,B){const R=[];A.E.forEach(e=>{const iv=segIn(e.a,e.b,B.pl);if(!iv||iv[1]-iv[0]<1e-6)return;if(iv[0]>1e-6)R.push({p:lerp(e.a,e.b,iv[0]),e});if(iv[1]<1-1e-6)R.push({p:lerp(e.a,e.b,iv[1]),e})});return R}
/* secció plana d'un sòlid convex */
function secPl(B,n,d){const P=[];B.E.forEach(e=>{const a=dot(n,e.a)-d,b=dot(n,e.b)-d;if(Math.abs(a)<1e-9)P.push(e.a);if(Math.abs(b)<1e-9)P.push(e.b);if(a*b<0)P.push(lerp(e.a,e.b,a/(a-b)))});return ordP(dedup(P),n)}
const cutSol=(B,pl)=>SOL(B.V.filter(p=>dot(pl.n,p)-pl.d<=1e-9).concat(secPl(B,pl.n,pl.d)));

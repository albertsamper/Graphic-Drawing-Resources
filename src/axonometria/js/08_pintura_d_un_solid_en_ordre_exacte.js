/* ---------- pintura d'un sòlid en ordre exacte (arbre BSP) ---------- */
function bsp(P){if(!P.length)return null;const r=P[0],n=r.n,d=dot(n,r.p[0]),on=[r],F=[],B=[];for(let i=1;i<P.length;i++){const q=P[i];let a=0,b=0;q.p.forEach(p=>{const s=dot(n,p)-d;if(s>1e-6)a=1;else if(s<-1e-6)b=1});
    if(!a&&!b)on.push(q);else if(!b)F.push(q);else if(!a)B.push(q);else{const f=clipC(q.p,[{n:mul(n,-1),d:-d}]),k=clipC(q.p,[{n,d}]);if(f.length>2)F.push({p:f,n:q.n});if(k.length>2)B.push({p:k,n:q.n})}}
  return{n,on,f:bsp(F),b:bsp(B)}}
function ordF(B,d){B.t=B.t||bsp(B.F);const o=[],go=t=>{if(!t)return;const s=dot(t.n,d)>=0;go(s?t.b:t.f);o.push(...t.on);go(s?t.f:t.b)};go(B.t);return o}
/* cos d'una peça: unió de parts convexes; totes les arestes compten (cap de «suau») */
function PCB(L){const B=UNI(L),E=B.E.concat(B.Es||[]).map(e=>({a:e.a,b:e.b})),V=dedup(E.flatMap(e=>[e.a,e.b])),m=bb3(V);return{F:B.F,E,V,parts:L,a:m[0][1],b:m[1][1],h:m[2][1]}}
const volP=B=>B.F.reduce((s,f)=>s+parea(f.p)*dot(f.n,sub(f.p[0],B.V[0])),0)/3;
/* resta d'un convex K a una llista de convexos */
function SUBT(L,K){return L.flatMap(A=>{const out=[];let r=A;const ok=B=>B.V&&B.V.length>3&&B.F.length>3&&volP(B)>1e-6;for(const pl of K.pl){const o=cutSol(r,neg(pl));if(ok(o))out.push(o);r=cutSol(r,pl);if(!ok(r))return[A].filter(()=>0).concat(out)}return out})}

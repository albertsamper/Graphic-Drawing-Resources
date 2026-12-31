/* ---------- mapa axonomètric ---------- */
const AXM=(T,m,E=1,o=[0,0])=>p=>[o[0]+E*((m.a-p[0])*T.ex[0]+(m.b-p[1])*T.ey[0]+p[2]*T.ez[0]),o[1]+E*((m.a-p[0])*T.ex[1]+(m.b-p[1])*T.ey[1]+p[2]*T.ez[1])];
const crn=m=>[[0,0,0],[m.a,0,0],[m.a,m.b,0],[0,m.b,0],[0,0,m.h],[m.a,0,m.h],[m.a,m.b,m.h],[0,m.b,m.h]];
const BED=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
/* capsa envolupant: línies vistes i amagades segons la direcció de mirada d */
const boxE=(m,d)=>memo('bx'+[m.a,m.b,m.h,...d.map(x=>x.toFixed(4))].join(),()=>visE(PCB([BX(0,0,0,m.a,m.b,m.h)]),'b',d));
function axBox(S,m,T,f,c,w=1.4,o={}){boxE(m,T.d).forEach(([p,q,h])=>{if(h&&o.hid===0)return;ln(S,f(p),f(q),h?A(c,.45):c,h?w*.75:w,h?1:0)})}
/* arestes vistes i amagades d'una projecció; les amagades que cauen sobre una altra línia no es repeteixen */
const visQ=(B,d)=>{const oc=mkOcc(B.F,d),R=[];B.E.concat(silE(B,d)).forEach(e=>runQ(oc,e.a,e.b,e.cv==null?36:5).forEach(([s,t,h])=>{if(t-s>1e-4)R.push([lerp(e.a,e.b,s),lerp(e.a,e.b,t),h,e.cv])}));return R};
function visC(B,k,d){const M=B.hc||(B.hc={});if(M[k])return M[k];const R0=B.arcs?visQ(B,d):visE(B,k,d),[e1,e2]=bas(d),g=p=>[dot(p,e1),dot(p,e2)],V=[],O=[];
  R0.forEach(([p,q,h,cv])=>{if(!h){V.push([g(p),g(q)]);O.push([p,q,0,cv])}});
  R0.forEach(([p,q,h,cv])=>{if(!h)return;const a=g(p),b=g(q),L=d2(a,b);if(L<1e-6)return;const u=mul2(sub2(b,a),1/L);let I=[[0,L]];V.forEach(([c,e])=>{const s=[c,e].map(x=>{const w=sub2(x,a);return[w[0]*u[0]+w[1]*u[1],w[0]*u[1]-w[1]*u[0]]});if(Math.abs(s[0][1])>1e-4||Math.abs(s[1][1])>1e-4)return;const lo=Math.min(s[0][0],s[1][0]),hi=Math.max(s[0][0],s[1][0]);I=I.flatMap(([x,y])=>hi<=x||lo>=y?[[x,y]]:[[x,Math.min(y,lo)],[Math.max(x,hi),y]].filter(z=>z[1]-z[0]>1e-3))});
    I.forEach(([x,y])=>{const P=lerp(p,q,x/L),Q=lerp(p,q,y/L);O.push([P,Q,1,cv]);V.push([g(P),g(Q)])})});return M[k]=B.arcs&&k[0]==='v'?mgE(O,g):O}
/* sòlid en axonometria */
function axSol(S,B,T,f,o={}){const al=o.a==null?1:o.a;if(o.fill!==0)ordF(B,T.d).forEach((q,i)=>{if(dot(q.n,T.d)>1e-6)pg(S,q.p.map(f),A(FC(q.n),al),null).zz=(o.zo||0)+i});
  const R0=visC(B,'t'+T.ky,T.d);if(o.hid)R0.forEach(([p,q,h,cv])=>{if(h)hdl(S,f(p),f(q),A(C.ink,.5*al),1,cv)});R0.forEach(([p,q,h])=>{if(!h)ln(S,f(p),f(q),A(o.c||C.ink,al),o.w||2.1)})}
/* sòlid a l'espai */
function s3D(S,B,o={}){const al=o.a==null?1:o.a,cd=camD();if(o.fill!==0)ordF(B,cd).forEach((q,i)=>{if(dot(q.n,cd)>0)pg(S,q.p,A(tone(q.n),al),null).zz=i});const oc=mkOcc(B.F,cd);
  (B.Es?B.E.concat(silE(B,cd)):B.E).forEach(e=>(B.Es?runQ:runs)(oc,e.a,e.b,e.cv==null?24:3).forEach(([t0,t1,h])=>{const p=lerp(e.a,e.b,t0),q=lerp(e.a,e.b,t1);if(h)hdl(S,p,q,A(C.ink,.3*al),1,e.cv);else ln(S,p,q,A(C.ink,al),1.7)}))}

/* ---------- capsa de vidre a l'espai: les vistes es projecten sobre les cares del fons ---------- */
const GG=.9;
/* separació dels plans: [perfil, projecció vertical, projecció horitzontal, marge]; una peça pot portar la seva a gp */
const GPS=m=>(m&&m.gp)||[GG,GG,GG,GG];
const FW={P:m=>p=>[p[0],p[1],-GPS(m)[2]],A:m=>p=>[p[0],m.b+GPS(m)[1],p[2]],E:m=>p=>[m.a+GPS(m)[0],p[1],p[2]],D:()=>p=>[-GG,p[1],p[2]]};
const WAL={P:m=>{const[r,k,z,g]=GPS(m);return[[-g,-g,-z],[m.a+r,-g,-z],[m.a+r,m.b+k,-z],[-g,m.b+k,-z]]},A:m=>{const[r,k,z,g]=GPS(m);return[[-g,m.b+k,-z],[m.a+r,m.b+k,-z],[m.a+r,m.b+k,m.h+g],[-g,m.b+k,m.h+g]]},
  E:m=>{const[r,k,z,g]=GPS(m);return[[m.a+r,-g,-z],[m.a+r,m.b+k,-z],[m.a+r,m.b+k,m.h+g],[m.a+r,-g,m.h+g]]},D:m=>[[-GG,-GG,-GG],[-GG,m.b+GG,-GG],[-GG,m.b+GG,m.h+GG],[-GG,-GG,m.h+GG]]};
/* desplegament: la projecció horitzontal gira avall al voltant de l'aresta amb la projecció vertical i el perfil s'obre al costat */
const UNF=(k,m,t)=>k==='P'?p=>rotAx(p,[0,m.b+GG,-GG],[1,0,0],90*t*R):k==='A'?p=>p:k==='E'?p=>rotAx(p,[m.a+GG,m.b+GG,0],[0,0,1],90*t*R):p=>rotAx(p,[-GG,m.b+GG,0],[0,0,1],-90*t*R);
function wall3(S,B,k,o={}){const u=UNF(k,B,o.t||0),c=VCL(k);pg(S,WAL[k](B).map(u),A(c,.07),A(c,.5),1,1);tx(S,u(WAL[k](B)[k==='P'?0:3]),VLB[k],c,[k==='E'?-4:4,k==='P'?14:-8],k==='E'?'right':'left');if(o.v!==0){const f=FW[k](B);vwL(S,B,k,p=>u(f(p)),{u:1,fa:.16,bk:.05,...o})}
  if(o.pr)B.V.forEach(p=>gln(S,p,FW[k](B)(p),.75))}
const o3=B=>[B.a,B.b,0];
function axs3(S,B,L=1.1,al=1){const o=o3(B);[[[-1,0,0],B.a,'X'],[[0,-1,0],B.b,'Y'],[[0,0,1],B.h,'Z']].forEach(([d,l,n])=>{const b=add(o,mul(d,l+L));ln(S,o,b,A(C.gr,al),2.2);tx(S,add(b,mul(d,.28)),n,A(C.gr,al),[0,0],'center')});pt(S,o,A(C.gr,al),'O',3)}
const box3=(S,m,c,w=1.4,d=0)=>{const V=crn(m);BED.forEach(([i,j])=>ln(S,V[i],V[j],c,w,d))};


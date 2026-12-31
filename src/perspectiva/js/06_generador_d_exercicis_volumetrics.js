/* ---------- generador d'exercicis volumètrics ---------- */
const LVN=['','Un prisma','Composició de prismes','Amb osques i graons','Amb coberta inclinada','Edificis'];
/* dificultat 5: un edifici, a la dreta o a l'esquerra, amb el quadre a l'aresta A */
function genEd(r,cx,tp){const k=pick(r,cx<=1?['casa','torre','volada']:cx===2?['capella','porxo','mirador']:cx===3?['pont','masia']:cx===4?['pont','masia','escola','nau']:['claustre','basilica','escola','nau']),fx=r()<.5;
  if(EDS[k])return genFin(r,edX(k,fx),5,cx,tp,k);
  const e=EDG[k](r);return genFin(r,edXo(e,fx),5,cx,tp,k,e)}
function genTry(r,lv,cx,tp){const ri=(a,b)=>a+Math.floor(r()*(b-a+1)),N=20,Hm=[...Array(N)].map(()=>Array(N).fill(0));
  const a=ri(lv===1?3:4,lv===1?6:7),b=ri(3,lv===1?5:6),Hb=ri(lv===4?3:2,lv===1?5:6),X0=7,Y0=7,bl=[[X0,Y0,X0+a,Y0+b,Hb]];
  const nb=lv===1?(cx>=4?1:0):Math.min(5,1+Math.floor((cx-1)/2)+(cx>=4&&lv>=3?1:0)+(cx>=5?1:0));
  for(let k=0;k<nb;k++){const B=pick(r,bl),s=ri(0,3),w=ri(2,4),dd=ri(2,4),h=lv===4?ri(1,Hb-1):(r()<.35?B[4]:ri(1,Math.min(7,Hb+2)));let n;
    if(s===0){const x=ri(B[0]-w+1,B[2]-1);n=[x,B[1]-dd,x+w,B[1],h]}else if(s===1){const x=ri(B[0]-w+1,B[2]-1);n=[x,B[3],x+w,B[3]+dd,h]}
    else if(s===2){const y=ri(B[1]-dd+1,B[3]-1);n=[B[0]-w,y,B[0],y+dd,h]}else{const y=ri(B[1]-dd+1,B[3]-1);n=[B[2],y,B[2]+w,y+dd,h]}
    if(n[0]<0||n[1]<0||n[2]>N||n[3]>N)return null;bl.push(n)}
  const inMain=(i,j)=>i>=X0&&i<X0+a&&j>=Y0&&j<Y0+b;
  bl.forEach((q,qi)=>{for(let i=q[0];i<q[2];i++)for(let j=q[1];j<q[3];j++){if(lv===4&&qi>0&&inMain(i,j))continue;Hm[i][j]=Math.max(Hm[i][j],q[4])}});
  if(lv>=3){const ns=1+(cx>=3?1:0)+(cx>=5?1:0);for(let k=0;k<ns;k++){const cand=bl.filter((q,qi)=>!(lv===4&&qi===0)&&q[2]-q[0]>=3&&q[3]-q[1]>=3);if(!cand.length)break;const q=pick(r,cand);
    const sw=ri(1,Math.min(2,q[2]-q[0]-2)),sd=ri(1,Math.min(2,q[3]-q[1]-2)),cn=ri(0,3),x0=cn&1?q[2]-sw:q[0],y0=cn&2?q[3]-sd:q[1],nh=r()<.5||q[4]<2?0:ri(1,q[4]-1);
    for(let i=x0;i<x0+sw;i++)for(let j=y0;j<y0+sd;j++){if(lv===4&&inMain(i,j))continue;Hm[i][j]=Math.min(Hm[i][j],nh)}}}
  let mi=N,mj=N,Mi=-1,Mj=-1,cnt=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Hm[i][j]>0){cnt++;mi=Math.min(mi,i);mj=Math.min(mj,j);Mi=Math.max(Mi,i);Mj=Math.max(Mj,j)}
  const W=Mi-mi+1,Dp=Mj-mj+1;if(W>12||Dp>12||W<2||Dp<2)return null;
  const H2=[...Array(W)].map((_,i)=>Hm[i+mi].slice(mj,mj+Dp));
  const seen=new Set(),st=[];for(let i=0;i<W&&!st.length;i++)for(let j=0;j<Dp;j++)if(H2[i][j]){st.push([i,j]);seen.add(i+','+j);break}
  while(st.length){const[x,y]=st.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const p=x+dx,q=y+dy,k=p+','+q;if(p>=0&&q>=0&&p<W&&q<Dp&&H2[p][q]&&!seen.has(k)){seen.add(k);st.push([p,q])}})}
  if(seen.size!==cnt)return null;
  if(lv>=2&&bl.length<2)return null;
  if(lv>=2&&cnt===W*Dp&&H2.every(r=>r.every(x=>x===H2[0][0])))return null;
  const rf=lv===4?{x0:X0-mi,y0:Y0-mj,x1:X0+a-mi,y1:Y0+b-mj,H:Hb,al:pick(r,[30,35,40,45]),ax:a>=b?'x':'y'}:null;
  return genFin(r,{Hm:H2,W,Dp,rf},lv,cx,tp)}
function genFin(r,X0,lv,cx,tp,ed,eo){const{Hm:H2,W,Dp}=X0,th=tp==='F'?0:pick(r,[30,35,40,50,55,60])*R,o={th,tx:0,ty:0},P=[];
  for(let i=0;i<W;i++)for(let j=0;j<Dp;j++)if(H2[i][j])[[i,j],[i+1,j],[i,j+1],[i+1,j+1]].forEach(q=>P.push(TR(o,[q[0],q[1],0])));
  const minY=Math.min(...P.map(p=>p[1])),cxw=(Math.min(...P.map(p=>p[0]))+Math.max(...P.map(p=>p[0])))/2;
  const X={...X0,th,tx:Math.round(-cxw)+pick(r,[-3,-2,-1,1,2,3]),ty:0};
  const M=mkM(X),Hx=M.Hx,h=eo?pick(r,[1.5,1.5,6.5,7.5,8.5]):Math.round(2*pick(r,[1.5,1.5,Hx+1.5,Hx+3]))/2;
  let d=eo?10:6;M.pc.forEach(q=>q.p.forEach(p=>{d=Math.max(d,Math.abs(p[0])/Math.tan(30*R)-p[1],Math.abs(p[2]-h)/Math.tan(30*R)-p[1])}));d=Math.ceil(d);
  return{M,c:{vx:0,d,h},tp,th,lv,cx,ed,eo}}
const genV=(seed,lv,cx,tp)=>memo('g'+seed+'|'+lv+'|'+cx+'|'+tp,()=>{const r=rng(seed);let g=null;if(lv===5)return genEd(r,cx,tp);for(let k=0;k<80&&!g;k++)g=genTry(r,lv,cx,tp);
  if(!g){const X={...boxX(5,4,3),th:tp==='F'?0:35*R,tx:-2,ty:0};g={M:mkM(X),c:{vx:0,d:10,h:5},tp,th:X.th,lv,cx}}return g});
const gV=v=>genV(v.seed,v.lv,v.cx,v.tp);


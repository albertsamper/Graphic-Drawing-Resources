/* ---------- generador aleatori ---------- */
const LVN=['','Planta ortogonal senzilla','Planta ortogonal amb ales','Angles oblics','Amb patis'];
function simp(P){let ch=1;while(ch&&P.length>3){ch=0;for(let i=0;i<P.length;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length];if(Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))<1e-9){P.splice(i,1);ch=1;break}}}return P}
const segX=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),d1=o(c,d,a),d2_=o(c,d,b),d3=o(a,b,c),d4=o(a,b,d);return((d1>0)!==(d2_>0))&&((d3>0)!==(d4>0))};
function genTry(r,lv,cx,pd,pv){const ri=(a,b)=>a+Math.floor(r()*(b-a+1)),cells=new Set(),K=(i,j)=>i+','+j,has=(i,j)=>cells.has(K(i,j)),
    put=(x0,y0,x1,y1,v)=>{for(let i=x0;i<x1;i++)for(let j=y0;j<y1;j++)v?cells.add(K(i,j)):cells.delete(K(i,j))};
  const W0=ri(8,12),D0=ri(6,8);put(0,0,W0,D0,1);
  const ops=lv===1?(cx>1?1:0):Math.max(lv===2?1:0,cx-1);
  for(let o=0;o<ops;o++){
    if(lv>1&&r()<.65){const s=ri(0,3),ww=ri(3,5),wd=ri(3,5);
      if(s===0){const x0=ri(-1,W0-ww+1);put(x0,-wd,x0+ww,0,1)}else if(s===1){const x0=ri(-1,W0-ww+1);put(x0,D0,x0+ww,D0+wd,1)}
      else if(s===2){const y0=ri(-1,D0-ww+1);put(-wd,y0,0,y0+ww,1)}else{const y0=ri(-1,D0-ww+1);put(W0,y0,W0+wd,y0+ww,1)}}
    else{const nw=ri(2,Math.max(2,Math.floor(W0/2)-1)),nd=ri(2,Math.max(2,Math.floor(D0/2)-1)),c=ri(0,3),x0=c&1?W0-nw:0,y0=c&2?D0-nd:0;put(x0,y0,x0+nw,y0+nd,0)}}
  const nh=lv===4?(cx>=4?2:1):0;
  let nph=0;
  for(let h=0;h<nh;h++)for(let t=0;t<40;t++){const ks=[...cells].map(k=>k.split(',').map(Number)),x0=ri(Math.min(...ks.map(k=>k[0])),Math.max(...ks.map(k=>k[0]))),y0=ri(Math.min(...ks.map(k=>k[1])),Math.max(...ks.map(k=>k[1]))),hw=ri(2,4),hd=ri(2,3);let ok=true;
    for(let i=x0-2;i<x0+hw+2&&ok;i++)for(let j=y0-2;j<y0+hd+2;j++)if(!has(i,j)){ok=false;break}if(ok){put(x0,y0,x0+hw,y0+hd,0);nph++;break}}
  if(lv===4&&!nph)return null;
  const nx=new Map();let bad=0;cells.forEach(k=>{const[i,j]=k.split(',').map(Number),ad=(a,b)=>{const ka=a.join(',');if(nx.has(ka))bad=1;nx.set(ka,b)};
    if(!has(i,j-1))ad([i,j],[i+1,j]);if(!has(i+1,j))ad([i+1,j],[i+1,j+1]);if(!has(i,j+1))ad([i+1,j+1],[i,j+1]);if(!has(i-1,j))ad([i,j+1],[i,j])});
  if(bad)return null;
  const seen=new Set();let L=[];nx.forEach((_,k)=>{if(seen.has(k))return;const P=[];let c=k;while(!seen.has(c)){seen.add(c);P.push(c.split(',').map(Number));c=nx.get(c).join(',')}L.push(simp(P))});
  if(L.filter(P=>sA(P)>0).length!==1)return null;L.sort((a,b)=>sA(b)-sA(a));
  const obl=lv===3||(lv===4&&r()<.5);
  if(obl){const k=(r()<.5?-1:1)*(.15+.35*r()),sy=.85+.3*r(),a=(r()-.5)*1.1,co=Math.cos(a),si=Math.sin(a);L=L.map(P=>P.map(p=>{const x=p[0]+k*p[1]+(r()-.5)*.9,y=p[1]*sy+(r()-.5)*.9;return[x*co-y*si,x*si+y*co]}))}
  L=centre(L);
  const sg=[];L.forEach(P=>P.forEach((p,i)=>sg.push([p,P[(i+1)%P.length]])));
  if(sg.some(s=>d2(s[0],s[1])<1.4))return null;
  for(const P of L)for(let i=0;i<P.length;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length],u=nrm2(sub2(b,a)),w=nrm2(sub2(c,b));if(Math.abs(u[0]*w[1]-u[1]*w[0])<.3&&dot2(u,w)>0)return null}
  for(let i=0;i<sg.length;i++)for(let j=i+1;j<sg.length;j++){const s=sg[i],t=sg[j];if(s[1]===t[0]||t[1]===s[0]||d2(s[1],t[0])<1e-9||d2(t[1],s[0])<1e-9)continue;if(segX(s[0],s[1],t[0],t[1]))return null}
  const AN=pd?pick(r,[[30,45],[30,60],[45,60],[30,45,60],[35,50]]):[pick(r,[30,45,60])];
  const W=L.map(P=>P.map(()=>Math.tan(pick(r,AN)*R)));
  if(pv){const P=L[0],n=P.length,cand=[...Array(n).keys()].filter(i=>d2(P[i],P[(i+1)%n])>=4);if(!cand.length)return null;const i0=pick(r,cand);W[0][i0]=0;if(r()<.55)W[0][r()<.5?(i0+1)%n:(i0+n-1)%n]=0}
  if(pd){const nz=[];W.forEach((P,i)=>P.forEach((x,j)=>{if(x)nz.push([i,j])}));if(nz.length<2)return null;const t0=W[nz[0][0]][nz[0][1]];if(nz.every(([i,j])=>Math.abs(W[i][j]-t0)<1e-9)){const[i,j]=pick(r,nz.slice(1));W[i][j]=Math.tan(AN.find(a=>Math.abs(Math.tan(a*R)-t0)>1e-9)*R)}}
  const G=roofG(L,W);if(!G.ok||G.hm<.4)return null;return G}
const genG=(seed,lv,cx,pd=0,pv=0)=>memo('g'+seed+'|'+lv+'|'+cx+'|'+pd+'|'+pv,()=>{const r=rng(seed);let G=null;for(let k=0;k<80&&!G;k++)G=genTry(r,lv,cx,pd,pv);if(!G)G=shG('L',1);G.nm='Nivell '+lv+' · '+LVN[lv]+(pd?' · pendents diferents':'')+(pv?' · amb pla vertical':'');return G});
const gG=v=>genG(v.seed,v.lv,v.cx,v.pd,v.pv);


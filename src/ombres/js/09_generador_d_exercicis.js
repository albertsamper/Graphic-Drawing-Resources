/* ---------- generador d'exercicis ---------- */
const LVN=['','Un prisma','Composició de prismes','Amb voladís o porxo','Amb cobertes inclinades','Edificis'];
/* dificultat 5: un edifici, girat en projecció horitzontal segons la complexitat */
function gArq(r,cx,tp){const k=pick(r,cx<=1?['casa','torre','esg']:cx===2?['capella','mirador','pav']:cx===3?['temple','masia','pont']:cx===4?['masia','pont','nau']:['basil','conj','nau']),
    S0=arqO(k,pick(r,tp==='D'?(cx>=5?[30,60]:cx>=4?[0,90]:[0,90]):[0,90,180])),q=bxO(S0);let az,al;if(tp==='D'&&cx<=3){az=225;al=AL45}else if(tp==='D'){az=pick(r,[210,225,240]);al=pick(r,[30,AL45,40])}else{az=pick(r,[120,135,150,160,290,305,320]);al=pick(r,[30,35,40,45])}
  const sol=tp==='D'?mvO(S0,[0,-q[1][1]-pick(r,[.5,1,2]),0]):S0,walls=tp==='D'?[{ax:'y',at:0}]:[],sg=SUN(az,al),poles=[];if(tp==='A'&&cx>=4)walls.push(sg[0]<0?{ax:'x',at:q[0][1]+2}:{ax:'y',at:q[1][1]+2});
  if(cx>=5){const b=bxO(sol),hd=hdir(az),c=[(b[0][0]+b[0][1])/2,(b[1][0]+b[1][1])/2],dd=Math.min(((b[0][1]-b[0][0])/2)/Math.max(1e-6,Math.abs(hd[0])),((b[1][1]-b[1][0])/2)/Math.max(1e-6,Math.abs(hd[1])))+1.2,p=[c[0]-hd[0]*dd,c[1]-hd[1]*dd].map(x=>Math.round(x*2)/2);if(tp==='A'||p[1]<-.4)poles.push([...p,pick(r,[3.5,4,4.5])])}
  const sp={sol,walls,poles,az,al,tp,lv:5,cx,info:{p:[],e:ONM[k]}};if(tp==='A')sp.ref=refAuto(sol,sg);return sp}
function gTry(r,lv,cx,tp){const ri=(a,b)=>a+Math.floor(r()*(b-a+1)),bx=[],ov=(p,q)=>p.x0<q.x1-1e-9&&q.x0<p.x1-1e-9&&p.y0<q.y1-1e-9&&q.y0<p.y1-1e-9;
  const a=ri(3,5),b=ri(2,4),H=ri(lv===4?3:2,5);bx.push({x0:0,y0:0,x1:a,y1:b,h:H});
  const nb=lv===1?0:Math.min(4,1+Math.floor((cx-1)/2)+(cx>=5?1:0));
  for(let k=0;k<nb;k++){const B=pick(r,bx),s=ri(0,3),w=ri(2,3),d=ri(2,3);let h=ri(1,H+2);if(h===B.h)h=Math.max(1,h-1);let n;
    if(s===0){const x=ri(B.x0-w+1,B.x1-1);n={x0:x,y0:B.y0-d,x1:x+w,y1:B.y0}}else if(s===1){const x=ri(B.x0-w+1,B.x1-1);n={x0:x,y0:B.y1,x1:x+w,y1:B.y1+d}}
    else if(s===2){const y=ri(B.y0-d+1,B.y1-1);n={x0:B.x0-w,y0:y,x1:B.x0,y1:y+d}}else{const y=ri(B.y0-d+1,B.y1-1);n={x0:B.x1,y0:y,x1:B.x1+w,y1:y+d}}
    n.h=h;if(bx.some(q=>ov(q,n)))return null;bx.push(n)}
  let az,al;if(tp==='D'&&cx<=3){az=225;al=AL45}else if(tp==='D'){az=pick(r,[210,225,240]);al=pick(r,[30,AL45,40])}else{az=pick(r,[120,135,150,160,290,305,320]);al=pick(r,[30,35,40,45])}
  const sg=SUN(az,al),X0=Math.min(...bx.map(q=>q.x0)),X1=Math.max(...bx.map(q=>q.x1)),Y0=Math.min(...bx.map(q=>q.y0)),Y1=Math.max(...bx.map(q=>q.y1));
  const dx=-Math.round((X0+X1)/2),dy=tp==='D'?-Y1-ri(1,3):-Math.round((Y0+Y1)/2);bx.forEach(q=>{q.x0+=dx;q.x1+=dx;q.y0+=dy;q.y1+=dy});
  const sol=[],info={p:[]};
  bx.forEach((q,i)=>{if(lv===4&&(i===0||r()<.5)){const p=pick(r,[25,30,35,40,45]);info.p.push(p);
      if(i===0||r()<.6){const ax=q.x1-q.x0>=q.y1-q.y0?'x':'y',hw=(ax==='x'?q.y1-q.y0:q.x1-q.x0)/2;sol.push(GAB(q.x0,q.y0,q.x1,q.y1,0,q.h,q.h+hw*Math.tan(p*R),ax))}
      else{const d=pick(r,['x','-x','y','-y']),sp=d.endsWith('x')?q.x1-q.x0:q.y1-q.y0;sol.push(SHED(q.x0,q.y0,q.x1,q.y1,0,q.h,q.h+sp*Math.tan(p*R),d))}}
    else sol.push(BOX(q.x0,q.y0,q.x1,q.y1,0,q.h))});
  if(lv===3){const cand=bx.filter(q=>q.h>=3&&Math.min(q.x1-q.x0,q.y1-q.y0)>=2);if(!cand.length)return null;const q=pick(r,cand),fc=tp==='D'||sg[1]<0?'-y':'-x',vol=pick(r,[1,1.5,2]),zv=Math.round(2*Math.min(q.h-.6,2+r()*(q.h-2.6)))/2,por=cx%2===0,th=.25;
    let fp;if(fc==='-y')fp=por?{x0:q.x0,y0:q.y0-vol,x1:q.x1,y1:q.y0}:{x0:q.x0+.5,y0:q.y0-vol,x1:q.x1-.5,y1:q.y0};else fp=por?{x0:q.x0-vol,y0:q.y0,x1:q.x0,y1:q.y1}:{x0:q.x0-vol,y0:q.y0+.5,x1:q.x0,y1:q.y1-.5};
    if(bx.some(o=>o!==q&&ov(o,fp)))return null;
    sol.push(BOX(fp.x0,fp.y0,fp.x1,fp.y1,zv,zv+th));info.vol=vol;info.por=por;
    if(por){const c=fc==='-y'?[[fp.x0,fp.y0],[fp.x1-.3,fp.y0]]:[[fp.x0,fp.y0],[fp.x0,fp.y1-.3]];c.forEach(([x,y])=>sol.push(BOX(x,y,x+.3,y+.3,0,zv)))}}
  const walls=tp==='D'?[{ax:'y',at:0}]:[],poles=[];
  if(tp==='A'&&cx>=4){const P=sol.flatMap(s=>s.V);walls.push(sg[0]<0?{ax:'x',at:Math.max(...P.map(p=>p[0]))+ri(2,3)}:{ax:'y',at:Math.max(...P.map(p=>p[1]))+ri(2,3)})}
  if(lv===1&&cx>=3){const q=bx[0],c=[(q.x0+q.x1)/2,(q.y0+q.y1)/2],hd=hdir(az),dd=Math.hypot(q.x1-q.x0,q.y1-q.y0)/2+1.4,p=[c[0]-hd[0]*dd,c[1]-hd[1]*dd];if(tp==='D'&&p[1]>-.5)return null;poles.push([Math.round(p[0]*2)/2,Math.round(p[1]*2)/2,q.h+ri(1,2)])}
  const sp={sol,walls,poles,az,al,tp,lv,cx,info};if(tp==='A')sp.ref=refAuto(sol,sg);
  const W=WORLD(sp);if(!W.lands.length)return null;return sp}
const genS=(seed,lv,cx,tp)=>memo('g'+seed+'|'+lv+'|'+cx+'|'+tp,()=>{const r=rng(seed);let g=null;if(lv===5)return gArq(r,cx,tp);for(let k=0;k<80&&!g;k++)g=gTry(r,lv,cx,tp);
  if(!g){g={sol:[BOX(-2,-1.5,2,1.5,0,3)],walls:tp==='D'?[{ax:'y',at:0}]:[],poles:[],az:tp==='D'?225:150,al:tp==='D'?AL45:35,tp,lv,cx,info:{p:[]}};if(tp==='D')g.sol=[BOX(-2,-4,2,-1,0,3)];else g.ref=refAuto(g.sol,SUN(150,35))}return g});
const gS=v=>genS(v.seed,v.lv,v.cx,v.tp);
const gW=v=>memo('gw'+v.seed+'|'+v.lv+'|'+v.cx+'|'+v.tp,()=>WORLD(gS(v)));


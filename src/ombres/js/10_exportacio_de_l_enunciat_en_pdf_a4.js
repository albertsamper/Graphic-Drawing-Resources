/* ---------- exportació de l'enunciat en PDF (A4 vectorial) ---------- */
function enunPDF(v){const g=gS(v),W=gW(v),ax=g.tp==='A',f=n=>String(Math.round(n*100)/100),Wp=595.28,Hp=841.89,Mg=48,CW=Wp-2*Mg;let o='';
  const cl=s=>String(window.GDT?GDT(s):s).replace(/₁/g,'1').replace(/₂/g,'2').replace(/′/g,'\''),
    T=(x,y,s,z=10,bo=0,al=0,gr=0)=>{s=cl(s);const w=tw(s,z);o+=gr+' g BT /F'+(bo?2:1)+' '+z+' Tf '+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td ('+pdfTx(s)+') Tj ET\n'},
    Ln=(a,b,w=1,gr=0,d=0)=>{o+=f(w)+' w '+(d?(d==='dot'?'[1 2.5] 0 d ':'[4 3] 0 d '):'[] 0 d ')+gr+' G '+f(a[0])+' '+f(a[1])+' m '+f(b[0])+' '+f(b[1])+' l S\n'},
    Ci=(x,y,r)=>{const k=.5523*r;o+='0 g '+f(x+r)+' '+f(y)+' m '+[[x+r,y+k,x+k,y+r,x,y+r],[x-k,y+r,x-r,y+k,x-r,y],[x-r,y-k,x-k,y-r,x,y-r],[x+k,y-r,x+r,y-k,x+r,y]].map(q=>q.map(f).join(' ')+' c').join(' ')+' f\n'},
    wrap=(s,z,mw)=>{const L=[];let cc='';s.split(' ').forEach(w=>{const t=cc?cc+' '+w:w;if(tw(t,z)>mw&&cc){L.push(cc);cc=w}else cc=t});if(cc)L.push(cc);return L};
  let y=Hp-Mg;
  const lg=logoJPG();if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(Wp-Mg-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
  T(Wp-Mg,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);
  T(Wp-Mg,Mg-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
  T(Mg,y-12,'Exercici d’ombres',20,1);y-=32;
  T(Mg,y,(ax?'Axonometria':'Dièdric')+' · dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,9.5,0,0,.35);y-=24;
  T(Mg,y,'Nom:',10);Ln([Mg+42,y-2],[Mg+300,y-2],.6,.5);T(Mg+320,y,'Data:',10);Ln([Mg+358,y-2],[Wp-Mg,y-2],.6,.5);y-=26;
  const conv=!ax&&g.az===225&&Math.abs(g.al-AL45)<1e-6,more=g.sol.length>1,D=[];
  if(ax){D.push('El volum està dibuixat en axonometria isomètrica. Els raigs de sol són paral·lels.');D.push('El pal de referència indica la direcció de la llum: el raig l passa pel seu extrem, i la seva projecció horitzontal l′, pel seu peu.')}
  else{D.push('Projeccions horitzontal i vertical del volum, davant del pla vertical de projecció (PV). Les mides són a escala.');D.push('La llum ve definida per les projeccions d’un raig: l1 en projecció horitzontal i l2 en projecció vertical'+(conv?', a 45° amb la LT (convenció habitual).':'.'))}
  if(g.info.e)D.push('Edifici: '+g.info.e.toLowerCase()+'.');
  if(g.walls.length&&ax)D.push('Hi ha una paret vertical que rep part de l’ombra.');
  if(g.poles.length)D.push('Al costat del volum hi ha un pal vertical.');
  if(g.info.vol)D.push((g.info.por?'Un porxo':'Un voladís')+' sobresurt '+fl(g.info.vol)+' m de la façana.');
  if(g.info.p.length)D.push('Pendent de les cobertes inclinades: '+[...new Set(g.info.p)].join('°, ')+'°.');
  const Q=['Determina les cares en ombra pròpia i dibuixa la separatriu.',
    ax?'Troba l’ombra de cada vèrtex de la separatriu amb el raig de llum i la seva projecció horitzontal.':'Troba l’ombra de cada vèrtex de la separatriu amb les projeccions l1 i l2 del raig de llum.',
    'Dibuixa l’ombra projectada sobre '+(ax?'el terra'+(g.walls.length?(more?', sobre la paret':' i sobre la paret'):''):'el PH i el PV')+(more?' i sobre les cares dels altres volums':'')+'.'];
  const block=(hd,L,num)=>{T(Mg,y,hd,11.5,1);y-=16;L.forEach((s,i)=>{const W2=wrap(cl(s),10,CW-18);T(Mg+2,y,num?(i+1)+'.':'•',10,0,0,.25);W2.forEach(l=>{T(Mg+16,y,l,10);y-=13.5});y-=2})};
  block('Dades',D,0);y-=6;block('Es demana',Q,1);y-=14;
  const S=sc();if(ax)B_A(W,{st:0,vw:'iso'},S,0);else B_D(W,{st:0},S,0);
  const b=bnd(S,.3),bw=b[1]-b[0],bh=b[3]-b[2],bot=Mg+34,av=y-bot,dens=[50,75,100,125,150,200,250,300],ptm=d=>1000/d*72/25.4;
  let s,den=0;if(ax)s=Math.min(CW/bw,av/bh);else{den=dens.find(d=>bw*ptm(d)<=CW&&bh*ptm(d)<=av)||400;s=ptm(den)}
  const ox=Mg+(CW-bw*s)/2-b[0]*s,oy=y-(av-bh*s)/2-b[3]*s,P=q=>[ox+q[0]*s,oy+q[1]*s];
  const poly=(pts,fg,sg2,w)=>{o+=fg+' g '+sg2+' G '+f(w)+' w [] 0 d '+pts.map((p,i)=>{const q=P(p);return f(q[0])+' '+f(q[1])+(i?' l ':' m ')}).join('')+'h B\n'};
  S.U.forEach(q=>poly(q.p,.94,.55,.5));
  {let bf=[],rk=null;const fl=()=>{bf.forEach(l=>Ln(P(l[0]),P(l[1]),.9,0,0));bf=[]};S.P.map(q=>({q,z:q.p.reduce((a,p)=>a+(p[2]||0),0)/q.p.length})).sort((a,b)=>((a.q.rk||0)-(b.q.rk||0))||a.z-b.z).forEach(({q})=>{if(q.rk!==rk){fl();rk=q.rk}if(!q.el)return poly(q.p,1,0,.9);o+='1 g 1 G .4 w [] 0 d '+q.p.map((p,i)=>{const t=P(p);return f(t[0])+' '+f(t[1])+(i?' l ':' m ')}).join('')+'h B\n';bf.push(...q.el)});fl()}
  S.L.forEach(l=>Ln(P(l.a),P(l.b),Math.max(.5,l.w*.5),0,l.d));
  S.D.forEach(d=>{const q=P(d.p);Ci(q[0],q[1],1.6);if(d.t)T(q[0]+5,q[1]+4,d.t,8,1)});
  S.T.forEach(t=>{const q=P(t.p);T(q[0]+(t.o?t.o[0]*.7:0),q[1]-(t.o?t.o[1]*.7:0)-3,t.t,8,1,t.al==='right'?2:t.al==='center'?1:0)});
  if(!ax){const sb=[Mg,Mg+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
    T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,'5 m',8,0,1);T(sb[0]+5*s+24,sb[1],'E 1:'+den,9,1)}
  const SP=solPage(v,'Solució · exercici d’ombres',(ax?'Axonometria':'Dièdric')+' · dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,!ax,{dif:1});return pdfDoc([o,SP.o],{Im1:lg,Im2:SP.img})}
async function savePDF(v){let u;try{u=enunPDF(v)}catch(e){toast('No s’ha pogut generar el PDF');return}const fn='ombres_'+(v.tp==='A'?'axonometric':'diedric')+'_d'+v.lv+'_c'+v.cx+'_'+v.seed+'.pdf';
  if(DLS){try{await DLS.save({filename:fn,data:u});toast('Enunciat i solució desats en PDF')}catch(e){toast(e&&e.code==='declined'?'Descàrrega cancel·lada':e&&e.code==='rate_limited'?'Espera un moment i torna-ho a provar':'Aquesta vista no permet desar fitxers')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Enunciat i solució exportats en PDF')}


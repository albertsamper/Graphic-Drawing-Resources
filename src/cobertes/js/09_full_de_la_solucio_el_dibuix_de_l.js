/* ---------- full de la solució: el dibuix de l'últim pas (a escala si cal), els resultats i els passos ---------- */
const GENL=()=>LS.find(l=>l.id==='generador');
function solIMG(vs,wp,hp,scaled){const Lz=GENL(),rt=document.documentElement,th=rt.getAttribute('data-theme');rt.setAttribute('data-theme','light');readC();
  try{const S=sc(),bb=Lz.b(vs,S),Q=[...S.U,...S.P,...(S.O||[])].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p),S.T.map(o=>o.p)).filter(p=>p&&isFinite(p[0])&&isFinite(p[1])),b0=[Math.min(bb[0],...Q.map(p=>p[0])),Math.max(bb[1],...Q.map(p=>p[0])),Math.min(bb[2],...Q.map(p=>p[1])),Math.max(bb[3],...Q.map(p=>p[1]))],m=.03*Math.max(b0[1]-b0[0],b0[3]-b0[2]),b=[b0[0]-m,b0[1]+m,b0[2]-m,b0[3]+m],dens=[20,25,50,75,100,125,150,200,250,300,400,500,600,750,1000],ptm=d=>1000/d*72/25.4;
    let s,den,W,H;const z=1.3,mp=p=>[(p[0]-b[0])*s*z,(b[3]-p[1])*s*z,p[2]||0],fitB=()=>{const bw=b[1]-b[0],bh=b[3]-b[2];s=Math.min(wp/bw,hp/bh);den=0;if(scaled){den=dens.find(d=>bw*ptm(d)<=wp&&bh*ptm(d)<=hp)||0;if(den)s=ptm(den)}W=bw*s;H=bh*s};fitB();
    /* el marc s'eixampla fins que hi caben tots els textos sencers */
    for(let i=0;i<4;i++){const c0=document.createElement('canvas').getContext('2d'),e=[0,W*z,0,H*z],q=s*z;c0.strokeText=()=>{};c0.fillText=(t,x,y)=>{const w=c0.measureText(window.GDT?GDT(t):t).width,al=c0.textAlign,l=al==='right'||al==='end'?x-w:al==='center'?x-w/2:x,M=c0.getTransform();[[l-4,y-12],[l+w+4,y-12],[l-4,y+10],[l+w+4,y+10]].forEach(q=>{const X=M.a*q[0]+M.c*q[1]+M.e,Y=M.b*q[0]+M.d*q[1]+M.f;e[0]=Math.min(e[0],X);e[1]=Math.max(e[1],X);e[2]=Math.min(e[2],Y);e[3]=Math.max(e[3],Y)})};paint(c0,S,mp,S.srt);
      const d=[e[0],e[1]-W*z,e[3]-H*z,-e[2]];if(d[0]>-.5&&d[1]<.5&&d[2]<.5&&d[3]<.5)break;b[0]+=d[0]/q;b[1]+=d[1]/q;b[2]-=d[2]/q;b[3]+=d[3]/q;fitB()}
    const k=3,cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(W*z*k));cv.height=Math.max(1,Math.round(H*z*k));
    const ctx=cv.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,cv.width,cv.height);ctx.setTransform(k,0,0,k,0,0);
    paint(ctx,S,p=>[(p[0]-b[0])*s*z,(b[3]-p[1])*s*z,p[2]||0],S.srt);
    return{w:cv.width,h:cv.height,d:atob(cv.toDataURL('image/jpeg',.92).split(',')[1]),W,H,s,den}}
  finally{if(th==null)rt.removeAttribute('data-theme');else rt.setAttribute('data-theme',th);readC()}}
function solPage(v,head,sub,scaled,ex){const Lz=GENL(),stc=Lz.c.find(c=>c.k==='st'),last=stc.o[stc.o.length-1][0],vs={...v,st:last,...(ex||{})},f=n=>String(Math.round(n*100)/100),W=595.28,H=841.89,M=48,CW=W-2*M;let o='';
  const cl=s=>String(window.GDT?GDT(s):s).replace(/<[^>]+>/g,'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/ₛ/g,'s').replace(/′/g,'\''),
    T=(x,y,s,z=10,bo=0,al=0,g=0)=>{s=cl(s);const w=tw(s,z),F='/F'+(bo?2:1)+' '+z+' Tf ';o+=g+' g BT '+F+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td '+s.split('α').map(p=>'('+pdfTx(p)+') Tj ').join('/F3 '+z+' Tf (a) Tj '+F)+'ET\n'},
    wrap=(s,z,mw)=>{const L=[];let c='';cl(s).split(' ').forEach(w=>{const t=c?c+' '+w:w;if(tw(t,z)>mw&&c){L.push(c);c=w}else c=t});if(c)L.push(c);return L};
  let y=H-M;const lg=logoJPG();if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-M-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
  T(W-M,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);
  T(W-M,M-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
  T(M,y-12,head,20,1);y-=32;T(M,y,sub,9.5,0,0,.35);y-=26;
  const R=(Lz.o?Lz.o(vs):[]).map(([k,x])=>cl(k)+': '+cl(x));
  const RL=R.filter(s=>tw(s,9.5)>CW/2-22);RL.forEach(s=>R.splice(R.indexOf(s),1));
  if(R.length){T(M,y,'Resultats',11.5,1);y-=16;const cw=CW/2;R.forEach((s,i)=>{T(M+(i%2)*cw+2,y,'•',10,0,0,.25);T(M+(i%2)*cw+14,y,s,9.5);if(i%2||i===R.length-1)y-=14});RL.forEach(s=>wrap(s,9.5,CW-16).forEach((l,i)=>{if(!i)T(M+2,y,'•',10,0,0,.25);T(M+14,y,l,9.5);y-=13}));y-=8}
  const sx=typeof Lz.steps==='function'?Lz.steps(vs):Lz.steps,PS=[];
  if(sx)stc.o.forEach(([k,l],i)=>{if(!i||!sx[k])return;PS.push(wrap(cl(l)+'. '+cl(sx[k]),8.5,CW-16))});
  const nl=PS.reduce((a,L)=>a+L.length,0),hs=nl*10.8+PS.length*2+18;
  if(PS.length&&y-hs-(M+34)>=300){T(M,y,'Passos de la resolució',11.5,1);y-=15;PS.forEach(L=>{L.forEach((l,j)=>{T(M+(j?10:0),y,l,8.5,0,0,j?.15:0);y-=10.8});y-=2});y-=6}
  const av=y-(M+40),img=solIMG(vs,CW,av,scaled),x0=M+(CW-img.W)/2,y0=y-img.H;
  o+='q '+f(img.W)+' 0 0 '+f(img.H)+' '+f(x0)+' '+f(y0)+' cm /Im2 Do Q\n';
  if(img.den){const u=[20,10,5,2,1].find(u=>u*img.s<=180)||1,s=u/5*img.s,sb=[M,M+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
    T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,u+' m',8,0,1);T(sb[0]+5*s+24,sb[1],'E 1:'+img.den,9,1)}
  return{o,img}}
function enunPDF(v){const G=gG(v),b=G.b,f=n=>String(Math.round(n*100)/100),W=595.28,H=841.89,M=48,CW=W-2*M;let o='';
  const trd=s=>String(window.GDT?GDT(s):s),T=(x,y,s,z=10,bo=0,al=0,g=0)=>{s=trd(s);const w=tw(s,z);const F='/F'+(bo?2:1)+' '+z+' Tf ';o+=g+' g BT '+F+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td '+s.split('α').map(p=>'('+pdfTx(p)+') Tj ').join('/F3 '+z+' Tf (a) Tj '+F)+'ET\n'},
    Ln=(a,c,w=1,g=0,d=0)=>{o+=f(w)+' w '+(d?'[4 3] 0 d ':'[] 0 d ')+g+' G '+f(a[0])+' '+f(a[1])+' m '+f(c[0])+' '+f(c[1])+' l S\n'},
    wrap=(s,z,mw)=>{const L=[];let c='';s.split(' ').forEach(w=>{const t=c?c+' '+w:w;if(tw(t,z)>mw&&c){L.push(c);c=w}else c=t});if(c)L.push(c);return L};
  let y=H-M;
  const lg=logoJPG();if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-M-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
  T(W-M,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);
  T(W-M,M-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
  T(M,y-12,'Exercici de cobertes',20,1);y-=32;
  T(M,y,'Dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,9.5,0,0,.35);y-=24;
  T(M,y,'Nom:',10);Ln([M+42,y-2],[M+300,y-2],.6,.5);T(M+320,y,'Data:',10);Ln([M+358,y-2],[W-M,y-2],.6,.5);y-=26;
  const sl=[...new Set(G.ev.filter(e=>e.tg).map(e=>e.tg).sort((a,c)=>a-c).map(slopeTxt))];
  const D=['Tots els ràfecs són horitzontals i són a cota 0.',
    G.uni?'Tots els vessants tenen el mateix pendent: '+slopeTxt(G.tg0)+'.':'Cada vessant té el seu pendent, indicat al costat del seu ràfec ('+sl.join(', ')+').'];
  if(G.wl)D.push('Els trams gruixuts ratllats són plans límit verticals (mitgeres o capcers): la coberta no hi vessa, sinó que s’hi atura.');
  if(G.np)D.push(G.np===1?'La planta té un pati: els seus ràfecs també són a cota 0 i hi recullen l’aigua.':'La planta té '+G.np+' patis: els seus ràfecs també són a cota 0 i hi recullen l’aigua.');
  D.push('Equidistància recomanada entre horitzontals: e = '+fl(G.eq)+' m.');
  const Q=['Resol la planta de coberta: traça els careners, les limatesses i els aiguafons.'+(G.uni?'':' Fes servir les horitzontals de cada vessant (interval i = e / tan α).'),
    'Troba la cota de cada punt a partir de l’interval, amb un esquema del pendent al costat, i dibuixa la projecció vertical sobre la línia de terra (LT), amb les arestes ocultes discontínues.','Indica la cota màxima de la coberta i la superfície en projecció horitzontal que cal cobrir.'];
  const block=(h,A,num)=>{T(M,y,h,11.5,1);y-=16;A.forEach((s,i)=>{const L=wrap(trd(s),10,CW-18);T(M+2,y,num?(i+1)+'.':'•',10,0,0,.25);L.forEach(l=>{T(M+16,y,l,10);y-=13.5});y-=2})};
  block('Dades',D,0);y-=6;block('Es demana',Q,1);y-=8;
  /* dibuix: projecció vertical (espai buit) sobre la LT i projecció horitzontal a sota */
  const dep=b[3]-b[2],wid=b[1]-b[0],az=Math.max(4,Math.ceil(G.hm+1.6)),lm=(!G.uni||G.wl)?22:12,bot=M+34,av=y-bot;
  const dens=[50,100,150,200,250,300,400],pt=den=>1000/den*72/25.4;
  let den=dens.find(d=>(wid+1.6)*pt(d)+2*lm<=CW&&(az+1+dep+.6)*pt(d)<=av)||400;const s=pt(den);
  const LTy=y-6-az*s,ox=W/2-(b[0]+b[1])/2*s,P=p=>[ox+p[0]*s,LTy-((p[1]-b[2])+1)*s];
  Ln([ox+(b[0]-.8)*s,LTy],[ox+(b[1]+.8)*s,LTy],1.1);T(ox+(b[1]+.8)*s+5,LTy-3,'LT',9,1);
  T(ox+(b[0]-.8)*s,LTy+5,'Projecció vertical',8.5,0,0,.45);T(ox+(b[0]-.8)*s,LTy-12,'Projecció horitzontal',8.5,0,0,.45);
  G.ev.forEach(e=>{const a=P(e.p),c=P(e.q);if(e.tg){Ln(a,c,1.5);return}Ln(a,c,2.6,.45);const d=nrm2(sub2(e.q,e.p)),Lq=d2(e.p,e.q),st=Math.max(.35,9/s);for(let t=st/2;t<Lq;t+=st){const p=add2(e.p,mul2(d,t)),q=add2(p,add2(mul2(e.n,-5/s),mul2(d,4/s)));Ln(P(p),P(q),.7,.45)}});
  const RT=(x,y,s,z,bo,g,ang)=>{s=trd(s);const co=Math.cos(ang),si=Math.sin(ang),F='/F'+(bo?2:1)+' '+z+' Tf ';o+=g+' g BT '+F+[co,si,-si,co,x,y].map(f).join(' ')+' Tm ('+pdfTx(s)+') Tj ET\n'};
  G.L.forEach((Lp,li)=>{const E=G.ev.filter(e=>e.li===li);if(li>0&&E.every(e=>e.tg&&Math.abs(e.tg-E[0].tg)<1e-9)){if(G.uni)return;const c=P([Lp.reduce((a,p)=>a+p[0],0)/Lp.length,Lp.reduce((a,p)=>a+p[1],0)/Lp.length]);T(c[0],c[1]-3,E[0].lb,8.5,1,1);return}
    E.forEach(e=>{if(G.uni&&e.tg)return;const a=P(e.p),q=P(e.q);let ang=Math.atan2(q[1]-a[1],q[0]-a[0]);if(ang>Math.PI/2+1e-6)ang-=Math.PI;else if(ang<=-Math.PI/2+1e-6)ang+=Math.PI;
      const z=e.tg?8.5:8,w=tw(trd(e.lb),z),ux=-e.n[0],uy=e.n[1],nx=-Math.sin(ang),ny=Math.cos(ang),up=ux*nx+uy*ny>0,g0=e.tg?3:9,off=up?g0:-(z*.72+g0),m=[(a[0]+q[0])/2,(a[1]+q[1])/2];
      RT(m[0]-Math.cos(ang)*w/2+nx*off,m[1]-Math.sin(ang)*w/2+ny*off,e.lb,z,e.tg?1:0,e.tg?0:.4,ang)})});
  const sb=[M,M+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
  T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,'5 m',8,0,1);T(sb[0]+5*s+24,sb[1],'E 1:'+den,9,1);
  const SP=solPage(v,'Solució · exercici de cobertes','Dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,1);return pdfDoc([o,SP.o],{Im1:lg,Im2:SP.img})}
function logoJPG(){const im=document.getElementById('urv');if(!im||!im.complete||!im.naturalWidth)return null;try{const w=im.naturalWidth,h=im.naturalHeight,a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#262626';g.fillRect(0,0,w,h);
  const b=document.createElement('canvas');b.width=w;b.height=h;const q=b.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,w,h);q.drawImage(a,0,0);return{w,h,d:atob(b.toDataURL('image/jpeg',.9).split(',')[1])}}catch(e){return null}}
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 14px Inter,sans-serif;z-index:50;transition:opacity .3s';document.body.appendChild(t)}t.textContent=m;t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,2800)}
async function savePDF(v){let u;try{u=enunPDF(v)}catch(e){toast('No s’ha pogut generar el PDF');return}const fn='coberta_d'+v.lv+'_c'+v.cx+'_'+v.seed+'.pdf';
  if(DLS){try{await DLS.save({filename:fn,data:u});toast('Enunciat i solució desats en PDF')}catch(e){toast(e&&e.code==='declined'?'Descàrrega cancel·lada':e&&e.code==='rate_limited'?'Espera un moment i torna-ho a provar':'Aquesta vista no permet desar fitxers')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Enunciat i solució exportats en PDF')}


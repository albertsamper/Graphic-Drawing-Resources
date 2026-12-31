/* ---------- full de la solució: el dibuix de l'últim pas (a escala si cal), els resultats i els passos ---------- */
const GENL=()=>LS.find(l=>l.ex&&l.btn);
function solIMG(vs,wp,hp,scaled,fb){const Lz=GENL(),rt=document.documentElement,th=rt.getAttribute('data-theme');rt.setAttribute('data-theme','light');readC();
  try{const S=sc(),bb=fb?fb(vs,S):Lz.b(vs,S),Q=[...S.U,...S.P,...(S.O||[])].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p),S.T.map(o=>o.p)).filter(p=>p&&isFinite(p[0])&&isFinite(p[1])),b0=[Math.min(bb[0],...Q.map(p=>p[0])),Math.max(bb[1],...Q.map(p=>p[0])),Math.min(bb[2],...Q.map(p=>p[1])),Math.max(bb[3],...Q.map(p=>p[1]))],m=.03*Math.max(b0[1]-b0[0],b0[3]-b0[2]),b=[b0[0]-m,b0[1]+m,b0[2]-m,b0[3]+m],dens=[20,25,50,75,100,125,150,200,250,300,400,500,600,750,1000],ptm=d=>1000/d*72/25.4;
    let s,den,W,H;const z=1.3,mp=p=>[(p[0]-b[0])*s*z,(b[3]-p[1])*s*z,p[2]||0],fitB=()=>{const bw=b[1]-b[0],bh=b[3]-b[2];s=Math.min(wp/bw,hp/bh);den=0;if(scaled){den=dens.find(d=>bw*ptm(d)<=wp&&bh*ptm(d)<=hp)||0;if(den)s=ptm(den)}W=bw*s;H=bh*s};fitB();
    /* el marc s'eixampla fins que hi caben tots els textos sencers */
    for(let i=0;i<4;i++){const c0=document.createElement('canvas').getContext('2d'),e=[0,W*z,0,H*z],q=s*z;c0.strokeText=()=>{};c0.fillText=(t,x,y)=>{const w=c0.measureText(window.GDT?GDT(t):t).width,al=c0.textAlign,l=al==='right'||al==='end'?x-w:al==='center'?x-w/2:x;e[0]=Math.min(e[0],l-4);e[1]=Math.max(e[1],l+w+4);e[2]=Math.min(e[2],y-12);e[3]=Math.max(e[3],y+10)};paint(c0,S,mp,S.srt);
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
  if(R.length){T(M,y,'Resultats',11.5,1);y-=16;const cw=CW/2;R.forEach((s,i)=>{T(M+(i%2)*cw+2,y,'•',10,0,0,.25);T(M+(i%2)*cw+14,y,s,9.5);if(i%2||i===R.length-1)y-=14});y-=8}
  const sx=typeof Lz.steps==='function'?Lz.steps(vs):Lz.steps,PS=[];
  if(sx)stc.o.forEach(([k,l],i)=>{if(!i||!sx[k])return;PS.push(wrap(cl(l)+'. '+cl(sx[k]),8.5,CW-16))});
  const nl=PS.reduce((a,L)=>a+L.length,0),hs=nl*10.8+PS.length*2+18;
  if(PS.length&&y-hs-(M+34)>=300){T(M,y,'Passos de la resolució',11.5,1);y-=15;PS.forEach(L=>{L.forEach((l,j)=>{T(M+(j?10:0),y,l,8.5,0,0,j?.15:0);y-=10.8});y-=2});y-=6}
  const av=y-(M+40),img=solIMG(vs,CW,av,scaled),x0=M+(CW-img.W)/2,y0=y-img.H;
  o+='q '+f(img.W)+' 0 0 '+f(img.H)+' '+f(x0)+' '+f(y0)+' cm /Im2 Do Q\n';
  if(img.den){const u=[20,10,5,2,1].find(u=>u*img.s<=180)||1,s=u/5*img.s,sb=[M,M+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
    T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,u+' m',8,0,1);T(sb[0]+5*s+24,sb[1],'E 1:'+img.den,9,1)}
  return{o,img}}
function enunPDF(v){const g=gV(v),M=g.M,c=g.c,fr=g.tp==='F',E=g.ed?(g.eo||EDS[g.ed]):null,rf=E?null:M.X.rf,f=n=>String(Math.round(n*100)/100),W=595.28,H=841.89,Mg=48,CW=W-2*Mg;let o='';
  const trd=s=>String(window.GDT?GDT(s):s),T=(x,y,s,z=10,bo=0,al=0,gr=0)=>{s=trd(s);const w=tw(s,z);const F='/F'+(bo?2:1)+' '+z+' Tf ';o+=gr+' g BT '+F+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td '+s.split('α').map(p=>'('+pdfTx(p)+') Tj ').join('/F3 '+z+' Tf (a) Tj '+F)+'ET\n'},
    Ln=(a,b,w=1,gr=0,d=0)=>{o+=f(w)+' w '+(d?'[4 3] 0 d ':'[] 0 d ')+gr+' G '+f(a[0])+' '+f(a[1])+' m '+f(b[0])+' '+f(b[1])+' l S\n'},
    Ci=(x,y,r)=>{const k=.5523*r;o+='0 g '+f(x+r)+' '+f(y)+' m '+[[x+r,y+k,x+k,y+r,x,y+r],[x-k,y+r,x-r,y+k,x-r,y],[x-r,y-k,x-k,y-r,x,y-r],[x+k,y-r,x+r,y-k,x+r,y]].map(q=>q.map(f).join(' ')+' c').join(' ')+' f\n'},
    wrap=(s,z,mw)=>{const L=[];let cc='';s.split(' ').forEach(w=>{const t=cc?cc+' '+w:w;if(tw(t,z)>mw&&cc){L.push(cc);cc=w}else cc=t});if(cc)L.push(cc);return L};
  let y=H-Mg;
  const lg=logoJPG();if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-Mg-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
  T(W-Mg,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);
  T(W-Mg,Mg-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
  T(Mg,y-12,'Exercici de perspectiva cònica',20,1);y-=32;
  T(Mg,y,'Perspectiva '+(fr?'frontal':'angulada')+' · dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,9.5,0,0,.35);y-=24;
  T(Mg,y,'Nom:',10);Ln([Mg+42,y-2],[Mg+300,y-2],.6,.5);T(Mg+320,y,'Data:',10);Ln([Mg+358,y-2],[W-Mg,y-2],.6,.5);y-=26;
  const D=['La projecció horitzontal del volum és a escala. Les xifres indiquen la cota superior de cada part, en metres (+3 vol dir 3 m sobre el terra).',
    'V és el punt de vista en projecció horitzontal i la fletxa indica la direcció de la mirada, que és perpendicular al quadre. A sota hi ha la LT i la LH de la perspectiva.',
    'Alçada de l’horitzó: h = '+fl(c.h)+' m.'];
  if(E)D.push('Edifici: '+E.n.toLowerCase()+'. '+E.t);
  if(rf)D.push('La part més alta té una coberta a dues aigües de pendent '+rf.al+'°; el carener és a la cota +'+fl(ridgeZ(rf))+'.');
  const Q=['Inscriu el volum en un prisma envolupant i situa el quadre perpendicular a la direcció de la mirada, passant per '+(fr?'la cara del prisma més propera a V':'l’aresta del prisma més propera a V (aresta A)')+'. Indica la distància principal d.',fr?'Situa el punt principal P i els punts de distància D₁ i D₂.':'Situa els punts de fuga F₁ i F₂ de les dues direccions de la projecció horitzontal.','Dibuixa el prisma envolupant en perspectiva i mesura sobre l’aresta A totes les alçades en veritable magnitud.','Dibuixa la perspectiva cònica '+(fr?'frontal':'angulada')+' del volum, amb les arestes vistes.'];
  if(rfs(M.X).some(q=>!q.k))Q.push('Troba les rectes límit dels dos plans de la coberta i el punt de fuga de les línies de màxim pendent.');
  const block=(hd,L,num)=>{T(Mg,y,hd,11.5,1);y-=16;L.forEach((s,i)=>{const W2=wrap(trd(s).replace(/₁/g,'1').replace(/₂/g,'2'),10,CW-18);T(Mg+2,y,num?(i+1)+'.':'•',10,0,0,.25);W2.forEach(l=>{T(Mg+16,y,l,10);y-=13.5});y-=2})};
  block('Dades',D,0);y-=6;block('Es demana',Q,1);y-=10;
  const L=lay(M,c,fr),bw=L.x1-L.x0+2.2,bh=L.y1-L.y0,bot=Mg+34,av=y-bot,dens=[50,100,150,200,250,300,400,500],ptm=d=>1000/d*72/25.4;
  const den=dens.find(d=>bw*ptm(d)<=CW&&bh*ptm(d)<=av)||600,s=ptm(den),ox=Mg+(CW-bw*s)/2-L.x0*s,oy=y-L.y1*s,P=p=>[ox+p[0]*s,oy+p[1]*s],PL=p=>P([p[0],L.G+p[1]]);
  M.pc.filter(q=>q.n[2]>.15).forEach(q=>q.p.forEach((p,k)=>{if(q.fl[k])Ln(PL(p),PL(q.p[(k+1)%q.p.length]),1.2)}));
  M.vs.forEach(([a,b])=>Ln(PL(a),PL(b),.9,0,1));
  M.lab.forEach(l=>{const p=PL(l.p),q='+'+fl(l.z);o+='1 G 1 g 3 w 1 j [] 0 d 2 Tr BT /F2 7.5 Tf '+f(p[0]-tw(q,7.5)/2)+' '+f(p[1]-3)+' Td ('+pdfTx(q)+') Tj ET 0 Tr 0 j\n'});M.lab.forEach(l=>{const p=PL(l.p);T(p[0],p[1]-3,'+'+fl(l.z),7.5,1,1,l.rf?.35:0)});
  const vp=PL([c.vx,-c.d]),ar=Math.min(c.d*.45,4)*s,tq=[vp[0],vp[1]+ar];Ci(vp[0],vp[1],2.4);T(vp[0]+6,vp[1]-3,'V',9,1);Ln(vp,tq,1.2);Ln(tq,[tq[0]-3,tq[1]-6],1.2);Ln(tq,[tq[0]+3,tq[1]-6],1.2);T(tq[0]+6,tq[1]-3,'direcció de la mirada',7.5,0,0,.4);
  Ln(P([L.x0,0]),P([L.x1,0]),1.4);T(P([L.x1,0])[0]+5,P([L.x1,0])[1]-3,'LT',9,1);Ln(P([L.x0,c.h]),P([L.x1,c.h]),.8);T(P([L.x1,c.h])[0]+5,P([L.x1,c.h])[1]-3,'LH',9,1);
  T(P([L.x0,0])[0],P([L.x0,c.h/2])[1]-3,'h = '+fl(c.h)+' m',7.5,0,0,.4);
  const sb=[Mg,Mg+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
  T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,'5 m',8,0,1);T(sb[0]+5*s+24,sb[1],'E 1:'+den,9,1);
  const SP=solPage(v,'Solució · perspectiva cònica','Perspectiva '+(fr?'frontal':'angulada')+' · dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,1);const p1=o,PG=[p1,SP.o],XI={Im1:lg,Im2:SP.img};
  /* dificultat 5: tercera pàgina amb la perspectiva ampliada */
  if(g.eo){o='';y=H-Mg;if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-Mg-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
    T(W-Mg,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);T(W-Mg,Mg-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
    T(Mg,y-12,'Solució · perspectiva ampliada',20,1);y-=32;T(Mg,y,'Perspectiva '+(fr?'frontal':'angulada')+' · dificultat '+v.lv+' ('+LVN[v.lv].toLowerCase()+') · complexitat '+v.cx+' · ref. '+v.seed,9.5,0,0,.35);y-=26;
    wrap(trd('La mateixa perspectiva, més gran, per comprovar-ne els detalls. En taronja, el prisma envolupant i les alçades en veritable magnitud sobre l’aresta A.'),10,CW).forEach(l=>{T(Mg,y,l,10);y-=13.5});y-=8;
    const im=solIMG(v,CW,y-(Mg+40),1,(w,S)=>bigP(S,M,c,fr));o+='q '+f(im.W)+' 0 0 '+f(im.H)+' '+f(Mg+(CW-im.W)/2)+' '+f(y-im.H)+' cm /Im3 Do Q\n';if(im.den)T(Mg,Mg+8,'Escala sobre el quadre: 1:'+im.den,9,1);PG.push(o);XI.Im3=im}
  return pdfDoc(PG,XI)}
/* només la perspectiva: volum, prisma envolupant, LT, LH i alçades sobre l'aresta A */
function bigP(S,M,c,fr){const K=envK(M),E=K.L,A0=E(0,0),cn=[E(0,0),E(K.W,0),E(K.W,K.D),E(0,K.D)],pr=[0,K.Hx].map(z=>cn.map(p=>PJ(c,[p[0],p[1],z]))),xs=pr.flat().map(p=>p[0]),x0=Math.min(...xs)-(A0[0]-Math.min(...xs)<1.6?2:.7),x1=Math.max(...xs)+.7;
  ln(S,[x0,0],[x1,0],C.ink,1.8);tx(S,[x1,0],'LT',C.ink,[8,0]);ln(S,[x0,c.h],[x1,c.h],C.ink,1.2);tx(S,[x1,c.h],'LH',C.ink,[8,0]);
  pr.forEach(q=>q.forEach((p,i)=>ln(S,p,q[(i+1)%4],A(C.acc,.8),1.3,1)));[1,2,3].forEach(i=>ln(S,pr[0][i],pr[1][i],A(C.acc,.8),1.3,1));
  pic(S,M,c);if(c.vx>x0&&c.vx<x1)pt(S,[c.vx,c.h],C.ink,'P',3.4);
  ln(S,[A0[0],0],[A0[0],K.Hx],C.acc,2.6);K.lv.forEach((z,i,Z)=>{ln(S,[A0[0]-.12,z],[A0[0]+.12,z],C.acc,2);tx(S,[A0[0],z],'+'+fl(z),C.acc,[-9,(Z[i+1]-z<.45?7:0)-(z-Z[i-1]<.45?7:0)],'right')});pt(S,[A0[0],0],C.acc,'A',3.4);
  return[x0,x1+.6,-.4,Math.max(c.h,...pr.flat().map(p=>p[1]))+.4]}
function logoJPG(){const im=document.getElementById('urv');if(!im||!im.complete||!im.naturalWidth)return null;try{const w=im.naturalWidth,h=im.naturalHeight,a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#262626';g.fillRect(0,0,w,h);
  const b=document.createElement('canvas');b.width=w;b.height=h;const q=b.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,w,h);q.drawImage(a,0,0);return{w,h,d:atob(b.toDataURL('image/jpeg',.9).split(',')[1])}}catch(e){return null}}
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 14px Inter,sans-serif;z-index:50;transition:opacity .3s';document.body.appendChild(t)}t.textContent=m;t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,2800)}
async function savePDF(v){let u;try{u=enunPDF(v)}catch(e){toast('No s’ha pogut generar el PDF');return}const fn='perspectiva_'+(v.tp==='F'?'frontal':'angulada')+'_d'+v.lv+'_c'+v.cx+'_'+v.seed+'.pdf';
  if(DLS){try{await DLS.save({filename:fn,data:u});toast('Enunciat i solució desats en PDF')}catch(e){toast(e&&e.code==='declined'?'Descàrrega cancel·lada':e&&e.code==='rate_limited'?'Espera un moment i torna-ho a provar':'Aquesta vista no permet desar fitxers')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Enunciat i solució exportats en PDF')}


/* ---------- PDF: enunciat, full de resposta, solució i passos (tot vectorial i a escala) ---------- */
function pdfDoc(pages,X){X=X||{};const O=[],ad=s=>{O.push(s);return O.length};ad('');ad('');
  const F=[ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')],inf=ad('<< /Title ('+pdfTx('Enunciat i solució d’axonometria')+') /Producer ('+pdfTx('Axonometria')+') >>');
  const xo=Object.keys(X).filter(k=>X[k]).map(k=>{const m=X[k];return'/'+k+' '+ad('<< /Type /XObject /Subtype /Image /Width '+m.w+' /Height '+m.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+m.d.length+' >>\nstream\n'+m.d+'\nendstream')+' 0 R'});
  const res='<< /Font << /F1 '+F[0]+' 0 R /F2 '+F[1]+' 0 R >>'+(xo.length?' /XObject << '+xo.join(' ')+' >>':'')+' >>',
    kids=pages.map(o=>{const c=ad('<< /Length '+o.length+' >>\nstream\n'+o+'\nendstream');return ad('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources '+res+' /Contents '+c+' 0 R >>')});
  O[0]='<< /Type /Catalog /Pages 2 0 R >>';O[1]='<< /Type /Pages /Kids ['+kids.map(k=>k+' 0 R').join(' ')+'] /Count '+kids.length+' >>';
  let s='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';const off=[];O.forEach((o,i)=>{off.push(s.length);s+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
  const x=s.length;s+='xref\n0 '+(O.length+1)+'\n0000000000 65535 f \n'+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(O.length+1)+' /Root 1 0 R /Info '+inf+' 0 R >>\nstartxref\n'+x+'\n%%EOF\n';
  const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u}
const CMT=72/2.54;
function enunPDF(v){const rt=document.documentElement,th=rt.getAttribute('data-theme');rt.setAttribute('data-theme','light');readC();try{return enunP(v)}finally{if(th==null)rt.removeAttribute('data-theme');else rt.setAttribute('data-theme',th);readC()}}
function enunP(v){genSync(v);const g=genC(v),T0=g.T,Q=GDQ(v,g),Wp=595.28,Hp=841.89,M=45,CW=Wp-2*M,f=n=>String(Math.round(n*100)/100);let o='';
  const cl=s=>String(window.GDT?GDT(s):s).replace(/<[^>]+>/g,'').replace(/″/g,'"').replace(/′/g,'\''),
    T=(x,y,s,z=10,bo=0,al=0,gr=0)=>{s=cl(s);const w=tw(s,z);o+=(Array.isArray(gr)?gr.map(f).join(' ')+' rg':gr+' g')+' BT /F'+(bo?2:1)+' '+z+' Tf '+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td ('+pdfTx(s)+') Tj ET\n'},
    wrap=(s,z,mw)=>{const L=[];let c='';cl(s).split(' ').forEach(w=>{const t=c?c+' '+w:w;if(tw(t,z)>mw&&c){L.push(c);c=w}else c=t});if(c)L.push(c);return L},
    col=c=>{const m=nums(c),a=m.length>3?m[3]:1;return[a,m.slice(0,3).map(x=>(x*a+255*(1-a))/255)]};
  /* escena → PDF. P: punt del dibuix → punts; k: gruix; z: cos del text */
  const scn=(S,P,k=.5,z=8,sp=6)=>{const pth=p=>p.map((q,i)=>{const a=P(q);return f(a[0])+' '+f(a[1])+(i?' l':' m')}).join(' ')+' h',poly=q=>{if(q.p.length<3)return;if(q.f){const[a,c]=col(q.f);if(a>.02)o+='[] 0 d .5 w '+c.map(f).join(' ')+' rg '+c.map(f).join(' ')+' RG '+pth(q.p)+' B\n'}if(q.s){const[a,c]=col(q.s);if(a>.02)o+='[] 0 d '+f(q.w*k)+' w '+c.map(f).join(' ')+' RG '+pth(q.p)+' S\n'}},
      lin=l=>{const[a,c]=col(l.c);if(a<=.02)return;const p=P(l.a),q=P(l.b);o+=f(Math.max(.35,l.w*k))+' w '+(l.d?(l.d==='dot'?'[1 2.2]':l.d==='dd'?'[6 2 1 2]':'[3.2 2.2]'):'[]')+' 0 d '+c.map(f).join(' ')+' RG '+f(p[0])+' '+f(p[1])+' m '+f(q[0])+' '+f(q[1])+' l S\n'};
    o+='1 J 1 j\n';S.U.forEach(poly);S.L.filter(l=>l.u).forEach(lin);S.P.slice().sort((a,b)=>(a.zz||0)-(b.zz||0)).forEach(poly);S.O.forEach(poly);S.L.filter(l=>!l.u).forEach(lin);
    S.D.forEach(d=>{const p=P(d.p),r=Math.max(1.2,d.r*k*.9),h=.5523*r,x=p[0],y=p[1],[a,c]=col(d.c);if(a<.02)return;o+=c.map(f).join(' ')+' rg '+f(x+r)+' '+f(y)+' m '+[[x+r,y+h,x+h,y+r,x,y+r],[x-h,y+r,x-r,y+h,x-r,y],[x-r,y-h,x-h,y-r,x,y-r],[x+h,y-r,x+r,y-h,x+r,y]].map(q=>q.map(f).join(' ')+' c').join(' ')+' f\n';if(d.t)T(x+sp-1,y+sp-1,d.t,z,1,0,c)});
    S.T.forEach(t=>{const p=P(t.p),[a,c]=col(t.c||C.ink);if(a<.02)return;T(p[0]+(t.o?t.o[0]*.65:0),p[1]-(t.o?t.o[1]*.65:0)-z*.35,t.t,z,1,t.al==='right'?2:t.al==='center'?1:0,c)});o+='[] 0 d\n'};
  const lg=logoJPG(),pages=[],head=(t,sub)=>{o='';let y=Hp-M;if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(Wp-M-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}T(Wp-M,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);T(Wp-M,M-22,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);T(M,y-12,t,20,1);T(M,y-32,sub,9.5,0,0,.35);return y-52},
    ref=gnm(v)+' · dificultat '+v.lv+' · complexitat '+v.cx+' · ref. '+v.seed,put=()=>pages.push(o),
    para=(y,s,z=10,mw=CW,x=M,gr=0)=>{wrap(s,z,mw).forEach(l=>{T(x,y,l,z,0,0,gr);y-=z*1.36});return y},
    rul=(x,y,n,u,t)=>{for(let i=0;i<n;i++)o+=(i%2?'1':'0')+' g 0 G .5 w '+f(x+i*u)+' '+f(y)+' '+f(u)+' 3.6 re B\n';T(x,y+7,'0',7.5);T(x+n*u,y+7,t,7.5,0,1)},
    cross2=(p,t)=>{o+='.9 w 0 G '+[[1,1],[1,-1]].map(([a,b])=>f(p[0]-3*a)+' '+f(p[1]-3*b)+' m '+f(p[0]+3*a)+' '+f(p[1]+3*b)+' l S').join(' ')+'\n';if(t)T(p[0]+6,p[1]-9,t,10,1)};
  const trD=(cx,cy,r)=>{const S=sc();trn(S,T0,[0,0],1.5,{an:1,d5:1});scn(S,p=>[cx+p[0]*r,cy+p[1]*r],.55,8)};
  /* 1 · enunciat */
  let y=head('Exercici d’axonometria',ref)-4;T(M,y,'Nom:',10);o+='.5 G .6 w '+f(M+42)+' '+f(y-2)+' m '+f(M+300)+' '+f(y-2)+' l S\n';T(M+320,y,'Data:',10);o+='.5 G '+f(M+352)+' '+f(y-2)+' m '+f(Wp-M)+' '+f(y-2)+' l S\n';y-=26;
  T(M,y,'Dades',11.5,1);y-=16;Q[0].forEach(s=>{T(M+2,y,'•',10,0,0,.25);y=para(y,s,10,CW-14,M+14)-3});y-=6;T(M,y,'Es demana',11.5,1);y-=16;y=para(y,Q[1],10)-12;
  const y1=y;{const B=g.B,S=sc(),vk=vsK(g);vws(S,B,T0,{v:vk,fill:0});vAx(S,B);mrk(S,B,T0,vk);const x0=T0.sd==='D'&&!B.v2?-VG-B.b:0,x1=B.a+(T0.sd==='E'&&!B.v2?VG+B.b:.9),W=(x1-x0)*CMT,H=(B.b+VG+B.h)*CMT,ox=M+(CW-W)/2-x0*CMT-30,oy=y1-34-H;scn(S,p=>[ox+p[0]*CMT,oy+p[1]*CMT],.5,8.5);
    trD(Wp-M-78,M+92,30);rul(M,M+12,5,CMT,'5 cm');T(M+5*CMT+26,M+11,'Vistes a escala 1:1',9,1)}
  put();
  /* 2 · full de resposta, amb el punt P al lloc on cap el dibuix a escala doble */
  const axB=(()=>{const q=AXM(T0,g.B,2);return{q,b:bb2(crn(g.B).map(q))}})();
  const pos=(yt,yb)=>{const W=(axB.b[1]-axB.b[0])*CMT,H=(axB.b[3]-axB.b[2])*CMT,k=Math.min(1,CW/W,(yt-yb)/H);return{k,P:p=>[Wp/2+(p[0]-(axB.b[0]+axB.b[1])/2)*CMT*k,(yt+yb)/2+(p[1]-(axB.b[2]+axB.b[3])/2)*CMT*k]}};
  y=head('Full de resposta',ref);{const w=pos(y,M+60),p0=g.B.p0;cross2(w.P(axB.q(p0)),'P');trD(M+58,M+66,22);rul(Wp-M-5*CMT-20,M+4,5,CMT,'5 cm');T(Wp-M-5*CMT-28,M+3,'Escala doble (2:1)',9,1,2)}put();
  /* 3 · solució */
  y=head('Solució',ref);{const S=sc(),w=pos(y,M+60),q=axB.q;axBox(S,g.B,T0,q,A(C.gr,.45),1);axSol(S,g.B,T0,q,{w:2.6});pt(S,q(g.B.p0),C.acc,'P',4);scn(S,w.P,.55,9)
    trD(M+58,M+66,22);const u=CMT*w.k;rul(Wp-M-5*u-20,M+4,5,u,'5 cm');T(Wp-M-5*u-28,M+3,w.k>.999?'Escala doble (2:1)':'Solució reduïda al '+Math.round(w.k*100)+' %',9,1,2)}put();
  /* 4 · passos */
  y=head('Passos de la resolució',ref)+6;{const Tx=genStp(v,g),n=Tx.length,per=n>8?6:n,nr=Math.ceil(per/2),gw=(CW-18)/2,rh=(y-M-6)/nr,B=g.B;Tx.forEach((s,i)=>{if(i&&i%per===0){put();head('Passos de la resolució',ref)}s=cl(s);const x=M+(i%2)*(gw+18),yt=y-Math.floor(i%per/2)*rh;T(x,yt-10,(i+1)+'. '+s.slice(0,s.indexOf(':')),10.5,1);const ye=para(yt-23,s.slice(s.indexOf(':')+2).replace(/^./,c=>c.toUpperCase()),8,gw,x,.15)-2;
      const S=sc();let fb;stg(S,B,T0,stC(B,i+1),1,'z',AXM(T0,B,1),{E:2,G:1});fb=bb2(crn(B).map(AXM(T0,B,1)).concat(gcQ(stC(B,i+1)).g!=null?(()=>{const m=gcM(B,T0,gcQ(stC(B,i+1)).g);return m.R4.map(m.Z(AXM(T0,B,1)))})():[]));fb=[fb[0]-.9,fb[1]+.9,fb[2]-.8,fb[3]+(i<2?1.5:.8)]
      const yb=yt-rh+10,k=Math.min(gw/(fb[1]-fb[0]),(ye-yb)/(fb[3]-fb[2]));scn(S,p=>[x+gw/2+(p[0]-(fb[0]+fb[1])/2)*k,(ye+yb)/2+(p[1]-(fb[2]+fb[3])/2)*k],.38,6.5,4)})}put();
  return pdfDoc(pages,{Im1:lg})}
async function savePDF(v){let u;try{u=enunPDF(v)}catch(e){toast('No s’ha pogut generar el PDF');return}const fn='axonometria_'+'figura_d'+v.lv+'_c'+v.cx+'_'+v.seed+'.pdf';
  if(DLS){try{await DLS.save({filename:fn,data:u});toast('Enunciat i solució desats en PDF')}catch(e){toast(e&&e.code==='declined'?'Descàrrega cancel·lada':e&&e.code==='rate_limited'?'Espera un moment i torna-ho a provar':'Aquesta vista no permet desar fitxers')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Enunciat i solució exportats en PDF')}


/* ---------- full de la solució: el dibuix de l'últim pas (a escala si cal), els resultats i els passos ---------- */
const GENL=()=>LS.find(l=>l.ex&&l.btn);
function solIMG(vs,wp,hp,scaled){const Lz=GENL(),rt=document.documentElement,th=rt.getAttribute('data-theme');rt.setAttribute('data-theme','light');readC();
  try{const S=sc(),bb=Lz.b(vs,S),Q=[...S.U,...S.P,...(S.O||[])].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p),S.T.map(o=>o.p)).filter(p=>p&&isFinite(p[0])&&isFinite(p[1])),b0=[Math.min(bb[0],...Q.map(p=>p[0])),Math.max(bb[1],...Q.map(p=>p[0])),Math.min(bb[2],...Q.map(p=>p[1])),Math.max(bb[3],...Q.map(p=>p[1]))],m=.03*Math.max(b0[1]-b0[0],b0[3]-b0[2]),b=[b0[0]-m,b0[1]+m,b0[2]-m,b0[3]+m],dens=DENS(vs,[20,25,50,75,100,125,150,200,250,300,400,500,600,750,1000]),ptm=d=>1000/d*72/25.4;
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
  const cl=s=>String(window.GDT?GDT(s):s).replace(/<[^>]+>/g,'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/ₛ/g,'s').replace(/‴/g,'\'\'\'').replace(/″/g,'\'\'').replace(/′/g,'\'').replace(/ ?⟂ ?/g,' perpendicular a ').replace(/≡/g,'='),
    T=(x,y,s,z=10,bo=0,al=0,g=0)=>{s=cl(s);const w=tw(s,z),F='/F'+(bo?2:1)+' '+z+' Tf ';o+=g+' g BT '+F+f(x-(al===1?w/2:al===2?w:0))+' '+f(y)+' Td '+s.split('α').map(p=>'('+pdfTx(p)+') Tj ').join('/F3 '+z+' Tf (a) Tj '+F)+'ET\n'},
    wrap=(s,z,mw)=>{const L=[];let c='';cl(s).split(' ').forEach(w=>{const t=c?c+' '+w:w;if(tw(t,z)>mw&&c){L.push(c);c=w}else c=t});if(c)L.push(c);return L};
  let y=H-M;const lg=logoJPG();if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-M-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}
  T(W-M,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);
  T(W-M,M-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);
  T(M,y-12,head,20,1);y-=32;T(M,y,sub,9.5,0,0,.35);y-=26;
  const R=(Lz.o?Lz.o(vs):[]).map(([k,x])=>cl(k)+': '+cl(x));
  if(R.length){T(M,y,'Resultats',11.5,1);y-=16;const cw=CW/2;R.forEach((s,i)=>{T(M+(i%2)*cw+2,y,'•',10,0,0,.25);T(M+(i%2)*cw+14,y,s,9.5);if(i%2||i===R.length-1)y-=14});y-=8}
  const sx=typeof Lz.steps==='function'?Lz.steps(vs):Lz.steps,PS=[];
  if(sx)stc.o.forEach(([k,l],i)=>{if(!i||!sx[k])return;PS.push(wrap(cl(l).replace(/^\d+\. /,'')+'. '+cl(sx[k]),8.5,CW-16))});
  const nl=PS.reduce((a,L)=>a+L.length,0),hs=nl*10.8+PS.length*2+18;
  let o2=null;const mnH=gid(v)==='tri'&&trGi(genC(v))?480:300;if(PS.length&&y-hs-(M+34)<mnH){const kp=o,yk=y;o='';y=H-M;if(lg){const lw=112,lh=lw*lg.h/lg.w;o+='q '+f(lw)+' 0 0 '+f(lh)+' '+f(W-M-lw)+' '+f(y-14)+' cm /Im1 Do Q\n'}T(W-M,y-(lg?28:-6),'Representació lineal · ETSA',8,0,2,.45);T(M,y-12,'Passos de la resolució',20,1);T(M,y-32,sub,9.5,0,0,.35);y-=62;PS.forEach(L=>{L.forEach((l,j)=>{T(M+(j?10:0),y,l,8.5,0,0,j?.15:0);y-=12});y-=6});T(W-M,M-20,'Eina creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat · Universitat Rovira i Virgili',7.5,0,2,.5);o2=o;o=kp;y=yk}
  if(PS.length&&y-hs-(M+34)>=mnH){T(M,y,'Passos de la resolució',11.5,1);y-=15;PS.forEach(L=>{L.forEach((l,j)=>{T(M+(j?10:0),y,l,8.5,0,0,j?.15:0);y-=10.8});y-=2});y-=6}
  const av=y-(M+40),img=solIMG(vs,CW,av,scaled),x0=M+(CW-img.W)/2,y0=y-img.H;
  o+='q '+f(img.W)+' 0 0 '+f(img.H)+' '+f(x0)+' '+f(y0)+' cm /Im2 Do Q\n';
  if(img.den){const u=[20,10,5,2,1].find(u=>u*img.s<=180)||1,s=u/5*img.s,sb=[M,M+8];for(let i=0;i<5;i++){o+=(i%2?'1':'0')+' g 0 G .6 w [] 0 d '+f(sb[0]+i*s)+' '+f(sb[1])+' '+f(s)+' 4 re B\n'}
    T(sb[0],sb[1]+8,'0',8);T(sb[0]+5*s,sb[1]+8,u+' '+uni(v),8,0,1);T(sb[0]+5*s+24,sb[1],escT(v,img.den),9,1)}
  return{o,img,o2}}

function logoJPG(){const im=document.getElementById('urv');if(!im||!im.complete||!im.naturalWidth)return null;try{const w=im.naturalWidth,h=im.naturalHeight,a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#262626';g.fillRect(0,0,w,h);
  const b=document.createElement('canvas');b.width=w;b.height=h;const q=b.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,w,h);q.drawImage(a,0,0);return{w,h,d:atob(b.toDataURL('image/jpeg',.9).split(',')[1])}}catch(e){return null}}
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 14px Inter,sans-serif;z-index:50;transition:opacity .3s';document.body.appendChild(t)}t.textContent=m;t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,2800)}

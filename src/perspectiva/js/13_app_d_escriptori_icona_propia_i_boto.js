/* ---------- app d'escriptori: icona pròpia i botó per instal·lar-la ---------- */
/*GDICON*/const appIcon=()=>new Promise(r=>{const i=new Image();i.onload=()=>{const k=document.createElement('canvas');k.width=k.height=256;k.getContext('2d').drawImage(i,0,0,256,256);r(k.toDataURL('image/png'))};i.onerror=()=>r(null);i.src=document.querySelector('.brand .appico').src});/*/GDICON*/
(async()=>{let d=null;try{d=window.claude&&window.claude.use?await window.claude.use('desktop'):null}catch(e){}
  if(!d)return;
  if(d.window&&d.app){appIcon().then(u=>u&&d.app.dock.setIcon(u)).catch(()=>{});d.window.setOptions({width:1320,height:900,minWidth:400,minHeight:600}).catch(()=>{});return}
  const b=$('#inst');if(!b||!d.install)return;
  const offer=s=>{if(s==='available'){b.textContent='Instal·la com a app';b.hidden=false;b.onclick=()=>d.install.request().then(r=>{if(r==='installed')d.install.state().then(offer,()=>{})},()=>{})}
    else if(s==='installed'&&d.install.open){b.textContent='Obre l’app';b.hidden=false;b.onclick=()=>d.install.open().catch(()=>{})}else b.hidden=true};
  try{offer(await d.install.state())}catch(e){}})();
}

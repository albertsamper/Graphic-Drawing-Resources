
/* app d'escriptori: la mateixa icona de l'aplicació conjunta i botó per instal·lar-la */
{const T=k=>(document.documentElement.lang==='es'?{i:'Instalar como app',o:'Abrir la app'}:{i:'Instal·la com a app',o:'Obre l’app'})[k];
const appIcon=()=>new Promise(r=>{const i=new Image();i.onload=()=>{const k=document.createElement('canvas');k.width=k.height=256;k.getContext('2d').drawImage(i,0,0,256,256);r(k.toDataURL('image/png'))};i.onerror=()=>r(null);i.src=document.querySelector('link[rel=icon]').href});
(async()=>{let d=null;try{d=window.claude&&window.claude.use?await window.claude.use('desktop'):null}catch(e){}
 if(!d)return;
 if(d.window&&d.app){appIcon().then(u=>u&&d.app.dock.setIcon(u)).catch(()=>{});d.window.setOptions({width:1320,height:900,minWidth:400,minHeight:600}).catch(()=>{});return}
 const b=document.getElementById('inst');if(!b||!d.install)return;
 const offer=s=>{if(s==='available'){b.textContent=T('i');b.hidden=false;b.onclick=()=>d.install.request().then(r=>{if(r==='installed')d.install.state().then(s=>{st=s;offer(s)},()=>{})},()=>{})}
  else if(s==='installed'&&d.install.open){b.textContent=T('o');b.hidden=false;b.onclick=()=>d.install.open().catch(()=>{})}else b.hidden=true};
 let st=null;const o2=s=>{st=s;offer(s)};document.addEventListener('gdlang',()=>{if(st)offer(st)});
 try{o2(await d.install.state())}catch(e){}})()}

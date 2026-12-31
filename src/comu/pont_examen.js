/* fulls d'examen: la portada obre l'eina en un marc ocult i li demana, per missatge, les pàgines d'enunciat i de solució d'un exercici */
(function(){if(parent===window)return;const base=pdfDoc,AX=typeof enunP==='function';let cap=null;
pdfDoc=function(p,X){if(cap){cap.p=Array.isArray(p)?p:[p];cap.X=X||{};return null}return base.apply(null,arguments)};
const say=m=>parent.postMessage(m,'*'),im=document.getElementById('urv');say({gdx:'hi'});
const rdy=Promise.all([im&&!im.complete?new Promise(r=>{im.onload=im.onerror=r}):0,new Promise(r=>{if(document.readyState==='complete')r();else addEventListener('load',r)}).then(()=>Promise.race([document.fonts?document.fonts.ready:0,new Promise(r=>setTimeout(r,2500))]))]);
rdy.then(()=>say({gdx:'ready'}));
addEventListener('message',async e=>{const d=e.data;if(e.source!==parent||!d||d.gdx!=='gen')return;await rdy;const c={};
 try{const v=Object.assign({},VAL.gen||VAL.generador,d.v);v.st=0;cap=c;try{enunPDF(v)}finally{cap=null}
  const k=AX?2:1;say({gdx:'out',id:d.id,e:c.p.slice(0,k),s:c.p.slice(k),X:c.X})}
 catch(x){say({gdx:'err',id:d.id,m:String(x&&x.message||x)})}})})();

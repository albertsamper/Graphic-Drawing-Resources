/* ---------- exportació de l'enunciat en PDF (A4 vectorial) ---------- */
let DLS=null;try{if(window.claude&&window.claude.use)window.claude.use('downloads').then(d=>{DLS=d}).catch(()=>{})}catch(e){}
const PDM={8217:146,8216:145,8220:147,8221:148,8211:150,8212:151,8226:149,8230:133,8364:128};
const pdfTx=s=>{let o='';for(const ch of s.replace(/ŀ/g,'l·').replace(/Ŀ/g,'L·')){const c=ch.codePointAt(0),b=PDM[c]||(c<256?c:63);o+=(b===40||b===41||b===92?'\\':'')+String.fromCharCode(b)}return o};
const tw=(s,z)=>[...s].reduce((a,c)=>a+(/[il.,:;'’·|!Ij]/.test(c)?.24:/[ ]/.test(c)?.28:/[frt()\-]/.test(c)?.33:/[mwMW]/.test(c)?.83:/[A-Z]/.test(c)?.68:/[0-9°%+]/.test(c)?.56:.53),0)*z;
function pdfDoc(pages,X){pages=Array.isArray(pages)?pages:[pages];if(X&&X.d)X={Im1:X};X=X||{};const O=[],ad=s=>{O.push(s);return O.length};ad('');ad('');
  const F=[ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'),ad('<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>')],inf=ad('<< /Title ('+pdfTx('Enunciat i solució de perspectiva cònica')+') /Producer (Perspectiva GD I) >>');
  const xo=Object.keys(X).filter(k=>X[k]).map(k=>{const m=X[k];return'/'+k+' '+ad('<< /Type /XObject /Subtype /Image /Width '+m.w+' /Height '+m.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+m.d.length+' >>\nstream\n'+m.d+'\nendstream')+' 0 R'});
  const res='<< /Font << /F1 '+F[0]+' 0 R /F2 '+F[1]+' 0 R /F3 '+F[2]+' 0 R >>'+(xo.length?' /XObject << '+xo.join(' ')+' >>':'')+' >>',
    kids=pages.map(o=>{const c=ad('<< /Length '+o.length+' >>\nstream\n'+o+'\nendstream');return ad('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources '+res+' /Contents '+c+' 0 R >>')});
  O[0]='<< /Type /Catalog /Pages 2 0 R >>';O[1]='<< /Type /Pages /Kids ['+kids.map(k=>k+' 0 R').join(' ')+'] /Count '+kids.length+' >>';
  let s='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';const off=[];O.forEach((o,i)=>{off.push(s.length);s+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
  const x=s.length;s+='xref\n0 '+(O.length+1)+'\n0000000000 65535 f \n'+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(O.length+1)+' /Root 1 0 R /Info '+inf+' 0 R >>\nstartxref\n'+x+'\n%%EOF\n';
  const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u}

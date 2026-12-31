/* ---------- axonometria: ternes, projecció i peces ----------
   Món: x a la dreta, y cap al fons (la projecció vertical es mira des de davant, y petita), z amunt. La peça omple la capsa [0,a]×[0,b]×[0,h].
   Eixos de la terna, com a les PAU: O a la cantonada del fons a la dreta, X cap a l'esquerra, Y cap endavant i Z amunt:
   X = a − x, Y = b − y, Z = z. */
const dir2=a=>[Math.cos(a*R),Math.sin(a*R)];
const D5A=Math.asin(1/8)/R,D5B=Math.atan(Math.sqrt(7)/3)/R;/* DIN 5: 7° 10′ i 41° 25′ */
/* coeficients d'una axonometria ortogonal a partir dels angles que X i Y formen amb l'horitzontal */
const kOrt=(al,be)=>{const c=t=>1/Math.tan(t*R),xy=180-al-be,xz=90+al,yz=90+be;return[1-c(xy)*c(xz),1-c(xy)*c(yz),1-c(xz)*c(yz)].map(t=>Math.sqrt(Math.max(0,t)))};
const kTx=k=>Math.abs(k-1)<1e-6?'1':Math.abs(k-.5)<1e-6?'1/2':Math.abs(k-2/3)<1e-3?'2/3':Math.abs(k-.75)<1e-6?'3/4':fmt(k,2);
/* o: ortogonal; gx, gy: angles de X i Y mesurats des de l'horitzontal cap avall (X per l'esquerra, Y per la dreta; si gy > 90, Y va cap a l'esquerra) */
function mkT(o){const gx=o.gx,gy=o.gy,k=o.k,ex=mul2(dir2(180+gx),k[0]),ey=mul2(dir2(-gy),k[1]),ez=[0,k[2]],U0=[-ex[0],-ey[0],ez[0]],V0=[-ex[1],-ey[1],ez[1]];let d=nrm(cross(U0,V0));if(d[2]<0&&!o.inf)d=mul(d,-1);
  return{...o,ex,ey,ez,d,sd:d[0]>1e-6?'D':'E',ky:o.id+[gx,gy,...k].map(t=>t.toFixed(3)).join()}}
const TER={
  iso:()=>mkT({id:'iso',nm:'Isomètrica',nl:'ortogonal isomètrica sense reducció',o:1,gx:30,gy:30,k:[1,1,1]}),
  din:()=>mkT({id:'din',nm:'Dimètrica DIN 5',nl:'ortogonal dimètrica normalitzada DIN 5',o:1,gx:D5A,gy:D5B,k:[1,.5,1]}),
  din2:()=>mkT({id:'din2',nm:'Dimètrica DIN 5',nl:'ortogonal dimètrica normalitzada DIN 5',o:1,gx:D5B,gy:D5A,k:[.5,1,1]}),
  tri:(al=18,be=38)=>mkT({id:'tri',nm:'Trimètrica',nl:'ortogonal trimètrica',o:1,gx:al,gy:be,k:kOrt(al,be)}),
  cav:(an=45,k=.5,sd='E')=>mkT({id:'cav',nm:'Cavallera',nl:'obliqua cavallera o frontal amb reducció a l’eix Y',o:0,gx:0,gy:sd==='D'?180-an:an,k:[1,k,1],an}),
  mil:(an=45)=>mkT({id:'mil',nm:'Militar',nl:'obliqua militar sense reducció',o:0,gx:an,gy:90-an,k:[1,1,1],an})};
const TSG=[['iso','Isomètrica'],['din','DIN 5'],['cav','Cavallera'],['mil','Militar']];
const tOf=v=>v.T||TER[v.t]();

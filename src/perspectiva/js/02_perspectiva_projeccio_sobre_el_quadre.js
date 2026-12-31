/* ---------- perspectiva: projecció sobre el quadre ----------
   Món: x a la dreta, y cap al fons (darrere del quadre), z amunt. El quadre és el pla y = 0.
   El punt de vista és V = (vx, −d, h). Un punt es dibuixa al quadre amb coordenades (X, Z): la LT és Z = 0 i la LH és Z = h. */
const V3=c=>[c.vx,-c.d,c.h];
const PJ=(c,p)=>{const t=c.d/(p[1]+c.d);return[c.vx+(p[0]-c.vx)*t,c.h+(p[2]-c.h)*t]};
const VP=(c,u)=>Math.abs(u[1])<1e-9?null:[c.vx+u[0]*c.d/u[1],c.h+u[2]*c.d/u[1]];
const fy=n=>[n[0],-n[1],n[2]];
const FT=n=>tone(fy(n));
const RFc=n=>mix(C.f3,C.f2,Math.max(0,Math.min(1,.15+.85*dot(nrm(fy(n)),LF))));


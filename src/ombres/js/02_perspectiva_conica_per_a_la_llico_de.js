/* ---------- perspectiva cònica (per a la lliçó de fonaments) ---------- */
const V3=c=>[c.vx,-c.d,c.h];
const PJ=(c,p)=>{const t=c.d/(p[1]+c.d);return[c.vx+(p[0]-c.vx)*t,c.h+(p[2]-c.h)*t]};
const VP=(c,u)=>Math.abs(u[1])<1e-9?null:[c.vx+u[0]*c.d/u[1],c.h+u[2]*c.d/u[1]];


/* ---------- textos ---------- */
const T_PUNT=['Els punts A i B a l’espai i els dos plans de projecció: l’horitzontal (PH) i el vertical (PV). Cada punt es projecta perpendicularment sobre tots dos. La projecció horitzontal (planta) s’anomena amb la mateixa lletra, A, i la vertical (alçat), amb una prima, A′. Cada nova projecció n’afegeix una altra: A″, A‴.',
  'En girar el PV fins al PH, les dues vistes queden al mateix full: la projecció horitzontal a sota i la projecció vertical a sobre. Les dues projeccions d’un punt són sempre sobre la mateixa línia de referència, perpendicular a la direcció de les vistes.',
  'Sistema directe: no dibuixem la LT, perquè els plans de projecció es poden traslladar sense que el dibuix canviï. Només compten els increments: el d’altura entre A i B es mesura a la projecció vertical, des d’un pla horitzontal de referència (traç i punt), i el de distància (o d’allunyament), a la projecció horitzontal, des d’un pla frontal de referència.'];
const T_RECTA=['La recta r passa per A i per B. Segons la posició que té respecte dels plans de projecció, s’anomena horitzontal, frontal, vertical, de punta, de perfil o obliqua.',
  'Projeccions: r₁ uneix A₁ i B₁, i r₂ uneix A₂ i B₂. Una recta paral·lela a un pla de projecció s’hi projecta en veritable magnitud (VM); si hi és perpendicular, s’hi veu com un punt.',
  'Veritable magnitud i angles: la recta horitzontal es veu en VM a la projecció horitzontal, amb l’angle real que forma amb el PV; la frontal, a la projecció vertical, amb l’angle real que forma amb el PH. La vertical es veu en VM a la projecció vertical, i la de punta, a la projecció horitzontal. La de perfil i l’obliqua no es veuen en VM ni a la projecció horitzontal ni a la vertical: cal un canvi de pla (el perfil, o una vista perpendicular a la recta).'];
const T_PLA=['El pla queda definit per tres punts (un triangle), per dues rectes paral·leles o per dues rectes secants. En el sistema directe sempre es defineix així, sense traces. De moment, al full només hi ha els punts donats.',
  'Projeccions: projecta cada punt perpendicularment sobre el PH i el PV, i uneix les projeccions per dibuixar el pla a la projecció horitzontal i a la vertical. Si el pla és perpendicular a un pla de projecció (pla projectant), en aquella vista es veu com una recta.',
  'Rectes horitzontal i frontal del pla: tots els punts de l’horitzontal h tenen la mateixa cota; per això h₂ és paral·lela a la direcció de les vistes. Dibuixa h₂, busca on interseca els costats o les rectes del pla i baixa aquests punts a la projecció horitzontal per obtenir h₁. La frontal f es troba igual, però començant per f₁ a la projecció horitzontal.',
  'Característiques: el pla horitzontal es veu en VM a la projecció horitzontal, i el frontal, a la projecció vertical. El vertical es veu com una recta a la projecció horitzontal, i el de cantell, com una recta a la projecció vertical. El de perfil es veu com una recta en totes dues vistes i en VM al perfil. L’oblic no es veu en VM enlloc: per deixar-lo de cantell cal un canvi de pla en la direcció de la seva recta horitzontal. Les altures Ha, Hb i Hc són les mateixes a la projecció vertical i a la nova projecció vertical.'];
const T_PERP={rp:['El pla ve definit pel triangle ABC, i el punt P és fora del pla. Cal traçar per P la recta n perpendicular al pla.',
  'Rectes del pla: dibuixa una recta horitzontal h (h₂ paral·lela a la direcció de les vistes) i una recta frontal f (f₁ paral·lela a la direcció de les vistes).',
  'Perpendicular al pla: una recta perpendicular a un pla ho és a totes les rectes d’aquest pla, i l’angle recte es conserva a la vista on l’altra recta és en VM. Per això n₁ és perpendicular a h₁, i n₂, a f₂.',
  'Peu de la perpendicular: fes passar per n un pla vertical (projectant). A la projecció horitzontal coincideix amb n₁ i interseca els costats del triangle en 1 i 2. A la projecció vertical, la recta 1-2 interseca n₂ en I₂; amb la referència s’obté I₁. El tram de n que passa per darrere del pla queda ocult.'],
 dpp:['El pla ABC i el punt P. La distància d’un punt a un pla es mesura sobre la perpendicular al pla.',
  'Recta horitzontal del pla: pel vèrtex de cota intermèdia traça h₂, paral·lela a la direcció de les vistes. Baixa a la projecció horitzontal el punt on interseca el costat oposat per obtenir h₁.',
  'Canvi de pla: dibuixa una nova projecció vertical en la direcció de h, amb les referències paral·leles a h₁. La recta h es veu com un punt i tot el pla queda de cantell, com una recta. Porta les cotes de la projecció vertical a la vista 3, mesurades totes des del mateix pla horitzontal de referència.',
  'Distància en VM: a la vista 3 el pla es veu de cantell, i la perpendicular des de P₃, en veritable magnitud. Porta el peu I₃ a la projecció horitzontal amb la referència (P₁I₁ surt perpendicular a h₁) i a la projecció vertical amb la seva cota.'],
 dpr:['La recta r, definida per A i B, i el punt P. La distància mínima es mesura sobre la perpendicular a r traçada des de P.',
  'Primer canvi de pla: dibuixa una nova projecció vertical perpendicular a r, amb les línies de referència perpendiculars a r₁. La recta s’hi veu en veritable magnitud, r₃. Pren les cotes de la projecció vertical.',
  'Segon canvi de pla: dibuixa una nova projecció horitzontal en la direcció de r, amb les referències paral·leles a r₃. La recta es veu com un punt, r₄, i la distància de P₄ a r₄ és en veritable magnitud. Pren les distàncies de la projecció horitzontal.',
  'Peu de la perpendicular: com que r₃ és en VM, l’angle recte entre PI i r es conserva a la vista 3. Traça des de P₃ la perpendicular a r₃ per trobar el peu I₃, i porta’l a r₁ i a r₂ amb les referències: ja tens les projeccions del segment PI.'],
 dll:['Dos plans paral·lels, ABC i DEF. Les seves rectes horitzontals són paral·leles, i les frontals, també.',
  'Rectes horitzontals dels dos plans: com que els plans són paral·lels, h i k també ho són.',
  'Canvi de pla en la direcció de les horitzontals (referències paral·leles a h₁): tots dos plans queden de cantell i es veuen com dues rectes paral·leles.',
  'Distància entre els plans: és la separació entre les dues rectes de la vista 3, mesurada perpendicularment, i es veu en veritable magnitud.']};
const T_FORM={q:['La base: un polígon regular de centre O en un pla oblic. En coneixem la projecció horitzontal i la vertical dels vèrtexs. Cal construir la piràmide recta amb l’altura indicada.',
  'Perpendicular al pla per O: dibuixa una horitzontal h i una frontal f del pla que passin per O. Com que l’altura n és perpendicular al pla, n₁ ⟂ h₁ i n₂ ⟂ f₂ (l’angle recte es veu allà on l’altra recta és en VM).',
  'Altura en VM: fes un canvi de pla en la direcció de h. A la vista 3 la base queda de cantell i n₃, que hi és perpendicular, es veu en veritable magnitud. Mesura l’altura sobre n₃ des d’O₃ per obtenir el vèrtex V₃, i porta’l a la projecció horitzontal per la referència i a la projecció vertical amb la seva cota.',
  'Sòlid: uneix el vèrtex V amb tots els vèrtexs de la base, a la projecció horitzontal i a la vertical.',
  'Visibilitat: a cada vista, dibuixa discontínues les arestes que queden ocultes per les cares més properes a l’observador. El contorn sempre és vist.'],
 p:['La base: un polígon regular de centre O en un pla oblic. En coneixem la projecció horitzontal i la vertical dels vèrtexs. Cal construir el prisma recte amb l’altura indicada.',
  'Perpendicular al pla: les arestes laterals d’un prisma recte són perpendiculars a la base. A la projecció horitzontal es dibuixen perpendiculars a l’horitzontal h₁; a la projecció vertical, a la frontal f₂.',
  'Altura en VM: a la vista 3 la base es veu de cantell, i les arestes laterals, perpendiculars a la base i en veritable magnitud. Mesura-hi l’altura i traça la base superior, que és una recta paral·lela. Després porta cada vèrtex de dalt a la projecció horitzontal per la seva referència i a la projecció vertical amb la seva cota.',
  'Sòlid: uneix entre ells els vèrtexs de la base superior, i cadascun amb el que li correspon a la base inferior.',
  'Visibilitat: a cada vista, dibuixa discontínues les arestes que queden ocultes per les cares més properes a l’observador.']};
const T_PECA={d:['La peça és dins d’un cub imaginari. L’observador la mira perpendicularment a cada cara del cub, i la vista es projecta sobre la cara que queda al darrere.',
  'Projeccions horitzontal i vertical: la projecció horitzontal es projecta sobre la cara inferior, i la projecció vertical, sobre la cara del fons. Cada punt de la peça té la mateixa x en totes dues vistes.',
  'Perfils: a les cares laterals es projecten les vistes des de l’esquerra i des de la dreta. Els punts hi tenen la mateixa cota que a la projecció vertical.',
  'Desplegament: el cub s’obre girant les cares al voltant de les arestes fins que totes queden al pla de la projecció vertical. Mou el control «Obertura del cub» o prem Reprodueix. Al full apareixen les sis vistes ordenades: la vista des de l’esquerra queda a la dreta, i la vista des de dalt, a sota.',
  'Resultat i visibilitat: a cada vista, dibuixa discontínues les arestes que queden ocultes per una part de la peça més propera a l’observador. Una mateixa aresta pot ser vista a la projecció horitzontal i oculta a la projecció vertical.'],
 o:['La peça a l’espai. Cal dibuixar-ne una nova projecció vertical des d’una direcció qualsevol: tria-la amb el control «Direcció de la visual».',
  'Dades: la projecció horitzontal i la vertical de la peça. Cap de les dues mostra les cares obliqües en veritable magnitud.',
  'Direcció de la visual: marca-la a la projecció horitzontal amb una fletxa. De cada punt de la projecció horitzontal surt una línia de referència paral·lela a aquesta direcció; el nou pla de projecció hi és perpendicular.',
  'Trasllat d’altures: mesura l’altura de cada punt a la projecció vertical, des del pla horitzontal de referència, i porta-la a la nova projecció vertical sobre la seva línia de referència. L’altura H1 és la mateixa en totes dues vistes.',
  'Resultat i visibilitat: les arestes més allunyades de l’observador, segons la fletxa, queden ocultes i van discontínues.'],
 n:['La peça a l’espai. La dimètrica DIN 5 és una perspectiva normalitzada que mostra sobretot la cara frontal i redueix a la meitat les fondàries.',
  'Eixos DIN 5: l’eix z és vertical, l’eix x forma 7° amb l’horitzontal i l’eix y, el de les fondàries, 42°. Sobre x i z les mides es porten senceres (1 : 1); sobre y, a la meitat (1 : 2).',
  'Base: dibuixa la projecció horitzontal de la peça sobre els eixos x i y, amb les mides en y reduïdes a la meitat.',
  'Alçades: des de cada punt de la base, aixeca les alçades senceres, paral·leles a l’eix z.',
  'Resultat i visibilitat: dibuixa discontínues les arestes ocultes, o treu-les del dibuix final.'],
 c:['La peça a l’espai. La perspectiva cavallera es dibuixa sobre un pla frontal.',
  'Eixos: x i z, horitzontal i vertical, van en veritable magnitud. L’eix y, el de les fondàries, es dibuixa a 45°, i les seves mides es multipliquen pel coeficient de reducció.',
  'Base: porta la projecció horitzontal de la peça a l’eix y. Des de la seva x, cada punt es desplaça a 45° la seva fondària reduïda.',
  'Alçades: des de cada punt de la base, aixeca les alçades en veritable magnitud. Les cares frontals també es veuen en veritable magnitud.',
  'Resultat i visibilitat: dibuixa discontínues les arestes ocultes, o treu-les del dibuix final.'],
 m:['La peça a l’espai. La perspectiva militar es dibuixa sobre un pla horitzontal.',
  'Eixos: la projecció horitzontal es dibuixa girada, en veritable magnitud. L’eix z és vertical, i les alçades també van en veritable magnitud.',
  'Base: dibuixa la projecció horitzontal girada, sense deformar-la: els angles i les mides són els reals.',
  'Alçades: des de cada punt de la projecció horitzontal, aixeca les alçades en vertical.',
  'Resultat i visibilitat: com que mirem la peça des de dalt, totes les cares superiors es veuen en veritable magnitud.'],
 i:['La peça a l’espai. La isomètrica és una projecció ortogonal sobre un pla igualment inclinat respecte dels tres eixos.',
  'Eixos: els tres eixos formen angles de 120° entre ells i les mides es redueixen igual sobre tots tres, amb un coeficient de 0,82 (a la pràctica se sol dibuixar amb coeficient 1).',
  'Base: dibuixa la projecció horitzontal de la peça sobre els eixos x i y.',
  'Alçades: des de cada punt de la base, aixeca les alçades seguint la direcció de l’eix z.',
  'Resultat i visibilitat: dibuixa discontínues les arestes ocultes, o treu-les del dibuix final.']};const T_CANVI={v:['El segment AB no és paral·lel ni al PH ni al PV: cap de les dues projeccions el mostra en veritable magnitud.',
  'Nova projecció vertical: mira el segment perpendicularment, des d’una direcció horitzontal. Les referències que surten de la projecció horitzontal són perpendiculars a A₁B₁. Dibuixa la nova projecció vertical al costat.',
  'Trasllat d’altures: tria un pla horitzontal de referència (traç i punt) pel punt més baix. Mesura a la projecció vertical les altures des d’aquest pla i porta-les a la nova projecció vertical sobre les referències: l’altura Hb de B′ és la mateixa que la de B″ (segments verds iguals).',
  'Veritable magnitud: A₃B₃ és la longitud real del segment, i l’angle que forma amb la recta de referència és l’angle real d’AB amb el PH.'],
 h:['El segment AB no és paral·lel ni al PH ni al PV: cap de les dues projeccions el mostra en veritable magnitud.',
  'Nova projecció horitzontal, des de la vertical: mira el segment perpendicularment, des d’una direcció frontal. Les referències que surten de la projecció vertical són perpendiculars a A₂B₂.',
  'Trasllat de distàncies: com que partim de la projecció vertical, el que es trasllada són els allunyaments. Mesura’ls a la projecció horitzontal des d’un pla frontal de referència i porta’ls a la nova projecció horitzontal: la distància Db és la mateixa en totes dues vistes.',
  'Veritable magnitud: A₃B₃ és la longitud real del segment, i l’angle que forma amb la recta de referència és l’angle real d’AB amb el PV.'],
 p:['El segment AB no és paral·lel ni al PH ni al PV.',
  'Primer canvi de pla: amb les referències perpendiculars a A₁B₁, la nova projecció vertical mostra el segment en veritable magnitud, A₃B₃. Pren les cotes de la projecció vertical.',
  'Segon canvi de pla: dibuixa una vista en la direcció del segment, amb les referències paral·leles a A₃B₃. Mesura les distàncies a la projecció horitzontal, des d’un pla de referència paral·lel a A₁B₁.',
  'Recta de punta: a la vista 4 tot el segment es projecta en un sol punt, A₄ ≡ B₄. En aquesta posició es veuen en VM els angles diedres i les distàncies a la recta.']};
const T_GIR={p:['El punt P i l’eix de gir e. Un eix vertical es veu com un punt a la projecció horitzontal; un eix de punta, com un punt a la projecció vertical.',
  'Eix de gir: el punt gira en un pla perpendicular a l’eix. A la vista on l’eix és un punt, el gir es veu en veritable magnitud: és un arc de centre e.',
  'Gir: a la vista on l’eix és un punt, P descriu un arc. A l’altra vista es mou paral·lelament a la direcció de les vistes, perquè no canvia de cota (eix vertical) o d’allunyament (eix de punta).',
  'Resultat: (P) és el punt girat. Cada projecció es troba a partir de l’altra, amb la línia de referència.'],
 r:['El segment AB és oblic: no es veu en veritable magnitud.',
  'Eix de gir: tria un eix que passi per A. Si és vertical, el segment es pot girar fins que quedi frontal; si és de punta, fins que quedi horitzontal.',
  'Gir: a la vista on l’eix és un punt, B descriu un arc de centre A fins que A(B) queda paral·lel a la direcció de les vistes. A l’altra vista, B es mou paral·lelament a aquesta direcció.',
  'Veritable magnitud: A(B) ha quedat frontal (eix vertical) o horitzontal (eix de punta), i a l’altra vista es veu en veritable magnitud. L’angle que forma amb la direcció de les vistes és l’angle real amb el PH o amb el PV.'],
 c:['El triangle ABC és en un pla de cantell (perpendicular al PV): a la projecció vertical es veu com una recta.',
  'Eix de gir: una recta de punta que passa per A. A la projecció vertical es veu com el punt A₂.',
  'Gir: a la projecció vertical, cada vèrtex descriu un arc de centre A₂ fins que la recta del pla queda paral·lela a la direcció de les vistes. A la projecció horitzontal, els vèrtexs es mouen paral·lelament a aquesta direcció.',
  'Veritable magnitud: el pla ha quedat horitzontal i el triangle es veu en veritable magnitud a la projecció horitzontal, A₁(B)₁(C)₁.'],
 v:['El triangle ABC és en un pla vertical (projectant horitzontal): a la projecció horitzontal es veu com una recta.',
  'Eix de gir: una recta vertical que passa per A. A la projecció horitzontal es veu com el punt A₁.',
  'Gir: a la projecció horitzontal, cada vèrtex descriu un arc de centre A₁ fins que la recta del pla queda paral·lela a la direcció de les vistes. A la projecció vertical, els vèrtexs es mouen paral·lelament a aquesta direcció.',
  'Veritable magnitud: el pla ha quedat frontal i el triangle es veu en veritable magnitud a la projecció vertical, A₂(B)₂(C)₂.']};
const T_ABAT=['El triangle ABC defineix un pla oblic. Ni la projecció horitzontal ni la vertical no el mostren en veritable magnitud.',
  'Recta horitzontal del pla: pel vèrtex de cota intermèdia traça h₂, paral·lela a la direcció de les vistes. Baixa a la projecció horitzontal el punt on interseca el costat oposat per obtenir h₁.',
  'Canvi de pla: dibuixa una nova projecció vertical en la direcció de h (referències paral·leles a h₁). La recta h es veu com un punt i el pla queda de cantell: els tres vèrtexs s’alineen a la vista 3. Pren les cotes de la projecció vertical.',
  'Gir: a la vista 3 el pla de cantell gira al voltant d’un eix e, paral·lel a h, que passa pel seu extrem més baix (aquest vèrtex no es mou). S’atura quan queda paral·lel a la recta de referència, és a dir, horitzontal. Cada vèrtex descriu un arc de centre e₃ i, alhora, a la projecció horitzontal es desplaça perpendicularment a h. Si gira cap enfora, la figura abatuda queda separada de la projecció horitzontal.',
  'Abatiment i veritable magnitud: torna els vèrtexs girats de la vista 3 a la projecció horitzontal per la seva referència. A la projecció horitzontal, cada vèrtex és on aquesta referència interseca la perpendicular a h₁ traçada des de la projecció inicial. El triangle (A)₁(B)₁(C)₁ es veu en veritable magnitud.'];
const T_FIG0=['Dades: el pla ve definit pel triangle ABC. Del polígon regular coneixem la projecció horitzontal i la vertical del centre O i d’un vèrtex 1, o bé d’un costat 1-2. Tots aquests punts són del pla. Cal dibuixar la projecció horitzontal i la vertical del polígon.',
  'Pla de cantell: traça una recta horitzontal h del pla (primer h₂, paral·lela a la direcció de les vistes, i després h₁ a la projecció horitzontal). Amb un canvi de pla en la direcció de h (referències paral·leles a h₁) el pla queda de cantell a la vista 3: A₃, B₃, C₃ i les dades s’hi veuen alineats. Pren les cotes de la projecció vertical.'];
const T_FIG={d:T_FIG0.concat(['Pla en veritable magnitud: fes un segon canvi de pla, amb la nova referència paral·lela a la recta del pla de cantell, per mirar el pla perpendicularment. A la vista 4 el triangle i les dades del polígon es veuen en veritable magnitud. Pren les distàncies de la projecció horitzontal.',
  'Polígon en veritable magnitud: construeix el polígon regular a la vista 4, amb les dades reals. Si tens el centre i un vèrtex, traça la circumferència circumscrita i divideix-la en parts iguals; si tens un costat, la mediatriu i l’apotema et donen el centre.',
  'Projecció horitzontal: torna cada vèrtex a la vista 3 per la seva referència, fins a la recta del pla de cantell, i d’allà baixa’l a la projecció horitzontal. La distància que hi has de portar és la de la vista 4, mesurada des del pla de referència.',
  'Projecció vertical: puja cada vèrtex des de la projecció horitzontal per la seva referència i pren-ne la cota de la vista 3. A la projecció horitzontal i a la vertical no veiem polígons regulars, sinó projeccions del polígon.']),
 g:T_FIG0.concat(['Abatiment: a la vista 3, gira el pla de cantell al voltant d’un eix e, paral·lel a h, que passa pel seu extrem més baix, fins que quedi horitzontal. Porta els punts girats a la projecció horitzontal perpendicularment a h₁: el triangle (A)(B)(C) i les dades queden en veritable magnitud. Gira cap enfora perquè no se superposin a la projecció horitzontal.',
  'Polígon en veritable magnitud: construeix el polígon regular (1), (2)… sobre el pla abatut, amb les dades reals, com en qualsevol dibuix pla.',
  'Desabatiment a la projecció horitzontal: porta cada vèrtex a la vista 3, gira’l en sentit contrari fins al pla de cantell i torna’l a la projecció horitzontal per la seva referència. A la projecció horitzontal, cada vèrtex es mou perpendicularment a h₁ des del punt abatut.',
  'Projecció vertical: puja cada vèrtex des de la projecció horitzontal per la seva referència i pren-ne la cota de la vista 3.'])};
const T_IRP={v:['La recta r (MN) i el pla definit pel triangle ABC.',
  'Pla auxiliar: fes passar per r un pla vertical (projectant horitzontal). A la projecció horitzontal es confon amb r₁ i interseca els costats del triangle en 1₁ i 2₁.',
  'Punt d’intersecció: porta 1 i 2 a la projecció vertical amb les referències, cadascun sobre el seu costat. La recta i₂ = 1₂2₂, intersecció del pla auxiliar amb el pla ABC, interseca r₂ en I₂. Amb la referència s’obté I₁.',
  'Visibilitat: el triangle es considera opac. A cada vista, el tram de r que passa per darrere del triangle queda ocult; comprova-ho en un punt on r es creui amb un costat.'],
 f:['La recta r (MN) i el pla definit pel triangle ABC.',
  'Pla auxiliar: fes passar per r un pla de cantell (projectant vertical). A la projecció vertical es confon amb r₂ i interseca els costats del triangle en 1₂ i 2₂.',
  'Punt d’intersecció: baixa 1 i 2 a la projecció horitzontal amb les referències. La recta i₁ = 1₁2₁ interseca r₁ en I₁; amb la referència s’obté I₂.',
  'Visibilitat: el triangle es considera opac. A cada vista, el tram de r que passa per darrere del triangle queda ocult.'],
 c:['La recta r (MN) i el pla definit pel triangle ABC.',
  'Canvi de pla: traça una recta horitzontal h del pla i dibuixa una nova projecció vertical en la seva direcció. El pla ABC hi queda de cantell. Porta-hi també la recta r, amb les seves cotes.',
  'Punt d’intersecció: a la vista 3, r₃ interseca la recta del pla de cantell en I₃. Porta’l amb les referències a la projecció horitzontal, sobre r₁, i a la projecció vertical, sobre r₂.',
  'Visibilitat: el triangle es considera opac. A cada vista, el tram de r que passa per darrere del triangle queda ocult.']};
const T_IPPC=['Dos plans definits pels triangles ABC i DEF, que s’intersequen en una recta.',
  'Canvi de pla: traça una recta horitzontal h del pla ABC i dibuixa una nova projecció vertical en la seva direcció (referències paral·leles a h₁). El pla ABC hi queda de cantell. Porta-hi també el triangle DEF, amb les seves cotes.',
  'Punts comuns: a la vista 3, la recta del pla ABC interseca els costats D₃E₃ i D₃F₃ en J₃ i K₃, que pertanyen a tots dos plans. Porta’ls amb les referències a la projecció horitzontal, sobre D₁E₁ i D₁F₁, i a la projecció vertical, sobre D₂E₂ i D₂F₂.',
  'Recta d’intersecció i visibilitat: JK és el segment comú dels dos triangles. A la vista 3 es veu quina part de DEF queda per sobre del pla ABC.'];
const T_IPP=['Dos plans definits pels triangles ABC i DEF, que s’intersequen en una recta.',
  'Primer punt: busca la intersecció del costat DE amb el pla ABC. Fes servir un pla auxiliar vertical que el contingui (a la projecció horitzontal coincideix amb D₁E₁). La recta i₂ dona J₂ sobre D₂E₂; amb la referència s’obté J₁.',
  'Segon punt: fes el mateix amb el costat DF per obtenir el punt K. J i K pertanyen a tots dos plans.',
  'Recta d’intersecció i visibilitat: JK és el segment comú dels dos triangles. A cada vista, separa la part de cada triangle que queda davant de l’altre de la que queda darrere.'];
const T_IRR={t:['Les rectes r i s. Cal esbrinar si s’intersequen, si són paral·leles o si s’encreuen.',
  'Punts on s’intersequen les projeccions: r₁ i s₁ s’intersequen en un punt; r₂ i s₂, en un altre.',
  'Comprovació: tots dos punts són sobre la mateixa línia de referència; per tant, són les projeccions d’un mateix punt.',
  'Conclusió: les rectes s’intersequen al punt I, de projeccions I₁ i I₂, i defineixen un pla.'],
 p:['Les rectes r i s. Cal esbrinar si s’intersequen, si són paral·leles o si s’encreuen.',
  'Projeccions: r₁ és paral·lela a s₁ i r₂ és paral·lela a s₂.',
  'Comprovació: si les projeccions són paral·leles en totes dues vistes (i les rectes no són de perfil), les rectes també ho són.',
  'Conclusió: r i s són paral·leles i defineixen un pla.'],
 e:['Les rectes r i s. Cal esbrinar si s’intersequen, si són paral·leles o si s’encreuen.',
  'Punts on s’intersequen les projeccions: r₁ i s₁ s’intersequen, i r₂ i s₂ també.',
  'Comprovació: els dos punts no són sobre la mateixa línia de referència. Com que les rectes no tenen cap punt comú ni són paral·leles, s’encreuen.',
  'Visibilitat als punts de creuament: el creuament de la projecció horitzontal correspon a dos punts, 1 de r i 2 de s, i es veu el que té més cota. El de la projecció vertical correspon a 3 i 4, i es veu el que queda més endavant.']};
const T_IRRC=['Les rectes r i s. Cal esbrinar si s’intersequen, si són paral·leles o si s’encreuen.',
  'Primer canvi de pla: amb la referència paral·lela a r₁, la recta r es veu en veritable magnitud a la vista 3. Porta-hi també la recta s, amb les seves cotes.',
  'Segon canvi de pla: amb la referència perpendicular a r₃, la recta r queda de punta a la vista 4 i es veu com un punt. Porta-hi també la recta s, amb les distàncies preses de la projecció horitzontal.'];
const T_IRRF={t:'Conclusió: s₄ passa per r₄. Les rectes tenen un punt comú, I: s’intersequen.',p:'Conclusió: s₄ també es veu com un punt: les rectes són paral·leles. La separació entre r₄ i s₄ és la distància entre totes dues, en veritable magnitud.',e:'Conclusió: s₄ no és un punt ni passa per r₄: les rectes s’encreuen. La perpendicular des de r₄ fins a s₄ és la distància mínima entre totes dues, en veritable magnitud.'};
const T_IRSC=['La recta r i el sòlid.',
  'Canvi de pla: dibuixa una nova projecció vertical amb la referència paral·lela a r₁. El pla vertical que conté r és paral·lel al nou pla de projecció; per això, a la vista 3, tant r com la secció que fa aquest pla es veuen en veritable magnitud.',
  'Secció: porta les arestes del sòlid a la vista 3 i marca els punts on travessen el pla vertical (a la projecció horitzontal, sobre r₁). Uneix-los i tindràs la secció.',
  'Entrada i sortida: r₃ interseca la secció en E₃ i S₃. Porta aquests punts amb les referències a la projecció horitzontal, sobre r₁, i a la projecció vertical, sobre r₂. No dibuixis el tram de dins del sòlid.'];
const T_IRS=['La recta r i el sòlid.',
  'Pla auxiliar: fes passar per la recta un pla vertical (projectant). A la projecció horitzontal coincideix amb r₁, i els punts on interseca les arestes del sòlid es veuen directament.',
  'Secció: porta els punts a la projecció vertical amb les referències, cadascun sobre la seva aresta. El polígon que formen és la secció del pla auxiliar amb el sòlid.',
  'Entrada i sortida: r₂ interseca la secció en E₂ i S₂; amb les referències s’obtenen E₁ i S₁. No dibuixis el tram de dins del sòlid. Per fora, la recta és oculta allà on passa darrere del sòlid.'];
const T_IPS=['El sòlid i el pla definit pel triangle ABC. El pla continua més enllà del triangle.',
  'Canvi de pla: traça una recta horitzontal h del pla i dibuixa una nova projecció vertical en la seva direcció. El pla hi queda de cantell. Porta-hi també el sòlid, amb les seves cotes.',
  'Punts de la secció: a la vista 3, la recta del pla interseca les arestes del sòlid. Porta cada punt amb les referències a la projecció horitzontal i a la vertical, sempre sobre la seva aresta.',
  'Secció i visibilitat: uneix els punts que són a la mateixa cara. Si treus la part que queda per sobre del pla, la secció passa a ser una cara nova del sòlid.',
  'Gir: a la nova projecció vertical, gira el pla de cantell al voltant d’un eix horitzontal, paral·lel a h, que passa per l’extrem més baix de la secció i que en aquesta vista es veu de punta. Cada punt de la secció descriu un arc amb centre a l’eix fins que el pla queda horitzontal: la secció girada es veu com una recta paral·lela a la referència PH.',
  'Secció en veritable magnitud: porta els punts girats a la projecció horitzontal amb la seva línia de referència. Cada punt s’hi desplaça perpendicularment a la recta h, perquè gira en un pla vertical perpendicular a l’eix. Com que la secció girada és horitzontal, a la projecció horitzontal es veu en veritable magnitud.'];
const T_POL=['Nomenclatura: un poliedre és un sòlid limitat per polígons, que en són les cares. Dues cares es troben en una aresta i formen un angle diedre. Les arestes es troben als vèrtexs, on es forma un angle polièdric.',
  'Teorema d’Euler: en tot poliedre convex, el nombre de cares més el de vèrtexs és igual al d’arestes més dos: C + V = A + 2.',
  'Poliedres platònics: són els cinc poliedres regulars convexos. Totes les cares són polígons regulars iguals i a cada vèrtex se’n troba el mateix nombre: tetraedre (4 triangles), hexaedre o cub (6 quadrats), octaedre (8 triangles), dodecaedre (12 pentàgons) i icosaedre (20 triangles). Cadascun té un dual, que s’obté unint els centres de les cares. Tria’n un i mou el control «Desplegament» per veure com s’obren les cares.',
  'Secció principal: és la secció que fa un pla de simetria i dona les mides clau del poliedre. Al tetraedre conté una aresta i el punt mitjà de l’oposada (triangle: aresta i dues altures de cara); al cub, dues arestes oposades (rectangle: arestes i diagonals de cara); a l’octaedre, dos vèrtexs oposats i els punts mitjans de dues arestes oposades (rombe de quatre altures de cara, amb una diagonal principal i l’altra igual a l’aresta); al dodecaedre i a l’icosaedre, dues arestes oposades (hexàgon: dues arestes i quatre altures de cara). Com que el pla és frontal, la projecció vertical la mostra en veritable magnitud, amb el nom de cada costat i de cada diagonal. El tetraedre té també una secció mitjana: un pla paral·lel a dues arestes oposades, i a la mateixa distància de totes dues, el secciona en un quadrat que té per costat mitja aresta.',
  'Les cinc seccions principals, totes en veritable magnitud i amb la mateixa aresta, i la secció mitjana del tetraedre. Amb la secció principal en tens prou per conèixer les altures, les diagonals i els angles de cada poliedre.'];
const T_REG=['El poliedre regular a l’espai, recolzat sobre el PH.',
  'Projecció horitzontal: la projecció característica depèn de com recolza el poliedre. Si és sobre una cara, aquesta cara es veu en veritable magnitud; si és sobre un vèrtex, amb l’eix vertical, la projecció horitzontal és simètrica al voltant del vèrtex.',
  'Projecció vertical: puja cada vèrtex per la seva línia de referència fins a la seva cota. Totes les arestes del poliedre són iguals, però a la projecció vertical només les frontals es veuen en veritable magnitud.',
  'Visibilitat: el contorn de cada vista sempre es veu. Dins del contorn, una aresta es veu si alguna de les cares que la formen mira cap a l’observador; si no, queda oculta.'];
/* poliedre regular: model i dades de la construcció (centre, radis de la projecció horitzontal, cotes) */
const REGM=v=>memo('regm|'+[v.pk,v.pos,v.a,v.gir,v.pos==='a'?v.inc||0:0].join('|'),()=>{const rr={T:.612,C:.866,O:.707,D:1.401,I:.951}[v.pk],B=REG(v.pk,v.pos,v.a,v.gir,0,v.a*rr+1.2,v.pos==='a'?v.inc||0:0),lo=B.V.filter(p=>p[2]<1e-6);
  const un=(a,t=1e-3)=>a.slice().sort((x,y)=>x-y).filter((x,i,s)=>!i||x-s[i-1]>t),P=[];B.V.forEach(p=>{if(!P.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1e-4))P.push([p[0],p[1]])});
  const pc=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],ds=P.map(p=>Math.hypot(p[0]-pc[0],p[1]-pc[1])),rs=un(ds.filter(d=>d>1e-3)),oc=ds.some(d=>d<=1e-3);
  const H=hull2(P),n=H.length,sd=H.map((p,i)=>Math.hypot(H[(i+1)%n][0]-p[0],H[(i+1)%n][1]-p[1])),rg=Math.max(...sd)-Math.min(...sd)<2e-3&&un(H.map(p=>Math.hypot(p[0]-pc[0],p[1]-pc[1]))).length===1;
  const rect=n===4&&Math.abs(Math.hypot(H[2][0]-H[0][0],H[2][1]-H[0][1])-Math.hypot(H[3][0]-H[1][0],H[3][1]-H[1][1]))<2e-3;
  /* canvi de pla: sobre cara o aresta, la nova projecció vertical mira en la direcció de l'aresta (l'aresta de recolzament es veu com un punt);
     sobre un vèrtex, el nou pla és paral·lel a la projecció horitzontal d'una aresta que surt del vèrtex (pla de simetria en veritable magnitud) */
  const p0=lo[0],q0=lo.length>=2?(lo.find(p=>Math.abs(Math.hypot(p[0]-p0[0],p[1]-p0[1],p[2]-p0[2])-v.a)<1e-4)||lo[1]):B.V.filter(p=>Math.abs(Math.hypot(p[0]-p0[0],p[1]-p0[1],p[2]-p0[2])-v.a)<1e-4).sort((p,q)=>p[2]-q[2])[0];
  const u=nrm2([q0[0]-p0[0],q0[1]-p0[1]]),W=chg(VH,pk(v.pos==='v'?prp(u):u),B.V,1.4,'3'),inc=v.pos==='a'&&v.inc?Math.min(v.inc,{T:105,C:85,O:65,D:60,I:40}[v.pk]):0;
  /* secció principal: si la secció pel centre paral·lela a la nova projecció vertical és igual a la principal del poliedre, s'hi veu en VM */
  const dd=Q=>{const D=[];Q.forEach((p,i)=>Q.forEach((q,j)=>{if(j>i)D.push(len(sub(p,q)))}));return D.sort((x,y)=>x-y)},secT=(n,d)=>{const Q=[],z=x=>Math.abs(x)<1e-7?0:x;B.E.forEach(e=>{const a=z(dot(n,e.a)-d),b=z(dot(n,e.b)-d);if(!a)Q.push(e.a);if(!b)Q.push(e.b);if(a*b<0)Q.push(lerp(e.a,e.b,a/(a-b)))});return ordP(dedup(Q),n)},sp=secT(W.n,dot(W.n,cen(B.V))),pp=POLS(v.pk,v.a).sec,d1=dd(sp),d2=dd(pp),ps=sp.length===pp.length&&d1.every((x,i)=>Math.abs(x-d2[i])<1e-3)?sp:null;
  /* cub sobre un vèrtex: la diagonal del cub és vertical i és la diagonal de la secció principal */
  const cd=ps&&v.pk==='C'&&v.pos==='v'?{A:p0,G:B.V.reduce((x,y)=>y[2]>x[2]?y:x)}:null;
  return{B,lo:ordP(lo,[0,0,1]),bx:box(B.V,1.2),pc,rs:rs.length<=3?rs:[],oc,n,rg,rect,rb:n===4&&Math.max(...sd)-Math.min(...sd)<2e-3,zs:un(B.V.map(p=>p[2])),W,inc,ps,cd}});
function REGTX(m,v){const nm=m.rg?({3:'un triangle equilàter',4:'un quadrat',5:'un pentàgon regular',6:'un hexàgon regular',8:'un octàgon regular',10:'un decàgon regular'})[m.n]:m.rect?'un rectangle':m.rb?'un rombe':({4:'un quadrilàter',5:'un pentàgon',6:'un hexàgon',8:'un octàgon',10:'un decàgon',12:'un dodecàgon'})[m.n],z0=z=>z<1e-6?'0':f2(z);
  const ci=m.rs.length===1?'Els vèrtexs de la projecció horitzontal són sobre una circumferència de centre O i radi '+f2(m.rs[0])+' m.':m.rs.length>1?'Els vèrtexs de la projecció horitzontal són sobre '+m.rs.length+' circumferències de centre O, de radis '+m.rs.map(f2).join(' · ')+' m.':'Els vèrtexs de la projecció horitzontal s’obtenen a partir de les seves distàncies al centre O.';
  const cp=v.pos==='c'?'Canvi de pla: dibuixa una nova projecció vertical en la direcció d’una aresta de la cara de recolzament. Aquesta cara queda de cantell sobre el PH, i el perfil del poliedre dona les cotes reals dels vèrtexs.'
    :v.pos==='v'?'Canvi de pla: dibuixa una nova projecció vertical paral·lela a la projecció horitzontal d’una de les arestes que surten del vèrtex de recolzament. El pla vertical que conté aquesta aresta i l’eix del poliedre s’hi veu en veritable magnitud, i permet llegir les cotes reals dels vèrtexs.'
    :m.inc?'Canvi de pla: dibuixa una nova projecció vertical en la direcció de l’aresta de recolzament, que s’hi veu com un punt. La cara inclinada queda de cantell i forma '+m.inc+'° amb el PH, i el perfil del poliedre dona les cotes reals dels vèrtexs.'
    :'Canvi de pla: dibuixa una nova projecció vertical en la direcció de l’aresta de recolzament, que s’hi veu com un punt. Les dues cares contigües queden de cantell, amb la mateixa inclinació, i el perfil del poliedre dona les cotes reals dels vèrtexs.';
  const sp=m.cd?' Aquest pla de simetria dona la secció principal del cub, que es veu en veritable magnitud: un rectangle amb els costats iguals a l’aresta i a la diagonal d’una cara. La diagonal del rectangle, que és vertical, és la diagonal del cub. Per construir-lo, traça una circumferència amb centre al punt mitjà de la diagonal i radi igual a la meitat d’aquesta. Divideix la diagonal en tres parts iguals: les perpendiculars pels punts de divisió intersequen la circumferència als altres dos vèrtexs de la secció. La resta de vèrtexs del cub són a aquestes mateixes altures.'
    :m.ps?' La nova projecció vertical mostra la secció principal del poliedre en veritable magnitud: és '+{T:'un triangle isòsceles',C:'un rectangle',O:'un rombe',D:'un hexàgon',I:'un hexàgon'}[v.pk]+'.':'';
  return[T_REG[0],cp+sp,
   'Projecció horitzontal: comença per l’element de recolzament i porta cada vèrtex de la nova projecció vertical a la projecció horitzontal per la seva línia de referència. '+ci+(m.oc?' Un vèrtex es projecta sobre el centre O.':'')+' El contorn de la projecció horitzontal és '+(nm||'un polígon de '+m.n+' costats')+'.',
   'Projecció vertical: puja cada vèrtex per la seva línia de referència fins a la seva cota, presa de la nova projecció vertical (en verd, les cotes iguals en totes dues vistes). Els vèrtexs són a '+m.zs.length+' nivells: '+m.zs.map(z0).join(' · ')+' m. L’alçada total del poliedre és '+f2(m.zs[m.zs.length-1])+' m. Totes les arestes són iguals, però a la projecció vertical només les frontals es veuen en veritable magnitud.',
   T_REG[3]]}

const T_MAC=['Dos sòlids que es penetren. A és el primer i B, el segon.',
  'Punts de la línia d’intersecció: són els punts on les arestes d’un sòlid travessen les cares de l’altre. Fes passar per cada aresta un pla auxiliar projectant (a la projecció horitzontal es veu com una recta) i dibuixa a la projecció vertical la secció que fa a l’altre sòlid: on l’aresta la interseca hi ha un punt.',
  'Línia d’intersecció: uneix els punts que comparteixen cara tant en A com en B. Un tram és vist si es veuen totes dues cares.',
  'Resultat: la macla és la unió dels dos sòlids; el buidat treu d’A la part que ocupa B; el sòlid comú és la part que comparteixen. Les arestes que queden dins del material desapareixen.'];
const T_IPR=['Un prisma vertical i un prisma horitzontal que el penetra.',
  'Canvi de pla: el prisma vertical ja és projectant a la projecció horitzontal, on les seves cares es veuen de cantell. Dibuixa una nova projecció vertical en la direcció de les arestes del prisma horitzontal: a la vista 3 aquest prisma queda de punta, com un polígon, i les seves cares també es veuen de cantell.',
  'Punts de la intersecció: on una aresta del prisma horitzontal travessa una cara del prisma vertical, el punt es llegeix a la projecció horitzontal; on una aresta vertical travessa una cara del prisma horitzontal, es llegeix a la vista 3. Porta cada punt a les altres vistes amb les línies de referència i numera’l.',
  'Línia d’intersecció i visibilitat: uneix els punts que comparteixen cara en tots dos prismes. Si el prisma horitzontal travessa l’altre del tot, surten dues línies tancades (penetració); si no, només una (mossegada).'];
/* textos de la intersecció resolta amb canvi de pla (mac i ipr) */
function MACTX(v,ip){if(ip)return T_IPR;const L=LS.find(l=>l.id==='mac'),m=L.M(v),n=MACP(m).W.length,cb=v.cb;
  const nv=n===0?' Totes les cares travessades ja es veuen de cantell a la projecció horitzontal o a la vertical.':n===1?' N’hi ha prou amb una nova projecció vertical.':' Calen '+n+' noves projeccions verticals, una per a cada direcció.';
  const cp=cb==='pp'?'Canvi de pla: el prisma A és vertical i les seves cares ja es veuen de cantell a la projecció horitzontal. Dibuixa una nova projecció vertical en la direcció de les arestes del prisma B: a la vista 3, B queda de punta, com un polígon, i les seves cares també es veuen de cantell.'
    :cb==='pq'?'Canvi de pla: dibuixa una nova projecció vertical en la direcció de les arestes del prisma A, que hi queda de punta, amb les cares de cantell. Les cares de la piràmide B no són projectants: per trobar on les travessen les arestes d’A, fes servir una recta de la cara que passi pel vèrtex.'
    :'Canvi de pla: el prisma A és vertical i les seves cares ja es veuen de cantell a la projecció horitzontal. Les cares de B són inclinades: agrupa les que contenen una mateixa direcció horitzontal i dibuixa, per a cada grup, una nova projecció vertical en aquesta direcció, on queden de cantell.'+nv;
  const pp='Punts de la intersecció: quan una aresta travessa una cara que es veu de cantell, el punt es llegeix directament: a la projecció horitzontal, per a les cares verticals; a la projecció vertical, per a les que contenen la direcció de les vistes, i a cada nova projecció vertical, per a les que hi queden de cantell. Porta cada punt a les altres vistes amb les línies de referència.'+(cb==='pq'?' Per a les cares de la piràmide, traça a la vista 3 la recta que va del vèrtex V a l’aresta d’A, que hi és de punta, i allarga-la fins a la base. Porta-la a la projecció horitzontal: on interseca l’aresta d’A hi ha el punt.':'');
  return[T_MAC[0],cp,pp,T_MAC[2],T_MAC[3]]}
const T_DESQ=['La piràmide i, si és truncada, el pla secant, que és de cantell: a la projecció vertical es veu com una recta.',
  'Gir de les arestes laterals: gira cada aresta VB al voltant de l’eix vertical que passa pel vèrtex V fins que quedi frontal. A la projecció horitzontal, B descriu un arc de centre V₁; a la projecció vertical, (B)₂ es manté a la cota de la base, i V₂(B)₂ és la veritable magnitud de l’aresta.',
  'Desenvolupament: amb les arestes laterals en VM i els costats de la base (en VM a la projecció horitzontal), construeix els triangles de les cares, l’un al costat de l’altre, al voltant del vèrtex. Cada vèrtex de la base és on s’intersequen dos arcs: l’un, amb centre V i radi igual a la VM de l’aresta; l’altre, amb centre al vèrtex anterior i radi igual al costat de la base. Afegeix-hi la base.',
  'Gir de la secció: a la projecció vertical, el pla secant es veu de cantell. Gira’l al voltant d’un eix de punta e, que passa per un extrem de la secció, fins que quedi horitzontal. Cada punt descriu un arc a la projecció vertical i es desplaça horitzontalment a la projecció horitzontal, on la secció girada es veu en veritable magnitud. Si la piràmide no és truncada, aquest pas no cal.',
  'Transformada de la secció: porta horitzontalment cada punt on el pla interseca una aresta fins a l’aresta girada (té la mateixa cota). Trasllada la seva distància a V a l’aresta corresponent del desenvolupament. Afegeix-hi la secció en VM, sobre un costat de la transformada.'];
const T_DESQP=['Gir de les arestes laterals a la projecció vertical: gira cada aresta al voltant d’un eix de punta que passa pel vèrtex V fins que quedi horitzontal. A la projecció vertical, el punt de la base descriu un arc de centre V; a la projecció horitzontal es desplaça horitzontalment, i la distància de V al punt girat és la veritable magnitud de l’aresta.',
  'Transformada de la secció: a la projecció horitzontal, porta cada punt on el pla interseca una aresta fins a l’aresta girada. Trasllada la seva distància a V a l’aresta corresponent del desenvolupament. Afegeix-hi la secció en VM, sobre un costat de la transformada.'];
const T_DESP=['El prisma. Les arestes laterals són paral·leles i iguals, però en general les bases no són perpendiculars a les arestes.',
  'Secció recta: secciona el prisma amb un pla perpendicular a les arestes. A la vista on les arestes són en VM, aquest pla queda de cantell: es veu com una recta perpendicular a les arestes.',
  'Gir de la secció recta: a la vista on les arestes són en VM, la secció es veu de cantell. Gira-la al voltant d’un eix de punta e, que passa per un dels seus extrems, fins que quedi paral·lela a l’altre pla de projecció. Cada punt descriu un arc de centre e, i a l’altra projecció la secció girada es veu en veritable magnitud. Si el prisma és recte, la secció recta és igual a la base i ja es veu en VM a la projecció horitzontal.',
  'Rectificació del perímetre: porta els costats de la secció recta sobre una recta, l’un darrere l’altre. Els punts 1, 2, 3… són on les arestes travessen la secció.',
  'Arestes en VM: per cada punt traça la perpendicular a la recta i porta-hi, a banda i banda, les distàncies de la secció a cada base, preses de la vista on les arestes es veuen en VM. Uneix els extrems i afegeix-hi les bases: ja tens el desenvolupament.'];
const PRP=ck('pr','Mostra les projeccions sobre el PH i el PV al model',1);

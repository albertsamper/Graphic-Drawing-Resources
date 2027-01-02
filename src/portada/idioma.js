
(function(){
var ES={rg_go2:'Firmar y enviar',rg_kh:'Registro enviado. ¡Muchas gracias!',rg_kp:'Ya has terminado: no tienes que enviar ningún correo. Si quieres, guarda una copia.',rg_ks:'Guardar una copia en PDF',rg_kc:'Cerrar',rg_sih2:'Firma con el dedo, el lápiz o el ratón.',rg_l2:'La aplicación es gratuita. Lo único que se pide es rellenar este formulario y firmarlo. El documento se envía solo al terminar.',
f0h:'Un generador en cada tema',f0:'Todos los temas tienen un apartado llamado <strong>Generador</strong>, donde puedes poner en práctica los conocimientos: eliges la dificultad, pides un ejercicio nuevo y comparas la solución con la tuya.',
rg_top:'Registra su uso',rg_free:'Gratuita',rg_bh:'La aplicación es gratuita: solo hay que registrar su uso',rg_bp:'No hay que pagar nada y no tiene ninguna finalidad comercial. Para utilizarla, sigue estos tres pasos:',rg_s1:'Rellena el formulario',rg_a1p:'Elige si eres de un centro educativo o si la utilizas por tu cuenta.',rg_a2:'Fírmalo en la pantalla',rg_a2p:'Con el dedo, el lápiz o el ratón.',rg_a3:'Envíalo con un solo botón',rg_a3p:'No hay que imprimir nada ni escribir ningún correo. Si quieres, guarda una copia en PDF.',rg_s1p:'Elige si eres de un centro educativo o si la utilizas por tu cuenta, y fírmalo en la pantalla.',rg_s2:'Descárgalo en PDF',rg_s2p:'El documento se crea con tus datos. Si no lo has firmado en la pantalla, fírmalo ahora.',rg_s3:'Envíalo por correo',rg_s3p:'Adjunta el PDF en un correo a <b>albert.samper@urv.cat</b>.',rg_s3m:'Envíalo a <b>albert.samper@urv.cat</b>',rg_un:'<strong>Solo hace falta un registro por centro y curso.</strong> Si tu centro ya lo ha hecho, los alumnos no tienen que registrarse.',rg_un2:'Si tu centro ya ha registrado la aplicación, no hace falta que rellenes este formulario.',rg_pv:'Los datos son privados y solo los puede consultar el creador de la aplicación.',rg_b1:'Soy de un centro educativo',rg_b2:'La utilizo por mi cuenta',
rg_h:'Registro de uso de la aplicación',rg_l:'<strong>La aplicación es gratuita.</strong> Para utilizarla, solo hay que seguir estos tres pasos:',rg_mc:'Instituto, escuela o universidad',rg_mi:'Alumno o uso individual',
rg_cen:'Nombre del centro',rg_tip:'Tipo de centro',rg_t0:'Instituto',rg_t1:'Escuela',rg_t2:'Universidad',rg_t3:'Otro',rg_mun:'Municipio',rg_nom:'Nombre y apellidos de quien rellena el formulario',rg_car:'Cargo o materia',rg_cor:'Correo electrónico',rg_est:'Estudios y curso',rg_alu:'Número aproximado de alumnos',rg_ce2:'Centro donde estudias (opcional)',rg_cur:'Curso académico',rg_ein:'Herramientas que se utilizan',rg_com:'Comentarios (opcional)',
rg_men:'Tengo menos de 14 años: tiene que firmar el padre, la madre o el tutor legal',rg_tut:'Nombre y apellidos del padre, la madre o el tutor legal',rg_sig:'Firma',rg_del:'Borrar',rg_sih:'Firma con el dedo, el lápiz o el ratón. También puedes dejarlo en blanco y firmar el PDF después, a mano o con certificado digital.',
rg_ph:'Información sobre protección de datos',rg_ok:'He leído la información sobre protección de datos y acepto que mis datos se traten con esta finalidad.',rg_go:'Descarga el PDF y recuerda enviarlo por correo',rg_rem:'La dirección es <b>albert.samper@urv.cat</b>.',
rg_dh:'Ya tienes el PDF. Ahora solo falta enviarlo',rg_d1:'PDF descargado: compruébalo',rg_d1b:'Volver a descargarlo',rg_d2:'Envíalo por correo, con el PDF adjunto',rg_d2p:'Copia la dirección, pégala en un correo nuevo y adjunta el PDF que se ha guardado. La dirección es albert.samper@urv.cat.',rg_d2c:'Copia el correo y envíanos el documento',rg_bk:'Volver al formulario',
sub:'ETSA URV',h1:'Herramientas gráficas de la representación lineal',inst:'Instalar como app',open:'Abrir la app',
lead:'Cinco herramientas para estudiar los sistemas de representación paso a paso, con modelos en el espacio, construcciones guiadas y ejercicios con la solución en PDF.',
n1:'Diédrico',d1:'Punto, recta y plano, paralelismo y perpendicularidad, cambios de plano, giros y abatimientos, intersecciones, poliedros y piezas en el espacio.',
n2:'Perspectiva cónica',d2:'Elementos del sistema, puntos de fuga, perspectiva frontal y oblicua de un volumen, y generador de ejercicios.',
n3:'Sombras',d3:'Sombra propia y arrojada con luz solar en axonometría, en diédrico y en perspectiva cónica.',
n4:'Cubiertas',d4:'Sistema acotado: pendiente e intervalo, faldones, cumbreras, limatesas y limahoyas, plantas de examen y generador de ejercicios.',
cta1:'Empieza por el diédrico →',cta2:'¿Por dónde empiezo?',cta3:'Diseña un examen',
xm_h:'Diseña un examen',xm_l:'Elige los ejercicios, la dificultad y cuántos quieres. Salen dos PDF: uno con todos los enunciados y otro con las soluciones y los criterios de corrección.',
xm_1:'Elige los ejercicios',xm_lv:'Dificultad',xm_d0:'Fácil',xm_d1:'Difícil',xm_q:'Cuántos',xm_add:'Añadir al examen',xm_2:'Tu examen',
xm_e:'Todavía no hay ningún ejercicio. Añade alguno, o empieza con un modelo y cámbialo como quieras.',xm_pb:'Modelo de bachillerato y PAU',xm_pu:'Modelo de universidad',
xm_cr:'Añadir los criterios de corrección al PDF de soluciones',xm_d:'Título, fecha, indicaciones y criterios (opcional)',xm_ti:'Título',xm_ce:'Centro, asignatura y curso',xm_da:'Fecha',xm_du:'Duración',xm_in:'Indicaciones para el alumnado',xm_po:'Incluir una portada con la lista de ejercicios y la puntuación',
xm_ge:'Descargar los enunciados (PDF)',xm_gs:'Descargar las soluciones (PDF)',
xm_n:'Los ejercicios no cambian hasta que tú lo pides: las soluciones siempre corresponden a los enunciados, aunque las descargues otro día desde el mismo navegador.',
lvb:'Bachillerato',lvu:'Universidad',
st_h:'¿Por dónde empiezo?',st_l:'Dos itinerarios orientativos. Puedes saltarte pasos o volver atrás cuando quieras.',
r1_h:'Bachillerato',r1_p:'Dibujo técnico: las bases de los sistemas de representación.',
r1_1t:'Diédrico · Fundamentos',r1_1:'Punto, recta y plano. Perpendicularidad y distancias.',
r1_2t:'Diédrico · Operaciones',r1_2:'Cambios de plano, giros y abatimientos. Figuras planas.',
r1_4t:'Axonometría',r1_4:'Ternas de ejes, de las vistas a la figura y ejercicios tipo PAU.',n5:'Axonometría',d5:'Proyección cilíndrica y ternas de ejes, de las proyecciones a la figura, círculos en axonometría y ejercicios tipo PAU.',r1_3t:'Perspectiva cónica · Fundamentos',r1_3:'Elementos del sistema, puntos de fuga y perspectiva frontal.',
r2_h:'Arquitectura e ingeniería',r2_p:'Todo el temario, con ejercicios aleatorios para practicar.',
r2_1t:'Diédrico · Intersecciones y poliedros',r2_1:'Intersecciones, secciones planas, maclas y desarrollos.',
r2_2t:'Cubiertas · Sistema acotado',r2_2:'Pendientes, faldones y aristas de una cubierta. Plantas de examen.',
r2_3t:'Perspectiva cónica',r2_3:'Perspectiva oblicua, puntos métricos y rectas límite.',
r2_4t:'Sombras',r2_4:'Sombra propia y arrojada en axonometría, diédrico y cónica.',
st_t:'Cada herramienta tiene un <strong>generador de ejercicios</strong>: pide un enunciado nuevo, resuélvelo a mano y comprueba la solución. Todo se puede guardar en PDF. Si quieres varios a la vez, <a href="#examen">diseña un examen</a>.',
ab_h:'Sobre la aplicación',
ab_1:'Esta aplicación ayuda a entender las bases del dibujo técnico y de la geometría descriptiva. Está pensada para el alumnado de bachillerato y para el de los estudios de arquitectura y de ingeniería.',
f1h:'Gratuita',f2h:'Mejor con portátil o tableta',f2:'También funciona en el móvil, pero en una pantalla más grande se trabaja mejor: se ven a la vez el modelo en el espacio, el dibujo y los controles.',f3h:'En el navegador, en dos idiomas',tm_h:'El equipo',
ab_2:'Queremos dar valor al conocimiento de esta materia y hacerlo accesible a todo el mundo. La aplicación no tiene ninguna finalidad comercial.',
ab_3:'La ha diseñado profesorado del área de expresión gráfica, tanto de la universidad como del instituto:',
tm_1:'<strong>Albert Samper</strong><span>Profesor Titular de Universidad en el área de Expresión Gráfica Arquitectónica en la Escuela de Arquitectura de la Universitat Rovira i Virgili</span>',
tm_2:'<strong>Josep Ramon Domingo</strong><span>Profesor Asociado en la Escuela de Arquitectura de la Universitat Rovira i Virgili</span>',
tm_3:'<strong>Rosalia Anglada</strong><span>Profesora funcionaria de Dibujo Técnico de Bachillerato en el Institut Gabriel Ferrater</span>',
tm_4:'<strong>Pau Carazo</strong><span>Profesor Asociado en el Departamento de Ingeniería Mecánica de la Universitat Rovira i Virgili</span>',
nm_h:'Por qué «Herramientas gráficas de la representación lineal»',
nm_1t:'Herramientas',nm_1:'Cada apartado es una herramienta de trabajo: modelos en el espacio que puedes girar, construcciones guiadas paso a paso y ejercicios con la solución.',
nm_2t:'Gráficas',nm_2:'Los problemas se resuelven dibujando, con construcciones geométricas sobre el papel, y no con cálculos.',
nm_3t:'Representación lineal',nm_3:'Representar un objeto del espacio sobre un plano por medio de líneas: las aristas, los contornos y las líneas de construcción que aparecen cuando lo proyectamos. Lo hacemos con cuatro sistemas: el diédrico, el acotado, el axonométrico y la perspectiva cónica.',go:'Abrir la herramienta →',note:'Se abre directamente en el navegador, sin instalar nada. Todo está en catalán y en castellano: el botón CA · ES cambia el idioma.',
cr:'<strong>Herramientas gráficas de la representación lineal</strong> · <span class="nw">Escuela Técnica Superior de Arquitectura, Universitat Rovira i Virgili.</span><br>Aplicación creada por <strong>Albert Samper</strong>, Profesor Titular de Universidad · <a href="mailto:albert.samper@urv.cat">albert.samper@urv.cat</a>'};
var L='ca';try{L=localStorage.getItem('gd-lang')||'ca'}catch(e){}
var q=new URLSearchParams(location.search).get('lang');if(q==='es'||q==='ca')L=q;
var CA={};document.querySelectorAll('[data-t]').forEach(function(n){CA[n.dataset.t]=n.innerHTML});
function apply(){var D=L==='es'?ES:CA;document.documentElement.lang=L;
 document.querySelectorAll('[data-t]').forEach(function(n){if(D[n.dataset.t]!=null)n.innerHTML=D[n.dataset.t]});
 document.title=L==='es'?'Representación lineal':'Representació lineal';
 document.querySelectorAll('a[data-app]').forEach(function(a){a.href=a.getAttribute('href').split('?')[0]+'?lang='+L});
 var b=document.getElementById('lang');b.innerHTML=L==='es'?'<span>CA</span> · <b>ES</b>':'<b>CA</b> · <span>ES</span>';
 b.setAttribute('aria-label',L==='es'?'Cambiar a catalán':'Canvia al castellà');document.dispatchEvent(new Event('gdlang'))}
document.getElementById('lang').onclick=function(){L=L==='es'?'ca':'es';try{localStorage.setItem('gd-lang',L)}catch(e){}apply()};
apply()})();

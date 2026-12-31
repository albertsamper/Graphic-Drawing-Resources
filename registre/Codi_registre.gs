/**
 * Registre d'ús de «Eines gràfiques de la representació lineal».
 *
 * Cada formulari que s'envia des de la portada:
 *   1. desa el PDF signat en una carpeta privada del Drive,
 *   2. afegeix una fila al full de càlcul «Registres d'ús»,
 *   3. envia un correu a DESTI amb les dades i el PDF adjunt.
 * Els dilluns s'envia, a més, un correu amb el resum de la setmana (si no hi ha registres nous, no s'envia res).
 *
 * L'script només pot veure els fitxers que crea ell mateix, no la resta del Drive.
 * Posada en marxa: executa «prepara» un cop i publica'l com a aplicació web.
 */
const DESTI = 'correu@exemple.cat'; // adreça que rep els registres
const ZONA = 'Europe/Madrid';
const MAX_DIA = 1500;        // límit de registres per dia, per evitar abusos
const MAX_PDF = 1500000;     // mida màxima del PDF, en bytes
const RESERVA = 5;           // correus del dia que es guarden per al resum setmanal (Google en permet uns 100 al dia)
const TIPUS = ['Institut', 'Escola', 'Universitat', 'Un altre'];
const EINES = ['Dièdric', 'Cobertes', 'Perspectiva cònica', 'Ombres', 'Axonometria'];
const CAPS = ['Data', 'Modalitat', 'Centre', 'Tipus de centre', 'Municipi', 'Nom i cognoms', 'Càrrec o matèria', 'Correu', 'Estudis i curs',
  'Alumnes', 'Curs acadèmic', 'Eines', 'Comentaris', 'Pare, mare o tutor', 'Idioma', 'Repetit', 'PDF signat', 'Identificador'];

function doGet() {
  return resposta({ ok: true, servei: 'registre' });
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.web) return resposta({ ok: true });                 // camp trampa: només l'omplen els robots
    const id = String(d.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 40);
    const pdf = String(d.pdf || ''), c = d.camps || {};
    const nom = net(c.nom, 80), correu = net(c.correu, 90).toLowerCase(), centre = net(c.centre, 90), curs = net(c.curs, 12);
    const esCentre = d.mode === 'c';
    if (!id || !pdf || pdf.length > MAX_PDF * 1.4 || !nom || (esCentre && !centre)) return resposta({ ok: false, error: 'dades' });
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(correu)) return resposta({ ok: false, error: 'correu' });
    const bytes = Utilities.base64Decode(pdf);
    if (Utilities.newBlob(bytes.slice(0, 5)).getDataAsString() !== '%PDF-') return resposta({ ok: false, error: 'pdf' });

    const memoria = CacheService.getScriptCache();
    if (memoria.get(id)) return resposta({ ok: true });       // ja s'havia desat: no es repeteix
    const props = PropertiesService.getScriptProperties();
    const full = props.getProperty('full'), carpeta = props.getProperty('carpeta');
    if (!full || !carpeta) return resposta({ ok: false, error: 'servei' });
    const avui = Utilities.formatDate(new Date(), ZONA, 'yyyy-MM-dd');
    if (props.getProperty('dia') === avui && Number(props.getProperty('n')) >= MAX_DIA) return resposta({ ok: false, error: 'limit' });

    // el PDF es desa abans de demanar torn, perquè una classe sencera pugui enviar alhora
    const nomPdf = (avui + ' ' + (esCentre ? centre : nom)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\-]+/g, '_').replace(/_+$/, '').slice(0, 80) + '.pdf';
    const fitxer = Drive.Files.create({ name: nomPdf, parents: [carpeta] }, Utilities.newBlob(bytes, 'application/pdf', nomPdf), { fields: 'id' });

    const pany = LockService.getScriptLock();
    let desat = false, fila = null;
    try {
      pany.waitLock(40000);
      const v = Sheets.Spreadsheets.Values.batchGet(full, { ranges: ['Registres!B2:B', 'Registres!C2:C', 'Registres!H2:H', 'Registres!K2:K', 'Registres!R2:R'] })
        .valueRanges.map(function (r) { return (r.values || []).map(function (f) { return String(f[0] === undefined ? '' : f[0]); }); });
      if (v[4].indexOf(id) >= 0) return resposta({ ok: true });
      const mod = esCentre ? 'Centre' : 'Individual', clau = function (s) { return String(s || '').trim().toLowerCase(); };
      const repetit = v[2].some(function (x, i) {
        return clau(x) === correu && clau(v[0][i]) === clau(mod) && clau(v[3][i]) === clau(curs) && (!esCentre || clau(v[1][i]) === clau(centre));
      });
      const alumnes = Math.min(9999, Math.max(0, Math.round(Number(c.alumnes)) || 0));
      const eines = (Array.isArray(d.eines) ? d.eines : []).map(function (i) { return EINES[Number(i)]; }).filter(Boolean).slice(0, 5).join(', ');
      fila = [ara(), mod, centre, esCentre ? (TIPUS[Number(d.tipus)] || '') : '', net(c.municipi, 60), nom, net(c.carrec, 70), correu, net(c.estudis, 80),
        esCentre ? alumnes : '', curs, eines, net(c.comentaris, 350), net(c.tutor, 80), d.lang === 'es' ? 'castellà' : 'català', repetit ? 'sí' : '',
        'https://drive.google.com/file/d/' + fitxer.id + '/view', id];
      // RAW: el que escriu la gent es desa com a text i mai no s'executa com a fórmula
      Sheets.Spreadsheets.Values.append({ values: [fila] }, full, 'Registres!A1', { valueInputOption: 'RAW', insertDataOption: 'OVERWRITE' });
      desat = true;
      memoria.put(id, '1', 21600);
      const n = props.getProperty('dia') === avui ? Number(props.getProperty('n')) : 0;
      props.setProperties({ dia: avui, n: String(n + 1) });
    } finally {
      pany.releaseLock();
      if (!desat) try { Drive.Files.remove(fitxer.id); } catch (x) { }   // sense fila, no es guarda cap PDF
    }
    avisa(fila, Utilities.newBlob(bytes, 'application/pdf', nomPdf), full);
    return resposta({ ok: true });
  } catch (err) {
    console.error(err);
    return resposta({ ok: false, error: 'servei' });
  }
}

/** Correu immediat amb les dades d'un registre. Si no es pot enviar, el registre ja està desat i surt al resum del dilluns. */
function avisa(fila, pdf, full) {
  try {
    if (MailApp.getRemainingDailyQuota() <= RESERVA) return;
    const dades = fila.map(function (v, i) { return i > 0 && i < 15 && v !== '' ? CAPS[i] + ': ' + v : ''; }).filter(Boolean);
    MailApp.sendEmail({
      to: DESTI, name: 'Registre d’ús · Representació lineal', replyTo: fila[7],
      subject: 'Nou registre' + (fila[15] ? ' (repetit)' : '') + ' · ' + (fila[2] || fila[5]),
      body: 'Data: ' + Utilities.formatDate(new Date(), ZONA, 'dd/MM/yyyy HH:mm') + '\n' + dades.join('\n') +
        (fila[15] ? '\n\nAquest centre o aquesta persona ja s’havia registrat aquest curs.' : '') +
        '\n\nPDF al Drive: ' + fila[16] + '\nFull de càlcul: https://docs.google.com/spreadsheets/d/' + full + '/edit',
      attachments: [pdf]
    });
  } catch (err) {
    console.error(err);
  }
}

/** Correu del dilluns: totals dels últims set dies. */
function resumSetmanal() {
  const full = PropertiesService.getScriptProperties().getProperty('full');
  const files = Sheets.Spreadsheets.Values.get(full, 'Registres!A2:P', { valueRenderOption: 'UNFORMATTED_VALUE' }).values || [];
  const des = ara() - 7, nous = files.filter(function (f) { return Number(f[0]) >= des; });
  if (!nous.length) return;
  const compta = function (L) {
    const u = L.filter(function (f) { return f[15] !== 'sí'; });
    const c = u.filter(function (f) { return f[1] === 'Centre'; });
    return { c: c, i: u.length - c.length, a: c.reduce(function (s, f) { return s + (Number(f[9]) || 0); }, 0), r: L.length - u.length };
  };
  const linia = function (t) { return '· Centres: ' + t.c.length + ' (' + t.a + ' alumnes)\n· Usuaris individuals: ' + t.i; };
  const s = compta(nous), t = compta(files);
  MailApp.sendEmail({
    to: DESTI, name: 'Registre d’ús · Representació lineal',
    subject: 'Registres de la setmana · centres: ' + s.c.length + ' · individuals: ' + s.i,
    body: 'Aquesta setmana\n' + linia(s) + (s.r ? '\n· Repetits: ' + s.r : '') +
      (s.c.length ? '\n\nCentres nous\n' + s.c.slice(0, 40).map(function (f) { return '· ' + f[2] + ', ' + f[4]; }).join('\n') + (s.c.length > 40 ? '\n· …' : '') : '') +
      '\n\nEn total\n' + linia(t) + '\n\nFull de càlcul: https://docs.google.com/spreadsheets/d/' + full + '/edit'
  });
}

/** Posada en marxa: crea la carpeta, el full i el resum setmanal. Si ja existeixen, només en refà el format i els totals. */
function prepara() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('carpeta')) {
    props.setProperty('carpeta', Drive.Files.create({ name: 'Registre d’ús · Representació lineal', mimeType: 'application/vnd.google-apps.folder' }, null, { fields: 'id' }).id);
  }
  if (!props.getProperty('full')) {
    const id = Sheets.Spreadsheets.create({
      properties: { title: 'Registres d’ús · Representació lineal', locale: 'en_GB', timeZone: ZONA },
      sheets: [{ properties: { sheetId: 1, title: 'Registres', gridProperties: { rowCount: 1000, columnCount: CAPS.length, frozenRowCount: 1 } } },
        { properties: { sheetId: 2, title: 'Totals', gridProperties: { rowCount: 1000, columnCount: 14 } } }]
    }).spreadsheetId;
    Drive.Files.update({}, id, null, { addParents: props.getProperty('carpeta'), fields: 'id' });
    props.setProperty('full', id);
  }
  formata(props.getProperty('full'));
  if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'resumSetmanal'; })) {
    ScriptApp.newTrigger('resumSetmanal').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(8).inTimezone(ZONA).create();
  }
  console.log('Full: https://docs.google.com/spreadsheets/d/' + props.getProperty('full') + '/edit');
  console.log('Carpeta: https://drive.google.com/drive/folders/' + props.getProperty('carpeta'));
}

/** Capçaleres, totals i format del full. No toca cap registre. */
function formata(id) {
  Sheets.Spreadsheets.Values.update({ values: [CAPS] }, id, 'Registres!A1', { valueInputOption: 'RAW' });
  // columnes senceres: els totals continuen bé encara que s'afegeixin, s'ordenin o s'esborrin files
  const q = function (col, titol) {
    return '=IFERROR(QUERY(Registres!A:R,"select ' + col + ', count(A) where ' + col + ' <> \'\' and P <> \'sí\' group by ' + col +
      ' order by count(A) desc label ' + col + ' \'' + titol + '\', count(A) \'Registres\'",1),"' + titol + '")';
  };
  const si = 'Registres!P:P,"<>sí"';
  Sheets.Spreadsheets.Values.update({
    values: [
      ['Totals (sense repetits)', '', '', q('E', 'Municipi'), '', '', q('K', 'Curs acadèmic'), '', '', q('D', 'Tipus de centre')],
      ['Centres', '=COUNTIFS(Registres!B:B,"Centre",' + si + ')'],
      ['Alumnes declarats pels centres', '=SUMIFS(Registres!J:J,Registres!B:B,"Centre",' + si + ')'],
      ['Usuaris individuals', '=COUNTIFS(Registres!B:B,"Individual",' + si + ')'],
      ['Registres repetits', '=COUNTIF(Registres!P:P,"sí")'],
      [''],
      ['Eines que es fan servir', 'Registres']
    ].concat([4, 0, 1, 2, 3].map(function (i) { return [EINES[i], '=COUNTIFS(Registres!L:L,"*' + EINES[i] + '*",' + si + ')']; }))
  }, id, 'Totals!A1', { valueInputOption: 'USER_ENTERED' });
  const cap = { backgroundColor: { red: .09, green: .278, blue: .651 }, textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } } };
  const negreta = function (r, c0, c1) {
    return { repeatCell: { range: { sheetId: 2, startRowIndex: r, endRowIndex: r + 1, startColumnIndex: c0, endColumnIndex: c1 }, cell: { userEnteredFormat: cap }, fields: 'userEnteredFormat(backgroundColor,textFormat)' } };
  };
  const ample = function (full, c0, c1, px) {
    return { updateDimensionProperties: { range: { sheetId: full, dimension: 'COLUMNS', startIndex: c0, endIndex: c1 }, properties: { pixelSize: px }, fields: 'pixelSize' } };
  };
  const files = Sheets.Spreadsheets.get(id, { fields: 'sheets.properties' }).sheets.filter(function (s) { return s.properties.sheetId === 1; })[0].properties.gridProperties.rowCount;
  Sheets.Spreadsheets.batchUpdate({ requests: [
    { updateSheetProperties: { properties: { sheetId: 1, gridProperties: { rowCount: Math.max(1000, files) } }, fields: 'gridProperties.rowCount' } },
    { repeatCell: { range: { sheetId: 1, startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: cap }, fields: 'userEnteredFormat(backgroundColor,textFormat)' } },
    { repeatCell: { range: { sheetId: 1, startRowIndex: 1 }, cell: {}, fields: 'userEnteredFormat' } },
    { repeatCell: { range: { sheetId: 1, startRowIndex: 1, startColumnIndex: 0, endColumnIndex: 1 }, cell: { userEnteredFormat: { numberFormat: { type: 'DATE_TIME', pattern: 'dd/mm/yyyy hh:mm' } } }, fields: 'userEnteredFormat.numberFormat' } },
    negreta(0, 0, 2), negreta(0, 3, 5), negreta(0, 6, 8), negreta(0, 9, 11), negreta(6, 0, 2),
    ample(1, 0, 1, 130), ample(1, 2, 3, 240), ample(1, 3, 4, 120), ample(1, 5, 9, 190), ample(1, 10, 11, 115), ample(1, 11, 14, 220), ample(1, 16, 18, 220),
    ample(2, 0, 1, 230), ample(2, 3, 4, 170), ample(2, 6, 7, 140), ample(2, 9, 10, 140)
  ] }, id);
}

/** Treu els registres de prova (els que tenen el nom començat per «PROVA») i els seus PDF. */
function esborraProves() {
  const full = PropertiesService.getScriptProperties().getProperty('full');
  const files = Sheets.Spreadsheets.Values.get(full, 'Registres!A2:R').values || [], treu = [];
  files.forEach(function (f, i) {
    if (!/^PROVA /.test(f[5] || '')) return;
    const m = /\/d\/([\w-]+)\//.exec(f[16] || '');
    if (m) try { Drive.Files.update({ trashed: true }, m[1]); } catch (x) { console.warn(x); }
    treu.unshift({ deleteDimension: { range: { sheetId: 1, dimension: 'ROWS', startIndex: i + 1, endIndex: i + 2 } } });
  });
  if (treu.length) Sheets.Spreadsheets.batchUpdate({ requests: treu }, full);
  console.log('Proves esborrades: ' + treu.length);
}

function net(s, m) {
  return String(s === undefined || s === null ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, m);
}

/** Data i hora d'aquí, en el format numèric del full de càlcul. */
function ara() {
  return Date.parse(Utilities.formatDate(new Date(), ZONA, "yyyy-MM-dd'T'HH:mm:ss") + 'Z') / 86400000 + 25569;
}

function resposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

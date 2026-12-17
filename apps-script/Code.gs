/* ============================================================
   EDIFAST — Code.gs
   Backend del sitio: API pública de proyectos, formulario de
   contacto y panel de administración (Admin.html).

   Instalación (una sola vez):
   1. Crea un Google Sheet "EDIFAST Web" con la cuenta de Hernán.
   2. Extensiones → Apps Script. Pega Code.gs, Semilla.gs y Admin.html.
   3. Ejecuta configurar() y acepta los permisos. En el registro
      (Ver → Registros) aparece la clave del panel.
   4. Implementar → Nueva implementación → Aplicación web:
        Ejecutar como: Yo · Quién tiene acceso: Cualquier persona.
      Copia la URL (termina en /exec) y pégala en API_URL de config.js.
   5. Panel: esa misma URL + ?admin
   ============================================================ */

const HOJA_PROY = 'Proyectos';
const HOJA_SOL = 'Solicitudes';
const COLS = ['clave', 'titulo', 'categorias', 'sub', 'estado', 'etiqueta', 'ubicacion', 'anio', 'card', 'meta',
  'descripcion', 'alt', 'portada', 'fotos', 'destacado', 'orden', 'actualizado'];
const COLS_SOL = ['fecha', 'nombre', 'correo', 'telefono', 'ubicacion', 'tipo', 'mensaje', 'pagina', 'estado'];
const ESTADOS = ['en_curso', 'terminado', 'oculto'];
const CATEGORIAS = ['residencial', 'comercial', 'estructuras', 'industrial'];
const CACHE_API = 'api_proyectos_v1';

/* ============================================================
   Configuración inicial
   ============================================================ */
function configurar() {
  const ss = SpreadsheetApp.getActive();
  const hp = ss.getSheetByName(HOJA_PROY) || ss.insertSheet(HOJA_PROY);
  const hs = ss.getSheetByName(HOJA_SOL) || ss.insertSheet(HOJA_SOL);
  [[hp, COLS], [hs, COLS_SOL]].forEach(([h, cols]) => {
    h.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#0A0F2C').setFontColor('#ffffff');
    h.setFrozenRows(1);
  });

  if (hp.getLastRow() < 2) {
    const filas = SEMILLA.map((p) => aFila_(Object.assign({}, p, { actualizado: new Date() })));
    hp.getRange(2, 1, filas.length, COLS.length).setValues(filas);
    Logger.log('Se cargaron %s proyectos de la semilla.', filas.length);
  }

  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('CARPETA_FOTOS')) {
    const carpeta = DriveApp.createFolder('EDIFAST Web · Fotos de proyectos');
    props.setProperty('CARPETA_FOTOS', carpeta.getId());
  }
  if (!props.getProperty('CORREO_DESTINO')) props.setProperty('CORREO_DESTINO', 'info@edifast.net');
  if (!props.getProperty('ADMIN_CLAVE')) {
    const clave = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
    props.setProperty('ADMIN_CLAVE', clave);
    Logger.log('CLAVE DEL PANEL: %s  (cámbiala en Configuración del proyecto → Propiedades de la secuencia de comandos)', clave);
  }
  limpiarCache_();
  Logger.log('Listo. Ahora implementa como aplicación web.');
}

/* ============================================================
   Entradas web
   ============================================================ */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if ('admin' in p) {
    return HtmlService.createHtmlOutputFromFile('Admin')
      .setTitle('EDIFAST · Panel')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  if (p.accion === 'proyectos') return json_({ ok: true, proyectos: proyectosPublicos_() });
  return json_({ ok: true, servicio: 'EDIFAST API' });
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.accion === 'contacto') return json_(recibirContacto_(d));
    return json_({ ok: false, error: 'Acción no válida' });
  } catch (err) {
    return json_({ ok: false, error: 'Solicitud inválida' });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ============================================================
   Proyectos (lectura pública)
   ============================================================ */
function leerProyectos_() {
  const h = SpreadsheetApp.getActive().getSheetByName(HOJA_PROY);
  if (!h || h.getLastRow() < 2) return [];
  const datos = h.getRange(2, 1, h.getLastRow() - 1, COLS.length).getValues();
  return datos.filter((f) => f[0]).map(deFila_);
}

function proyectosPublicos_() {
  const cache = CacheService.getScriptCache();
  const c = cache.get(CACHE_API);
  if (c) return JSON.parse(c);
  const lista = leerProyectos_()
    .filter((p) => p.estado !== 'oculto')
    .map((p) => { delete p.actualizado; return p; });
  try { cache.put(CACHE_API, JSON.stringify(lista), 300); } catch (e) { /* >100 KB: sin caché */ }
  return lista;
}

function limpiarCache_() { CacheService.getScriptCache().remove(CACHE_API); }

function deFila_(f) {
  const o = {};
  COLS.forEach((c, i) => { o[c] = f[i]; });
  return {
    clave: String(o.clave),
    titulo: String(o.titulo || ''),
    cats: String(o.categorias || '').split(',').map((s) => s.trim()).filter(Boolean),
    sub: o.sub === true || String(o.sub).toUpperCase() === 'TRUE',
    estado: ESTADOS.indexOf(String(o.estado)) >= 0 ? String(o.estado) : 'terminado',
    etiqueta: String(o.etiqueta || ''),
    ubicacion: String(o.ubicacion || ''),
    anio: o.anio ? Number(o.anio) : '',
    card: String(o.card || ''),
    meta: String(o.meta || ''),
    descripcion: String(o.descripcion || ''),
    alt: String(o.alt || ''),
    portada: String(o.portada || ''),
    fotos: String(o.fotos || '').split(/\n+/).map((s) => s.trim()).filter(Boolean),
    destacado: o.destacado === true || String(o.destacado).toUpperCase() === 'TRUE',
    orden: o.orden === '' ? 999 : Number(o.orden),
    actualizado: o.actualizado instanceof Date ? o.actualizado.toISOString() : String(o.actualizado || ''),
  };
}

function aFila_(p) {
  const o = Object.assign({}, p, {
    categorias: (p.cats || []).join(', '),
    fotos: (p.fotos || []).join('\n'),
  });
  return COLS.map((c) => (o[c] === undefined || o[c] === null ? '' : o[c]));
}

/* ============================================================
   Formulario de contacto
   ============================================================ */
function recibirContacto_(d) {
  const limpiar = (s, max) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
  const nombre = limpiar(d.nombre, 120);
  const correo = limpiar(d.correo, 160);
  const telefono = limpiar(d.telefono, 40);
  const ubicacion = limpiar(d.ubicacion, 40);
  const tipo = limpiar(d.tipo, 80);
  const pagina = limpiar(d.pagina, 80);
  const mensaje = String(d.mensaje || '').trim().slice(0, 3000);

  if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return { ok: false, error: 'Completa nombre, correo válido y mensaje.' };
  }
  // Límite sencillo: un envío por correo cada 60 s
  const cache = CacheService.getScriptCache();
  const k = 'c_' + Utilities.base64EncodeWebSafe(correo.toLowerCase()).slice(0, 200);
  if (cache.get(k)) return { ok: true };
  cache.put(k, '1', 60);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActive().getSheetByName(HOJA_SOL)
      .appendRow([new Date(), nombre, correo, "'" + telefono, ubicacion, tipo, mensaje, pagina, 'Nueva']);
  } finally {
    lock.releaseLock();
  }

  const destino = PropertiesService.getScriptProperties().getProperty('CORREO_DESTINO') || 'info@edifast.net';
  const cuerpo = 'Nueva solicitud desde edifast.net\n\n'
    + 'Nombre: ' + nombre + '\nCorreo: ' + correo + '\nWhatsApp/Tel: ' + telefono
    + '\nUbicación: ' + ubicacion + '\nTipo de proyecto: ' + tipo + '\nPágina: ' + pagina
    + '\n\nMensaje:\n' + mensaje
    + '\n\nResponder por WhatsApp: https://wa.me/' + telefono.replace(/\D/g, '');
  MailApp.sendEmail({ to: destino, replyTo: correo, name: 'EDIFAST Web', subject: 'Nueva solicitud de cotización — ' + nombre, body: cuerpo });
  return { ok: true };
}

/* ============================================================
   Panel de administración (llamado con google.script.run)
   ============================================================ */
function adminLogin(clave) {
  const cache = CacheService.getScriptCache();
  const intentos = Number(cache.get('intentos') || 0);
  if (intentos >= 5) throw new Error('Demasiados intentos. Espera 10 minutos.');
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_CLAVE');
  if (!real || String(clave) !== real) {
    cache.put('intentos', String(intentos + 1), 600);
    throw new Error('Clave incorrecta.');
  }
  cache.remove('intentos');
  const token = Utilities.getUuid();
  cache.put('tk_' + token, '1', 21600);   // 6 horas
  return token;
}

function verificar_(token) {
  if (!token || !CacheService.getScriptCache().get('tk_' + token)) throw new Error('SESION_VENCIDA');
}

function adminDatos(token) {
  verificar_(token);
  const hs = SpreadsheetApp.getActive().getSheetByName(HOJA_SOL);
  let sol = [];
  if (hs.getLastRow() > 1) {
    const n = Math.min(150, hs.getLastRow() - 1);
    const ini = hs.getLastRow() - n + 1;
    sol = hs.getRange(ini, 1, n, COLS_SOL.length).getValues().map((f, i) => ({
      fila: ini + i,
      fecha: f[0] instanceof Date ? Utilities.formatDate(f[0], 'America/El_Salvador', 'dd/MM/yyyy HH:mm') : String(f[0]),
      nombre: f[1], correo: f[2], telefono: String(f[3]), ubicacion: f[4], tipo: f[5], mensaje: f[6], pagina: f[7], estado: f[8] || 'Nueva',
    })).reverse();
  }
  return { proyectos: leerProyectos_(), solicitudes: sol, categorias: CATEGORIAS };
}

function adminGuardar(token, p) {
  verificar_(token);
  if (!p || !String(p.titulo || '').trim()) throw new Error('El proyecto necesita un título.');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const h = SpreadsheetApp.getActive().getSheetByName(HOJA_PROY);
    const existentes = leerProyectos_();
    let clave = String(p.clave || '').trim();
    if (!clave) {
      clave = slug_(p.titulo);
      let n = 2, base = clave;
      while (existentes.some((x) => x.clave === clave)) clave = base + '-' + (n++);
    }
    const sub = !!p.sub;
    const cats = (p.cats || []).filter((c) => CATEGORIAS.indexOf(c) >= 0);
    const anio = p.anio ? Number(p.anio) : new Date().getFullYear();
    const ubic = String(p.ubicacion || 'El Salvador').trim();
    const catNombre = { residencial: 'Residencial', comercial: 'Comercial', estructuras: 'Estructuras', industrial: 'Industrial' }[cats[0]] || 'Obra';
    const fotos = (p.fotos || []).filter(Boolean);
    const portada = p.portada && fotos.indexOf(p.portada) >= 0 ? p.portada : (fotos[0] || '');
    const fila = aFila_({
      clave: clave,
      titulo: String(p.titulo).trim(),
      cats: cats,
      sub: sub,
      estado: ESTADOS.indexOf(p.estado) >= 0 ? p.estado : 'en_curso',
      etiqueta: sub ? 'Subcontrato especializado' : catNombre + ' · Directo',
      ubicacion: ubic,
      anio: anio,
      card: String(p.card || '').trim() || String(p.descripcion || '').slice(0, 60),
      meta: ubic + ' · ' + anio + ' · ' + (sub ? 'Subcontrato especializado' : 'Proyecto directo'),
      descripcion: String(p.descripcion || '').trim(),
      alt: String(p.alt || '').trim() || (String(p.titulo).trim() + ' — obra de EDIFAST en ' + ubic),
      portada: portada,
      fotos: fotos,
      destacado: !!p.destacado,
      orden: p.orden === '' || p.orden === undefined ? 999 : Number(p.orden),
      actualizado: new Date(),
    });
    const idx = existentes.findIndex((x) => x.clave === clave);
    if (idx >= 0) h.getRange(idx + 2, 1, 1, COLS.length).setValues([fila]);
    else h.appendRow(fila);
    limpiarCache_();
    return clave;
  } finally {
    lock.releaseLock();
  }
}

function adminEstado(token, clave, estado) {
  verificar_(token);
  if (ESTADOS.indexOf(estado) < 0) throw new Error('Estado no válido');
  const lista = leerProyectos_();
  const i = lista.findIndex((x) => x.clave === clave);
  if (i < 0) throw new Error('No se encontró el proyecto');
  const h = SpreadsheetApp.getActive().getSheetByName(HOJA_PROY);
  h.getRange(i + 2, COLS.indexOf('estado') + 1).setValue(estado);
  h.getRange(i + 2, COLS.indexOf('actualizado') + 1).setValue(new Date());
  limpiarCache_();
  return true;
}

function adminEliminar(token, clave) {
  verificar_(token);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const lista = leerProyectos_();
    const i = lista.findIndex((x) => x.clave === clave);
    if (i < 0) return true;
    lista[i].fotos.forEach(borrarFotoDrive_);
    SpreadsheetApp.getActive().getSheetByName(HOJA_PROY).deleteRow(i + 2);
    limpiarCache_();
    return true;
  } finally {
    lock.releaseLock();
  }
}

/* Recibe una foto ya comprimida en el navegador (base64 JPEG) */
function adminSubirFoto(token, nombre, base64) {
  verificar_(token);
  const id = PropertiesService.getScriptProperties().getProperty('CARPETA_FOTOS');
  const carpeta = DriveApp.getFolderById(id);
  const limpio = String(nombre || 'foto').replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-').slice(0, 60);
  const blob = Utilities.newBlob(Utilities.base64Decode(base64), 'image/jpeg', limpio + '-' + Date.now() + '.jpg');
  const archivo = carpeta.createFile(blob);
  archivo.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + archivo.getId();
}

function adminQuitarFoto(token, url) {
  verificar_(token);
  borrarFotoDrive_(url);
  return true;
}

function adminSolicitud(token, fila, estado) {
  verificar_(token);
  const h = SpreadsheetApp.getActive().getSheetByName(HOJA_SOL);
  if (fila < 2 || fila > h.getLastRow()) throw new Error('Fila no válida');
  h.getRange(fila, COLS_SOL.indexOf('estado') + 1).setValue(estado);
  return true;
}

function borrarFotoDrive_(url) {
  const m = String(url || '').match(/lh3\.googleusercontent\.com\/d\/([\w-]+)/);
  if (!m) return;   // fotos de Hostinger: no se tocan
  try { DriveApp.getFileById(m[1]).setTrashed(true); } catch (e) { /* ya no existe */ }
}

function slug_(t) {
  return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'proyecto';
}

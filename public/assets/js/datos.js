/* ============================================================
   EDIFAST — datos.js (módulo)
   1) Refresca el portafolio con lo último del panel (Apps Script).
   2) Envía el formulario de contacto al Apps Script.
   El HTML ya viene con los proyectos del último build, así que
   si el API falla el sitio sigue mostrando todo.
   ============================================================ */
import { cuadricula, datosLightbox, terminados, enCurso, destacados, porClaves } from './tarjetas.js';

const API = window.EDIFAST_API || '';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const CACHE_KEY = 'edifast_proyectos_v1';
const CACHE_MIN = 10;

/* ---------- Portafolio ---------- */
async function obtenerProyectos() {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (c && Date.now() - c.t < CACHE_MIN * 60000) return c.datos;
  } catch (_) { /* almacenamiento no disponible */ }
  const ctrl = new AbortController();
  const corte = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(API + '?accion=proyectos', { signal: ctrl.signal });
    const j = await r.json();
    if (!j.ok || !Array.isArray(j.proyectos)) return null;
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), datos: j.proyectos })); } catch (_) {}
    return j.proyectos;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(corte);
  }
}

function firma(grid) {
  return $$('.proyecto', grid).map((p) => p.dataset.clave).join(',');
}

function pintar(grid, lista, conDestacado) {
  const nueva = lista.map((p) => p.clave).join(',');
  if (nueva === firma(grid) && !grid.dataset.forzar) return false;   // nada cambió
  grid.innerHTML = cuadricula(lista, conDestacado);
  if (window.EDIFAST_revelar) window.EDIFAST_revelar(grid);
  return true;
}

async function refrescarPortafolio() {
  const grids = $$('[data-grid]');
  if (!API || !grids.length) return;
  const todos = await obtenerProyectos();
  if (!todos) return;

  window.PROYECTOS = Object.assign(window.PROYECTOS || {}, datosLightbox(todos));

  for (const g of grids) {
    const tipo = g.dataset.grid;
    if (tipo === 'destacados') pintar(g, destacados(todos), true);
    else if (tipo === 'terminados') pintar(g, terminados(todos), true);
    else if (tipo === 'claves') pintar(g, porClaves(todos, (g.dataset.claves || '').split(',')), false);
    else if (tipo === 'en-curso') {
      const curso = enCurso(todos);
      pintar(g, curso, false);
      const sec = g.closest('[data-seccion-curso]');
      if (sec) sec.hidden = curso.length === 0;
    }
  }

  const cont = $('[data-contadores]');
  if (cont) {
    const t = terminados(todos), d = t.filter((p) => !p.sub).length;
    const set = (k, v) => { const el = $(`[data-n="${k}"]`, cont); if (el) el.textContent = v; };
    set('total', t.length); set('directos', d); set('subs', t.length - d);
  }
  if (window.EDIFAST_prepararTarjetas) window.EDIFAST_prepararTarjetas();
  if (window.EDIFAST_observarMovimiento) window.EDIFAST_observarMovimiento();
  if (window.EDIFAST_refiltrar) window.EDIFAST_refiltrar();
}

/* ---------- Formulario de contacto ---------- */
function iniciarFormulario() {
  const form = $('#form-contacto');
  if (!form) return;
  const aviso = $('[data-aviso]');
  const boton = $('button[type=submit]', form);
  const inicio = Date.now();

  const mostrar = (tipo, texto) => {
    aviso.hidden = false;
    aviso.className = 'aviso ' + tipo;
    aviso.textContent = texto;
    aviso.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.nombre?.trim() || !d.mensaje?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo || '') || !d.telefono?.trim()) {
      mostrar('error', 'Por favor completa nombre, correo válido, teléfono y mensaje.');
      return;
    }
    if (!form.acepto.checked) { mostrar('error', 'Debes aceptar que te contactemos para enviar la solicitud.'); return; }
    // Anti-spam: honeypot lleno o envío en menos de 3 s → se ignora en silencio
    if (d.sitio_web || Date.now() - inicio < 3000) { mostrar('ok', '¡Gracias! Recibimos tu solicitud.'); form.reset(); return; }

    const texto = `Hola EDIFAST, soy ${d.nombre}.\nCorreo: ${d.correo}\nTel: ${d.telefono}\nUbicación: ${d.ubicacion || '-'}\nProyecto: ${d.tipo || '-'}\n\n${d.mensaje}`;
    const respaldoWA = () => window.open(`https://wa.me/50364568536?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');

    if (!API) { respaldoWA(); return; }

    boton.disabled = true;
    const original = boton.innerHTML;
    boton.textContent = 'Enviando…';
    try {
      // text/plain evita la verificación CORS previa que Apps Script no responde
      const r = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'contacto', nombre: d.nombre, correo: d.correo, telefono: d.telefono,
          ubicacion: d.ubicacion, tipo: d.tipo, mensaje: d.mensaje, pagina: location.pathname,
        }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'Error');
      mostrar('ok', '¡Gracias! Recibimos tu solicitud y te contactaremos pronto. Si es urgente, escríbenos por WhatsApp.');
      form.reset();
    } catch (err) {
      mostrar('error', 'No se pudo enviar el formulario. Te abrimos WhatsApp con tu mensaje para que no se pierda.');
      respaldoWA();
    } finally {
      boton.disabled = false;
      boton.innerHTML = original;
    }
  });
}

/* ---------- Año del pie ---------- */
$$('[data-anio]').forEach((el) => { el.textContent = new Date().getFullYear(); });

iniciarFormulario();
refrescarPortafolio();

/* ============================================================
   EDIFAST — tarjetas.js
   Código compartido: lo usa build.js (Node) para generar el HTML
   y el navegador para refrescar el portafolio con datos del panel.
   ============================================================ */

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Fotos de Drive (lh3) admiten tamaño en la URL; las de Hostinger se usan tal cual */
export function tam(url, ancho) {
  if (!url) return '';
  return /lh3\.googleusercontent\.com\/d\//.test(url) ? url.replace(/=w\d+$/, '') + '=w' + ancho : url;
}

/* Clases de cuadrícula (3 columnas) para que no queden huecos */
export function clasesGrid(n, conDestacado) {
  const clases = new Array(n).fill('');
  if (!n) return clases;
  if (n === 1 && !conDestacado) { clases[0] = 'completo'; return clases; }
  let celdas = n, i = 0;
  if (conDestacado && n >= 3) { clases[0] = 'destacado'; celdas += 1; i = 1; }
  let faltan = (3 - (celdas % 3)) % 3;
  for (let k = clases.length - 1; k >= i && faltan > 0; k--) { clases[k] = 'ancho'; faltan--; }
  return clases;
}

/* Texto del tipo de obra, dicho con claridad (directo / subcontrato / en obra ahora) */
export function tipo(p) {
  if (p.estado === 'en_curso') return { texto: 'En obra ahora', clase: 'curso' };
  return p.sub ? { texto: 'Subcontrato especializado', clase: 'sub' } : { texto: 'Proyecto directo', clase: '' };
}

function lugarAnio(p) {
  return [p.ubicacion, p.anio].filter(Boolean).join(', ');
}

export function tarjeta(p, clase = '') {
  const cats = [...(p.cats || []), p.sub ? '' : 'directo', p.estado === 'en_curso' ? 'en-curso' : ''].filter(Boolean).join(' ');
  const t = tipo(p);
  const nFotos = (p.fotos || []).length;
  const detalle = p.descripcion || p.card || '';
  return `<article class="proyecto ${clase}" data-cat="${esc(cats)}" data-clave="${esc(p.clave)}">`
    + `<div class="proyecto-foto"><img src="${esc(tam(p.portada || (p.fotos || [])[0], 900))}" alt="${esc(p.alt || p.titulo)}" loading="lazy">`
    + (nFotos > 1 ? `<span class="proyecto-fotos"><svg class="ico" aria-hidden="true"><use href="#i-camara"/></svg>${nFotos} fotos</span>` : '')
    + `</div><div class="proyecto-pie"><h3>${esc(p.titulo)}</h3><p>${esc(detalle)}${lugarAnio(p) ? '. ' + esc(lugarAnio(p)) + '.' : ''}</p>`
    + `<span class="proyecto-tipo ${t.clase}">${t.texto}</span></div></article>`;
}

export function cuadricula(lista, conDestacado = false) {
  const clases = clasesGrid(lista.length, conDestacado);
  return lista.map((p, i) => tarjeta(p, clases[i])).join('\n');
}

/* Datos que necesita el lightbox */
export function datosLightbox(lista) {
  const out = {};
  for (const p of lista) {
    out[p.clave] = {
      titulo: p.titulo,
      meta: p.meta || '',
      descripcion: p.descripcion || '',
      fotos: (p.fotos && p.fotos.length ? p.fotos : [p.portada]).map((f) => tam(f, 1600)),
    };
  }
  return out;
}

/* Selecciones que usa cada grilla del sitio */
export const terminados = (todos) => todos.filter((p) => p.estado === 'terminado').sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999));
export const enCurso = (todos) => todos.filter((p) => p.estado === 'en_curso').sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999));
export const destacados = (todos, max = 8) => terminados(todos).filter((p) => p.destacado).slice(0, max);
export const porClaves = (todos, claves) => claves.map((c) => todos.find((p) => p.clave === c && p.estado === 'terminado')).filter(Boolean);

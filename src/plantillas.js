/* ============================================================
   EDIFAST — plantillas.js
   Piezas compartidas por todas las páginas (head, menú, pie…).
   ============================================================ */
import { readFileSync } from 'node:fs';
import { SITIO, wa } from './config.js';
import { SERVICIOS } from './servicios.js';
import { esc, datosLightbox } from '../public/assets/js/tarjetas.js';

const SPRITE = readFileSync(new URL('./sprite.html', import.meta.url), 'utf8');
const VERSION = Date.now().toString(36);   // evita caché vieja de CSS/JS en cada build

export const ico = (id, clase = 'ico') => `<svg class="${clase}" aria-hidden="true"><use href="#${id}"/></svg>`;

/* ---------- Datos estructurados ---------- */
const EMPRESA = {
  '@type': 'GeneralContractor', '@id': SITIO.url + '/#empresa',
  name: 'EDIFAST', alternateName: 'EDIFAST Ingeniería y Arquitectura',
  url: SITIO.url + '/', email: SITIO.email, telephone: SITIO.telLink,
  image: SITIO.url + '/assets/img/hero.jpg', logo: SITIO.url + '/assets/img/logo-blanco.png',
  description: 'Constructora salvadoreña de ingeniería y arquitectura: diseño, construcción, remodelación y estructuras metálicas en todo El Salvador.',
  priceRange: '$$',
  address: { '@type': 'PostalAddress', addressLocality: 'San Salvador', addressRegion: 'San Salvador', addressCountry: 'SV' },
  areaServed: { '@type': 'Country', name: 'El Salvador' },
  founder: { '@type': 'Person', name: SITIO.fundador, sameAs: SITIO.in },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '12:00' },
  ],
  sameAs: [SITIO.ig, SITIO.fb, SITIO.in],
};

export function faqSchema(faqs, id) {
  return { '@type': 'FAQPage', '@id': SITIO.url + id, mainEntity: faqs.map((f) => ({
    '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r.replace(/<[^>]+>/g, '') },
  })) };
}

/* ---------- <head> + apertura de <body> ---------- */
export function head(p) {
  const canonical = SITIO.url + (p.ruta || '/');
  const grafo = [EMPRESA];
  if (p.migas) grafo.push({ '@type': 'BreadcrumbList', itemListElement: p.migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m[0], item: SITIO.url + m[1] })) });
  grafo.push(...(p.schema || []));
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="es-SV" class="no-js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descripcion)}">
<meta name="robots" content="${p.robots || 'index, follow'}">
<meta name="theme-color" content="#1D2228">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="EDIFAST">
<meta property="og:locale" content="es_SV">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.descripcion)}">
<meta property="og:image" content="${SITIO.url}${p.ogImagen || '/assets/img/hero.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
${p.precargar ? `<link rel="preload" as="image" href="${p.precargar}">\n` : ''}<link rel="stylesheet" href="/assets/css/styles.css?v=${VERSION}">
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<script type="application/ld+json">${ld}</script>
</head>
<body>
<div class="cortina" aria-hidden="true"><div class="cortina-logo"><img src="/assets/img/logo-blanco.png" alt="" width="150" height="40"></div></div>
${SPRITE}`;
}

/* ---------- Menú ---------- */
export function header(p) {
  const act = (k) => (p.nav === k ? ' class="activo" aria-current="page"' : '');
  const subs = SERVICIOS.map((s) => `<a href="/${s.slug}"${p.ruta === '/' + s.slug ? ' aria-current="page"' : ''}>${ico(s.icono)}${esc(s.nombre)}</a>`).join('\n          ');
  return `
<header class="header">
  <div class="container">
    <a href="/" class="logo"><img src="/assets/img/logo-blanco.png" alt="EDIFAST, inicio" width="150" height="34"></a>
    <nav class="nav" id="nav" aria-label="Principal">
      <div class="nav-grupo${p.nav === 'servicios' ? ' activo' : ''}">
        <button class="nav-desplegar" aria-expanded="false" aria-controls="sub-servicios">Servicios ${ico('i-chev')}</button>
        <div class="nav-sub" id="sub-servicios">
          ${subs}
        </div>
      </div>
      <a href="/proyectos"${act('proyectos')}>Obras</a>
      <a href="/construir-desde-usa"${act('diaspora')}>Si vives en USA</a>
      <a href="/nosotros"${act('nosotros')}>Nosotros</a>
      <a href="/contacto#formulario" class="btn btn-azul">Pedir cotización</a>
      <a href="tel:${SITIO.telLink}" class="nav-tel">Llamar al ${SITIO.tel}</a>
    </nav>
    <button class="hamburguesa" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
  </div>
</header>`;
}

/* ---------- Cierre de página: contacto directo ---------- */
export function cierre(titulo = '¿Qué quieres construir?', texto = 'Cuéntanos tu idea, dónde está el terreno y tu presupuesto aproximado. Te respondemos en menos de 24 horas hábiles y la primera cotización no tiene costo.') {
  return `
<section class="seccion oscuro">
  <div class="container cierre">
    <div>
      <h2>${titulo}</h2>
      <p>${esc(texto)}</p>
    </div>
    <div class="cierre-datos">
      <a class="ws" href="${esc(wa())}" target="_blank" rel="noopener">${ico('s-ws', 'ico ico-relleno')}<div>Escribir por WhatsApp<span>${SITIO.tel}</span></div></a>
      <a href="/contacto#formulario">${ico('i-file')}<div>Llenar el formulario<span>Para enviar detalles y fotos del terreno</span></div></a>
      <a href="tel:${SITIO.telLink}">${ico('i-phone')}<div>Llamar<span>${SITIO.horario[0]}</span></div></a>
    </div>
  </div>
</section>`;
}

export const PASOS_PROCESO = [
  ['Visita y consulta', 'Conversamos sobre tu idea, el terreno y tu presupuesto. En persona o por videollamada, sin costo.'],
  ['Diseño y planos', 'Anteproyecto, planos técnicos y renders 3D para que veas tu proyecto antes de construirlo.'],
  ['Presupuesto por partidas', 'Cada etapa con sus materiales, su precio y su tiempo, por escrito.'],
  ['Obra con reportes', 'Cada semana recibes fotos y videos del avance. Pagas cada etapa cuando la ves terminada.'],
  ['Entrega y garantía', 'Revisión final contigo, manual de mantenimiento y garantía escrita.'],
];
export function proceso(titulo = 'Cómo trabajamos, paso a paso') {
  return `
<section class="seccion oscuro" id="proceso">
  <div class="container">
    <div class="cabecera">
      <h2>${titulo}</h2>
      <p>El mismo proceso para una ampliación de un cuarto o para una casa de dos niveles.</p>
    </div>
    <ol class="proceso">
      ${PASOS_PROCESO.map((s, i) => `<li class="paso"><span class="paso-n">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;
}

export function faqHtml(faqs) {
  return `<div class="faq">${faqs.map((f) => `
      <div class="faq-item"><button class="faq-preg">${esc(f.p)} <span class="mas" aria-hidden="true"></span></button><div class="faq-resp"><div><p>${f.html || esc(f.r)}</p></div></div></div>`).join('')}
    </div>`;
}

export function marcas() {
  return `
<div class="marcas">
  <div class="container">
    <p>Nuestro equipo ha trabajado en obras para <strong>Starbucks</strong>, <strong>Century Tower</strong>, <strong>KICKS</strong>, <strong>Interjet</strong>, <strong>UCA</strong>, <strong>Escuela Británica de Cuscatlán</strong> y <strong>Autofácil</strong>, como contratista directo o subcontratista especializado.</p>
  </div>
</div>`;
}

/* Encabezado de páginas internas: texto a la izquierda, foto de obra real a la derecha */
export function cabeza({ migas, h1, texto, extra = '', foto = '', fotoAlt = '' }) {
  return `
<section class="cabeza">
  <div class="container cabeza-grid">
    <div>
      <p class="migas">${migas}</p>
      <h1>${h1}</h1>
      <p class="intro">${texto}</p>
      ${extra}
    </div>
    ${foto ? `<div class="cabeza-foto"><img src="${esc(foto)}" alt="${esc(fotoAlt)}"></div>` : ''}
  </div>
</section>`;
}

/* Obras en curso: solo aparece si hay obras activas (el JS la refresca con el panel) */
export function seccionEnCurso(lista, cuadriculaHtml) {
  return `
<section class="seccion" id="obras-en-curso" data-seccion-curso${lista.length ? '' : ' hidden'}>
  <div class="container">
    <div class="cabecera">
      <h2>En obra ahora mismo</h2>
      <p>Proyectos que nuestro equipo está construyendo en este momento. Se actualizan desde la obra.</p>
    </div>
    <div class="grid-proyectos" data-grid="en-curso">${cuadriculaHtml}</div>
  </div>
</section>`;
}

/* ---------- Pie + lightbox + scripts ---------- */
export function footer(p, proyectosPagina = []) {
  const lb = proyectosPagina.length ? `
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Fotos del proyecto">
  <button class="lb-btn lb-cerrar" aria-label="Cerrar">✕</button>
  <div class="lb-caja">
    <img class="lb-img" src="data:," alt="">
    <div class="lb-info">
      <div><p class="lb-meta"></p><h3 class="lb-titulo"></h3><p class="lb-des"></p></div>
      <div class="lb-controles">
        <span class="lb-contador"></span>
        <button class="lb-btn lb-ant" aria-label="Foto anterior">‹</button>
        <button class="lb-btn lb-sig" aria-label="Foto siguiente">›</button>
      </div>
    </div>
  </div>
</div>` : '';
  const datos = JSON.stringify(datosLightbox(proyectosPagina)).replace(/</g, '\\u003c');
  return `${lb}

<footer class="footer">
  <div class="container">
    <div class="grid-footer">
      <div>
        <a href="/" class="logo"><img src="/assets/img/logo-blanco.png" alt="EDIFAST" width="150" height="34" loading="lazy"></a>
        <p>Constructora salvadoreña de ingeniería y arquitectura. Diseño, obra, remodelación y estructuras metálicas en todo el país.</p>
        <div class="redes">
          <a href="${SITIO.ig}" target="_blank" rel="noopener" aria-label="Instagram de EDIFAST">${ico('s-ig', '')}</a>
          <a href="${SITIO.fb}" target="_blank" rel="noopener" aria-label="Facebook de EDIFAST">${ico('s-fb', '')}</a>
          <a href="${SITIO.in}" target="_blank" rel="noopener" aria-label="LinkedIn de Hernán Pineda">${ico('s-in', '')}</a>
        </div>
      </div>
      <div>
        <h3>Servicios</h3>
        <ul>
          ${SERVICIOS.map((s) => `<li><a href="/${s.slug}">${esc(s.nombre)}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <h3>EDIFAST</h3>
        <ul>
          <li><a href="/proyectos">Obras</a></li>
          <li><a href="/construir-desde-usa">Si vives en USA</a></li>
          <li><a href="/nosotros">Nosotros</a></li>
          <li><a href="/#calculadora">Calcular costo de construcción</a></li>
          <li><a href="/contacto">Contacto</a></li>
        </ul>
      </div>
      <div>
        <h3>Contacto</h3>
        <ul>
          <li><a href="tel:${SITIO.telLink}">${SITIO.tel}</a></li>
          <li><a href="mailto:${SITIO.email}">${SITIO.email}</a></li>
          <li>${SITIO.ciudad}</li>
          <li>${SITIO.horario.join('<br>')}</li>
        </ul>
      </div>
    </div>
    <div class="linea-footer">
      <span>© <span data-anio>${new Date().getFullYear()}</span> EDIFAST. NRC y registro mercantil al día.</span>
      <span>Hecho en El Salvador</span>
    </div>
  </div>
</footer>

<a class="ws-flotante" href="${esc(wa())}" target="_blank" rel="noopener" aria-label="Escribir a EDIFAST por WhatsApp">${ico('s-ws', '')}</a>

<script>window.PROYECTOS = ${datos}; window.EDIFAST_API = ${JSON.stringify(SITIO.API_URL)};</script>
<script src="/assets/js/main.js?v=${VERSION}"></script>
<script src="/assets/js/vendor/lenis.min.js"></script>
<script src="/assets/js/movimiento.js?v=${VERSION}"></script>
<script type="module" src="/assets/js/datos.js?v=${VERSION}"></script>
</body>
</html>
`;
}

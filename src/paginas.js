/* ============================================================
   EDIFAST — paginas.js
   Cada función devuelve { archivo, html } de una página.
   `todos` = lista de proyectos (del panel o de la semilla).
   ============================================================ */
import { SITIO, wa } from './config.js';
import { SERVICIOS } from './servicios.js';
import { PROYECTOS_SEMILLA } from './proyectos-semilla.js';
import { head, header, footer, cierre, proceso, faqHtml, faqSchema, marcas, cabeza, seccionEnCurso, ico } from './plantillas.js';
import { esc, cuadricula, terminados, enCurso, destacados, porClaves } from '../public/assets/js/tarjetas.js';

const IMG = '/assets/img/proyectos/';
/* Foto de muestra de cada servicio (primera obra relacionada) para la vista previa al pasar el cursor */
const fotoServicio = (s) => {
  const p = (s.proyectos || []).map((k) => PROYECTOS_SEMILLA.find((x) => x.clave === k)).find((x) => x && x.portada);
  return p ? ` data-foto="${esc(p.portada)}"` : '';
};
const FOTO_HERO = IMG + 'hero_foto.jpg';

const filtros = (conDirecto = false) => `
    <div class="filtros" role="group" aria-label="Filtrar obras">
      <button class="filtro activo" data-filtro="todos" aria-pressed="true">Todas</button>
      <button class="filtro" data-filtro="residencial" aria-pressed="false">Casas</button>
      <button class="filtro" data-filtro="comercial" aria-pressed="false">Comercios</button>
      <button class="filtro" data-filtro="estructuras" aria-pressed="false">Estructuras metálicas</button>
      <button class="filtro" data-filtro="industrial" aria-pressed="false">Industria</button>${conDirecto ? `
      <button class="filtro" data-filtro="directo" aria-pressed="false">Solo proyectos directos</button>` : ''}
    </div>`;

const lista = (items, clase = '') => `<ul class="lista-check ${clase}">${items.map((l) => `<li>${ico('i-check')}<span>${l}</span></li>`).join('')}</ul>`;
const btnWs = (msg, texto = 'Escribir por WhatsApp') => `<a class="btn btn-ws" href="${esc(wa(msg))}" target="_blank" rel="noopener">${ico('s-ws', '')} ${texto}</a>`;

/* ---------- Reporte semanal de ejemplo (pieza central del sitio) ---------- */
const HITOS = ['Anticipo y trazo', 'Fundaciones', 'Paredes primer nivel', 'Losa', 'Paredes segundo nivel', 'Techo', 'Instalaciones y acabados', 'Entrega'];
const ACTUAL = 4;   // índice del hito en curso en el ejemplo
function reporteSemanal() {
  return `
<section class="seccion seccion-concreto" id="reportes">
  <div class="container obra-semana">
    <div>
      <h2>Ves tu obra cada semana, aunque estés lejos</h2>
      <p class="intro">Cada sábado te mandamos por WhatsApp fotos, un video corto y el avance de la obra. Pagas cada etapa cuando ya la viste terminada, no antes.</p>
      <ol class="hitos" aria-label="Etapas de pago de una casa de dos niveles">
        ${HITOS.map((h, i) => `<li class="hito${i < ACTUAL ? ' hecho' : i === ACTUAL ? ' actual' : ''}">${h}${i === ACTUAL ? ' (en curso)' : ''}</li>`).join('\n        ')}
      </ol>
      <p class="hitos-nota">Las etapas y los pagos quedan escritos en el contrato antes de empezar.</p>
    </div>
    <div>
      <figure class="reporte" data-observar>
        <div class="reporte-cab"><img src="/assets/img/logo-blanco.png" alt=""><div><strong>EDIFAST</strong><span>Reporte de obra</span></div></div>
        <div class="reporte-cuerpo">
          <div class="burbuja">
            <div class="reporte-fotos">
              <img src="${IMG}muro-02.jpg" alt="Paredes de bloque en construcción">
              <img src="${IMG}techo-residencial-01.jpg" alt="Instalación de techo">
              <img class="video" src="${IMG}clinica-quezaltepeque-02.jpg" alt="Video del equipo en obra">
            </div>
            <h4>Casa de dos niveles, semana 14</h4>
            Terminamos la losa del segundo nivel. Esta semana levantamos paredes del segundo nivel.
            <div class="avance">
              <div class="avance-fila"><span>Avance de obra</span><span>62 %</span></div>
              <div class="avance-barra" style="--avance:62%"><span></span></div>
            </div>
            <span class="hora">sáb 9:12</span>
          </div>
          <div class="burbuja">Próximo pago: al terminar paredes del segundo nivel (etapa 5 de 8). Te mandamos fotos antes de cobrarlo.<span class="hora">sáb 9:13</span></div>
        </div>
      </figure>
      <p class="reporte-pie">Ejemplo de cómo se ve un reporte semanal.</p>
    </div>
  </div>
</section>`;
}

/* ============================== INICIO ============================== */
const FAQS_INICIO = [
  { p: '¿Cuánto cuesta construir una casa en El Salvador?',
    r: 'Depende de la ubicación, el área, los acabados y el diseño. Como referencia, una construcción residencial estándar está entre $600 y $900 por m², sin contar el terreno. Con acabados básicos puede bajar a $400–$600 por m², y con acabados premium pasar de $1,400 por m².',
    html: 'Depende de la ubicación, el área, los acabados y el diseño. Como referencia, una construcción residencial estándar está entre $600 y $900 por m², sin contar el terreno. Con acabados básicos puede bajar a $400–$600 por m², y con acabados premium pasar de $1,400 por m². Prueba la <a href="#calculadora">calculadora</a> para una primera idea.' },
  { p: 'Vivo en Estados Unidos. ¿Pueden construir mi casa sin que yo esté?',
    r: 'Sí. Trabajamos con contrato firmado, pagos por etapa y un reporte semanal con fotos y video por WhatsApp. Coordinamos llamadas en tu horario y hacemos los trámites locales en El Salvador.',
    html: 'Sí. Trabajamos con contrato firmado, pagos por etapa y un reporte semanal con fotos y video por WhatsApp. Coordinamos llamadas en tu horario y hacemos los trámites locales en El Salvador. <a href="/construir-desde-usa">Así funciona</a>.' },
  { p: '¿Cuánto tarda construir una casa?', r: 'Una vivienda de 150 a 250 m² toma entre 6 y 10 meses de obra. El diseño, los planos y los permisos suelen tomar de 1 a 2 meses antes. Te entregamos el cronograma por escrito antes de empezar.' },
  { p: '¿Hacen el diseño o solo construyen?', r: 'Las dos cosas. Si ya tienes planos, los revisamos y construimos. Si no, hacemos anteproyecto, planos arquitectónicos y técnicos (estructural, eléctrico e hidrosanitario) y renders 3D.' },
  { p: '¿Cómo se paga?', r: 'Por etapas, ligadas al avance real: un anticipo, pagos al terminar cada etapa (fundaciones, paredes, techo, instalaciones, acabados) y un pago final contra entrega. Aceptamos transferencia local e internacional.' },
  { p: '¿Qué cubre la garantía?', r: 'La garantía es escrita y cubre defectos estructurales, instalaciones eléctricas e hidrosanitarias, filtraciones y acabados. El plazo cambia según el componente y queda firmado en el contrato.' },
  { p: '¿En qué zonas trabajan?', r: 'En todo El Salvador. La oficina está en San Salvador. Si la obra está fuera del área metropolitana, el costo de traslado aparece por separado en la cotización.' },
  { p: '¿La cotización tiene costo?', r: 'No. La consulta y la cotización inicial son gratis. Solo se cobra cuando contratas el diseño con planos formales o firmas el contrato de obra.' },
];

const TESTIMONIOS = [
  ['Marvin Rivera', 'Construyó su casa viviendo en Houston, Texas', 'Construyeron mi casa con un nivel de detalle excelente. Cada semana me mandaban fotos y videos del avance. Vivo en Houston y nunca me sentí lejos del proyecto.'],
  ['Carolina López', 'Remodelación de cocina y baños en Santa Tecla', 'Remodelamos la cocina y dos baños. El presupuesto fue claro desde el inicio, sin sorpresas. Cumplieron con los tiempos prometidos.'],
  ['José Martínez', 'Bodega en Soyapango', 'Construyeron nuestra bodega en Soyapango. Equipo serio, respondieron a cada pregunta. Lo recomiendo para proyectos comerciales sin dudar.'],
];

export function inicio(todos) {
  const dest = destacados(todos);
  const curso = enCurso(todos);
  const p = {
    titulo: 'Constructora en El Salvador | EDIFAST · Ingeniería y Arquitectura',
    descripcion: 'Constructora salvadoreña: diseño, construcción de casas, remodelaciones y estructuras metálicas en todo El Salvador. Pagos por etapa, reporte semanal con fotos y garantía escrita. También para salvadoreños en USA.',
    ruta: '/', precargar: FOTO_HERO,
    schema: [
      { '@type': 'WebSite', '@id': SITIO.url + '/#sitio', url: SITIO.url + '/', name: 'EDIFAST', inLanguage: 'es-SV', publisher: { '@id': SITIO.url + '/#empresa' } },
      faqSchema(FAQS_INICIO, '/#faq'),
    ],
  };
  const html = head(p) + header(p) + `
<main>
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-texto">
      <h1>Construimos y remodelamos en todo El Salvador</h1>
      <p>Casas, locales y estructuras metálicas, desde el diseño hasta la entrega. Con presupuesto por etapas, garantía escrita y fotos de tu obra cada semana, también si vives en Estados Unidos.</p>
      <div class="acciones">
        <a href="/contacto#formulario" class="btn btn-azul">Pedir cotización gratis</a>
        ${btnWs('Hola EDIFAST, quiero cotizar un proyecto.')}
      </div>
    </div>
    <figure class="hero-foto">
      <img src="${FOTO_HERO}" alt="Residencia de dos niveles renovada por EDIFAST" fetchpriority="high">
      <figcaption>Renovación de residencia de dos niveles, 2026</figcaption>
    </figure>
  </div>
</section>

<div class="compromisos">
  <ul class="container">
    <li>${ico('i-receipt')}Presupuesto por etapas, por escrito, antes de empezar</li>
    <li>${ico('i-pago')}Pagas cada etapa cuando la ves terminada</li>
    <li>${ico('i-shield')}Garantía escrita al entregar la obra</li>
  </ul>
</div>
${marcas()}

<section class="seccion" id="servicios">
  <div class="container">
    <div class="cabecera">
      <h2>Qué construimos</h2>
      <p>Un solo equipo para diseñar, construir y supervisar. Elige el tipo de obra para ver qué incluye y trabajos parecidos.</p>
    </div>
    <div class="servicios-lista">${SERVICIOS.map((s) => `
      <a class="servicio-fila" href="/${s.slug}"${fotoServicio(s)}>${ico(s.icono)}<h3>${esc(s.nombre)}</h3><p>${esc(s.resumen)}</p>${ico('i-ir', 'ico ir')}</a>`).join('')}
    </div>
  </div>
</section>
${reporteSemanal()}
${seccionEnCurso(curso, cuadricula(curso))}
<section class="seccion" id="portafolio">
  <div class="container">
    <div class="cabecera">
      <h2>Obras terminadas</h2>
      <p>Fotos de obras reales. Indicamos cuáles hicimos como contratista directo y en cuáles participamos como subcontratista dentro de una obra más grande.</p>
    </div>
    ${filtros()}
    <div class="grid-proyectos" data-grid="destacados">${cuadricula(dest, true)}</div>
    <p class="mas-proyectos"><a class="enlace" href="/proyectos">Ver todas las obras</a></p>
  </div>
</section>

<section class="seccion seccion-concreto" id="diseno">
  <div class="container diseno">
    <div>
      <h2>Antes de construir, lo ves en 3D</h2>
      <p>Diseñamos el proyecto y te mostramos cómo va a quedar antes de poner el primer bloque. Mueve la barra para comparar el diseño de Interjet con la obra que entregamos.</p>
      <a href="/diseno-arquitectonico" class="enlace">Diseño arquitectónico y planos</a>
    </div>
    <div class="comparador">
      <img src="${IMG}interjet-01.jpg" alt="Obra terminada: celosías metálicas para Interjet" loading="lazy">
      <img class="comp-antes" src="${IMG}interjet-04.jpg" alt="Diseño 3D de las celosías para Interjet" loading="lazy">
      <span class="comp-etq izq">Diseño 3D</span>
      <span class="comp-etq der">Obra entregada</span>
      <span class="comp-linea"></span>
      <span class="comp-tirador" aria-hidden="true">⇆</span>
      <input type="range" min="0" max="100" value="50" aria-label="Comparar diseño 3D con la obra entregada">
    </div>
  </div>
</section>
${proceso()}

<section class="seccion" id="fundador">
  <div class="container fundador">
    <figure class="fundador-foto">
      <img src="/assets/img/hernan-pineda.jpg" alt="Hernán Pineda, fundador de EDIFAST" loading="lazy">
    </figure>
    <div class="fundador-txt">
      <p class="cita">Hacer las cosas bien, aunque nadie esté viendo.</p>
      <p>Hernán Pineda empezó en la obra, soldando y montando estructuras metálicas. En más de 10 años trabajó en proyectos para Starbucks, KICKS, Interjet y la Escuela Británica de Cuscatlán. De ahí nació EDIFAST.</p>
      <p>Por eso la empresa trabaja con presupuestos que se respetan, garantía escrita y reportes constantes: la confianza se gana en la obra.</p>
      <div class="firma">
        <div><strong>Hernán Pineda</strong><span>Fundador de EDIFAST</span></div>
        <a class="btn-in" href="${SITIO.in}" target="_blank" rel="noopener">${ico('s-in', '')} LinkedIn</a>
        <a class="enlace" href="/nosotros">Conocer al equipo</a>
      </div>
    </div>
  </div>
</section>

<section class="seccion oscuro" id="diaspora">
  <div class="container usa">
    <div>
      <h2>¿Vives en Estados Unidos y quieres construir en El Salvador?</h2>
      <p class="intro">Es uno de nuestros servicios principales. Diseñamos por videollamada, construimos con contrato y te mostramos cada avance antes de cada pago.</p>
      ${lista(['Reuniones en tu horario, por Zoom, FaceTime o WhatsApp', 'Fotos y video de la obra cada semana', 'Pagos por transferencia internacional, por etapa', 'Orientación sobre el programa Vivienda Cercana del FSV'])}
      <div class="acciones">
        <a href="/construir-desde-usa" class="btn btn-azul">Cómo construir desde USA</a>
        ${btnWs('Hola EDIFAST, vivo en USA y quiero construir en El Salvador.')}
      </div>
    </div>
    <div class="estados">
      <h3>Dónde te atendemos</h3>
      <dl>
        <div><dt>En persona</dt><dd>Massachusetts y New York</dd></div>
        <div><dt>Por videollamada</dt><dd>California, Texas, Maryland, Virginia y el resto de Estados Unidos</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="seccion" id="calculadora">
  <div class="container">
    <div class="cabecera">
      <h2>¿Cuánto costaría tu obra?</h2>
      <p>Un estimado con precios promedio de El Salvador para 2025 y 2026. La cotización exacta la hacemos sin costo, con tu terreno y tus planos.</p>
    </div>
    <div class="calc">
      <div class="calc-form">
        <div class="campo-calc">
          <label for="calc-area">Área de construcción <output id="calc-area-out" for="calc-area">150 m²</output></label>
          <input type="range" id="calc-area" min="40" max="600" step="10" value="150">
          <div class="escala"><span>40 m²</span><span>600 m²</span></div>
        </div>
        <div class="campo-calc">
          <label>Tipo de obra</label>
          <div class="opciones">
            <button class="opcion activo" data-tipo="residencial">Casa</button>
            <button class="opcion" data-tipo="comercial">Comercio</button>
            <button class="opcion" data-tipo="remodelacion">Remodelación</button>
          </div>
        </div>
        <div class="campo-calc">
          <label>Acabados</label>
          <div class="opciones">
            <button class="opcion" data-acabado="basico">Básicos</button>
            <button class="opcion activo" data-acabado="estandar">Estándar</button>
            <button class="opcion" data-acabado="premium">Premium</button>
          </div>
        </div>
      </div>
      <div class="resultado-calc" aria-live="polite">
        <span class="etiqueta">Estimado</span>
        <div class="monto" id="calc-monto">$112,500</div>
        <div class="rango" id="calc-rango">Entre $99,000 y $126,000</div>
        <div class="por-m2" id="calc-m2">≈ $750 por m², 150 m²</div>
        <a href="/contacto#formulario" class="btn btn-azul">Pedir cotización exacta</a>
        <small>No incluye terreno, permisos ni muebles. El precio final depende de la ubicación, el suelo y los materiales que elijas.</small>
      </div>
    </div>
  </div>
</section>

<section class="seccion seccion-concreto">
  <div class="container">
    <div class="cabecera"><h2>Lo que dicen nuestros clientes</h2></div>
    <div class="testimonios">${TESTIMONIOS.map((t) => `
      <figure class="testimonio"><blockquote>${esc(t[2])}</blockquote><figcaption><strong>${esc(t[0])}</strong><span>${esc(t[1])}</span></figcaption></figure>`).join('')}
    </div>
  </div>
</section>

<section class="seccion" id="faq">
  <div class="container faq-grid">
    <div class="faq-lateral">
      <h2>Preguntas frecuentes</h2>
      <p>Si tu duda no está aquí, escríbenos. Respondemos por WhatsApp en horario de oficina.</p>
      ${btnWs('Hola EDIFAST, tengo una consulta.', 'Preguntar por WhatsApp')}
    </div>
    ${faqHtml(FAQS_INICIO)}
  </div>
</section>
${cierre()}
</main>` + footer(p, [...dest, ...curso]);
  return { archivo: 'index.html', html };
}

/* ============================== SERVICIO ============================== */
export function servicio(s, todos) {
  const ruta = '/' + s.slug;
  const rel = porClaves(todos, s.proyectos);
  const foto = rel[0] ? (rel[0].portada || rel[0].fotos[0]) : FOTO_HERO;
  const nombreLimpio = s.h1.replace(/<[^>]+>/g, '').replace(/\.\s*$/, '');
  const p = {
    titulo: s.titulo, descripcion: s.meta, ruta, nav: 'servicios',
    migas: [['Inicio', '/'], ['Servicios', '/#servicios'], [s.nombre, ruta]],
    schema: [
      { '@type': 'Service', '@id': SITIO.url + ruta + '#servicio', name: nombreLimpio, serviceType: s.nombre, description: s.meta,
        provider: { '@id': SITIO.url + '/#empresa' }, areaServed: { '@type': 'Country', name: 'El Salvador' } },
      faqSchema(s.faqs, ruta + '#faq'),
    ],
  };
  const html = head(p) + header(p) + `
<main>
${cabeza({
    migas: `<a href="/">Inicio</a> / <a href="/#servicios">Servicios</a> / ${esc(s.nombre)}`,
    h1: nombreLimpio,
    texto: `${esc(s.resumen)} En todo El Salvador, y para clientes que viven en Estados Unidos.`,
    extra: `<div class="acciones"><a href="/contacto#formulario" class="btn btn-azul">Cotizar ${esc(s.nombre.toLowerCase())}</a>${btnWs('Hola EDIFAST, me interesa ' + s.nombre.toLowerCase() + '.')}</div>`,
    foto, fotoAlt: rel[0] ? rel[0].alt : '',
  })}

<section class="seccion">
  <div class="container servicio-intro">
    <div class="prosa">
      ${s.intro.map((t) => `<p>${esc(t)}</p>`).join('\n      ')}
    </div>
    <aside class="resumen">
      <h2>En resumen</h2>
      ${lista([...s.lista.map(esc), 'Presupuesto por etapas y garantía escrita', 'Cotización sin costo'], 'claro-check')}
      <a href="/contacto#formulario" class="btn btn-azul">Pedir cotización</a>
    </aside>
  </div>
</section>

<section class="seccion seccion-concreto">
  <div class="container">
    <div class="cabecera">
      <h2>Qué incluye</h2>
      <p>Puedes contratar todo o solo lo que necesites. Cada parte aparece por separado en la cotización.</p>
    </div>
    <dl class="incluye">${s.incluye.map((x) => `
      <div><dt>${esc(x.titulo)}</dt><dd>${esc(x.texto)}</dd></div>`).join('')}
    </dl>
  </div>
</section>
${proceso()}

<section class="seccion">
  <div class="container">
    <div class="cabecera">
      <h2>Trabajos parecidos</h2>
      <p>Obras de nuestro equipo relacionadas con ${esc(s.nombre.toLowerCase())}. Toca una para ver todas sus fotos.</p>
    </div>
    <div class="grid-proyectos" data-grid="claves" data-claves="${s.proyectos.join(',')}">${cuadricula(rel)}</div>
    <p class="mas-proyectos"><a class="enlace" href="/proyectos">Ver todas las obras</a></p>
  </div>
</section>

<section class="seccion seccion-concreto" id="faq">
  <div class="container faq-grid">
    <div class="faq-lateral">
      <h2>Preguntas sobre ${esc(s.nombre.toLowerCase())}</h2>
      <nav class="otros-servicios" aria-label="Otros servicios">
        <h3>Otros servicios</h3>
        ${SERVICIOS.filter((o) => o.slug !== s.slug).map((o) => `<a href="/${o.slug}">${ico(o.icono)}${esc(o.nombre)}</a>`).join('\n        ')}
        <a href="/construir-desde-usa">${ico('i-users')}Construir viviendo en USA</a>
      </nav>
    </div>
    ${faqHtml(s.faqs)}
  </div>
</section>
${cierre()}
</main>` + footer(p, rel);
  return { archivo: s.slug + '.html', html };
}

/* ============================== DESDE USA ============================== */
const FAQS_USA = [
  { p: '¿Puedo construir mi casa en El Salvador sin viajar?', r: 'Sí. Las reuniones son por videollamada, apruebas el diseño en línea con planos y renders 3D, y durante la obra recibes fotos y videos cada semana por WhatsApp. Si estás en Massachusetts o New York también podemos visitarte.' },
  { p: '¿Cómo pago desde Estados Unidos?', r: 'Por transferencia internacional, por etapas definidas en el contrato y ligadas al avance real. Antes de cada pago recibes el reporte de la etapa terminada.' },
  { p: '¿Necesito a alguien de confianza en El Salvador?', r: 'No para trabajar con nosotros. Algunos trámites, como permisos o un crédito del FSV, pueden pedir un representante. Te orientamos según tu caso.' },
  { p: '¿Puedo usar un crédito del FSV para construir?', r: 'El programa Vivienda Cercana del Fondo Social para la Vivienda contempla créditos para comprar, construir o mejorar vivienda a salvadoreños en el exterior. Las condiciones, montos y requisitos los define el FSV y pueden cambiar: confírmalos en fsv.gob.sv. Nosotros preparamos el diseño, el presupuesto y la documentación técnica de la obra.' },
  { p: '¿Y si algo no me gusta durante la obra?', r: 'Para eso son los reportes semanales: los ajustes se detectan a tiempo. Cada cambio se documenta por escrito, con su costo y su tiempo, antes de hacerse.' },
];
const CLAVES_USA = ['residencia', 'techo', 'muro'];

export function desdeUsa(todos) {
  const ruta = '/construir-desde-usa';
  const rel = porClaves(todos, CLAVES_USA);
  const p = {
    titulo: 'Construir casa en El Salvador desde USA | EDIFAST',
    descripcion: '¿Vives en Estados Unidos? Construye o remodela tu casa en El Salvador sin viajar: diseño por videollamada, pagos por etapa, reporte semanal con fotos y video, y garantía escrita.',
    ruta, nav: 'diaspora', migas: [['Inicio', '/'], ['Construir desde USA', ruta]],
    schema: [
      { '@type': 'Service', '@id': SITIO.url + ruta + '#servicio', name: 'Construcción de casas en El Salvador para salvadoreños en Estados Unidos',
        description: 'Diseño, construcción y remodelación de vivienda en El Salvador gestionada a distancia, con reportes semanales y pagos por etapa.',
        provider: { '@id': SITIO.url + '/#empresa' }, areaServed: { '@type': 'Country', name: 'El Salvador' },
        audience: { '@type': 'Audience', audienceType: 'Salvadoreños residentes en Estados Unidos' } },
      faqSchema(FAQS_USA, ruta + '#faq'),
    ],
  };
  const pasos = [
    ['Videollamada', 'Nos cuentas tu idea, el terreno y tu presupuesto. En Massachusetts y New York podemos visitarte.'],
    ['Visita al terreno', 'Vamos a la propiedad en El Salvador y te mandamos fotos, video y medidas.'],
    ['Diseño y presupuesto', 'Recibes planos, renders 3D y la cotización por etapas para aprobar en línea.'],
    ['Contrato', 'Firmamos con cronograma, etapas de pago y garantía.'],
    ['Obra con reportes', 'Cada semana, fotos y video. Pagas cada etapa después de verla terminada.'],
  ];
  const html = head(p) + header(p) + `
<main>
${cabeza({
    migas: '<a href="/">Inicio</a> / Construir desde USA',
    h1: 'Tu casa en El Salvador, sin tener que viajar',
    texto: 'Diseñamos, construimos y remodelamos tu vivienda mientras sigues tu vida en Estados Unidos. Ves cada avance y pagas por etapa.',
    extra: `<div class="acciones">${btnWs('Hola EDIFAST, vivo en USA y quiero construir en El Salvador.')}<a href="/contacto#formulario" class="btn btn-linea">Llenar el formulario</a></div>`,
    foto: FOTO_HERO, fotoAlt: 'Residencia de dos niveles renovada por EDIFAST',
  })}

<section class="seccion">
  <div class="container servicio-intro">
    <div class="prosa">
      <p>Muchas familias han mandado dinero para construir y la obra no avanzó, costó el doble o quedó mal hecha. Construir a distancia da miedo, con razón.</p>
      <p>Por eso trabajamos con reglas claras: contrato firmado, presupuesto por etapas, pagos solo contra avance comprobado y fotos y video cada semana. Tú decides; nosotros construimos y te mostramos todo.</p>
    </div>
    <aside class="resumen">
      <h2>Lo que queda por escrito</h2>
      ${lista(['Contrato y presupuesto por etapas', 'Etapas de pago ligadas al avance', 'Reporte semanal con fotos y video', 'Garantía al entregar'], 'claro-check')}
      <a href="/contacto#formulario" class="btn btn-azul">Empezar mi proyecto</a>
    </aside>
  </div>
</section>
${reporteSemanal()}

<section class="seccion oscuro">
  <div class="container">
    <div class="cabecera"><h2>Así funciona desde USA</h2><p>El mismo proceso que con un cliente en El Salvador, sin que tengas que viajar.</p></div>
    <ol class="proceso">
      ${pasos.map((x, i) => `<li class="paso"><span class="paso-n">${i + 1}</span><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="seccion" id="financiamiento">
  <div class="container usa">
    <div class="fsv">
      <h2>Crédito Vivienda Cercana del FSV</h2>
      <p class="intro">El Fondo Social para la Vivienda tiene un programa para salvadoreños en el exterior que quieren comprar, construir o mejorar vivienda en El Salvador.</p>
      ${lista(['Para salvadoreños con ciudadanía o residencia en el exterior, pensionados y personas con TPS u otro permiso de permanencia', 'También para quienes viven en El Salvador y reciben remesas o ingresos del exterior', 'Plazos de hasta 25 años, según las condiciones publicadas'], 'claro-check')}
      <p class="aviso-legal">El FSV define y puede cambiar las condiciones, montos, primas y requisitos. Confírmalos en <a href="https://www.fsv.gob.sv" target="_blank" rel="noopener">fsv.gob.sv</a>. EDIFAST no es entidad financiera: preparamos el diseño, el presupuesto y la documentación técnica de la obra.</p>
    </div>
    <figure class="testimonio">
      <blockquote>${esc(TESTIMONIOS[0][2])}</blockquote>
      <figcaption><strong>${esc(TESTIMONIOS[0][0])}</strong><span>${esc(TESTIMONIOS[0][1])}</span></figcaption>
    </figure>
  </div>
</section>

<section class="seccion seccion-concreto">
  <div class="container">
    <div class="cabecera"><h2>Casas en las que hemos trabajado</h2><p>Toca una obra para ver todas sus fotos. ¿Quieres una idea del costo? <a class="enlace" href="/#calculadora">Usa la calculadora</a>.</p></div>
    <div class="grid-proyectos" data-grid="claves" data-claves="${CLAVES_USA.join(',')}">${cuadricula(rel)}</div>
  </div>
</section>

<section class="seccion" id="faq">
  <div class="container faq-grid">
    <div class="faq-lateral">
      <h2>Preguntas de quienes viven en USA</h2>
      <p>Te respondemos por WhatsApp y coordinamos una videollamada en tu horario.</p>
      ${btnWs('Hola EDIFAST, vivo en USA y quiero agendar una videollamada.', 'Agendar videollamada')}
    </div>
    ${faqHtml(FAQS_USA)}
  </div>
</section>
${cierre('Empecemos por una videollamada', 'Cuéntanos dónde está el terreno y qué quieres construir. Te respondemos en menos de 24 horas hábiles, en tu horario.')}
</main>` + footer(p, rel);
  return { archivo: 'construir-desde-usa.html', html };
}

/* ============================== PROYECTOS ============================== */
export function proyectos(todos) {
  const term = terminados(todos);
  const curso = enCurso(todos);
  const directos = term.filter((x) => !x.sub).length;
  const p = {
    titulo: 'Obras y proyectos de construcción en El Salvador | EDIFAST',
    descripcion: 'Obras reales de EDIFAST en El Salvador: casas, remodelaciones, techos, locales comerciales, industria y estructuras metálicas. Proyectos directos y subcontratos especializados.',
    ruta: '/proyectos', nav: 'proyectos', ogImagen: IMG + 'century-tower-03.jpg',
    migas: [['Inicio', '/'], ['Obras', '/proyectos']],
  };
  const html = head(p) + header(p) + `
<main>
${cabeza({
    migas: '<a href="/">Inicio</a> / Obras',
    h1: 'Obras de EDIFAST en El Salvador',
    texto: 'Una muestra con fotos de lo que hemos construido. Muchas obras no quedaron fotografiadas. Indicamos cuáles fueron proyecto directo y en cuáles trabajamos como subcontratistas.',
    extra: `<div class="cabeza-datos" data-contadores>
      <div><strong data-n="total">${term.length}</strong>obras con fotos</div>
      <div><strong data-n="directos">${directos}</strong>proyectos directos</div>
      <div><strong data-n="subs">${term.length - directos}</strong>subcontratos</div>
    </div>`,
    foto: IMG + 'century-tower-03.jpg', fotoAlt: 'Equipo de EDIFAST montando estructura metálica en altura en Century Tower',
  })}
${seccionEnCurso(curso, cuadricula(curso))}
<section class="seccion">
  <div class="container">
    ${filtros(true)}
    <div class="grid-proyectos" data-grid="terminados">${cuadricula(term, true)}</div>
    <p class="nota-sub">"Subcontrato especializado" quiere decir que nuestro equipo hizo una parte de la obra, por ejemplo la estructura metálica, dentro de un proyecto a cargo de otra constructora.</p>
  </div>
</section>
${cierre()}
</main>` + footer(p, [...term, ...curso]);
  return { archivo: 'proyectos.html', html };
}

/* ============================== NOSOTROS ============================== */
export function nosotros() {
  const p = {
    titulo: 'Sobre EDIFAST · Constructora salvadoreña | Hernán Pineda',
    descripcion: 'EDIFAST es una constructora salvadoreña fundada por Hernán Pineda, con más de 10 años de experiencia en estructuras metálicas, remodelaciones y obra residencial y comercial.',
    ruta: '/nosotros', nav: 'nosotros', migas: [['Inicio', '/'], ['Nosotros', '/nosotros']],
    schema: [
      { '@type': 'AboutPage', '@id': SITIO.url + '/nosotros#pagina', url: SITIO.url + '/nosotros', name: 'Sobre EDIFAST', about: { '@id': SITIO.url + '/#empresa' } },
      { '@type': 'Person', '@id': SITIO.url + '/nosotros#hernan', name: SITIO.fundador, jobTitle: 'Fundador', worksFor: { '@id': SITIO.url + '/#empresa' }, image: SITIO.url + '/assets/img/hernan-pineda.jpg', sameAs: [SITIO.in] },
    ],
  };
  const comp = [
    ['Todo por escrito', 'Contrato, cronograma, etapas de pago y garantía firmados antes de empezar.'],
    ['Presupuestos que se respetan', 'Cada etapa con sus materiales y su precio. Si algo cambia, lo hablamos y lo firmamos antes.'],
    ['Reportes constantes', 'Fotos y videos por WhatsApp. Atendemos en tu horario si vives fuera.'],
    ['Tiempos realistas', 'Cronogramas que se pueden cumplir y avisos a tiempo si algo se mueve.'],
    ['Portafolio honesto', 'Decimos qué obras hicimos como contratista directo y en cuáles fuimos subcontratistas.'],
    ['Empresa formal', 'NRC y registro mercantil al día. Facturamos.'],
  ];
  const html = head(p) + header(p) + `
<main>
${cabeza({
    migas: '<a href="/">Inicio</a> / Nosotros',
    h1: 'Una constructora que nació en la obra',
    texto: 'No somos la constructora más grande. Somos un equipo que conoce la obra desde adentro y que responde por lo que construye.',
    foto: IMG + 'clinica-quezaltepeque-02.jpg', fotoAlt: 'Equipo de EDIFAST con uniforme trabajando en un techo en Quezaltepeque',
  })}

<section class="seccion">
  <div class="container fundador">
    <figure class="fundador-foto">
      <img src="/assets/img/hernan-pineda.jpg" alt="Hernán Pineda, fundador de EDIFAST" loading="lazy">
      <figcaption>Hernán Pineda, fundador</figcaption>
    </figure>
    <div class="fundador-txt">
      <p class="cita">Hacer las cosas bien, aunque nadie esté viendo.</p>
      <p>Hernán empezó en el sector construcción desde abajo. En más de 10 años de obra real trabajó en estructuras metálicas, remodelaciones y proyectos residenciales y comerciales, como subcontratista especializado en obras para Starbucks, KICKS, Interjet y la Escuela Británica de Cuscatlán. De esa trayectoria nació EDIFAST.</p>
      <p>Su forma de trabajar es simple: la palabra se cumple, los presupuestos se respetan y cada cliente se trata como a él le gustaría que lo trataran.</p>
      <div class="firma"><a class="btn-in" href="${SITIO.in}" target="_blank" rel="noopener">${ico('s-in', '')} Ver perfil en LinkedIn</a></div>
    </div>
  </div>
</section>

<section class="seccion seccion-concreto">
  <div class="container">
    <div class="cabecera"><h2>Cómo trabajamos con cada cliente</h2></div>
    <div class="compromisos-lista">${comp.map((c) => `
      <div><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('')}
    </div>
  </div>
</section>
${marcas()}
${proceso()}

<section class="seccion">
  <div class="container">
    <div class="cabecera"><h2>Servicios</h2></div>
    <div class="servicios-lista">${SERVICIOS.map((s) => `
      <a class="servicio-fila" href="/${s.slug}"${fotoServicio(s)}>${ico(s.icono)}<h3>${esc(s.nombre)}</h3><p>${esc(s.resumen)}</p>${ico('i-ir', 'ico ir')}</a>`).join('')}
    </div>
  </div>
</section>
${cierre()}
</main>` + footer(p);
  return { archivo: 'nosotros.html', html };
}

/* ============================== CONTACTO ============================== */
export function contacto() {
  const p = {
    titulo: 'Cotiza tu construcción en El Salvador | EDIFAST · Contacto',
    descripcion: 'Pide tu cotización a EDIFAST. Constructora en El Salvador con atención por WhatsApp para clientes locales y salvadoreños en Estados Unidos. Respuesta en menos de 24 horas hábiles.',
    ruta: '/contacto', nav: 'contacto', migas: [['Inicio', '/'], ['Contacto', '/contacto']],
    schema: [{ '@type': 'ContactPage', '@id': SITIO.url + '/contacto#pagina', url: SITIO.url + '/contacto', name: 'Contacto EDIFAST', about: { '@id': SITIO.url + '/#empresa' } }],
  };
  const canal = (icono, t, d, href) => href
    ? `<a class="canal" href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${ico(icono, icono.startsWith('s-') ? 'ico ico-relleno' : 'ico')}<div><h3>${t}</h3><p>${d}</p></div></a>`
    : `<div class="canal">${ico(icono)}<div><h3>${t}</h3><p>${d}</p></div></div>`;
  const tipos = ['Construcción de casa nueva', 'Construcción comercial', 'Remodelación o ampliación', 'Estructuras metálicas', 'Solo diseño y planos', 'Supervisión de obra', 'Otro'];
  const html = head(p) + header(p) + `
<main>
${cabeza({
    migas: '<a href="/">Inicio</a> / Contacto',
    h1: 'Cuéntanos qué quieres construir',
    texto: 'Respondemos en menos de 24 horas hábiles. La consulta y la primera cotización no tienen costo.',
  })}

<section class="seccion">
  <div class="container grid-contacto">
    <div class="canales">
      ${canal('s-ws', 'WhatsApp', SITIO.tel + '. La forma más rápida.', wa())}
      ${canal('i-phone', 'Teléfono', SITIO.tel, 'tel:' + SITIO.telLink)}
      ${canal('i-mail', 'Correo', SITIO.email, 'mailto:' + SITIO.email)}
      ${canal('i-video', 'Videollamada', 'Por Zoom, FaceTime o WhatsApp. En persona en Massachusetts y New York.')}
      ${canal('i-pin', 'Oficina', SITIO.ciudad)}
      ${canal('i-clock', 'Horario', SITIO.horario.join('<br>'))}
    </div>

    <div class="formulario" id="formulario">
      <h2>Pedir cotización</h2>
      <p>Mientras más nos cuentes (ubicación, área, si tienes planos), más precisa será la cotización.</p>
      <div class="aviso" data-aviso hidden role="status"></div>
      <form id="form-contacto" novalidate>
        <div class="fila-form">
          <div class="campo"><label for="nombre">Nombre completo</label><input type="text" id="nombre" name="nombre" autocomplete="name" required maxlength="120"></div>
          <div class="campo"><label for="correo">Correo</label><input type="email" id="correo" name="correo" autocomplete="email" required maxlength="160"></div>
        </div>
        <div class="fila-form">
          <div class="campo"><label for="telefono">WhatsApp o teléfono</label><input type="tel" id="telefono" name="telefono" autocomplete="tel" required maxlength="40"></div>
          <div class="campo"><label for="ubicacion">¿Dónde vives?</label>
            <select id="ubicacion" name="ubicacion"><option value="">Elige una opción</option><option>El Salvador</option><option>Estados Unidos</option><option>Otro país</option></select></div>
        </div>
        <div class="campo"><label for="tipo">Tipo de obra</label>
          <select id="tipo" name="tipo"><option value="">Elige una opción</option>${tipos.map((t) => `<option>${t}</option>`).join('')}</select></div>
        <div class="campo"><label for="mensaje">Tu proyecto</label>
          <textarea id="mensaje" name="mensaje" required maxlength="3000" placeholder="Por ejemplo: quiero construir una casa de 150 m² en Santa Tecla. Ya tengo el terreno, no tengo planos."></textarea></div>
        <div class="hp" aria-hidden="true"><label>No llenar este campo</label><input type="text" name="sitio_web" tabindex="-1" autocomplete="off"></div>
        <label class="consentimiento"><input type="checkbox" name="acepto" required><span>Acepto que EDIFAST me contacte para responder esta solicitud.</span></label>
        <button type="submit" class="btn btn-azul">Enviar solicitud</button>
      </form>
    </div>
  </div>
</section>
</main>` + footer(p);
  return { archivo: 'contacto.html', html };
}

/* ============================== 404 ============================== */
export function error404() {
  const p = { titulo: 'Página no encontrada | EDIFAST', descripcion: 'La página que buscas no existe o cambió de dirección.', ruta: '/404', robots: 'noindex, follow' };
  const fila = (href, icono, t, d) => `<a class="servicio-fila" href="${href}">${ico(icono)}<h3>${t}</h3><p>${d}</p>${ico('i-ir', 'ico ir')}</a>`;
  const html = head(p) + header(p) + `
<main>
<section class="seccion error-404">
  <div class="container">
    <h1>Esta página no existe</h1>
    <p class="intro">Puede que la dirección haya cambiado. Estas son las secciones principales:</p>
    <div class="servicios-lista">
      ${fila('/', 'i-house', 'Inicio', 'Qué hacemos y cómo trabajamos')}
      ${fila('/proyectos', 'i-building', 'Obras', 'Fotos de obras terminadas y en curso')}
      ${fila('/construir-desde-usa', 'i-users', 'Si vives en USA', 'Construir en El Salvador sin viajar')}
      ${fila('/contacto', 'i-mail', 'Contacto', 'Pedir una cotización')}
    </div>
  </div>
</section>
</main>` + footer(p);
  return { archivo: '404.html', html };
}

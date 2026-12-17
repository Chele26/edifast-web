/* ============================================================
   EDIFAST — build.js
   Genera el sitio estático en /dist.
   Uso:  node build.js        (o npm run build)
   - Si config.js tiene API_URL, trae los proyectos del panel
     para que queden escritos en el HTML (mejor para Google).
   - Si no hay API o falla, usa src/proyectos-semilla.js.
   Sin dependencias: solo Node 18 o superior.
   ============================================================ */
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITIO } from './src/config.js';
import { SERVICIOS } from './src/servicios.js';
import { PROYECTOS_SEMILLA } from './src/proyectos-semilla.js';
import * as P from './src/paginas.js';

const RAIZ = dirname(fileURLToPath(import.meta.url));
const DIST = join(RAIZ, 'dist');

async function cargarProyectos() {
  if (!SITIO.API_URL) {
    console.log('· Sin API_URL: usando proyectos-semilla.js');
    return PROYECTOS_SEMILLA;
  }
  try {
    const r = await fetch(SITIO.API_URL + '?accion=proyectos', { signal: AbortSignal.timeout(15000) });
    const j = await r.json();
    if (!j.ok || !Array.isArray(j.proyectos)) throw new Error(j.error || 'respuesta inválida');
    console.log(`· ${j.proyectos.length} proyectos traídos del panel`);
    return j.proyectos;
  } catch (e) {
    console.warn('⚠ No se pudo leer el API (' + e.message + '). Usando proyectos-semilla.js');
    return PROYECTOS_SEMILLA;
  }
}

function sitemap(rutas) {
  const hoy = new Date().toISOString().slice(0, 10);
  const prio = { '/': '1.0', '/construccion-de-casas': '0.9', '/construir-desde-usa': '0.9', '/proyectos': '0.8', '/contacto': '0.7', '/nosotros': '0.6' };
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((r) => `  <url><loc>${SITIO.url}${r}</loc><lastmod>${hoy}</lastmod><priority>${prio[r] || '0.8'}</priority></url>`).join('\n')}
</urlset>
`;
}

const todos = await cargarProyectos();

if (existsSync(DIST)) rmSync(DIST, { recursive: true });
mkdirSync(DIST, { recursive: true });
cpSync(join(RAIZ, 'public'), DIST, { recursive: true });
// Fotos: si tienes la carpeta assets/img (copiada del servidor) junto a build.js, se incluye
// para verlas en la vista previa. En el hosting ya existen, así que subirlas de nuevo es opcional.
for (const origen of [join(RAIZ, 'assets', 'img'), join(RAIZ, 'public', 'assets', 'img')]) {
  if (existsSync(origen)) { cpSync(origen, join(DIST, 'assets', 'img'), { recursive: true }); console.log('· Fotos incluidas desde', origen.replace(RAIZ, '.')); break; }
}

const paginas = [
  P.inicio(todos),
  ...SERVICIOS.map((s) => P.servicio(s, todos)),
  P.desdeUsa(todos),
  P.proyectos(todos),
  P.nosotros(),
  P.contacto(),
  P.error404(),
];
for (const pg of paginas) {
  writeFileSync(join(DIST, pg.archivo), pg.html);
  console.log('  ✓', pg.archivo);
}

const rutas = paginas.filter((p) => p.archivo !== '404.html').map((p) => (p.archivo === 'index.html' ? '/' : '/' + p.archivo.replace(/\.html$/, '')));
writeFileSync(join(DIST, 'sitemap.xml'), sitemap(rutas));
console.log(`\nListo: ${paginas.length} páginas en /dist. Sube TODO el contenido de /dist a public_html (sin borrar assets/img ni control-pagos).`);

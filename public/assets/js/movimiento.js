/* ============================================================
   EDIFAST — movimiento.js
   · scroll suave (Lenis) y anclas que no quedan bajo el menú
   · cortina al cambiar de página
   · barra de avance de lectura (línea amarilla arriba)
   · títulos que se levantan palabra por palabra
   · fotos de obra que se "descubren" de abajo hacia arriba
   · bloques que entran escalonados
   · parallax suave en fotos grandes
   · proceso: la línea avanza y enciende cada paso al bajar
   · marcas: los clientes se encienden al pasar
   · servicios: vista previa de una obra al pasar el cursor
   · obras: cursor "Ver fotos" · botones magnéticos · reporte con inclinación
   Todo se desactiva con "reducir movimiento".
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const html = document.documentElement;
  const cortina = $('.cortina');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    html.classList.add('listo');
    if (cortina) cortina.remove();
    window.EDIFAST_observarMovimiento = () => {};
    return;
  }
  html.classList.add('mov');
  const fino = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Scroll suave (solo escritorio) ---------- */
  let lenis = null;
  if (window.Lenis && fino) {
    lenis = new window.Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    new MutationObserver(() => {
      document.body.classList.contains('menu-abierto') ? lenis.stop() : lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  const alto = () => ($('.header') ? $('.header').offsetHeight : 64);
  const irA = (destino) => {
    const y = Math.max(0, destino.getBoundingClientRect().top + scrollY - alto() - 16);
    if (lenis) lenis.scrollTo(y, { duration: 1.3 });
    else scrollTo({ top: y, behavior: 'smooth' });
  };

  /* ---------- Preparar elementos (también los que pinta datos.js después) ---------- */
  const partirTitulo = (h) => {
    if (h.dataset.rev || h.children.length) return;
    const palabras = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = palabras.map((p, i) => `<span class="pal" aria-hidden="true"><span style="--i:${i}">${p}</span></span>`).join(' ');
    h.dataset.rev = 'titulo';
  };
  const ESCALONADOS = [
    '.cabecera > p', '.seccion .intro', '.servicio-fila', '.faq-item', '.lista-check li', '.testimonio',
    '.incluye > *', '.canal', '.resumen > *', '.prosa > *', '.fundador-txt > *', '.calc > *',
    '.usa > * > p', '.usa .acciones', '.cierre .container > * > *', '.otros-servicios > *', '.mas-proyectos', '.filtros',
  ].join(',');
  const preparar = () => {
    $$('main h2, .cierre h2, .cabeza h1').forEach(partirTitulo);
    $$(ESCALONADOS).forEach((el) => {
      if (el.dataset.rev || el.closest('.hero')) return;
      const hermanos = Array.from(el.parentElement.children).filter((x) => x.matches(ESCALONADOS));
      el.style.setProperty('--i', Math.min(hermanos.indexOf(el), 8));
      el.dataset.rev = 'sube';
    });
    $$('.proyecto, .cabeza-foto, .fundador-foto').forEach((el) => { if (!el.dataset.rev) el.dataset.rev = 'foto'; });
    $$('.diseno').forEach((el) => { if (!el.dataset.rev) el.dataset.rev = 'caja'; });
    // índice escalonado de las tarjetas por fila visible
    $$('.grid-proyectos').forEach((g) => $$(':scope > .proyecto', g).forEach((p, i) => p.style.setProperty('--i', i % 3)));
  };

  /* ---------- Entradas al hacer scroll ---------- */
  let empezado = false;
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('dentro'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const observar = () => {
    preparar();
    if (empezado) $$('[data-observar]:not(.dentro), [data-rev]:not(.dentro)').forEach((el) => io.observe(el));
    if (window.EDIFAST_prepararTarjetas) window.EDIFAST_prepararTarjetas();
  };
  preparar();
  window.EDIFAST_observarMovimiento = observar;

  /* ---------- Cortina entre páginas ---------- */
  const abrir = () => {
    if (empezado) return;
    empezado = true;
    html.classList.add('listo');
    if (cortina) cortina.classList.add('fuera');
    setTimeout(observar, 250);   // las entradas empiezan cuando la cortina ya se fue
  };
  const anclaInicial = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  addEventListener('load', () => setTimeout(() => { abrir(); if (anclaInicial) setTimeout(() => irA(anclaInicial), 250); }, 80));
  setTimeout(abrir, 1600);
  addEventListener('pageshow', (e) => { if (e.persisted && cortina) { cortina.classList.remove('entrando'); cortina.classList.add('fuera'); } });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) {
      const t = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (t) { e.preventDefault(); irA(t); history.pushState(null, '', url.hash); }
      return;
    }
    if (url.pathname === location.pathname || !cortina) return;
    e.preventDefault();
    cortina.classList.remove('fuera');
    cortina.classList.add('entrando');
    setTimeout(() => { location.href = url.href; }, 460);
  });

  /* ---------- Efectos ligados a la posición del scroll ---------- */
  const barra = document.createElement('div');
  barra.className = 'barra-lectura';
  barra.setAttribute('aria-hidden', 'true');
  document.body.appendChild(barra);

  const header = $('.header');
  const paralaje = $$('.hero-foto img, .cabeza-foto img');
  paralaje.forEach((img) => img.classList.add('paralaje'));
  const proceso = $('.proceso');
  const pasos = proceso ? $$('.paso', proceso) : [];
  const marcas = $$('.marcas strong');
  const marcasCaja = $('.marcas');
  let ultimo = scrollY;
  let pendiente = false;

  const pintar = () => {
    pendiente = false;
    const y = scrollY, vh = innerHeight;
    const total = document.documentElement.scrollHeight - vh;
    barra.style.transform = `scaleX(${total > 0 ? clamp(y / total) : 0})`;

    // menú que se oculta al bajar
    if (header && !document.body.classList.contains('menu-abierto')) {
      if (y > 320 && y > ultimo + 6) header.classList.add('header-oculto');
      else if (y < ultimo - 6 || y < 320) header.classList.remove('header-oculto');
    }
    ultimo = y;

    // parallax: la foto se mueve un poco más lento que la página
    paralaje.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const centro = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.setProperty('--py', `${(centro * -7).toFixed(2)}%`);
    });

    // proceso: la línea amarilla avanza y enciende cada paso
    if (proceso) {
      const r = proceso.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.4));
      proceso.style.setProperty('--avance', p.toFixed(3));
      pasos.forEach((el, i) => el.classList.toggle('activo', p >= (i + 0.4) / pasos.length));
    }

    // marcas: se encienden de izquierda a derecha
    if (marcasCaja && marcas.length) {
      const r = marcasCaja.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.55));
      marcas.forEach((m, i) => m.classList.toggle('on', p >= (i + 1) / (marcas.length + 1)));
    }
  };
  const alScroll = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  if (header) header.addEventListener('focusin', () => header.classList.remove('header-oculto'));
  if (lenis) lenis.on('scroll', alScroll); else addEventListener('scroll', alScroll, { passive: true });
  addEventListener('resize', alScroll);
  pintar();

  /* ---------- Interacción con el cursor (solo escritorio) ---------- */
  if (!fino) return;
  let mx = innerWidth / 2, my = innerHeight / 2;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  // Vista previa de obra al pasar sobre un servicio
  const vista = document.createElement('div');
  vista.className = 'vista-previa';
  vista.setAttribute('aria-hidden', 'true');
  vista.innerHTML = '<img alt="">';
  document.body.appendChild(vista);
  const vistaImg = vista.firstChild;

  // Cursor "Ver fotos" sobre las obras
  const cursor = document.createElement('div');
  cursor.className = 'cursor-obra';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.textContent = 'Ver fotos';
  document.body.appendChild(cursor);

  let vx = mx, vy = my, cx = mx, cy = my, vistaOn = false, cursorOn = false;
  document.addEventListener('pointerover', (e) => {
    const fila = e.target.closest('.servicio-fila[data-foto]');
    if (fila) {
      if (vistaImg.getAttribute('src') !== fila.dataset.foto) vistaImg.src = fila.dataset.foto;
      if (!vistaOn) { vx = mx; vy = my; }
      vistaOn = true;
    } else vistaOn = false;
    const obra = e.target.closest('.proyecto');
    if (obra && !cursorOn) { cx = mx; cy = my; }
    cursorOn = !!obra;
    vista.classList.toggle('on', vistaOn);
    cursor.classList.toggle('on', cursorOn);
  });
  document.addEventListener('pointerleave', () => { vistaOn = cursorOn = false; vista.classList.remove('on'); cursor.classList.remove('on'); });

  const seguir = () => {
    const dx = mx - vx;
    vx += dx * 0.14; vy += (my - vy) * 0.14;
    cx += (mx - cx) * 0.28; cy += (my - cy) * 0.28;
    vista.style.transform = `translate3d(${vx + 28}px, ${vy - 110}px, 0) rotate(${clamp(dx * 0.06, -8, 8).toFixed(2)}deg)`;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(seguir);
  };
  requestAnimationFrame(seguir);

  // Botones magnéticos
  $$('.btn, .nav-cta').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.32;
      b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  // Reporte semanal: se inclina siguiendo el cursor
  const reporte = $('.reporte');
  if (reporte) {
    reporte.addEventListener('pointermove', (e) => {
      const r = reporte.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      reporte.style.transform = `perspective(900px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
    });
    reporte.addEventListener('pointerleave', () => { reporte.style.transform = ''; });
  }
})();

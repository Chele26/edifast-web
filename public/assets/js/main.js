/* ============================================================
   EDIFAST — main.js · Rediseño 2026
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Header al hacer scroll ---------- */
  const header = $('.header');
  if (header && !header.classList.contains('solido')) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Menú móvil ---------- */
  const btnMenu = $('.hamburguesa');
  const nav = $('#nav');
  if (btnMenu && nav) {
    const velo = document.createElement('div');
    velo.className = 'velo-menu';
    document.body.appendChild(velo);
    const toggle = (abrir) => {
      const estado = typeof abrir === 'boolean' ? abrir : !nav.classList.contains('abierto');
      nav.classList.toggle('abierto', estado);
      velo.classList.toggle('abierto', estado);
      document.body.classList.toggle('menu-abierto', estado);
      btnMenu.setAttribute('aria-expanded', String(estado));
      btnMenu.setAttribute('aria-label', estado ? 'Cerrar menú' : 'Abrir menú');
    };
    btnMenu.addEventListener('click', () => toggle());
    velo.addEventListener('click', () => toggle(false));
    $$('a', nav).forEach(a => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }


  /* ---------- Submenú de servicios ---------- */
  $$('.nav-grupo').forEach(g => {
    const b = $('.nav-desplegar', g);
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const abierto = g.classList.toggle('abierto');
      b.setAttribute('aria-expanded', String(abierto));
    });
  });
  document.addEventListener('click', (ev) => {
    $$('.nav-grupo.abierto').forEach(g => {
      if (!g.contains(ev.target) && window.innerWidth > 980) { g.classList.remove('abierto'); $('.nav-desplegar', g).setAttribute('aria-expanded', 'false'); }
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('.nav-grupo.abierto').forEach(g => { g.classList.remove('abierto'); $('.nav-desplegar', g).setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Revelado al hacer scroll ---------- */
  const revelables = $$('.revelar');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revelables.forEach((el, i) => {
      // Escalonado ligero entre hermanos
      const hermanos = el.parentElement ? $$(':scope > .revelar', el.parentElement) : [];
      const idx = hermanos.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
      io.observe(el);
    });
  } else {
    revelables.forEach(el => el.classList.add('visible'));
  }

  window.EDIFAST_revelar = (raiz) => $$('.revelar', raiz).forEach(el => el.classList.add('visible'));

  /* ---------- Contadores ---------- */
  const contadores = $$('[data-fin]');
  const animarContador = (el) => {
    const fin = parseInt(el.dataset.fin, 10) || 0;
    const sufijo = el.dataset.sufijo || '';
    const dur = 1600;
    const t0 = performance.now();
    const paso = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(fin * e) + sufijo;
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  if (contadores.length) {
    // Valor final visible sin JS / para buscadores
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ioC = new IntersectionObserver((entradas) => {
        entradas.forEach(en => { if (en.isIntersecting) { animarContador(en.target); ioC.unobserve(en.target); } });
      }, { threshold: 0.5 });
      contadores.forEach(el => ioC.observe(el));
    }
  }

  /* ---------- Filtros de portafolio ---------- */
  // Los proyectos se consultan en cada clic porque datos.js puede volver a pintarlos
  const filtros = $$('.filtro');
  const aplicarFiltro = (f) => {
    $$('.filtros ~ .grid-proyectos .proyecto').forEach(p => {
      const cats = (p.dataset.cat || '').split(/\s+/);
      const mostrar = f === 'todos' || cats.includes(f);
      p.classList.toggle('oculto', !mostrar);
      if (mostrar) { p.classList.add('visible'); }
    });
  };
  filtros.forEach(btn => btn.addEventListener('click', () => {
    filtros.forEach(b => { b.classList.remove('activo'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('activo');
    btn.setAttribute('aria-pressed', 'true');
    aplicarFiltro(btn.dataset.filtro);
  }));
  window.EDIFAST_refiltrar = () => { const a = $('.filtro.activo'); if (a) aplicarFiltro(a.dataset.filtro); };

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  if (lb) {
    const img = $('.lb-img', lb), tit = $('.lb-titulo', lb), des = $('.lb-des', lb),
          meta = $('.lb-meta', lb), cont = $('.lb-contador', lb);
    let actual = null, i = 0, ultimoFoco = null;

    const pintar = () => {
      const fotos = actual.fotos || [];
      img.src = fotos[i] || '';
      img.alt = actual.titulo + ' — fotografía ' + (i + 1);
      tit.textContent = actual.titulo;
      des.textContent = actual.descripcion || '';
      if (meta) meta.textContent = actual.meta || '';
      cont.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(fotos.length).padStart(2, '0');
      const varias = fotos.length > 1;
      $('.lb-ant', lb).style.visibility = varias ? 'visible' : 'hidden';
      $('.lb-sig', lb).style.visibility = varias ? 'visible' : 'hidden';
      // Precarga siguiente
      if (varias) { const pre = new Image(); pre.src = fotos[(i + 1) % fotos.length]; }
    };
    const abrir = (clave) => {
      actual = window.PROYECTOS[clave];
      if (!actual) return;
      i = 0; ultimoFoco = document.activeElement;
      pintar();
      lb.classList.add('abierto');
      document.body.classList.add('menu-abierto');
      $('.lb-cerrar', lb).focus();
    };
    const cerrar = () => {
      lb.classList.remove('abierto');
      document.body.classList.remove('menu-abierto');
      if (ultimoFoco) ultimoFoco.focus();
    };
    const mover = (d) => { if (!actual) return; const n = actual.fotos.length; i = (i + d + n) % n; pintar(); };

    // Delegación: funciona también con tarjetas que datos.js agregue después
    const prepararTarjetas = () => $$('.proyecto:not([tabindex])').forEach(p => { p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); });
    prepararTarjetas();
    window.EDIFAST_prepararTarjetas = prepararTarjetas;
    document.addEventListener('click', e => { const p = e.target.closest('.proyecto'); if (p) abrir(p.dataset.clave); });
    document.addEventListener('keydown', e => {
      const p = e.target.closest && e.target.closest('.proyecto');
      if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrir(p.dataset.clave); }
    });
    $('.lb-cerrar', lb).addEventListener('click', cerrar);
    $('.lb-ant', lb).addEventListener('click', () => mover(-1));
    $('.lb-sig', lb).addEventListener('click', () => mover(1));
    lb.addEventListener('click', e => { if (e.target === lb) cerrar(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('abierto')) return;
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowLeft') mover(-1);
      if (e.key === 'ArrowRight') mover(1);
    });
    // Swipe en móvil
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- Calculadora ---------- */
  const area = $('#calc-area');
  if (area) {
    // Precio por m² (USD) según tipo y acabado — mercado salvadoreño 2025-2026
    const TARIFAS = {
      residencial:  { basico: 520, estandar: 750, premium: 1150 },
      comercial:    { basico: 600, estandar: 860, premium: 1320 },
      remodelacion: { basico: 280, estandar: 420, premium: 680 }
    };
    let tipo = 'residencial', acabado = 'estandar';
    const salidaArea = $('#calc-area-out'), monto = $('#calc-monto'),
          rango = $('#calc-rango'), porM2 = $('#calc-m2');
    const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
    const redondear = n => Math.round(n / 500) * 500;
    let mostrado = 0;

    const animarMonto = (destino) => {
      const desde = mostrado, t0 = performance.now(), dur = 450;
      const paso = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const v = desde + (destino - desde) * (1 - Math.pow(1 - p, 3));
        monto.textContent = fmt(v);
        if (p < 1) requestAnimationFrame(paso); else mostrado = destino;
      };
      requestAnimationFrame(paso);
    };
    const calcular = () => {
      const m2 = parseInt(area.value, 10);
      const tarifa = TARIFAS[tipo][acabado];
      const total = redondear(m2 * tarifa);
      salidaArea.textContent = m2 + ' m²';
      const pct = ((m2 - area.min) / (area.max - area.min)) * 100;
      area.style.setProperty('--p', pct + '%');
      animarMonto(total);
      rango.textContent = 'Entre ' + fmt(redondear(total * 0.88)) + ' y ' + fmt(redondear(total * 1.12));
      if (porM2) porM2.textContent = '≈ ' + fmt(tarifa) + ' por m², ' + m2 + ' m²';
    };
    area.addEventListener('input', calcular);
    $$('[data-tipo]').forEach(b => b.addEventListener('click', () => {
      $$('[data-tipo]').forEach(x => x.classList.remove('activo')); b.classList.add('activo');
      tipo = b.dataset.tipo; calcular();
    }));
    $$('[data-acabado]').forEach(b => b.addEventListener('click', () => {
      $$('[data-acabado]').forEach(x => x.classList.remove('activo')); b.classList.add('activo');
      acabado = b.dataset.acabado; calcular();
    }));
    mostrado = 0;
    calcular();
  }

  /* ---------- FAQ ---------- */
  $$('.faq-item').forEach(item => {
    const btn = $('.faq-preg', item);
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const abierto = item.classList.contains('abierto');
      $$('.faq-item.abierto').forEach(o => { o.classList.remove('abierto'); $('.faq-preg', o).setAttribute('aria-expanded', 'false'); });
      if (!abierto) { item.classList.add('abierto'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Comparador render vs obra ---------- */
  $$('.comparador').forEach(c => {
    const r = $('input[type=range]', c);
    if (!r) return;
    const set = () => c.style.setProperty('--pos', r.value + '%');
    r.addEventListener('input', set);
    set();
  });

  /* ---------- Enlace activo del menú según sección ---------- */
  const enlaces = $$('#nav a[href^="#"]');
  if (enlaces.length && 'IntersectionObserver' in window) {
    const mapa = new Map();
    enlaces.forEach(a => { const s = $(a.getAttribute('href')); if (s) mapa.set(s, a); });
    const ioN = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (en.isIntersecting) {
          enlaces.forEach(a => a.classList.remove('activo'));
          const a = mapa.get(en.target); if (a) a.classList.add('activo');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    mapa.forEach((a, s) => ioN.observe(s));
  }
})();

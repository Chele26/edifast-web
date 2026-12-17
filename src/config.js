/* ============================================================
   EDIFAST — config.js
   Datos generales del sitio. Lo único que debes cambiar al
   publicar el Apps Script es API_URL.
   ============================================================ */
export const SITIO = {
  url: 'https://edifast.net',
  nombre: 'EDIFAST',
  tel: '+503 6456 8536',
  telLink: '+50364568536',
  wa: '50364568536',
  email: 'info@edifast.net',
  ciudad: 'San Salvador, El Salvador',
  horario: ['Lun–Vie 8:00am – 5:30pm', 'Sáb 8:00am – 12:00pm'],
  ig: 'https://www.instagram.com/edifast_sv',
  fb: 'https://www.facebook.com/share/18i2ey2xs1/',
  in: 'https://www.linkedin.com/in/herpi01',
  fundador: 'Hernán Pineda',

  // URL del Apps Script publicado como aplicación web (termina en /exec).
  // Déjala vacía para compilar solo con los proyectos de proyectos-semilla.js
  API_URL: '',
};

// Permite probar con otra URL sin editar el archivo: EDIFAST_API=https://... node build.js
if (process.env.EDIFAST_API) SITIO.API_URL = process.env.EDIFAST_API;
export const wa = (msg = 'Hola EDIFAST, me interesa solicitar información sobre sus servicios.') =>
  `https://wa.me/${SITIO.wa}?text=${encodeURIComponent(msg)}`;

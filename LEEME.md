# EDIFAST — sitio web (JavaScript) + panel (Apps Script)

## Cómo está armado

```
edifast-web/                 ← el sitio (se compila en tu PC con Node)
  build.js                   genera /dist con todas las páginas en HTML
  src/config.js              teléfono, redes y API_URL del Apps Script
  src/servicios.js           textos de las 6 páginas de servicio
  src/paginas.js             inicio, desde USA, proyectos, nosotros, contacto, 404
  src/plantillas.js          menú, pie, head/SEO y secciones compartidas
  src/proyectos-semilla.js   los 17 proyectos actuales (respaldo)
  src/sprite.html            íconos
  public/                    se copia tal cual a /dist
    .htaccess  robots.txt
    assets/css/styles.css
    assets/js/main.js        menú, animaciones, lightbox, calculadora, FAQ
    assets/js/datos.js       refresca el portafolio y envía el formulario
    assets/js/tarjetas.js    tarjetas de proyecto (lo usa el build y el navegador)
    assets/js/movimiento.js  transiciones: scroll suave, cortina, títulos, barridos, parallax
    assets/js/vendor/lenis.min.js  librería de scroll suave (MIT)

apps-script/                 ← backend en Google (cuenta de Hernán)
  Code.gs                    API de proyectos, formulario y funciones del panel
  Semilla.gs                 carga inicial de los 17 proyectos
  Admin.html                 panel para subir fotos y administrar obras
```

## 1. Apps Script (una sola vez)

1. Con la cuenta de Google de EDIFAST crea un Google Sheet llamado **EDIFAST Web**.
2. **Extensiones → Apps Script**. Crea 3 archivos y pega el contenido: `Code.gs`, `Semilla.gs` y `Admin.html` (este último como archivo HTML).
3. Selecciona la función `configurar` y presiona **Ejecutar**. Acepta los permisos.
   - Crea las hojas *Proyectos* y *Solicitudes* y carga los 17 proyectos.
   - Crea la carpeta de Drive *EDIFAST Web · Fotos de proyectos*.
   - En **Registro de ejecución** aparece la **clave del panel**. Guárdala.
4. **Implementar → Nueva implementación → Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Copia la URL que termina en `/exec`.
5. Panel: abre esa URL agregando `?admin` al final → `https://script.google.com/macros/s/XXXX/exec?admin`

Cambiar la clave o el correo que recibe las solicitudes:
**Configuración del proyecto → Propiedades de la secuencia de comandos** → `ADMIN_CLAVE`, `CORREO_DESTINO`.

> Si cambias Code.gs después, usa **Implementar → Administrar implementaciones → Editar → Nueva versión** para que la URL siga siendo la misma.

## 2. Compilar el sitio

Requiere Node 18 o superior.

1. Pega la URL `/exec` en `src/config.js` → `API_URL`.
2. En la carpeta `edifast-web`:
   ```
   npm run build
   ```
3. Se genera `/dist`. Ese es el sitio completo.

Para verlo en tu PC antes de subirlo: `npm run preview` → http://localhost:5173

Si pones la carpeta `assets/img` del servidor junto a `build.js`, el build la incluye y ves las fotos en la vista previa.

## 3. Subir al hosting

1. Respaldo: descarga `public_html` completo.
2. Borra de `public_html` los archivos viejos del sitio: `index.php`, `proyectos.php`, `contacto.php`, `assets/css/` y `assets/js/`.
   **No borres** `assets/img/` (las fotos), `control-pagos/` ni nada que no sea del sitio.
3. Sube **el contenido** de `/dist` a `public_html` (incluido el archivo oculto `.htaccess`).
4. Prueba: inicio, un servicio, `/proyectos`, `/contacto` (envía el formulario), `/proyectos.php` debe redirigir a `/proyectos`, y `/control-pagos/` debe seguir funcionando.

## Uso diario (Hernán)

- **Nueva obra**: Panel → *+ Nuevo proyecto* → estado *En curso* → subir fotos → Guardar. Aparece en "Obras en curso" del sitio en ~5 minutos.
- **Obra terminada**: botón *✓ Pasar a terminados*. Pasa al portafolio.
- **Portada del inicio**: marcar *Destacado en inicio* y poner un número de *Orden*.
- **Solicitudes**: pestaña *Solicitudes*; cada una con botón de WhatsApp y estado (Nueva, Contactado, Cotizado…). Además llegan por correo.

El sitio se actualiza solo con el panel. Volver a correr `npm run build` de vez en cuando (por ejemplo, una vez al mes) deja los proyectos escritos en el HTML, que es lo que mejor lee Google.

## Editar textos

- Servicios: `src/servicios.js`
- Inicio, desde USA, nosotros, contacto: `src/paginas.js`
- Teléfono, correo, redes: `src/config.js`

Después: `npm run build` y subir `/dist` de nuevo.

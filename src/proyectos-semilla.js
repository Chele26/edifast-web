/* ============================================================
   EDIFAST — proyectos-semilla.js
   Los 17 proyectos actuales. Sirven para:
   1) cargar el Sheet la primera vez (los copia el Apps Script), y
   2) respaldo si el API no responde al compilar.
   Después de configurar el panel, los proyectos se editan allá.
   ============================================================ */
export const PROYECTOS_SEMILLA = [
  {
    "clave": "clinica",
    "titulo": "Clínicas Quezaltepeque",
    "cats": [
      "comercial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Comercial · Directo",
    "ubicacion": "Quezaltepeque",
    "anio": 2026,
    "card": "Remodelación integral y techos · 2026",
    "meta": "Quezaltepeque · 2026 · Proyecto directo",
    "descripcion": "Remodelación integral: estructura de techos, cielos, acabados e instalaciones",
    "alt": "Estructura de techo y remodelación de clínica en Quezaltepeque",
    "portada": "/assets/img/proyectos/clinica-quezaltepeque-01.jpg",
    "fotos": [
      "/assets/img/proyectos/clinica-quezaltepeque-01-lg.jpg",
      "/assets/img/proyectos/clinica-quezaltepeque-02-lg.jpg",
      "/assets/img/proyectos/clinica-quezaltepeque-03-lg.jpg",
      "/assets/img/proyectos/clinica-quezaltepeque-04-lg.jpg"
    ],
    "destacado": true,
    "orden": 1
  },
  {
    "clave": "autohotel",
    "titulo": "Autohotel Soyapango",
    "cats": [
      "comercial",
      "estructuras"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Comercial · Directo",
    "ubicacion": "Soyapango",
    "anio": 2026,
    "card": "Estructura metálica y techos · 2026",
    "meta": "Soyapango · 2026 · Proyecto directo",
    "descripcion": "Fabricación y montaje de estructura metálica de techos y cubierta",
    "alt": "Estructura metálica de techo en autohotel, Soyapango",
    "portada": "/assets/img/proyectos/autohotel-01.jpg",
    "fotos": [
      "/assets/img/proyectos/autohotel-01-lg.jpg",
      "/assets/img/proyectos/autohotel-02-lg.jpg",
      "/assets/img/proyectos/autohotel-03-lg.jpg"
    ],
    "destacado": true,
    "orden": 2
  },
  {
    "clave": "residencia",
    "titulo": "Renovación de residencia",
    "cats": [
      "residencial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Residencial · Directo",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Pintura integral y acabados · 2026",
    "meta": "El Salvador · 2026 · Proyecto directo",
    "descripcion": "Pintura integral interior y exterior, y acabados en residencia de dos niveles",
    "alt": "Residencia de dos niveles renovada y pintada por EDIFAST",
    "portada": "/assets/img/proyectos/residencia-pintura-01.jpg",
    "fotos": [
      "/assets/img/proyectos/residencia-pintura-01-lg.jpg",
      "/assets/img/proyectos/residencia-pintura-02-lg.jpg",
      "/assets/img/proyectos/residencia-pintura-03-lg.jpg"
    ],
    "destacado": true,
    "orden": 3
  },
  {
    "clave": "techo",
    "titulo": "Cambio de techo completo",
    "cats": [
      "residencial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Residencial · Directo",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Estructura y cubierta nueva · 2026",
    "meta": "El Salvador · 2026 · Proyecto directo",
    "descripcion": "Desmontaje, nueva estructura metálica y cubierta para vivienda",
    "alt": "Techo metálico nuevo instalado en vivienda",
    "portada": "/assets/img/proyectos/techo-residencial-01.jpg",
    "fotos": [
      "/assets/img/proyectos/techo-residencial-01-lg.jpg",
      "/assets/img/proyectos/techo-residencial-02-lg.jpg",
      "/assets/img/proyectos/techo-residencial-03-lg.jpg"
    ],
    "destacado": true,
    "orden": 4
  },
  {
    "clave": "miramar",
    "titulo": "Planta Miramar",
    "cats": [
      "industrial",
      "estructuras"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Industrial · Directo",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Seguridad industrial y metalmecánica · 2026",
    "meta": "El Salvador · 2026 · Proyecto directo",
    "descripcion": "Protecciones de maquinaria, barandales de seguridad, escaleras y cercos perimetrales",
    "alt": "Protecciones metálicas y escaleras de seguridad en planta industrial",
    "portada": "/assets/img/proyectos/miramar-01.jpg",
    "fotos": [
      "/assets/img/proyectos/miramar-01-lg.jpg",
      "/assets/img/proyectos/miramar-02-lg.jpg",
      "/assets/img/proyectos/miramar-03-lg.jpg"
    ],
    "destacado": true,
    "orden": 5
  },
  {
    "clave": "muro",
    "titulo": "Muro perimetral",
    "cats": [
      "residencial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Obra civil · Directo",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Fundaciones y mampostería · 2026",
    "meta": "El Salvador · 2026 · Proyecto directo",
    "descripcion": "Fundaciones, mampostería de bloque y acabado para muro perimetral",
    "alt": "Muro perimetral de bloque de concreto",
    "portada": "/assets/img/proyectos/muro-01.jpg",
    "fotos": [
      "/assets/img/proyectos/muro-01-lg.jpg",
      "/assets/img/proyectos/muro-02-lg.jpg"
    ],
    "destacado": false,
    "orden": 15
  },
  {
    "clave": "cielopiso",
    "titulo": "Cielo falso y baño",
    "cats": [
      "residencial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Residencial · Directo",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Remodelación interior · 2026",
    "meta": "El Salvador · 2026 · Proyecto directo",
    "descripcion": "Instalación de cielo falso y remodelación de baño con enchape nuevo",
    "alt": "Instalación de cielo falso en vivienda",
    "portada": "/assets/img/proyectos/cielo-piso-01.jpg",
    "fotos": [
      "/assets/img/proyectos/cielo-piso-01-lg.jpg",
      "/assets/img/proyectos/cielo-piso-02-lg.jpg"
    ],
    "destacado": false,
    "orden": 16
  },
  {
    "clave": "interjet",
    "titulo": "Interjet",
    "cats": [
      "comercial"
    ],
    "sub": false,
    "estado": "terminado",
    "etiqueta": "Comercial · Directo",
    "ubicacion": "San Salvador",
    "anio": 2019,
    "card": "Celosías y cielos de lamas · 2019",
    "meta": "San Salvador · 2019 · Proyecto directo",
    "descripcion": "Celosías metálicas y cielos de lamas: del render 3D a la instalación final",
    "alt": "Celosías metálicas y cielos de lamas para Interjet",
    "portada": "/assets/img/proyectos/interjet-01.jpg",
    "fotos": [
      "/assets/img/proyectos/interjet-01-lg.jpg",
      "/assets/img/proyectos/interjet-02-lg.jpg",
      "/assets/img/proyectos/interjet-03-lg.jpg",
      "/assets/img/proyectos/interjet-04-lg.jpg"
    ],
    "destacado": true,
    "orden": 6
  },
  {
    "clave": "century",
    "titulo": "Century Tower",
    "cats": [
      "estructuras",
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "San Salvador",
    "anio": 2019,
    "card": "Estructura metálica en altura · 2019",
    "meta": "San Salvador · 2019 · Subcontrato especializado",
    "descripcion": "Montaje de estructura metálica en edificio de gran altura: columnas, vigas, losas y ductería",
    "alt": "Estructura metálica en edificio Century Tower, San Salvador",
    "portada": "/assets/img/proyectos/century-tower-01.jpg",
    "fotos": [
      "/assets/img/proyectos/century-tower-01-lg.jpg",
      "/assets/img/proyectos/century-tower-02-lg.jpg",
      "/assets/img/proyectos/century-tower-03-lg.jpg",
      "/assets/img/proyectos/century-tower-04-lg.jpg"
    ],
    "destacado": true,
    "orden": 7
  },
  {
    "clave": "escuela",
    "titulo": "Escuela Británica de Cuscatlán",
    "cats": [
      "estructuras"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "La Libertad",
    "anio": 2018,
    "card": "Celosías y mobiliario exterior · 2018",
    "meta": "La Libertad · 2018 · Subcontrato especializado",
    "descripcion": "Celosías metálicas, cerramientos y mobiliario exterior con madera",
    "alt": "Celosías y mobiliario metálico en la Escuela Británica de Cuscatlán",
    "portada": "/assets/img/proyectos/escuela-britanica-01.jpg",
    "fotos": [
      "/assets/img/proyectos/escuela-britanica-01-lg.jpg",
      "/assets/img/proyectos/escuela-britanica-02-lg.jpg",
      "/assets/img/proyectos/escuela-britanica-03-lg.jpg",
      "/assets/img/proyectos/escuela-britanica-04-lg.jpg"
    ],
    "destacado": true,
    "orden": 8
  },
  {
    "clave": "kicks",
    "titulo": "Local KICKS",
    "cats": [
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "Centro comercial",
    "anio": 2019,
    "card": "Remodelación retail · 2019",
    "meta": "Centro comercial · 2019 · Subcontrato especializado",
    "descripcion": "Remodelación de local retail: fachada, rótulo, paneles decorativos, cielos y acabados",
    "alt": "Local KICKS remodelado en centro comercial",
    "portada": "/assets/img/proyectos/kicks-02.jpg",
    "fotos": [
      "/assets/img/proyectos/kicks-02-lg.jpg",
      "/assets/img/proyectos/kicks-01-lg.jpg",
      "/assets/img/proyectos/kicks-03-lg.jpg",
      "/assets/img/proyectos/kicks-04-lg.jpg"
    ],
    "destacado": false,
    "orden": 20
  },
  {
    "clave": "abc",
    "titulo": "Proyecto ABC",
    "cats": [
      "estructuras",
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Estructura metálica en local comercial · 2026",
    "meta": "El Salvador · 2026 · Subcontrato especializado",
    "descripcion": "Fabricación y montaje de estructura metálica y cielos en local comercial",
    "alt": "Estructura metálica y cielos en local comercial",
    "portada": "/assets/img/proyectos/abc-01.jpg",
    "fotos": [
      "/assets/img/proyectos/abc-01-lg.jpg",
      "/assets/img/proyectos/abc-02-lg.jpg"
    ],
    "destacado": false,
    "orden": 21
  },
  {
    "clave": "autofacil",
    "titulo": "Autofácil",
    "cats": [
      "estructuras",
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "El Salvador",
    "anio": 2026,
    "card": "Estructura metálica de techos · 2026",
    "meta": "El Salvador · 2026 · Subcontrato especializado",
    "descripcion": "Estructura metálica de techos: polines, vigas y refuerzos",
    "alt": "Estructura metálica de techos en Autofácil",
    "portada": "/assets/img/proyectos/autofacil-01.jpg",
    "fotos": [
      "/assets/img/proyectos/autofacil-01-lg.jpg",
      "/assets/img/proyectos/autofacil-02-lg.jpg"
    ],
    "destacado": false,
    "orden": 22
  },
  {
    "clave": "ucasoho",
    "titulo": "UCA · Soho Cascadas",
    "cats": [
      "estructuras",
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "Antiguo Cuscatlán",
    "anio": 2019,
    "card": "Fabricación y montaje · 2019",
    "meta": "Antiguo Cuscatlán · 2019 · Subcontrato especializado",
    "descripcion": "Fabricación, soldadura y montaje de estructuras metálicas en obra comercial",
    "alt": "Soldadura de estructuras metálicas en obra",
    "portada": "/assets/img/proyectos/uca-soho-01.jpg",
    "fotos": [
      "/assets/img/proyectos/uca-soho-01-lg.jpg",
      "/assets/img/proyectos/uca-soho-02-lg.jpg",
      "/assets/img/proyectos/uca-soho-03-lg.jpg"
    ],
    "destacado": false,
    "orden": 23
  },
  {
    "clave": "starbucks",
    "titulo": "Starbucks",
    "cats": [
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "San Salvador",
    "anio": 2018,
    "card": "Estructura para área exterior · 2018",
    "meta": "San Salvador · 2018 · Subcontrato especializado",
    "descripcion": "Estructura metálica para mobiliario y área exterior",
    "alt": "Estructura metálica para área exterior de Starbucks",
    "portada": "/assets/img/proyectos/starbucks-01.jpg",
    "fotos": [
      "/assets/img/proyectos/starbucks-01-lg.jpg"
    ],
    "destacado": false,
    "orden": 24
  },
  {
    "clave": "sportline",
    "titulo": "Sportline Centro Histórico",
    "cats": [
      "comercial"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "San Salvador",
    "anio": 2026,
    "card": "Adecuación de local · 2026",
    "meta": "San Salvador · 2026 · Subcontrato especializado",
    "descripcion": "Adecuación de local comercial: demolición controlada, refuerzos y obra gris",
    "alt": "Adecuación de local comercial en obra gris",
    "portada": "/assets/img/proyectos/sportline-01.jpg",
    "fotos": [
      "/assets/img/proyectos/sportline-01-lg.jpg",
      "/assets/img/proyectos/sportline-02-lg.jpg"
    ],
    "destacado": false,
    "orden": 25
  },
  {
    "clave": "recreativo",
    "titulo": "Áreas recreativas y cerramientos",
    "cats": [
      "residencial",
      "estructuras"
    ],
    "sub": true,
    "estado": "terminado",
    "etiqueta": "Subcontrato especializado",
    "ubicacion": "El Salvador",
    "anio": 2018,
    "card": "Juegos infantiles y cercos · 2018",
    "meta": "El Salvador · 2018 · Subcontrato especializado",
    "descripcion": "Juegos infantiles metálicos y cercos perimetrales para residenciales",
    "alt": "Juego infantil metálico fabricado e instalado",
    "portada": "/assets/img/proyectos/juego-infantil-01.jpg",
    "fotos": [
      "/assets/img/proyectos/juego-infantil-01-lg.jpg",
      "/assets/img/proyectos/reja-perimetral-01-lg.jpg"
    ],
    "destacado": false,
    "orden": 26
  }
];

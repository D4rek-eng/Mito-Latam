# Mitos y Leyendas de Latinoamérica

Sitio web estático con efecto parallax que presenta mitos y leyendas de diferentes regiones de Latinoamérica.

## Inicio Rápido

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

### Instalación

1. Instalar las dependencias:
```bash
npm install
```

2. Iniciar el servidor:
```bash
npm start
```

Para desarrollo con recarga automática:
```bash
npm run dev
```

El sitio estará disponible en: `http://localhost:3000`

##  Estructura del Proyecto

```
forest-parallax-master/
├── server.js          # Servidor Express
├── package.json       # Configuración de dependencias
├── index.html         # Página principal
├── css/
│   └── main.css      # Estilos principales
├── js/
│   └── app.js        # Lógica JavaScript y animaciones
├── img/               # Imágenes del sitio
├── fonts/             # Fuentes personalizadas
└── libs/              # Librerías externas (GSAP)
```

##  Rutas Disponibles

### Rutas Principales

| Ruta | Método | Descripción |
|------|--------|-------------|
| `/` | GET | Página principal del sitio (index.html) |
| `/health` | GET | Endpoint de salud del servidor |

### Rutas de Secciones (Redirecciones)

Estas rutas redirigen a las secciones correspondientes en la página principal usando anclas:

| Ruta | Redirección | Descripción |
|------|-------------|-------------|
| `/inicio` | `/#inicio` | Sección de inicio/header |
| `/leyendas` | `/#leyendas` | Sección de leyendas |
| `/regiones` | `/#guardianes` | Sección de regiones |
| `/galeria` | `/#galeria` | Sección de galería |

### Archivos Estáticos

Todos los archivos estáticos (CSS, JavaScript, imágenes, fuentes) se sirven automáticamente desde el directorio raíz:

- `/css/main.css` - Estilos principales
- `/js/app.js` - Scripts JavaScript
- `/img/*` - Imágenes
- `/fonts/*` - Fuentes
- `/libs/*` - Librerías externas

##  Características

- **Efecto Parallax**: Implementado con GSAP ScrollTrigger
- **Diseño Responsive**: Adaptable a diferentes tamaños de pantalla
- **Navbar Flotante**: Menú de navegación con diseño moderno
- **Animaciones Suaves**: Transiciones y efectos visuales con GSAP
- **Tema Oscuro**: Diseño con paleta de colores oscura y acentos verdes/azules

##  Tecnologías Utilizadas

- **Express.js**: Framework web para Node.js
- **GSAP**: Librería de animaciones JavaScript
- **Boxicons**: Iconos vectoriales
- **Google Fonts**: Fuentes tipográficas (Poppins, Cinzel)

##  Notas

- Este es un **sitio web estático**, lo que significa que todos los archivos se sirven tal cual sin procesamiento del servidor.
- El servidor Express actúa como un servidor de archivos estáticos.
- Las rutas de secciones (`/inicio`, `/leyendas`, etc.) redirigen a anclas en la página principal para mantener la experiencia de una Single Page Application (SPA).

##  Configuración

### Variables de Entorno

Puedes cambiar el puerto del servidor usando la variable de entorno `PORT`:

```bash
PORT=8080 npm start
```

Por defecto, el servidor corre en el puerto `3000`.
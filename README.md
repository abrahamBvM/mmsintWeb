# mmsintWeb

Página web del Ministerio Monte Sinaí Internacional.
Hecha con **React + Vite** y publicada en **GitHub Pages**.

## Requisitos

- [Node.js](https://nodejs.org) versión 20 o superior (incluye `npm`)
- [Git](https://git-scm.com)
- Editor recomendado: [VS Code](https://code.visualstudio.com)

## Cómo correrlo en tu computador

```bash
git clone https://github.com/abrahamBvM/mmsintWeb.git
cd mmsintWeb
npm install      # solo la primera vez (o cuando cambie package.json)
npm run dev      # abre http://localhost:5173/mmsintWeb/
npm test         # pruebas automatizadas
```

Mientras `npm run dev` esté corriendo, cada cambio que guardes se ve al instante en el navegador.
Para detenerlo: `Ctrl + C` en la terminal.

## Flujo de trabajo

1. `git checkout main` y `git pull` (traer lo último)
2. `git checkout -b nombre-de-la-tarea` (rama nueva)
3. Programar y revisar con `npm run dev`
4. `git add .` y `git commit -m "Qué hice"`
5. `git push -u origin nombre-de-la-tarea`
6. En GitHub: abrir un **Pull Request**, que el otro lo revise y hacer **Merge**

Al hacer merge a `main`, la página se publica sola (ver `.github/workflows/deploy.yml`).

## Publicación (configurar una sola vez)

En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
La página quedará en: `https://abrahambvm.github.io/mmsintWeb/`

## Estructura

```
src/
├── main.jsx          Punto de entrada
├── App.jsx           Rutas (qué página va en cada dirección)
├── data/             TEXTOS Y ENLACES editables (sitio, menú, departamentos)
├── styles/           Colores (variables.css) y estilos generales
├── components/       Piezas reutilizables (Header, Footer, Tarjeta, Separador...)
├── sections/         Secciones de la página de inicio
├── pages/            Páginas completas
└── assets/           Imágenes y videos
```

## Reproductor de transmisiones en vivo

El componente `YouTubeLivePlayer` consulta si un canal tiene un directo activo y solo
entonces carga el reproductor. Ejemplo:

```jsx
import YouTubeLivePlayer from '../components/YouTubeLivePlayer/YouTubeLivePlayer.jsx'
import { YOUTUBE_CHANNEL_ID } from '../data/youtube.js'

<YouTubeLivePlayer
  channelId={YOUTUBE_CHANNEL_ID}
  title="Transmisión en vivo"
  cacheTtlMs={5 * 60 * 1000}
/>
```

La clave se llama `YOUTUBE_API_KEY`: localmente se configura en `.env` y en GitHub
Actions como el secreto del mismo nombre. Solo la usa `scripts/ultimo-en-vivo.mjs`
durante el desarrollo/build; no se incluye en el JavaScript del navegador. El componente
lee `public/ultimo-en-vivo.json`, no consulta la API por cada visitante. El JSON se
actualiza al iniciar el desarrollo o el build y, en GitHub Pages, con el despliegue
programado cada tres horas. `YouTubeLivePlayer` permanece disponible como componente
reutilizable, pero no está conectado a `UltimoEnVivo`; esta sección sigue mostrando la
tarjeta de la última transmisión.

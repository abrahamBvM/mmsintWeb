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

Todo lo marcado con `POR DEFINIR`, `TODO` o la caja punteada "pendiente" falta por completar.

## Pendientes principales

- [ ] Logo e imagen del culto (Header, Banner, Footer)
- [ ] Completar datos reales en `src/data/sitio.js`
- [ ] Componente Carrusel (Novedades)
- [ ] Testimonios
- [ ] Videos de "¿Quieres ser parte?"
- [ ] Conectar formulario de contacto (Formspree / EmailJS)
- [ ] Definir forma de donar
- [ ] Contenido de páginas internas
- [ ] Extras: chat IA, recorrido 3D (por confirmar)

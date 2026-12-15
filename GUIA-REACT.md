# Guía rápida de React para este proyecto

Pensada para quien nunca ha usado React. Explicada con archivos reales del proyecto.

## 1. La idea principal: componentes

Un **componente** es una función de JavaScript que devuelve un pedazo de página.
Se escribe con nombre en mayúscula y se usa como si fuera una etiqueta HTML.

```jsx
// src/sections/Donaciones/Donaciones.jsx
export default function Donaciones() {
  return (
    <section className="seccion">
      <h2>Donaciones</h2>
    </section>
  )
}
```

Y en otro archivo se usa así:

```jsx
import Donaciones from '../sections/Donaciones/Donaciones.jsx'

<Donaciones />
```

Así está armada la portada: mira `src/pages/Inicio.jsx`. Es solo una lista de secciones.

## 2. JSX: HTML dentro de JavaScript

Lo que va dentro del `return (...)` parece HTML, pero tiene tres diferencias:

| HTML normal | JSX (React) |
|---|---|
| `class="titulo"` | `className="titulo"` |
| `<input>` | `<input />` (toda etiqueta se cierra) |
| texto fijo | `{variable}` para mostrar datos de JS |

```jsx
<h1>{sitio.nombre}</h1>   // muestra "Ministerio Monte Sinaí Internacional"
```

El `return` siempre debe devolver **un solo elemento padre**. Si no quieres agregar un `<div>`,
usa `<> ... </>` (se llama "fragmento").

## 3. Props: pasarle datos a un componente

Las **props** son como los atributos de una etiqueta. Permiten reutilizar el mismo componente
con distintos datos. Ejemplo real con `Tarjeta`:

```jsx
<Tarjeta titulo="Canal" texto="Descripción..." to="/canal" />
<Tarjeta titulo="Fundación" texto="Descripción..." href="https://..." />
```

Y dentro de `Tarjeta.jsx` se reciben así:

```jsx
export default function Tarjeta({ titulo, texto, to, href }) { ... }
```

## 4. Mostrar listas con `.map()`

En vez de escribir 7 tarjetas a mano, se recorre una lista de datos:

```jsx
// src/pages/Departamentos.jsx
{departamentos.map((d) => (
  <Tarjeta key={d.slug} titulo={d.nombre} texto={d.resumen} />
))}
```

`key` es obligatorio en listas: un valor único por elemento, para que React no se confunda.

## 5. Estado (`useState`): cosas que cambian

Si algo cambia mientras el usuario usa la página (un menú que se abre, la foto actual del
carrusel), se guarda en un **estado**:

```jsx
const [menuAbierto, setMenuAbierto] = useState(false)

<button onClick={() => setMenuAbierto(!menuAbierto)}>Menú</button>
```

- `menuAbierto` es el valor actual
- `setMenuAbierto(...)` lo cambia, y React vuelve a dibujar el componente solo

Ejemplo real: `src/components/Header/Header.jsx`. Para el **Carrusel** van a necesitar
exactamente esto: un estado con el número de la foto actual y las flechas que lo suben o bajan.

## 6. Rutas (páginas)

Las páginas se definen en `src/App.jsx`:

```jsx
<Route path="historia" element={<Historia />} />
```

Para enlazar a una página interna **no** se usa `<a href>`, sino `<Link>`:

```jsx
import { Link } from 'react-router-dom'
<Link to="/historia">Nuestra Historia</Link>
```

Para sitios externos (YouTube, la Fundación) sí se usa `<a href="..." target="_blank">`.

## 7. Estilos

Cada componente tiene su propio `.css` al lado y lo importa:

```jsx
import './Tarjeta.css'
```

Los colores están en `src/styles/variables.css`. Úsalos siempre así, nunca escribas el código del color:

```css
color: var(--azul-oscuro);
```

Clases útiles que ya existen (en `global.css`): `contenedor`, `seccion`, `seccion__titulo`,
`boton boton--primario`, `boton boton--azul`, `pendiente`.

## 8. Imágenes

Guárdalas en `src/assets/` e impórtalas:

```jsx
import logo from '../../assets/logo.png'
<img src={logo} alt="Logo MMSI" />
```

## 9. ¿Dónde cambio...?

| Quiero cambiar... | Archivo |
|---|---|
| Horarios, dirección, redes, WhatsApp, visión/misión | `src/data/sitio.js` |
| Opciones del menú | `src/data/menu.js` |
| Departamentos | `src/data/departamentos.js` |
| Colores o tipografía | `src/styles/variables.css` |
| Orden de las secciones de la portada | `src/pages/Inicio.jsx` |
| Agregar una página nueva | crearla en `src/pages/` + agregar `<Route>` en `src/App.jsx` |

## 10. Errores comunes

- **Pantalla en blanco:** revisa la terminal donde corre `npm run dev` y la consola del navegador (F12).
- **"X is not defined":** te faltó el `import` arriba del archivo.
- **Usaste `class` en vez de `className`:** funciona a medias y avisa en la consola.
- **Olvidaste `export default`** en un componente nuevo: el import falla.

## Para seguir aprendiendo

- Tutorial oficial en español: https://es.react.dev/learn

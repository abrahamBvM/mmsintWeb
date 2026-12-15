// Estructura del menú principal (Header).
// - "to": página interna del sitio
// - "href": sitio externo (se abre en otra pestaña)
// - "children": submenú
import { sitio } from './sitio.js'
import { departamentos } from './departamentos.js'

export const menu = [
  { label: 'Inicio', to: '/' },
  {
    label: 'Conócenos',
    children: [
      {
        label: '¿Quiénes somos?',
        children: [
          { label: 'Nuestra Historia', to: '/historia' },
          { label: 'Nuestro Credo', to: '/credo' },
          { label: 'Nuestros Templos', to: '/templos' },
          { label: 'Pastorado', to: '/pastorado' },
        ],
      },
      {
        label: '¿Qué hacemos?',
        children: [
          {
            label: 'Departamentos',
            to: '/departamentos',
            children: departamentos.map((d) => ({
              label: d.nombre,
              to: `/departamentos/${d.slug}`,
            })),
          },
          { label: 'CEMS', to: '/cems' },
          { label: 'Fundación', href: sitio.externos.fundacion },
          { label: 'Canal', to: '/canal' },
        ],
      },
    ],
  },
  { label: 'Actividades', to: '/actividades' },
  // "?seccion=contacto" hace que la página de inicio baje hasta el formulario
  { label: 'Contacto', to: '/?seccion=contacto' },
]

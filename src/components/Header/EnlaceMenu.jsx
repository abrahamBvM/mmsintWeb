// Un enlace del menú. Decide solo si es interno (NavLink) o externo (<a>).
import { Link, NavLink } from 'react-router-dom'

export default function EnlaceMenu({ item, className = '' }) {
  // Todavía no disponible → texto con etiqueta "Pronto", sin enlace
  if (item.proximamente) {
    return (
      <span className={`${className} enlace--proximamente`} aria-disabled="true">
        {item.label} <span className="etiqueta-pronto">Pronto</span>
      </span>
    )
  }

  // Sitio externo → se abre en pestaña nueva
  if (item.href) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noopener noreferrer">
        {item.label} ↗
      </a>
    )
  }

  // Enlace a una sección de la portada (ej: Contacto) → Link normal
  if (item.to.includes('?')) {
    return (
      <Link to={item.to} className={className}>
        {item.label}
      </Link>
    )
  }

  // Página interna → NavLink agrega la clase "active" cuando estás en esa página
  return (
    <NavLink to={item.to} end className={className}>
      {item.label}
    </NavLink>
  )
}

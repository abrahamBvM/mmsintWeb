// Tarjeta reutilizable: se usa en "También somos", Departamentos, Templos, etc.
// Props (datos que recibe):
//   titulo, texto, imagen (opcional),
//   to (página interna) o href (sitio externo), textoBoton,
//   proximamente (true = etiqueta "Próximamente" y sin enlace)
import { Link } from 'react-router-dom'
import './Tarjeta.css'

export default function Tarjeta({ titulo, texto, imagen, to, href, textoBoton = 'Ver más', proximamente = false }) {
  return (
    <article className={`tarjeta ${proximamente ? 'tarjeta--proximamente' : ''}`}>
      {imagen ? (
        <img className="tarjeta__imagen" src={imagen} alt="" />
      ) : (
        <div className="tarjeta__imagen tarjeta__imagen--vacia" aria-hidden="true" />
      )}

      <div className="tarjeta__cuerpo">
        {proximamente && <span className="tarjeta__pronto">Próximamente</span>}
        <h3 className="tarjeta__titulo">{titulo}</h3>
        {texto && <p className="tarjeta__texto">{texto}</p>}

        {proximamente ? (
          <span className="tarjeta__enlace tarjeta__enlace--inactivo">Disponible muy pronto</span>
        ) : (
          to && (
            <Link to={to} className="tarjeta__enlace">
              {textoBoton} →
            </Link>
          )
        )}
        {!proximamente && href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="tarjeta__enlace">
            {textoBoton} ↗
          </a>
        )}
      </div>
    </article>
  )
}

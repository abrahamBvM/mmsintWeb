// Props:
//   titulo, bajada (texto bajo el título), etiqueta (texto pequeño celeste sobre el título)
//   imagen: foto de la cabecera (si no se pasa, usa la foto del culto)
//   envolver: true (por defecto) mete el contenido en una sección con márgenes.
//             false lo deja tal cual, para páginas con varias secciones propias (ej: Historia).
import fotoPorDefecto from '../../assets/culto.webp'
import Seo from '../Seo/Seo.jsx'
import './PaginaBase.css'

export default function PaginaBase({ titulo, bajada, descripcion, indexar = true, etiqueta, imagen, posicion, envolver = true, children }) { 
  const foto = imagen || fotoPorDefecto
  return (
    <>
      <Seo titulo={titulo} descripcion={descripcion || bajada} indexar={indexar} />
      <section
        className="pagina__cabecera"
        style={{ '--foto-cabecera': `url(${foto})`, '--posicion-foto': posicion }} 
      >
        <div className="contenedor">
          {etiqueta && <p className="pagina__etiqueta">{etiqueta}</p>}
          <h1>{titulo}</h1>
          {bajada && <p className="pagina__bajada">{bajada}</p>}
        </div>
      </section>

      {envolver ? (
        <section className="seccion">
          <div className="contenedor">{children}</div>
        </section>
      ) : (
        children
      )}
    </>
  )
}

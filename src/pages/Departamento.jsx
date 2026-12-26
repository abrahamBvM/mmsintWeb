// PLANTILLA para cada departamento (una sola para todos).
// Lee el "slug" de la dirección (ej: /departamentos/jovenes) y busca sus datos
// en src/data/departamentos.js
import { Link, useParams } from 'react-router-dom'
import { FaRegCalendarAlt, FaMapMarkerAlt, FaUserFriends, FaWhatsapp, FaArrowLeft } from 'react-icons/fa'
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import NoEncontrada from './NoEncontrada.jsx'
import { departamentos } from '../data/departamentos.js'
import './Departamento.css'

export default function Departamento() {
  const { slug } = useParams()
  const depto = departamentos.find((d) => d.slug === slug)

  if (!depto) return <NoEncontrada />

  const { lider } = depto 
  const lideres = depto.lideres || [depto.lider]
  // Para "Quiero participar" se usa el primer líder que tenga WhatsApp
  const contacto = lideres.find((l) => l.whatsapp)

  // "Quiero participar": al WhatsApp del líder si hay número; si no, al formulario de contacto
  const mensaje = encodeURIComponent(`Hola, quiero participar en el departamento de ${depto.nombre}`)
  const botonParticipar = contacto ? (
    <a className="boton boton--azul" href={`https://wa.me/${lider.whatsapp}?text=${mensaje}`} target="_blank" rel="noopener noreferrer">
      <FaWhatsapp /> Quiero participar
    </a>
  ) : (
    <Link className="boton boton--azul" to="/?seccion=contacto">
      Quiero participar
    </Link>
  )

  // Datos rápidos (cuándo, dónde, para quién)
  const datos = [
    { Icono: FaRegCalendarAlt, etiqueta: 'Cuándo', valor: depto.cuando },
    { Icono: FaMapMarkerAlt, etiqueta: 'Dónde', valor: depto.donde },
    { Icono: FaUserFriends, etiqueta: 'Para quién', valor: depto.paraQuien },
  ]

  // Galería: si no hay fotos, 5 recuadros "pendiente"
  const fotos = depto.galeria.length > 0 ? depto.galeria : [null, null, null, null, null]
  // El diseño de la galería cambia según cuántas fotos haya (1, 2, 3, 4, 5 o "muchas")
  const tipoGaleria = fotos.length >= 6 ? 'muchas' : fotos.length

  return (
    <PaginaBase
      etiqueta="Departamentos"
      titulo={depto.nombre}
      descripcion={depto.resumen}
      bajada={depto.lema}
      imagen={depto.foto}
      posicion={depto.posicionFoto}
      envolver={false}
    >
      {/* 1. Datos rápidos (se montan sobre el borde de la cabecera) */}
      <section className="contenedor depto__datos">
        {datos.map(({ Icono, etiqueta, valor }) => (
          <div key={etiqueta} className="depto__dato">
            <Icono className="depto__dato-icono" aria-hidden="true" />
            <div>
              <p className="depto__dato-etiqueta">{etiqueta}</p>
              <p className="depto__dato-valor">{valor}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 2. ¿Quiénes somos? + líder */}
      <section className="seccion depto__cuerpo">
        <div className="contenedor depto__quienes">
          <div className="depto__texto">
            <h2 className="seccion__titulo">¿Quiénes somos?</h2>
            {depto.descripcion.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </div>

          <aside className="depto__lider">
            <p className="depto__lider-etiqueta">{lideres.length > 1 ? 'Líderes' : 'Líder'}</p>
            <div className="depto__lideres">
              {lideres.map((l) => (
                <div key={l.nombre} className="depto__lider-persona">
                  {l.foto ? (
                    <img className="depto__lider-foto" src={l.foto} alt={l.nombre} />
                  ) : (
                    <div className="depto__lider-foto pendiente">Foto</div>
                  )}
                  <p className="depto__lider-nombre">{l.nombre}</p>
                </div>
              ))}
            </div>
            {botonParticipar}
          </aside>
        </div>
      </section>

      {/* 3. Galería "Momentos" */}
      <section className="depto__galeria-seccion">
        <div className="contenedor">
          <h2 className="seccion__titulo">Momentos</h2>
          <div className={`depto__galeria depto__galeria--${tipoGaleria}`}>
            {fotos.map((foto, i) =>
              foto ? (
                <img key={i} src={foto} alt={`${depto.nombre}, foto ${i + 1}`} loading="lazy" />
              ) : (
                <div key={i} className="pendiente">
                  Foto
                </div>
              ),
            )}
          </div>

          <Link to="/departamentos" className="depto__volver">
            <FaArrowLeft aria-hidden="true" /> Todos los departamentos
          </Link>
        </div>
      </section>
    </PaginaBase>
  )
}
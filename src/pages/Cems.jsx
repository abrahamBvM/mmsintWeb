// PÁGINA CEMS (Centro de Estudios Monte Sinaí)
// Los textos están en src/data/cems.js
import { FaGraduationCap, FaExternalLinkAlt, FaUsers, FaClock, FaPenNib } from 'react-icons/fa'
import { cems } from '../data/cems.js'
import Seo from '../components/Seo/Seo.jsx'
import fotoPorDefecto from '../assets/culto.webp'
import logoCems from '../assets/cems-logo.webp'
import '../components/PaginaBase/PaginaBase.css'
import './Cems.css'

const iconos = {
  personas: FaUsers,
  reloj: FaClock,
  inscripcion: FaPenNib,
}

export default function Cems() {
  return (
    <>
      <Seo
        titulo="CEMS · Centro de Estudios"
        descripcion="Formación bíblica en seis niveles, desde Fundamentos hasta los Evangelios Sinópticos. Aprender la Palabra para vivirla y servir."
      />
      <section className="pagina__cabecera cems__portada" style={{ '--foto-cabecera': `url(${fotoPorDefecto})` }}>
        <div className="contenedor cems__portada-contenido">
          <div className="cems__portada-texto">
            <p className="pagina__etiqueta">{cems.etiqueta}</p>
            <h1>{cems.titulo}</h1>
            <p className="pagina__bajada cems__lema">“{cems.lema}”</p>
          </div>
          <img className="cems__logo" src={logoCems} alt="CEMS - Centro de Estudios Monte Sinaí" />
        </div>
      </section>

      {/* 2. Quiénes somos + tarjeta del Aula Virtual */}
      <section className="seccion">
        <div className="contenedor cems__intro">
          <div>
            <p className="cems__antetitulo">Quiénes somos</p>
            <h2 className="cems__titulo">{cems.quienesSomos.titulo}</h2>
            {cems.quienesSomos.parrafos.map((parrafo) => (
              <p className="cems__texto" key={parrafo.slice(0, 20)}>{parrafo}</p>
            ))}
          </div>

          <aside className="cems__aula">
            <div className="cems__aula-icono"><FaGraduationCap /></div>
            <span className="cems__aula-etiqueta">Para estudiantes</span>
            <h3>Aula Virtual CEMS</h3>
            <p>Tus clases, lecturas y material de estudio en un solo lugar.</p>
            <a className="cems__aula-boton" href={cems.aula} target="_blank" rel="noopener noreferrer">
              Ingresar al Aula Virtual <FaExternalLinkAlt />
            </a>
            <small>Entra con el usuario y la clave que te entregó la dirección de CEMS.</small>
          </aside>
        </div>
      </section>

      {/* 3. Malla de formación (escalera) */}
      <section className="seccion cems__malla-seccion">
        <div className="contenedor">
          <div className="cems__malla-encabezado">
            <div>
              <p className="cems__antetitulo">Malla de formación</p>
              <h2 className="cems__titulo">Seis niveles para subir el monte</h2>
            </div>
            <p>Cada nivel es un paso más: desde las bases de la fe hasta el estudio de la Escritura.</p>
          </div>

          <ol className="cems__escalera">
            {cems.niveles.map((nivel, i) => (
              <li className="cems__nivel" key={nivel.nombre} style={{ '--escalon': i }}>
                <span className="cems__nivel-numero">{String(i + 1).padStart(2, '0')}</span>
                <span className="cems__nivel-etiqueta">Nivel {i + 1}</span>
                <h3>{nivel.nombre}</h3>
                <p>{nivel.descripcion}</p>
              </li>
            ))}
          </ol>
          <div className="cems__escalera-base" aria-hidden="true" />
        </div>
      </section>

      {/* 4. Cómo participar */}
      <section className="seccion">
        <div className="contenedor">
          <div className="cems__centrado">
            <p className="cems__antetitulo">Cómo participar</p>
            <h2 className="cems__titulo">¿Quieres estudiar en CEMS?</h2>
          </div>

          <div className="cems__participar">
            {cems.participar.map((item) => {
              const Icono = iconos[item.icono] ?? FaUsers
              return (
                <article className="cems__info" key={item.titulo}>
                  <div className="cems__info-icono"><Icono /></div>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                  {item.pendiente && <span className="cems__pendiente">Por confirmar</span>}
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

// Franja de color a todo el ancho que separa secciones de la portada.
// Se usa en "Testimonios" y en "¿Quieres ser parte de nuestra iglesia?".
// "children" es todo lo que pongas entre <Separador> y </Separador>.
import './Separador.css'

export default function Separador({ titulo, id, children }) {
  return (
    <section className="separador" id={id}>
      <div className="contenedor">
        {titulo && <h2 className="separador__titulo">{titulo}</h2>}
        {children}
      </div>
    </section>
  )
}

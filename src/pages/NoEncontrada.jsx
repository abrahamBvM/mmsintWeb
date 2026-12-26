import { Link } from 'react-router-dom'
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'

export default function NoEncontrada() {
  return (
    <PaginaBase titulo="Página no encontrada" indexar={false} bajada="La página que buscas no existe o fue movida.">
      <Link to="/" className="boton boton--azul">
        Volver al inicio
      </Link>
    </PaginaBase>
  )
}

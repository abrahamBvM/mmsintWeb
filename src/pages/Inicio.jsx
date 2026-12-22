// PÁGINA DE INICIO: junta todas las secciones en el orden de la estructura.
// Para reordenar la portada, basta con mover estas líneas.
import Banner from '../sections/Banner/Banner.jsx'
import Novedades from '../sections/Novedades/Novedades.jsx'
import Testimonios from '../sections/Testimonios/Testimonios.jsx'
import TambienSomos from '../sections/TambienSomos/TambienSomos.jsx'
import SerParte from '../sections/SerParte/SerParte.jsx'
import Contacto from '../sections/Contacto/Contacto.jsx'
//import Donaciones from '../sections/Donaciones/Donaciones.jsx'

export default function Inicio() {
  return (
    <>
      <Banner />
      <Novedades />
      <Testimonios />
      <TambienSomos />
      <SerParte />
      <Contacto />
      {/*<Donaciones />*/}
    </>
  )
}

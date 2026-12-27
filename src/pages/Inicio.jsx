import Banner from '../sections/Banner/Banner.jsx'
import Novedades from '../sections/Novedades/Novedades.jsx'
import Testimonios from '../sections/Testimonios/Testimonios.jsx'
import TambienSomos from '../sections/TambienSomos/TambienSomos.jsx'
import SerParte from '../sections/SerParte/SerParte.jsx'
import Contacto from '../sections/Contacto/Contacto.jsx'
import Seo from '../components/Seo/Seo.jsx'
//import Donaciones from '../sections/Donaciones/Donaciones.jsx'

export default function Inicio() {
  return (
    <>
      <Seo
        tituloCompleto="Ministerios Monte Sinaí Internacional · Iglesia en El Bosque"
        descripcion="Iglesia cristiana en Av. Lo Martínez 942, El Bosque. Cultos miércoles y viernes 20:00 y domingo 18:30. ¡Te esperamos!"
      />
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

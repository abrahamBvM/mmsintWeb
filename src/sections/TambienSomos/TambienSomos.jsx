// SECCIÓN TAMBIÉN SOMOS: Fundación (externa), Canal (landing) y MMSI Store (externa).
import Tarjeta from '../../components/Tarjeta/Tarjeta.jsx'
import { sitio } from '../../data/sitio.js'
import './TambienSomos.css'
import fotoFundacion from '../../assets/fundacion.webp'
import fotoCanal from '../../assets/Canal.webp'
import fotoTienda from '../../assets/tienda.webp'

export default function TambienSomos() {
  return (
    <section className="seccion" id="tambien-somos">
      <div className="contenedor">
        <h2 className="seccion__titulo">También somos</h2>
        <p className="seccion__subtitulo">Más allá del templo, servimos a Dios de otras formas.</p>

        <div className="tambien-somos__grid">
          <Tarjeta
            titulo="Fundación Monte Sinaí"
            texto="Ayuda social para familias y personas que más lo necesitan, trazando un camino de esperanza."
            imagen={fotoFundacion}
            href={sitio.externos.fundacion}
            textoBoton="Visitar sitio"
            proximamente={!sitio.externos.fundacion}
          />

          <Tarjeta
            titulo="Canal MMSI"
            texto="Evangelización en redes sociales y en las calles, llevando la Palabra a cada hogar."
            imagen={fotoCanal}
            to="/canal"
            textoBoton="Conocer más"
          />

          <Tarjeta
            titulo="MMSI Store"
            texto="Viste tu fe con productos Monte Sinaí y sé parte de lo que Dios está haciendo."
            imagen={fotoTienda}
            href={sitio.externos.tienda}
            textoBoton="Ir a la tienda"
            proximamente={!sitio.externos.tienda}
          />
        </div>
      </div>
    </section>
  )
}

// SECCIÓN TAMBIÉN SOMOS: Fundación (externa), Canal (landing) y MMSI Store (externa).
import Tarjeta from '../../components/Tarjeta/Tarjeta.jsx'
import { sitio } from '../../data/sitio.js'
import './TambienSomos.css'
import fotoFundacion from '../../assets/fundacion.png'
import fotoCanal from '../../assets/Canal.png'
import fotoTienda from '../../assets/tienda.jpg'

export default function TambienSomos() {
  return (
    <section className="seccion" id="tambien-somos">
      <div className="contenedor">
        <h2 className="seccion__titulo">También somos</h2>
        <p className="seccion__subtitulo">Texto introductorio POR DEFINIR.</p>

        <div className="tambien-somos__grid">
          <Tarjeta
            titulo="Fundación Monte Sinaí"
            texto="Descripción POR DEFINIR."
            imagen={fotoFundacion}
            href={sitio.externos.fundacion}
            textoBoton="Visitar sitio"
          />

          <Tarjeta
            titulo="Canal MMSI"
            texto="Descripción POR DEFINIR."
            imagen={fotoCanal}
            to="/canal"
            textoBoton="Visitar sitio"
            />

          <Tarjeta
            titulo="MMSI Store"
            texto="Descripción POR DEFINIR."
            imagen={fotoTienda}
            href={sitio.externos.tienda}
            textoBoton="Ir a la tienda"
          />
        </div>
      </div>
    </section>
  )
}

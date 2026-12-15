// SECCIÓN NOVEDADES: texto de invitación + carrusel de fotos de eventos.
export default function Novedades() {
  return (
    <section className="seccion" id="novedades">
      <div className="contenedor">
        <h2 className="seccion__titulo">Novedades</h2>
        <p className="seccion__subtitulo">
          Texto de invitación POR DEFINIR. Aquí va una invitación a participar de las
          actividades y eventos de la iglesia.
        </p>

        {/* TODO: crear el componente src/components/Carrusel/ (flechas dentro del carrusel)
            y reemplazar esta caja por <Carrusel fotos={...} /> */}
        <div className="pendiente">Carrusel de fotos de eventos (pendiente)</div>
      </div>
    </section>
  )
}

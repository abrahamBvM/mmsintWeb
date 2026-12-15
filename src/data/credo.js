// =========================================================
// TEXTOS DE LA PÁGINA "NUESTRO CREDO"
// Cambia aquí los textos. No hace falta tocar el diseño.
// =========================================================

export const credo = {
  // Foto de la cabecera. null = usa la foto del culto.
  // Para usar otra: impórtala arriba (import fotoCredo from '../assets/credo.jpg')
  // y pon su nombre aquí:  cabecera: fotoCredo,
  cabecera: null,

  bajada: '[Una línea que presente el credo: por qué estas verdades son la base de la iglesia]',

  // Tarjetas principales.
  // icono: uno de estos nombres → biblia, dios, cruz, espiritu, corazon, iglesia, oracion, paloma, libro
  creencias: [
    { icono: 'biblia', titulo: 'La Biblia', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
    { icono: 'dios', titulo: 'Dios', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
    { icono: 'cruz', titulo: 'Jesucristo', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
    { icono: 'espiritu', titulo: 'El Espíritu Santo', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
    { icono: 'corazon', titulo: 'La salvación', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
    { icono: 'iglesia', titulo: 'La iglesia', texto: '[Una o dos líneas sobre esta creencia.]', cita: '[Cita bíblica]' },
  ],

  // Sección "Más detalle" (se despliega al hacer clic).
  // Si no la quieren, dejen la lista vacía:  detalle: [],
  // Para separar párrafos dentro de un texto, usen una línea en blanco (\n\n).
  detalle: [
    { titulo: 'Las Sagradas Escrituras', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: 'Un solo Dios verdadero', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: '[Punto del credo]', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: '[Punto del credo]', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
  ],
}

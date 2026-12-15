// =========================================================
// ACTIVIDADES (EVENTOS REALIZADOS)
// Cada evento muestra UNA foto de portada. El resto de las fotos
// van en un álbum (Google Fotos, Facebook, Drive...) y se enlazan con "album".
// Así la página se mantiene liviana y rápida.
//
// Campos de cada evento:
//   titulo, descripcion (1 o 2 líneas)
//   fecha: 'AAAA-MM-DD' (ej: '2026-11-20'). Se ordenan solos, del más reciente al más antiguo.
//   categoria: el filtro donde aparece (ej: 'Jóvenes', 'Mujeres', 'Aniversario').
//              Los botones de filtro se crean solos con las categorías que uses.
//   portada: foto importada (ver abajo). null = recuadro "pendiente".
//   album: enlace al álbum completo. '' = la tarjeta no lleva a ningún lado.
//
// PORTADAS: guárdalas en src/assets/actividades/ e impórtalas aquí arriba:
//   import portadaCampamento from '../assets/actividades/campamento-2026.jpg'
// y luego:  portada: portadaCampamento,
// Antes de guardarla, achícala a ~1200 px de ancho (ver squoosh.app).
// =========================================================

export const actividades = {
  // Foto de la cabecera. null = usa la foto del culto.
  cabecera: null,

  bajada: 'Momentos que hemos vivido como familia.',

  eventos: [
    {
      titulo: '[Nombre del evento]',
      descripcion: '[Una o dos líneas sobre lo que se vivió.]',
      fecha: '2026-11-20',
      categoria: 'Jóvenes',
      portada: null,
      album: '',
    },
    {
      titulo: '[Nombre del evento]',
      descripcion: '[Una o dos líneas sobre lo que se vivió.]',
      fecha: '2026-10-12',
      categoria: 'Mujeres',
      portada: null,
      album: '',
    },
    {
      titulo: '[Nombre del evento]',
      descripcion: '[Una o dos líneas sobre lo que se vivió.]',
      fecha: '2026-09-05',
      categoria: 'Aniversario',
      portada: null,
      album: '',
    },
    {
      titulo: '[Nombre del evento]',
      descripcion: '[Una o dos líneas sobre lo que se vivió.]',
      fecha: '2025-12-24',
      categoria: 'Niños',
      portada: null,
      album: '',
    },
  ],
}

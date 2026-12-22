// =========================================================
// TEXTOS DE LA PÁGINA "CANAL" (evangelización digital y presencial)
// Cambia aquí los textos, horarios, fotos y enlaces.
//
// FOTOS: guárdalas en src/assets/canal/ e impórtalas aquí arriba, por ejemplo:
//   import fotoCalle from '../assets/canal/salida-feria.jpg'
// y úsalas:  foto: fotoCalle,
// Recuerda achicarlas antes (~1200 px de ancho, en squoosh.app).
// =========================================================
import { sitio } from './sitio.js'
import canalpresencial from '../assets/Canal/canalPresencial.jpg'
import canaldigital from '../assets/Canal/canalDigital.jpg'
import fotoCanal1 from '../assets/Canal/canal1.jpg'

export const canal = {
  // Foto de la cabecera. null = usa la foto del culto.
  cabecera: null,

  // ---------- Portada ----------
  antetitulo: 'Canal · Evangelización',
  titulo: 'Llevando a Jesús a cada hogar',
  bajada: 'En las redes y en las calles: para quien no puede asistir, para quien está lejos y para quien aún no lo conoce.',

  // Enlace a TikTok (por defecto, el de src/data/sitio.js)
  tiktok: 'https://www.tiktok.com/@mmsi.canal',

  // ---------- ¿Qué es Canal? ----------
  queEs: {
    titulo: 'Un espacio para mostrar a Jesús, donde sea que estés',
    texto:
      'Canal es un medio evangelístico de Ministerios Monte Sinaí Internacional. Su equipo prepara y comparte transmisiones,\
      mensajes bíblicos y contenidos en video a través de redes sociales y plataformas digitales.\
      Con ese trabajo busca acercar el evangelio a quienes no pueden estar en la iglesia o están conociendo a Jesús por primera vez.\
      El equipo trabaja unido y cuida que lo que comparte sea fiel al evangelio y coherente con lo que cree el ministerio.',
    versiculo: 'Id por todo el mundo y predicad el evangelio a toda criatura.',
    cita: 'Marcos 16:15',
  },

  // ---------- Dos caminos, una misión ----------
  caminos: [
    {
      etiqueta: 'Digital',
      titulo: 'En las redes',
      foto: canaldigital,
      items: ['Transmisiones en TikTok', 'Oración en vivo por quienes lo piden', 'Predicaciones y videos con contenido cristiano'],
    },
    {
      etiqueta: 'Presencial',
      titulo: 'En las calles',
      foto: canalpresencial,
      items: ['Ferias, persas, metros y plazas', 'Entrega de folletos y la Palabra', 'Oración y conversación con cada persona'],
    },
  ],

    // Qué mostrar al lado de los horarios:
  //   'perfil' → tarjeta oficial de TikTok con los últimos videos (automática)
  //   'videos' → los videos que pongas abajo en "videos" (elegidos a mano)
  modoTiktok: 'perfil',

  lives: [
    { dia: 'Lunes', hora: '22:00' },
  ],
  // Videos destacados: portada = captura del video (vertical), url = enlace al TikTok.
  // Si la lista está vacía se muestran 3 recuadros "pendiente".
  videos: [
    // { portada: capturaVideo1, url: 'https://www.tiktok.com/@.../video/...' },
  ],

  // ---------- En las calles ----------
  // Próxima salida. Si no hay una programada, deja proxima: null
  proxima: { lugar: '[Lugar]', fecha: '[Fecha]' },
  // Fotos de salidas (la primera se muestra grande). Vacía = recuadros "pendiente".
  fotosCalle: [fotoCanal1,fotoCanal1,fotoCanal1,fotoCanal1,],

  // ---------- Llamados finales ----------
  whatsappOracion: sitio.whatsappOracion,
  // WhatsApp para sumarse al equipo. Si queda '', el botón lleva al formulario de contacto.
  whatsappSumate: '',
}
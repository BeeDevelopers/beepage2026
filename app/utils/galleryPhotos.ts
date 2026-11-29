export type GalleryCategory = 'hackatones' | 'ponencias' | 'talleres' | 'comunidad'

export type GalleryShape = 'landscape' | 'portrait' | 'square' | 'tall'

export interface GalleryPhoto {
  src: string
  alt: string
  event: string
  year: number | null
  category: GalleryCategory
  shape?: GalleryShape
}

export const galleryCategories: Array<{ key: GalleryCategory, label: string }> = [
  { key: 'hackatones', label: 'Hackatones' },
  { key: 'ponencias', label: 'Ponencias' },
  { key: 'talleres', label: 'Talleres' },
  { key: 'comunidad', label: 'Comunidad' },
]

export const galleryPhotos: GalleryPhoto[] = [
  { src: '/images/galeria/navidad-2025-esfera.jpg', alt: 'Esfera con el logo de BeeDevelopers colgada en un árbol de Navidad', event: 'Navidad BeeDevelopers', year: 2025, category: 'comunidad' },
  { src: '/images/galeria/hack-days-2025-cartel.jpg', alt: 'Cartel de Hack Days DICIS del 19 de noviembre de 2025', event: 'Hack Days DICIS', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/hack-days-2025-ganadores.jpg', alt: 'Equipo ganador de Hack Days DICIS posando con su reconocimiento', event: 'Hack Days DICIS', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/hack-days-2025-presentacion.jpg', alt: 'Equipo presentando su proyecto en el auditorio durante Hack Days DICIS', event: 'Hack Days DICIS', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/hack-days-2025-salon.jpg', alt: 'Participantes trabajando en sus proyectos en un salón durante Hack Days DICIS', event: 'Hack Days DICIS', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/junta-2025-noviembre.jpg', alt: 'Integrantes de BeeDevelopers trabajando con laptops en un salón', event: 'Junta BeeDevelopers', year: 2025, category: 'comunidad' },
  { src: '/images/galeria/hack-days-2025-equipos.jpg', alt: 'Equipos programando en sus laptops en un salón de DICIS', event: 'Hack Days DICIS', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/junta-2025-octubre.jpg', alt: 'Integrantes de BeeDevelopers frente a una presentación proyectada', event: 'Junta BeeDevelopers', year: 2025, category: 'comunidad' },
  { src: '/images/galeria/space-apps-2025-grupal.jpg', alt: 'Foto grupal de BeeDevelopers con su manta frente a la UNAQ en NASA Space Apps', event: 'NASA Space Apps', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/space-apps-2025-equipos.jpg', alt: 'Participantes programando en equipo durante NASA Space Apps', event: 'NASA Space Apps', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/space-apps-2025-trabajo.jpg', alt: 'Equipo de BeeDevelopers trabajando junto a su manta durante NASA Space Apps', event: 'NASA Space Apps', year: 2025, category: 'hackatones' },
  { src: '/images/galeria/dev-week-2025-ponencia.jpg', alt: 'Asistentes escuchando una ponencia en el auditorio', event: 'Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/polilinker-2025-conferencia.jpg', alt: 'Polilinker impartiendo la conferencia La vida en STEAM', event: 'Polilinker · Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/polilinker-2025-reconocimiento.jpg', alt: 'Polilinker recibe un reconocimiento junto a integrantes de BeeDevelopers', event: 'Polilinker · Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/polilinker-2025-grupo.jpg', alt: 'Foto grupal de BeeDevelopers con Polilinker', event: 'Polilinker · Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/polilinker-2025-cartel.jpg', alt: 'Cartel de la conferencia La vida en STEAM de Polilinker', event: 'Polilinker · Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/dev-week-2025-github.jpg', alt: 'Peluche de Mona de GitHub frente al auditorio durante Dev Week', event: 'Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/dev-week-2025-stickers.jpg', alt: 'Mesa con stickers y figuras de GitHub durante Dev Week', event: 'Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/dev-week-2025-auditorio.jpg', alt: 'Asistentes en el auditorio durante una ponencia de Dev Week', event: 'Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/dev-week-2025-proyeccion.jpg', alt: 'Manta de BeeDevelopers junto a la proyección de Dev Week', event: 'Dev Week', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/talent-land-2025.jpg', alt: 'Escenario principal de Talent Land con pantallas iluminadas', event: 'Talent Land', year: 2025, category: 'comunidad' },
  { src: '/images/galeria/8m-2025-ponentes.jpg', alt: 'Ponentes del foro ¿Por qué es importante que estudiemos STEAM? con sus reconocimientos', event: '8M', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/8m-2025-panel.jpg', alt: 'Panel Entre sueños y desafíos por el Día Internacional de la Mujer', event: '8M', year: 2025, category: 'ponencias' },
  { src: '/images/galeria/junta-propuestas.jpg', alt: 'Integrantes presentan su propuesta de lo que les gustaría ver en BeeDevelopers', event: 'Junta BeeDevelopers', year: 2025, category: 'comunidad' },
  { src: '/images/galeria/junta-salon.jpg', alt: 'Integrantes de BeeDevelopers reunidos en un salón', event: 'Junta BeeDevelopers', year: 2025, category: 'comunidad' },
]

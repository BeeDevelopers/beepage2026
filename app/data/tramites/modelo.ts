export const categoriasTramites = {
  escolares: { nombre: 'Escolares', icono: 'i-lucide-book-open' },
  administrativos: { nombre: 'Administrativos', icono: 'i-lucide-wallet' },
  salud: { nombre: 'Salud e IMSS', icono: 'i-lucide-heart-pulse' },
  desarrollo: { nombre: 'Desarrollo profesional', icono: 'i-lucide-graduation-cap' },
}

export type CategoriaTramite = keyof typeof categoriasTramites

export interface FuenteTramite {
  nombre: string
  url: string
  consultada: string
}

export interface Tramite {
  id: string
  titulo: string
  categoria: CategoriaTramite
  alcance: 'Universidad de Guanajuato' | 'Campus Irapuato-Salamanca' | 'DICIS' | 'IMSS'
  descripcion: string
  dirigidoA: string
  modalidad: 'En línea' | 'Presencial' | 'En línea y presencial' | 'Según el programa'
  responsable: string
  requisitos: string[]
  pasos: { titulo: string, texto: string, responsable?: 'Estudiante' | 'UG' | 'IMSS' }[]
  fuentes: FuenteTramite[]
  palabrasClave?: string[]
  costo?: string
  periodo?: { texto: string, calendario?: true }
  consideraciones?: string[]
  relacionados?: string[]
}

import records from '~/data/beneficios.json'
import { paquetesBeneficios } from '~/data/paquetesBeneficios'

export const estadosBeneficio = {
  ug_confirmado: 'Publicado por la UG',
  oficial_estudiantes: 'Oferta para estudiantes',
  proveedor_mx: 'Proveedor en México',
  github_pack: 'Requiere GitHub Education',
  marketplace_por_validar: 'Por confirmar con UG',
  credencial_estudiante: 'Requiere credencial',
  historico: 'Histórico · confirmar vigencia',
} as const

export const tiposBeneficio = {
  gratis: 'Sin costo · con requisitos',
  descuento: 'Descuento anunciado',
  credito: 'Créditos',
  precio_educativo: 'Precio educativo',
  servicio: 'Servicio / acceso',
} as const

export type EstadoBeneficio = keyof typeof estadosBeneficio
export type TipoBeneficio = keyof typeof tiposBeneficio
export type Beneficio = Omit<typeof records[number], 'estado' | 'estadoInvestigacion' | 'tipo'> & {
  estado: EstadoBeneficio
  estadoInvestigacion: Exclude<EstadoBeneficio, 'historico'>
  tipo: TipoBeneficio
}
export const beneficios = records as Beneficio[]
export type BeneficioCatalogo = Beneficio & { incluidos?: Beneficio[] }

const miembrosAgrupados = new Set(paquetesBeneficios.flatMap(paquete => [...paquete.miembros]))
const paquetes: BeneficioCatalogo[] = paquetesBeneficios.map(paquete => {
  const incluidos = paquete.miembros.map(id => {
    const original = beneficios.find(item => item.id === id)
    if (!original) throw new Error(`Beneficio no encontrado en paquete: ${id}`)
    return original
  })
  const base = incluidos.find(item => item.id === paquete.id)
    ?? (paquete.id === 'student-beans-mexico' ? incluidos.find(item => item.estado === 'marketplace_por_validar') : undefined)
    ?? incluidos[0]!
  return {
    ...base,
    id: paquete.id,
    nombre: paquete.nombre,
    resumen: paquete.resumen,
    requisitos: 'Consulta los requisitos de cada beneficio incluido. Compartir un programa no implica que todas sus ofertas se activen automáticamente.',
    nota: 'Cada beneficio conserva sus condiciones, estado de verificación y fuente. Comprueba la elegibilidad y disponibilidad individual antes de activarlo.',
    tipo: 'servicio',
    estado: paquete.id === 'student-beans-mexico' ? 'marketplace_por_validar' : base.estado,
    incluidos,
  }
})

export const beneficiosCatalogo: BeneficioCatalogo[] = [
  ...paquetes,
  ...beneficios.filter(item => !miembrosAgrupados.has(item.id)),
]
export const categoriasBeneficio = [...new Set(beneficiosCatalogo.map(item => item.categoria))]
export const obtenerPaquete = (id: string) => paquetes.find(item => item.id === id || item.incluidos?.some(incluido => incluido.id === id))
export const obtenerBeneficio = (id: string): BeneficioCatalogo | undefined => beneficiosCatalogo.find(item => item.id === id) ?? beneficios.find(item => item.id === id)

// Busca y filtra también por las herramientas incluidas sin duplicar tarjetas.
export function coincideBeneficio(item: BeneficioCatalogo, filtros: { categoria: string, estado: string, tipo: string, soloUg: boolean, busqueda: string }) {
  const miembros = item.incluidos ?? [item]
  const elegibles = miembros.filter(miembro => (!filtros.categoria || miembro.categoria === filtros.categoria)
    && (!filtros.estado || miembro.estado === filtros.estado)
    && (!filtros.tipo || miembro.tipo === filtros.tipo)
    && (!filtros.soloUg || miembro.estado === 'ug_confirmado'))
  if (!elegibles.length) return false
  const texto = normalizarBusqueda([item.nombre, item.resumen, ...elegibles.map(miembro => `${miembro.nombre} ${miembro.resumen} ${miembro.requisitos} ${miembro.categoria} ${miembro.nota}`)].join(' '))
  return normalizarBusqueda(filtros.busqueda.trim()).split(/\s+/).filter(Boolean).every(term => texto.includes(term))
}
export const normalizarBusqueda = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function iconoBeneficio(item: Beneficio) {
  if (item.destacado) return 'i-lucide-panels-top-left'
  const icons: Record<string, string> = {
    'UG': 'i-lucide-graduation-cap',
    'Streaming': 'i-lucide-play',
    'Software y diseño': 'i-lucide-pen-tool',
    'IA y productividad': 'i-lucide-sparkles',
    'Compras': 'i-lucide-shopping-bag',
    'Programación': 'i-lucide-code-xml',
    'Transporte y cultura': 'i-lucide-ticket',
  }
  return icons[item.categoria] || 'i-lucide-gift'
}

// Las referencias monetarias siguen en el detalle como dato fechado del documento.
export function resumenTarjeta(item: Beneficio) {
  if (item.nombre.startsWith('Spotify')) return 'Plan Premium con tarifa reducida para estudiantes elegibles. Consulta el precio actual en la fuente.'
  return item.resumen
}

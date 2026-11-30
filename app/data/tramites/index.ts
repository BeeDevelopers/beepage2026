import { tramitesAdministrativos } from './administrativos'
import { tramitesDesarrollo } from './desarrollo'
import { tramitesEscolares } from './escolares'
import { tramitesSalud } from './salud'

export const tramites = [
  ...tramitesEscolares,
  ...tramitesAdministrativos,
  ...tramitesSalud,
  ...tramitesDesarrollo,
]

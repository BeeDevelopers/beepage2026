import type { FuenteTramite } from './modelo'

const fechaConsulta = '2026-11-30'
const portalCaecis = 'http://www.caecis.ugto.mx/caecis/pages/'

export function fuente(nombre: string, url: string, consultada = fechaConsulta): FuenteTramite {
  return { nombre, url, consultada }
}

export function fuenteCaecis(nombre: string, archivo: string, consultada = fechaConsulta): FuenteTramite {
  return fuente(`CAECIS · ${nombre}`, portalCaecis + archivo, consultada)
}

export const fuentesTramites = {
  kardex: fuente('Kárdex de Estudiante · UG', 'https://www.dae.ugto.mx/siiaealumnos/'),
  dae: fuente('Mesa de Ayuda · Dirección de Administración Escolar', 'https://www.dae.ugto.mx/ayudae/faq.aspx'),
  calendario: fuente('Calendario académico oficial de la UG', 'https://www.ugto.mx/herramientas-academicas/calendario-academico'),
  campus: fuente('Directorio del Campus Irapuato-Salamanca', 'https://www.ugto.mx/directorio-universidad-guanajuato/campus-irapuato-salamanca/rectoria-del-campus-irapuato-salamanca'),
  inscripcion: fuente('Procedimiento de inscripción UG · TRE-PR-03', 'https://ugto.mx/calidadug/sistema_sigpi/sistema_sigpi_ug/misionales/pro-tre/doc/TRE-PR-03.pdf'),
  intraug: fuente('IntraUG', 'https://intraug.ugto.mx/'),
  pagos: fuente('Portal de Pagos UG', 'https://www.pagos.ugto.mx/'),
  imssDigital: fuente('IMSS Digital · trámites y aplicación', 'https://www.imss.gob.mx/imssdigital/'),
  soporteImss: fuente('Centro de Contacto IMSS', 'https://www.imss.gob.mx/contacto'),
  nss: fuente('Asignar o localizar el NSS en el IMSS', 'https://serviciosdigitales.imss.gob.mx/gestionAsegurados-web-externo/home/asegurado'),
  vigencia: fuente('Consultar vigencia de derechos en el IMSS', 'https://serviciosdigitales.imss.gob.mx/gestionAsegurados-web-externo/consultaVigencia/homeVigencia'),
  umf: fuente('Registrar tu clínica en el IMSS', 'https://serviciosdigitales.imss.gob.mx/portal-ciudadano-web-externo/derechohabientes/tramite/registro'),
  correccionImss: fuente('Solicitar la corrección de datos en el IMSS', 'https://serviciosdigitales.imss.gob.mx/correcciondatosasegurado-web-ciudadano/wizard/correccionDatosAsegurado/'),
  afiliacionCampus: fuenteCaecis('Afiliación al IMSS y correos por sede', 'afiliacion.aspx'),
}

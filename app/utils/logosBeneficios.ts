import assets from '~/data/logosBeneficios.json'
import type { Beneficio } from '~/utils/beneficios'

type Logo = typeof assets.logos[keyof typeof assets.logos]
const logos: Record<string, Logo> = assets.logos
const socios: Record<string, string> = assets.sociosGitHub
const marcas: Record<string, string> = assets.marcasStudentBeans
const reglas: [RegExp, string][] = [
  [/^microsoft-365|^aplicaciones-office/, 'microsoft-365'],
  [/^microsoft-teams/, 'ms-teams'], [/^onedrive/, 'ms-onedrive'],
  [/^microsoft-azure/, 'pack-microsoft'],
  [/^microsoft-(forms|stream|whiteboard|visio|project)|^power-bi|^minecraft/, 'microsoft'],
  [/^adobe/, 'adobe'], [/^youtube/, 'youtube'], [/^spotify/, 'spotify'],
  [/^apple-music/, 'apple-music'], [/^apple/, 'apple'], [/^discord/, 'discord'],
  [/^autodesk|^autocad|^fusion|^revit/, 'autodesk'], [/^solidworks/, 'solidworks'],
  [/^unity|^odin-inspector/, 'unity'], [/^notion/, 'notion'], [/^obsidian/, 'obsidian'],
  [/^jetbrains/, 'jetbrains'], [/^github/, 'github'], [/^student-beans/, 'student-beans'],
  [/^figma/, 'figma'], [/^framer/, 'framer'], [/^webflow/, 'webflow'], [/^onshape/, 'onshape'],
  [/^sketchup/, 'sketchup'], [/^wolfram/, 'wolfram'], [/^google-one/, 'google-one'],
  [/^google-cloud/, 'google-cloud'], [/^perplexity/, 'perplexity'], [/^lovable/, 'lovable'],
  [/^runway/, 'runway'], [/^grammarly/, 'grammarly'], [/^aws/, 'aws'],
  [/^quillbot/, 'quillbot'], [/^nubia/, 'nubia'], [/^plaud/, 'plaud'], [/^emirates/, 'emirates'],
  [/^chani/, 'chani'], [/^jetpac/, 'jetpac'], [/^mcafee/, 'mcafee'], [/^nas-io/, 'nas'],
  [/^sweat/, 'sweat'], [/^ubisoft/, 'ubisoft'], [/^stylevana/, 'stylevana'], [/^muscle-booster/, 'muscle-booster'],
  [/^samsung/, 'samsung'], [/^lenovo/, 'lenovo'], [/^nike/, 'nike'],
  [/^puma/, 'beans-puma'],
  [/^ado|^estrella-de-oro/, 'ado'], [/^etn/, 'etn'], [/^omnibus/, 'odm'], [/^primera-plus/, 'primera-plus'],
  [/^red-de-museos-inah|^zonas-arqueologicas|^museo-nacional-de-antropologia|^museo-del-templo-mayor/, 'inah'],
  [/^museo-tamayo|^museo-de-arte-carrillo|^museo-de-arte-moderno/, 'inbal'],
  [/^museo-de-arte-popular/, 'map'],
]

export function obtenerLogoBeneficio(item: Pick<Beneficio, 'id' | 'grupo'>) {
  const key = socios[item.id] || marcas[item.id] || reglas.find(([pattern]) => pattern.test(item.id))?.[1]
    || (item.grupo === 'Servicios y beneficios oficiales UG' || item.id === 'licencias-adicionales-ug' ? 'ug' : undefined)
  const logo = key ? logos[key] : undefined
  return logo ? { ...logo, oscuro: ['unity', 'inbal', 'ug'].includes(key!), ancho: logo.width / logo.height > 2.5 } : undefined
}

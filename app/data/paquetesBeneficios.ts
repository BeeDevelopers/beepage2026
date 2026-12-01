import records from './beneficios.json'

// Agrupación editorial sobre los registros originales, que se conservan intactos.
const filas = (bloque: number, numeros: number[]) => records
  .filter(item => numeros.some(numero => item.id.endsWith(`-${bloque}-${numero}`)))
  .map(item => item.id)

export const paquetesBeneficios = [
  { id: 'microsoft-365-educacion-1-1', nombre: 'Microsoft 365 Educación', resumen: 'Office, OneDrive, Teams y herramientas de colaboración en un solo acceso institucional. Las aplicaciones e instalaciones dependen de tu licencia UG.', miembros: filas(1, [1, 2, 3, 4, 5, 6, 7, 8]) },
  { id: 'licencias-adicionales-ug', nombre: 'Licencias adicionales UG', resumen: 'Power BI, Visio y Project: licencias institucionales limitadas, sujetas a solicitud, justificación y aprobación.', miembros: filas(1, [10, 11, 12]) },
  { id: 'wi-fi-rii-ug-1-14', nombre: 'Conectividad UG: RII-UG y eduroam', resumen: 'Conexión inalámbrica en instalaciones UG y acceso federado en instituciones participantes. Cada red tiene su configuración y cobertura.', miembros: filas(1, [14, 15]) },
  { id: 'biblioteca-digital-ug-1-16', nombre: 'Biblioteca Digital UG', resumen: 'Libros, artículos, revistas y videos científicos desde el catálogo universitario: EBSCO, ProQuest, JoVE, JSTOR y Tirant, según suscripción y permisos.', miembros: filas(1, [16, 17, 18, 19, 20, 21]) },
  { id: 'becas-apoyos-y-estimulos-ug-1-24', nombre: 'Becas, apoyos y estímulos UG', resumen: 'Convocatorias de apoyo económico y su trámite mediante IntraUG. Cada convocatoria tiene requisitos y plazos; la concesión no es automática.', miembros: filas(1, [24, 25]) },
  { id: 'youtube-premium-estudiantes-2-2', nombre: 'YouTube para estudiantes', resumen: 'Compara YouTube Premium y Music Premium: planes estudiantiles con verificación anual. Premium también incluye Music; no necesitas contratar ambos.', miembros: filas(2, [2, 3]) },
  { id: 'autodesk-education-3-4', nombre: 'Autodesk Education', resumen: 'AutoCAD, Fusion, Revit y otros productos elegibles mediante el programa educativo de Autodesk. Uso no comercial y renovación de elegibilidad.', miembros: filas(3, [4, 5, 6, 7]) },
  { id: 'solidworks-design-standard-for-students-3-8', nombre: 'SOLIDWORKS para estudiantes', resumen: 'Licencia Design Standard y opciones de certificación académica. La posibilidad de examen sin costo depende del programa o licencia participante.', miembros: filas(3, [8, 9]) },
  { id: 'unity-student-3-12', nombre: 'Unity Student', resumen: 'Licencia Unity Student y el complemento Odin Inspector / Validator asociado al programa, para estudiantes elegibles.', miembros: filas(3, [12, 13]) },
  { id: 'notion-education-4-2', nombre: 'Notion Education', resumen: 'Opciones educativas para tu cuenta académica y para clubes estudiantiles verificados. Cada modalidad tiene sus propios requisitos.', miembros: filas(4, [2, 3]) },
  { id: 'obsidian-sync-4-8', nombre: 'Obsidian: descuento educativo', resumen: 'Descuentos educativos en Sync y Publish. Son complementos distintos; Obsidian base es gratuito para cualquier persona.', miembros: filas(4, [8, 9]) },
  { id: 'jetbrains-student-pack-4-10', nombre: 'JetBrains Student Pack', resumen: 'IDE profesionales con licencia estudiantil y opción de descuento al graduarte. La licencia académica y la de graduación tienen condiciones diferentes.', miembros: filas(4, [10, 11]) },
  { id: 'apple-store-educacion-mexico-5-1', nombre: 'Apple Store Educación México', resumen: 'Precios educativos en Mac y iPad participantes, con opciones de AppleCare+ educativo para equipos elegibles.', miembros: filas(5, [1, 2]) },
  { id: 'github-education', nombre: 'GitHub Education · Student Developer Pack', resumen: 'Un programa para acceder a GitHub Pro, Copilot y ofertas de herramientas, cursos, dominios y nube. Requiere aprobación de GitHub Education; cada socio define sus límites.', miembros: records.filter(item => item.estado === 'github_pack').map(item => item.id) },
  { id: 'student-beans-mexico', nombre: 'Student Beans México', resumen: 'Un directorio de descuentos por marca: tecnología, compras, entretenimiento y experiencias. Verifica la promoción, región y condiciones de cada oferta antes de canjear.', miembros: [...filas(5, [6]), ...records.filter(item => item.estado === 'marketplace_por_validar').map(item => item.id)] },
  { id: 'ado-8-1', nombre: 'ADO y Estrella de Oro', resumen: 'Descuentos de estudiante en temporada vacacional en líneas del grupo ADO. Revisa credencial, fechas, rutas participantes y cupos de cada línea.', miembros: filas(8, [1, 2]) },
  { id: 'red-de-museos-inah-8-6', nombre: 'Museos y zonas arqueológicas INAH', resumen: 'Acceso estudiantil con credencial vigente a recintos participantes, incluido el Museo Nacional de Antropología y el Templo Mayor. Consulta las reglas de cada instalación.', miembros: filas(8, [6, 7, 8, 9]) },
] as const

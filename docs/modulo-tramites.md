# Módulo 4.4 Trámites · Conoce DICIS

El catálogo orienta a estudiantes de la División de Ingenierías del Campus Irapuato-Salamanca sobre los pasos, documentos, periodos y portales oficiales de la UG y el IMSS. Cada ficha identifica el alcance de sus indicaciones y ofrece una URL que se puede compartir.

## Catálogo

| Categoría | Guías | Cobertura |
| --- | ---: | --- |
| Escolares | 7 | Inscripción y reinscripción, altas y bajas de materias, historial académico, constancias, baja temporal o definitiva, extraordinarios y reposición de credencial. |
| Administrativos | 4 | Pago de inscripción, no adeudo a Biblioteca, rectificación de datos escolares y becas. |
| Salud e IMSS | 5 | Afiliación estudiantil, NSS, vigencia, alta en clínica o UMF y corrección de datos. La ficha de afiliación incluye orientación sobre baja y seguimiento. |
| Desarrollo profesional | 4 | Servicio social, prácticas profesionales, movilidad académica y egreso y titulación. |

La búsqueda combina todos los términos escritos y admite mayúsculas, acentos y puntuación. Los filtros se aplican junto con la búsqueda y el contador anuncia el resultado. El estado vacío permite volver al catálogo completo y enfoca el campo de búsqueda. La portada destaca el Seguro Social y la guía asigna responsabilidades al estudiante, a Enfermería de la UG y al IMSS.

## Arquitectura y archivos

El módulo utiliza las rutas de Nuxt 4, Vue 3 con Composition API, TypeScript, Tailwind CSS 4 y los iconos Lucide de Nuxt UI 4. Nuxt renderiza el catálogo y las guías en el servidor. La búsqueda y los filtros se ejecutan en la página. Las gestiones y el envío de documentos ocurren en los canales institucionales.

| Archivo | Cambio |
| --- | --- |
| `app/pages/conoce-dicis/tramites/index.vue` | Catálogo, búsqueda, filtros, acceso destacado al IMSS y metadatos. Sustituye `app/pages/conoce-dicis/tramites.vue`, que redirigía a Accesos rápidos. |
| `app/pages/conoce-dicis/tramites/[id].vue` | Ruta por identificador, metadatos, guías relacionadas y respuesta 404 para identificadores desconocidos. |
| `app/components/tramites/Card.vue` | Tarjeta reutilizable con título enlazado, descripción, categoría y alcance. |
| `app/components/tramites/Guide.vue` | Presentación reutilizable de requisitos, pasos, entidad responsable, fechas, costos y fuentes. |
| `app/data/tramites/modelo.ts` | Tipos y registro de categorías con su iconografía. |
| `app/data/tramites/fuentes.ts` | Enlaces institucionales compartidos y fecha de la primera revisión. |
| `app/data/tramites/{escolares,administrativos,salud,desarrollo}.ts` | Guías mantenidas por categoría. |
| `app/data/tramites/index.ts` | Agrega las cuatro colecciones de datos. |
| `app/components/ConoceDicisPageLayout.vue` | Añade la cuarta pestaña y presenta la navegación en dos columnas en móvil. |
| `app/pages/conoce-dicis/accesos-rapidos.vue` | Enlaza el catálogo desde el bloque de trámites escolares. |
| `app/middleware/conoce-dicis-scroll.global.ts` | Permite el desplazamiento de Nuxt al catálogo o a la ficha de destino. |
| `DESIGN.md` | Registra el uso del filtro existente junto a la búsqueda y las tarjetas enlazadas. |

La interfaz reutiliza el encabezado, la navegación y los tokens de Conoce DICIS. El catálogo pasa de una a tres columnas según el ancho disponible. Las guías usan encabezados semánticos, listas numeradas, etiquetas visibles y foco al entrar mediante los enlaces con ancla.

### Agregar o actualizar una guía

1. En `app/data/tramites/`, agrega o modifica una entrada en el archivo de su categoría. Usa un `id` único y estable en minúsculas con guiones. El identificador forma la URL pública.
2. Completa `titulo`, `descripcion`, `dirigidoA`, `alcance`, `modalidad`, `responsable`, `requisitos`, `pasos` y `fuentes`. Usa `palabrasClave` para siglas o formas habituales de buscar el trámite. Añade `relacionados` con identificadores existentes cuando faciliten el siguiente paso.
3. Añade `periodo`, `costo` y `consideraciones` cuando una fuente oficial los respalde. Usa `periodo.calendario` cuando el trámite dependa del calendario académico. Actualiza o retira referencias identificadas por ciclo, como el plazo de baja temporal de 2026 y el registro de movilidad para 2027.
4. Añade las fuentes institucionales al registro de la guía. Al volver a verificar una fuente, actualiza su `consultada` a la fecha real en formato `AAAA-MM-DD`. Para fuentes compartidas, actualiza la fecha de esa entrada en `fuentes.ts`. Comprueba el contenido y la respuesta del enlace. El listado de filtros se deriva de `categoriasTramites`. Para añadir otra categoría, declara su nombre e icono y agrega la colección en `index.ts`.
5. Ejecuta las validaciones del final de este documento y comprueba que la guía aparece al buscar por nombre y al aplicar su categoría.

## Fuentes institucionales

Las fuentes se consultaron el **30 de noviembre de 2026**. Cada ficha muestra el enlace y la fecha de consulta de cada referencia. El contenido general de la UG, las indicaciones del Campus y los trámites del IMSS se identifican en el campo de alcance. Las tarifas escolares se consultan en el portal correspondiente para que se muestre el arancel aplicable.

- **Dirección de Administración Escolar.** Acceso al expediente, preguntas frecuentes y formalización de la inscripción. [Kárdex](https://www.dae.ugto.mx/siiaealumnos/) · [Mesa de Ayuda DAE](https://www.dae.ugto.mx/ayudae/faq.aspx) · [Procedimiento TRE-PR-03](https://ugto.mx/calidadug/sistema_sigpi/sistema_sigpi_ug/misionales/pro-tre/doc/TRE-PR-03.pdf)
- **Normativa y calendario UG.** Altas y bajas de materias y periodos académicos. [Reglamento Académico, artículo 48](https://www.ugto.mx/gacetauniversitaria/images/compendio-normativo-digital-final-7541.pdf#page=166) · [Guía institucional de altas y bajas](https://www.ugto.mx/images/pdf/procedimiento-altas-y-bajas-UDA.pdf) · [Calendario oficial](https://www.ugto.mx/herramientas-academicas/calendario-academico)
- **Asuntos Escolares del Campus.** Formatos, requisitos, plazos y canales locales. [Directorio del Campus](https://www.ugto.mx/directorio-universidad-guanajuato/campus-irapuato-salamanca/rectoria-del-campus-irapuato-salamanca) · [Constancias](http://www.caecis.ugto.mx/caecis/pages/Constancias.aspx) · [Baja temporal](http://www.caecis.ugto.mx/caecis/pages/Bajatmp.aspx) · [Baja definitiva](http://www.caecis.ugto.mx/caecis/pages/Bajadef.aspx) · [Extraordinarios](http://www.caecis.ugto.mx/caecis/pages/extraordinarios.aspx) · [Reposición de credencial](http://www.caecis.ugto.mx/caecis/pages/repocredencial.aspx) · [No adeudo a Biblioteca](http://www.caecis.ugto.mx/caecis/pages/nobiblio.aspx) · [Rectificación de datos](http://www.caecis.ugto.mx/caecis/pages/rectificaciones.aspx)
- **CAECIS y egreso.** [Revisión de Kárdex](http://www.caecis.ugto.mx/caecis/pages/Rev_kdx.aspx) · [Guía de egreso](http://www.caecis.ugto.mx/caecis/pages/BEEGRESO.aspx) · [Vías de titulación](http://www.caecis.ugto.mx/caecis/pages/Titulaciones.aspx) · [Titulación por el artículo 72](http://www.caecis.ugto.mx/caecis/pages/titulacionart72.aspx)
- **Pagos y Desarrollo Estudiantil.** [Portal de Pagos UG](https://www.pagos.ugto.mx/) · [IntraUG](https://intraug.ugto.mx/) · [Becas institucionales](https://www.ugto.mx/desarrolloestudiantil/becas/becas-institucionales) · [Procedimiento BEC-PR-01](https://intranet3.ugto.mx/SigaUG/Reporte/ProcedimientoPublico?id=66)
- **Afiliación estudiantil en la UG.** Cobertura, documentación, datos de Salamanca y canales de atención. [Enfermería UG](https://www.ugto.mx/desarrolloestudiantil/salud-estudiantil/enfermeria) · [Afiliación y correos por sede de CAECIS](http://www.caecis.ugto.mx/caecis/pages/afiliacion.aspx) · [Cédula DIE-TYS-04 de afiliación y baja](https://www.ugto.mx/calidadug/images/Cedulas_TyS/Secretaria_Academica/DDE/DIE-TYS-04.pdf)
- **Instituto Mexicano del Seguro Social.** [Seguro de Salud para Estudiantes](https://www.imss.gob.mx/faq/seguro-estudiantes) · [IMSS Digital](https://www.imss.gob.mx/imssdigital/) · [Centro de Contacto IMSS](https://www.imss.gob.mx/contacto)
- **Fichas y formularios del IMSS.** [Ficha del NSS](https://www.imss.gob.mx/tramites/imss02008) · [Solicitar NSS](https://serviciosdigitales.imss.gob.mx/gestionAsegurados-web-externo/home/asegurado) · [Ficha de vigencia](https://www.imss.gob.mx/tramites/imss02020) · [Consultar vigencia](https://serviciosdigitales.imss.gob.mx/gestionAsegurados-web-externo/consultaVigencia/homeVigencia) · [Ficha de alta en UMF](https://www.imss.gob.mx/tramites/registro-umf) · [Registrar clínica](https://serviciosdigitales.imss.gob.mx/portal-ciudadano-web-externo/derechohabientes/tramite/registro) · [Ficha de corrección de datos](https://www.imss.gob.mx/tramites/imss02012) · [Solicitar corrección](https://serviciosdigitales.imss.gob.mx/correcciondatosasegurado-web-ciudadano/wizard/correccionDatosAsegurado/)
- **Servicio social y prácticas.** [Manuales y directorio de enlaces de DICIS](https://www.ugto.mx/serviciosocial/manuales-para-la-operacion-del-servicio-social-ug) · [Preguntas frecuentes de Servicio Social](https://evida.ugto.mx/coordinacion-de-servicio-social/) · [Prácticas profesionales UG](https://www.ugto.mx/serviciosocial/practicas-profesionales) · [Jornada de prácticas de DICIS](https://ugto.mx/noticias/quehacer-institucional/21319-realizan-jornada-universitaria-de-empleo-y-practicas-profesionales-en-campus-irapuato-salamanca)
- **Internacionalización.** [Intercambio semestral y guía de postulantes](https://www.ugto.mx/internacional/index.php/departamento-de-movilidad/estudiantes-ug/intercambio-semestral) · [Convocatoria PMI agosto–diciembre 2027](https://www.ugto.mx/convocatorias/send/6-otras/785-proinst)

### Pendientes de validación institucional

- Confirmar con Enfermería qué sedes ya gestionan el Seguro Social exclusivamente por Kárdex y en qué casos se sigue usando el correo que publica CAECIS. La guía indica consultar el módulo y confirmar el canal con Enfermería de la sede.
- Confirmar el flujo exacto de la interfaz autenticada para altas y bajas de materias y para Seguro Social. El paso por Tutoría y los plazos generales de altas y bajas se apoyan en el Reglamento Académico y el calendario.
- La UG determina que cada programa educativo publica los requisitos y formularios de prácticas. Los formatos por carrera y el flujo de acreditación concreto quedan sujetos a confirmación con la coordinación respectiva.
- CAECIS publica sus guías públicas por HTTP. El sitio las abre en una pestaña aparte con `rel="noopener noreferrer"`. Los formularios del IMSS y los portales con autenticación enlazados usan HTTPS. La revisión alcanzó las páginas públicas y las pantallas de acceso, sin credenciales, envíos ni pagos.

## Pruebas del módulo

Con Node 24 y pnpm 11.17.0, ejecuta `pnpm install --frozen-lockfile` si necesitas instalar las dependencias. Usa `pnpm dev` y abre `http://localhost:3000/conoce-dicis/tramites`. Para comprobar el servidor compilado, ejecuta `pnpm build` y `pnpm preview`.

1. Entra a Conoce DICIS y selecciona **Trámites**. Repite desde **Ver guías de trámites** en **Accesos rápidos**.
2. Busca `reinscripcion`, `NSS` y `seguro facultativo`. Combina **Desarrollo profesional** con `NSS` y usa **Limpiar búsqueda y filtros**. Deben volver las 20 guías y el foco al buscador.
3. Abre **Guía de afiliación**. Revisa los requisitos, el orden de los pasos, los responsables y las fechas de las fuentes. Abre la guía de NSS desde **Trámites relacionados** y vuelve al catálogo.
4. Usa Tab, Enter y Espacio para navegar y aplicar filtros. En un ancho de 390 px, comprueba que las tarjetas, los filtros y los enlaces se leen sin desplazamiento horizontal.
5. Abre `/conoce-dicis/tramites/no-existe` para comprobar el error 404. Regresa a Calendario anual, Grupos organizados y Accesos rápidos para verificar la navegación compartida.

### Resultados

| Comprobación | Resultado |
| --- | --- |
| `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck` y `pnpm build` | Correctos con Node 24.22.3 y pnpm 11.17.0. |
| `pnpm preview` con Playwright y Brave | Catálogo y 20 fichas servidos por SSR, catálogo y ficha de afiliación legibles con JavaScript desactivado y respuesta 404 para un identificador desconocido. Se comprobaron las rutas públicas de Conoce DICIS. |
| Búsqueda, filtros y navegación | Verificados el uso de mayúsculas y acentos, búsquedas con varias palabras, las cuatro categorías, el estado vacío, el foco al limpiar los filtros, la navegación por teclado y las anclas visibles por debajo de la navegación fija. |
| Diseño responsivo y accesibilidad | Verificados los anchos de 1440, 768, 390 y 320 px. axe no detectó infracciones en el contenido principal del catálogo de escritorio, el catálogo móvil o la guía de afiliación en las reglas WCAG 2.0 y 2.1 A/AA ejecutadas. |
| Enlaces institucionales | Los 41 enlaces únicos del catálogo devolvieron HTTP 200 al seguir redirecciones. La prueba de navegador comprobó las propiedades de los enlaces externos de la guía de afiliación. |

<script setup lang="ts">
import { beneficiosCatalogo, obtenerBeneficio, obtenerPaquete, estadosBeneficio, tiposBeneficio, normalizarBusqueda } from '~/utils/beneficios'
import { obtenerGuia } from '~/data/mapaGuiasCatalogo'

const route = useRoute()
const beneficio = computed(() => obtenerBeneficio(String(route.params.id)))
if (!beneficio.value) throw createError({ statusCode: 404, statusMessage: 'Beneficio no encontrado' })
useSeoMeta({ title: () => `${beneficio.value?.nombre} | Beneficios BeeDevelopers`, description: () => beneficio.value?.resumen })
const paquetePadre = computed(() => {
  const paquete = obtenerPaquete(String(route.params.id))
  return paquete?.id !== beneficio.value?.id ? paquete : undefined
})
const related = computed(() => beneficiosCatalogo.filter(item => item.categoria === beneficio.value?.categoria && item.id !== beneficio.value?.id && item.id !== paquetePadre.value?.id).slice(0, 3))
const busquedaIncluidos = ref('')
watch(() => route.params.id, () => { busquedaIncluidos.value = ''; guiaAbierta.value = false })
const incluidosVisibles = computed(() => (beneficio.value?.incluidos ?? []).filter(item => normalizarBusqueda(`${item.nombre} ${item.resumen}`).includes(normalizarBusqueda(busquedaIncluidos.value.trim()))))
const sourceHost = computed(() => beneficio.value ? new URL(beneficio.value.urlFuente).hostname : '')
const guia = computed(() => beneficio.value ? obtenerGuia(beneficio.value.id) : undefined)
const guiaPagina = computed(() => {
  if (!guia.value || guia.value.tipo !== 'pagina') return undefined
  const path = `/beneficios/guia/${guia.value.destinoId}`
  return guia.value.ancla ? `${path}#${guia.value.ancla}` : path
})
const guiaAbierta = ref(false)
</script>

<template>
  <main v-if="beneficio" id="contenido" class="benefits-page benefits-detail">
    <header class="benefits-hero">
      <HoneycombPattern class="benefits-honeycomb" />
      <div class="home-container">
        <nav aria-label="Ruta de navegación" class="benefits-breadcrumb"><NuxtLink to="/beneficios">Beneficios de tu correo</NuxtLink><span aria-hidden="true">/</span><span>{{ beneficio.categoria }}</span></nav>
        <BeneficiosLogo :beneficio="beneficio" />
        <h1>{{ beneficio.nombre }}<span>;</span></h1>
        <p class="benefit-status"><UIcon name="i-lucide-info" />{{ estadosBeneficio[beneficio.estado] }}</p>
      </div>
    </header>
    <div class="benefits-body home-container">
      <aside v-if="paquetePadre" class="benefits-notice"><UIcon name="i-lucide-package" /><p>Este beneficio forma parte de <NuxtLink :to="`/beneficios/${paquetePadre.id}`">{{ paquetePadre.nombre }}. Ver el programa completo →</NuxtLink></p></aside>
      <div class="benefits-detail-layout">
        <article class="benefits-detail-content">
          <span class="benefit-type" :class="`benefit-type--${beneficio.tipo}`">{{ beneficio.incluidos ? `${beneficio.incluidos.length} beneficios agrupados` : tiposBeneficio[beneficio.tipo] }}</span>
          <h2>¿Qué incluye?</h2><p>{{ beneficio.resumen }}</p>
          <section v-if="beneficio.incluidos" class="benefits-package" aria-labelledby="included-benefits-title">
            <h2 id="included-benefits-title">Beneficios de este programa</h2>
            <p>Abre cada beneficio para consultar sus requisitos y fuente. Las condiciones pueden variar entre aplicaciones, modalidades y proveedores.</p>
            <label v-if="beneficio.incluidos.length > 8" class="benefits-package-search">Buscar dentro del programa<input v-model="busquedaIncluidos" type="search" placeholder="Herramienta, marca o servicio…"></label>
            <p v-if="busquedaIncluidos" role="status">{{ incluidosVisibles.length }} coincidencias</p>
            <details v-for="item in incluidosVisibles" :key="item.id" class="benefits-package-item">
              <summary><span class="benefits-package-brand"><BeneficiosLogo :beneficio="item" /><span>{{ item.nombre }}</span></span></summary>
              <div class="benefits-package-item-body">
                <span class="benefit-type" :class="`benefit-type--${item.tipo}`">{{ tiposBeneficio[item.tipo] }}</span>
                <p class="benefit-status">{{ estadosBeneficio[item.estado] }}</p>
                <p>{{ item.resumen }}</p>
                <p><strong>Requisitos:</strong> {{ item.requisitos }}</p>
                <p v-if="item.nota"><strong>Condiciones:</strong> {{ item.nota }}</p>
                <p v-if="item.vencimiento" class="benefit-expiry">Fecha límite anunciada: {{ item.vencimiento.split('-').reverse().join('/') }}</p>
                <p class="benefits-detail-date">Revisión documental: {{ item.ultimaRevision.split('-').reverse().join('/') }}.</p>
                <div class="benefits-package-links">
                  <a :href="item.urlFuente" target="_blank" rel="noopener noreferrer">Ver condiciones / fuente ↗</a>
                  <NuxtLink v-if="obtenerGuia(item.id)?.tipo === 'pagina'" :to="`/beneficios/guia/${item.id}`">Ver guía de acceso →</NuxtLink>
                  <NuxtLink v-else-if="item.id !== beneficio.id" :to="`/beneficios/${item.id}`">Ver ficha y guía de acceso →</NuxtLink>
                </div>
              </div>
            </details>
          </section>
          <h2>¿Quién puede usarlo y cómo acceder?</h2><p>{{ beneficio.requisitos }}</p>
          <h2>Condiciones que debes conocer</h2><p v-if="beneficio.nota">{{ beneficio.nota }}</p><p>{{ beneficio.contexto.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }}</p>
          <h2>Vigencia y disponibilidad</h2>
          <p v-if="beneficio.vencimiento" class="benefit-expiry">Promoción temporal. Fecha límite anunciada: {{ beneficio.vencimiento.split('-').reverse().join('/') }}. Consulta las condiciones y posibles cargos posteriores en la fuente.</p>
          <p v-else-if="beneficio.estado === 'historico'">Anuncio histórico. No se ha confirmado su vigencia en 2026.</p>
          <p v-else>El documento no establece una fecha final de vigencia. Confirma disponibilidad, plazos, precios y renovación con el proveedor antes de activar.</p>
          <p class="benefits-detail-date">Revisión documental: 18 de noviembre de 2026. Las referencias de precio corresponden al documento de esa fecha; no son una cotización actual.</p>
        </article>
        <div class="benefits-detail-aside-wrap">
            <aside class="benefits-detail-aside">
            <h2>Comprueba tu acceso</h2><ol><li>Abre la fuente y revisa la oferta vigente.</li><li>Verifica los requisitos de tu campus, país, matrícula o cuenta del proveedor.</li><li>Completa la validación únicamente en el sitio oficial.</li></ol>
            <UButton :to="beneficio.urlFuente" target="_blank" rel="noopener noreferrer" class="bee-button" trailing-icon="i-lucide-arrow-up-right">Ver condiciones / fuente</UButton>
            <p class="benefits-source-host">{{ sourceHost }}</p>
            <p v-if="beneficio.grupo === 'Servicios y beneficios oficiales UG'">La disponibilidad, licencia y condiciones dependen de la Universidad de Guanajuato y de la cuenta institucional.</p>
            <p v-else>La elegibilidad, precio, licencia y condiciones dependen del proveedor y pueden cambiar según tu país, cuenta o situación académica.</p>
            <p v-if="beneficio.estado === 'github_pack'">GitHub Education debe aprobar tu cuenta. UG no se presenta como socio de los proveedores del pack.</p>
          </aside>
          <UButton
            v-if="guiaPagina"
            :to="guiaPagina"
            class="bee-button benefit-guide-trigger"
            trailing-icon="i-lucide-arrow-right"
            :aria-label="`Abrir guía completa de ${beneficio.nombre}`"
          >
            Ver guía completa
          </UButton>
          <UButton
            v-else-if="guia"
            class="bee-button benefit-guide-trigger"
            trailing-icon="i-lucide-book-open"
            :aria-label="`Abrir guía de ${beneficio.nombre}`"
            @click="guiaAbierta = true"
          >
            Ver guía de acceso
          </UButton>
        </div>
      </div>
      <aside class="benefits-notice"><UIcon name="i-lucide-info" /><p>Información documental basada en las fuentes disponibles de la Universidad de Guanajuato. Las condiciones pueden cambiar.</p></aside>
      <section v-if="related.length" class="benefits-related"><h2>Sigue explorando {{ beneficio.categoria }}</h2><div class="benefits-grid"><BeneficiosCard v-for="item in related" :key="item.id" :beneficio="item" /></div></section>
      <NuxtLink class="benefits-back" to="/beneficios">← Volver al catálogo</NuxtLink>
    </div>

    <UModal
      v-if="guia && guia.tipo === 'modal'"
      v-model:open="guiaAbierta"
      :title="`Guía de acceso: ${beneficio.nombre}`"
      :description="guia.resumen"
      :ui="{ content: 'benefit-guide-modal', header: 'benefit-guide-modal-header', title: 'benefit-guide-modal-title', description: 'benefit-guide-modal-description', body: 'benefit-guide-modal-body' }"
    >
      <template #body>
        <div class="benefit-guide-content">
          <div class="benefit-guide-intro">
            <p class="benefit-guide-status" :class="`benefit-guide-status--${guia.estado}`">
            {{ guia.estado === 'historica' ? 'Registro histórico' : guia.estado === 'limitada' ? 'Orientación limitada por la fuente' : 'Orientación basada en la fuente institucional' }}
            </p>
          </div>

          <div class="benefit-guide-columns">
            <section class="benefit-guide-panel benefit-guide-panel--requirements" :aria-labelledby="`guide-requirements-title-${beneficio.id}`">
              <div class="benefit-guide-section-heading">
                <h2 :id="`guide-requirements-title-${beneficio.id}`">Antes de comenzar</h2>
              </div>
              <ul class="benefit-guide-list benefit-guide-requirements">
                <li v-for="requirement in guia.requisitos" :key="requirement">
                  <span>{{ requirement }}</span>
                </li>
              </ul>
            </section>

            <section class="benefit-guide-panel benefit-guide-panel--steps" :aria-labelledby="`guide-steps-title-${beneficio.id}`">
              <div class="benefit-guide-section-heading">
                <h2 :id="`guide-steps-title-${beneficio.id}`">Cómo acceder o utilizarlo</h2>
              </div>
              <ol class="benefit-guide-steps">
                <li v-for="(step, index) in guia.pasos" :key="step">
                  <span class="benefit-guide-step-number" aria-hidden="true">{{ index + 1 }}</span>
                  <span>{{ step }}</span>
                </li>
              </ol>
            </section>

            <section class="benefit-guide-panel benefit-guide-panel--considerations" :aria-labelledby="`guide-considerations-title-${beneficio.id}`">
              <div class="benefit-guide-section-heading">
                <h2 :id="`guide-considerations-title-${beneficio.id}`">Consideraciones</h2>
              </div>
              <ul class="benefit-guide-list benefit-guide-considerations">
                <li v-for="consideration in guia.consideraciones" :key="consideration">{{ consideration }}</li>
              </ul>
            </section>
          </div>

          <footer class="benefit-guide-footer">
            <p>Fuente revisada: {{ guia.fechaRevision }}.</p>
            <div class="benefit-guide-actions">
              <UButton :to="guia.acceso || guia.fuente" target="_blank" rel="noopener noreferrer" class="bee-button">
                Abrir sitio oficial
              </UButton>
              <UButton
                v-if="guia.acceso && guia.acceso !== guia.fuente"
                :to="guia.fuente"
                target="_blank"
                rel="noopener noreferrer"
                class="bee-button benefit-guide-secondary"
              >
                Ver fuente
              </UButton>
            </div>
          </footer>
        </div>
      </template>
    </UModal>
  </main>
</template>

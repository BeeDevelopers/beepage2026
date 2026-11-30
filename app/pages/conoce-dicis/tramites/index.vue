<script setup lang="ts">
import { tramites } from '~/data/tramites'
import { categoriasTramites } from '~/data/tramites/modelo'
import type { CategoriaTramite } from '~/data/tramites/modelo'
import { idSeguroEstudiantil } from '~/data/tramites/salud'

useSeoMeta({
  title: 'Trámites estudiantiles | Conoce DICIS',
  description: 'Guías de trámites de la UG y DICIS. Consulta requisitos, pasos y enlaces oficiales para inscribirte, solicitar una beca o activar el Seguro Social estudiantil.',
})

const consulta = ref('')
const categoriaActiva = ref<CategoriaTramite | 'todas'>('todas')
const buscador = useTemplateRef<HTMLInputElement>('buscador')
const catalogo = useTemplateRef<HTMLElement>('catalogo')
const route = useRoute()

onMounted(() => {
  if (route.hash === '#catalogo-tramites') {
    catalogo.value?.focus({ preventScroll: true })
  }
})

const filtros = [
  { id: 'todas', nombre: 'Todos' },
  ...Object.entries(categoriasTramites).map(([id, categoria]) => ({ id: id as CategoriaTramite, nombre: categoria.nombre })),
] as const

function normalizar(texto: string) {
  return texto.normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

const indice = tramites.map(tramite => ({
  tramite,
  texto: normalizar([
    tramite.titulo,
    tramite.descripcion,
    categoriasTramites[tramite.categoria].nombre,
    ...(tramite.palabrasClave ?? []),
  ].join(' ')),
}))

const resultados = computed(() => {
  const terminos = normalizar(consulta.value).split(' ').filter(Boolean)

  return indice.filter(({ tramite, texto }) =>
    (categoriaActiva.value === 'todas' || tramite.categoria === categoriaActiva.value)
    && terminos.every(termino => texto.includes(termino)),
  ).map(({ tramite }) => tramite)
})

function limpiarFiltros() {
  consulta.value = ''
  categoriaActiva.value = 'todas'
  buscador.value?.focus()
}
</script>

<template>
  <ConoceDicisPageLayout active="tramites">
    <section aria-labelledby="titulo-tramites">
      <header
        id="catalogo-tramites"
        ref="catalogo"
        class="mb-6 flex scroll-mt-36 flex-wrap items-end justify-between gap-3"
        tabindex="-1"
        aria-labelledby="titulo-tramites"
      >
        <div>
          <h2 id="titulo-tramites" class="text-[clamp(1.875rem,3.2vw,2.625rem)] leading-tight font-bold tracking-tight text-(--bee-navy)">
            Trámites estudiantiles
          </h2>
          <p class="mt-2 max-w-2xl text-base leading-relaxed">
            Consulta los requisitos, los pasos y los enlaces oficiales para realizar tus trámites en la UG y en DICIS.
          </p>
        </div>
        <NuxtLink
          to="/conoce-dicis/calendario"
          class="inline-flex min-h-11 items-center gap-2 font-semibold text-(--bee-navy) underline underline-offset-4"
        >
          <UIcon name="i-lucide-calendar-days" class="size-5" aria-hidden="true" />
          Ver calendario anual
        </NuxtLink>
      </header>

      <section
        class="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-(--bee-border) border-l-4 border-l-(--bee-yellow) bg-(--bee-cream) p-5 sm:p-6"
        aria-labelledby="titulo-seguro"
      >
        <div class="flex items-start gap-3 sm:gap-4">
          <span class="grid size-10 shrink-0 place-items-center rounded-lg bg-(--bee-yellow) text-(--bee-header) sm:size-12">
            <UIcon name="i-lucide-heart-pulse" class="size-6" aria-hidden="true" />
          </span>
          <div>
            <h3 id="titulo-seguro" class="text-xl leading-tight font-bold text-(--bee-navy)">
              Seguro Social estudiantil
            </h3>
            <p class="mt-1 text-base leading-relaxed">
              Obtén tu NSS, solicita el alta con Enfermería y confirma tu vigencia ante el IMSS.
            </p>
          </div>
        </div>
        <NuxtLink :to="`/conoce-dicis/tramites/${idSeguroEstudiantil}#guia-tramite`" class="bee-button">
          Guía de afiliación
          <UIcon name="i-lucide-arrow-right" class="size-4" aria-hidden="true" />
        </NuxtLink>
      </section>

      <div class="rounded-2xl border border-(--bee-border) bg-(--bee-surface) p-4 sm:p-5">
        <label for="buscar-tramites" class="block font-semibold text-(--bee-navy)">Buscar trámites</label>
        <div class="relative mt-2 max-w-xl">
          <UIcon name="i-lucide-search" class="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-(--bee-navy)" aria-hidden="true" />
          <input
            id="buscar-tramites"
            ref="buscador"
            v-model="consulta"
            type="search"
            placeholder="Por ejemplo, NSS, becas o Kárdex"
            class="min-h-12 w-full rounded-lg border border-(--bee-input-border) bg-white py-2 pr-3 pl-11 text-base text-(--bee-navy) placeholder:text-(--bee-text)"
          >
        </div>
        <fieldset class="mt-4">
          <legend class="sr-only">Filtrar por categoría</legend>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="filtro in filtros"
              :key="filtro.id"
              type="button"
              :aria-pressed="categoriaActiva === filtro.id"
              aria-controls="resultados-tramites"
              class="min-h-11 rounded-full border px-4 py-2 text-sm font-semibold motion-safe:transition-colors"
              :class="categoriaActiva === filtro.id
                ? 'border-(--bee-navy) bg-(--bee-navy) text-white hover:bg-(--bee-header)'
                : 'border-(--bee-input-border) bg-white text-(--bee-navy) hover:bg-(--bee-cream)'"
              @click="categoriaActiva = filtro.id"
            >
              {{ filtro.nombre }}
            </button>
          </div>
        </fieldset>
      </div>

      <p class="my-4 text-sm" role="status">
        {{ resultados.length }} {{ resultados.length === 1 ? 'trámite' : 'trámites' }}
      </p>

      <div id="resultados-tramites">
        <ul v-if="resultados.length" class="grid list-none gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          <li v-for="tramite in resultados" :key="tramite.id" class="min-w-0">
            <TramitesCard :tramite="tramite" />
          </li>
        </ul>
        <div v-else class="rounded-2xl border border-(--bee-border) bg-(--bee-surface) p-6 text-center sm:p-9">
          <h3 class="text-xl font-bold text-(--bee-navy)">
            No encontramos trámites
          </h3>
          <p class="mt-2">
            Prueba con otras palabras o selecciona otra categoría.
          </p>
          <button type="button" class="bee-button mt-4" @click="limpiarFiltros">
            Limpiar búsqueda y filtros
          </button>
        </div>
      </div>
    </section>
  </ConoceDicisPageLayout>
</template>

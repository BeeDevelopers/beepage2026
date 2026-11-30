<script setup lang="ts">
import { categoriasTramites } from '~/data/tramites/modelo'
import type { Tramite } from '~/data/tramites/modelo'

defineProps<{ tramite: Tramite }>()

const formatoFecha = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' })
const encabezado = useTemplateRef<HTMLElement>('encabezado')
const route = useRoute()

onMounted(() => {
  if (route.hash === '#guia-tramite') {
    encabezado.value?.focus({ preventScroll: true })
  }
})
</script>

<template>
  <article aria-labelledby="titulo-guia">
    <header
      id="guia-tramite"
      ref="encabezado"
      class="scroll-mt-36 rounded-2xl border border-(--bee-border) bg-(--bee-surface) p-5 sm:p-8"
      tabindex="-1"
      aria-labelledby="titulo-guia"
    >
      <p class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-(--bee-navy)">
        <UIcon :name="categoriasTramites[tramite.categoria].icono" class="size-5" aria-hidden="true" />
        {{ categoriasTramites[tramite.categoria].nombre }} · {{ tramite.alcance }}
      </p>
      <h2 id="titulo-guia" class="mt-3 text-[clamp(1.875rem,3.2vw,2.625rem)] leading-tight font-bold tracking-tight text-(--bee-navy)">
        {{ tramite.titulo }}
      </h2>
      <p class="mt-3 max-w-3xl text-lg leading-relaxed">
        {{ tramite.descripcion }}
      </p>
    </header>

    <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <div class="min-w-0 space-y-6">
        <section class="rounded-2xl border border-(--bee-border) p-5 sm:p-7" aria-labelledby="requisitos-tramite">
          <h3 id="requisitos-tramite" class="text-2xl font-bold text-(--bee-navy)">
            Requisitos
          </h3>
          <ul class="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--bee-yellow-ink)">
            <li v-for="requisito in tramite.requisitos" :key="requisito">
              {{ requisito }}
            </li>
          </ul>
        </section>

        <section class="rounded-2xl border border-(--bee-border) p-5 sm:p-7" aria-labelledby="pasos-tramite">
          <h3 id="pasos-tramite" class="text-2xl font-bold text-(--bee-navy)">
            Pasos del trámite
          </h3>
          <ol class="mt-5 grid list-none gap-5" role="list">
            <li v-for="(paso, index) in tramite.pasos" :key="paso.titulo" class="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3">
              <span class="grid size-8 place-items-center rounded-full bg-(--bee-yellow) font-mono text-sm font-bold text-(--bee-header)" aria-hidden="true">
                {{ index + 1 }}
              </span>
              <div class="min-w-0">
                <p v-if="paso.responsable" class="mb-1 text-sm font-semibold text-(--bee-text)">
                  {{ paso.responsable }}
                </p>
                <h4 class="text-lg leading-tight font-bold text-(--bee-navy)">
                  {{ paso.titulo }}
                </h4>
                <p class="mt-1 leading-relaxed [overflow-wrap:anywhere]">
                  {{ paso.texto }}
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          v-if="tramite.consideraciones?.length"
          class="rounded-2xl border border-(--bee-border) border-l-4 border-l-(--bee-yellow) bg-(--bee-cream) p-5 sm:p-7"
          aria-labelledby="consideraciones-tramite"
        >
          <h3 id="consideraciones-tramite" class="text-xl font-bold text-(--bee-navy)">
            Consideraciones
          </h3>
          <ul class="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--bee-yellow-ink)">
            <li v-for="nota in tramite.consideraciones" :key="nota">
              {{ nota }}
            </li>
          </ul>
        </section>
      </div>

      <div class="min-w-0 space-y-6">
        <section class="rounded-2xl border border-(--bee-border) bg-(--bee-surface) p-5 sm:p-7" aria-labelledby="datos-tramite">
          <h3 id="datos-tramite" class="text-xl font-bold text-(--bee-navy)">
            Datos del trámite
          </h3>
          <dl class="mt-4 space-y-4 leading-relaxed">
            <div>
              <dt class="font-bold text-(--bee-navy)">Para quién</dt>
              <dd>{{ tramite.dirigidoA }}</dd>
            </div>
            <div>
              <dt class="font-bold text-(--bee-navy)">Modalidad</dt>
              <dd>{{ tramite.modalidad }}</dd>
            </div>
            <div>
              <dt class="font-bold text-(--bee-navy)">Dependencia responsable</dt>
              <dd>{{ tramite.responsable }}</dd>
            </div>
            <div v-if="tramite.costo">
              <dt class="font-bold text-(--bee-navy)">Costo</dt>
              <dd>{{ tramite.costo }}</dd>
            </div>
            <div v-if="tramite.periodo">
              <dt class="font-bold text-(--bee-navy)">Fechas y periodos</dt>
              <dd>
                {{ tramite.periodo.texto }}
                <NuxtLink
                  v-if="tramite.periodo.calendario"
                  to="/conoce-dicis/calendario"
                  class="mt-2 block w-fit font-semibold text-(--bee-navy) underline underline-offset-4"
                >
                  Ver el calendario anual de Conoce DICIS
                </NuxtLink>
              </dd>
            </div>
          </dl>
        </section>

        <section class="rounded-2xl border border-(--bee-border) p-5 sm:p-7" aria-labelledby="fuentes-tramite">
          <h3 id="fuentes-tramite" class="text-xl font-bold text-(--bee-navy)">
            Enlaces y fuentes oficiales
          </h3>
          <p class="mt-1 text-sm">
            Los enlaces abren en una pestaña nueva.
          </p>
          <ul class="mt-4 divide-y divide-(--bee-border)">
            <li v-for="fuente in tramite.fuentes" :key="fuente.url" class="py-2">
              <a
                :href="fuente.url"
                target="_blank"
                rel="noopener noreferrer"
                class="flex min-h-11 items-center justify-between gap-2 py-1 font-semibold text-(--bee-navy) underline decoration-(--bee-input-border) underline-offset-4 hover:decoration-current"
              >
                <span>{{ fuente.nombre }}</span>
                <UIcon name="i-lucide-external-link" class="size-4 shrink-0" aria-hidden="true" />
              </a>
              <p class="text-sm">
                Consulta del <time :datetime="fuente.consultada">{{ formatoFecha.format(new Date(fuente.consultada)) }}</time>
              </p>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </article>
</template>

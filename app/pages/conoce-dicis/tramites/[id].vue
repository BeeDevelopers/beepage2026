<script setup lang="ts">
import { tramites } from '~/data/tramites'

const route = useRoute()
const tramite = tramites.find(entrada => entrada.id === route.params.id)

if (!tramite) {
  throw createError({ statusCode: 404, statusMessage: 'Trámite no encontrado', fatal: true })
}

const relacionados = tramites.filter(entrada => tramite.relacionados?.includes(entrada.id))

useSeoMeta({
  title: `${tramite.titulo} | Trámites de Conoce DICIS`,
  description: tramite.descripcion,
})
</script>

<template>
  <ConoceDicisPageLayout active="tramites">
    <NuxtLink
      to="/conoce-dicis/tramites#catalogo-tramites"
      class="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-(--bee-navy) underline underline-offset-4"
    >
      <UIcon name="i-lucide-arrow-left" class="size-4" aria-hidden="true" />
      Volver a Trámites
    </NuxtLink>
    <TramitesGuide :tramite="tramite" />
    <section v-if="relacionados.length" class="mt-7" aria-labelledby="tramites-relacionados">
      <h2 id="tramites-relacionados" class="mb-4 text-2xl font-bold text-(--bee-navy)">
        Trámites relacionados
      </h2>
      <ul class="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="relacionado in relacionados" :key="relacionado.id" class="min-w-0">
          <TramitesCard :tramite="relacionado" />
        </li>
      </ul>
    </section>
  </ConoceDicisPageLayout>
</template>

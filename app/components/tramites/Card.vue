<script setup lang="ts">
import { categoriasTramites } from '~/data/tramites/modelo'
import type { Tramite } from '~/data/tramites/modelo'

const props = defineProps<{ tramite: Tramite }>()

const categoria = computed(() => categoriasTramites[props.tramite.categoria])
</script>

<template>
  <article
    class="group relative flex h-full flex-col rounded-2xl border border-(--bee-border) bg-white p-5 hover:border-(--bee-input-border) hover:shadow-md motion-safe:transition-shadow sm:p-6"
  >
    <div class="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
      <span class="grid size-10 shrink-0 place-items-center rounded-lg bg-(--bee-cream) text-(--bee-navy)">
        <UIcon :name="categoria.icono" class="size-5" aria-hidden="true" />
      </span>
      <span class="text-sm font-semibold text-(--bee-navy)">{{ categoria.nombre }}</span>
    </div>

    <h3 class="text-xl leading-tight font-bold text-(--bee-navy)">
      <NuxtLink
        :to="`/conoce-dicis/tramites/${tramite.id}#guia-tramite`"
        :aria-describedby="`descripcion-${tramite.id}`"
        class="after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
      >
        {{ tramite.titulo }}
      </NuxtLink>
    </h3>
    <p :id="`descripcion-${tramite.id}`" class="mt-2 text-base leading-relaxed">
      {{ tramite.descripcion }}
    </p>
    <div class="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-5 text-sm">
      <span>{{ tramite.alcance }}</span>
      <span class="inline-flex items-center gap-2 font-bold text-(--bee-navy) group-hover:underline" aria-hidden="true">
        Ver guía
        <UIcon name="i-lucide-arrow-right" class="size-4" />
      </span>
    </div>
  </article>
</template>

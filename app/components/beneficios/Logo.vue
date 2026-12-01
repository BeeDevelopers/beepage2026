<script setup lang="ts">
import { obtenerLogoBeneficio } from '~/utils/logosBeneficios'
import { iconoBeneficio, type Beneficio } from '~/utils/beneficios'

const props = defineProps<{ beneficio: Beneficio }>()
const logo = computed(() => obtenerLogoBeneficio(props.beneficio))
const failed = ref(false)
watch(() => logo.value?.path, () => { failed.value = false })
</script>

<template>
  <span
    class="benefit-icon"
    :class="logo && !failed ? { 'benefit-brand-logo': true, 'benefit-brand-logo--dark': logo.oscuro, 'benefit-brand-logo--wide': logo.ancho } : `benefit-icon--${beneficio.tipo}`"
    aria-hidden="true"
  >
    <NuxtImg v-if="logo && !failed" :src="logo.path" alt="" :width="logo.width" :height="logo.height" loading="lazy" decoding="async" @error="failed = true" />
    <UIcon v-else :name="iconoBeneficio(beneficio)" />
  </span>
</template>

<script setup lang="ts">
import { colorValueToCss } from '#ui/utils/colorValueToCss'
import Backdrop from '#ui-kit/components/Backdrop/Backdrop.vue'
import type { ColorFieldValue } from '@laioutr-core/core-types/fields'

type Spacing = 'none' | 's' | 'm' | 'l'

const props = defineProps<{
  background: 'none' | 'default' | 'pale' | 'solid' | 'custom'
  customBackground?: ColorFieldValue
  margin: Spacing
  padding: Spacing
}>()
</script>

<template>
  <Backdrop
    :background="props.background === 'custom' ? colorValueToCss(props.customBackground) : props.background"
    :block-margin="props.margin === 'none' ? undefined : props.margin"
    :inner-block-padding="props.padding === 'none' ? undefined : props.padding"
  >
    <slot />
  </Backdrop>
</template>

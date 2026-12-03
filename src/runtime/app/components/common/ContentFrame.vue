<script setup lang="ts">
import { colorValueToCss } from '#ui/utils/colorValueToCss';
import Backdrop from '#ui-kit/components/Backdrop/Backdrop.vue';
import type { ColorFieldValue } from '@laioutr-core/core-types/fields';

type Spacing = 'none' | 's' | 'm' | 'l';

defineProps<{
  background: 'none' | 'default' | 'pale' | 'solid' | 'custom';
  customBackground?: ColorFieldValue;
  margin: Spacing;
  padding: Spacing;
}>();
</script>

<template>
  <Backdrop
    :background="background === 'custom' ? colorValueToCss(customBackground) : background"
    :block-margin="margin === 'none' ? undefined : margin"
    :inner-block-padding="padding === 'none' ? undefined : padding"
  >
    <slot />
  </Backdrop>
</template>

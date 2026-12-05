<script setup lang="ts">
import TextGroup from '#ui-kit/components/TextGroup/TextGroup.vue'
import { $timespan } from '#imports'
import type { EventBase } from '../../../shared/tokens/events'
import type { EntityComponentType } from '@laioutr-core/core-types/orchestr'

const props = defineProps<{
  event: EntityComponentType<typeof EventBase>
}>()
</script>

<template>
  <div class="event-detail">
    <TextGroup
      heading-as="h1"
      size="l"
      :caption="
        $timespan(
          {
            min: props.event.startsAt,
            max: props.event.endsAt,
          },
          { timeZone: props.event.timeZone }
        )
      "
      :heading="props.event.name"
      :subline="props.event.venue"
    />

    <slot />
  </div>
</template>

<style>
@layer lui-components {
  .event-detail {
    display: grid;
    gap: var(--spacing-l);
  }
}
</style>

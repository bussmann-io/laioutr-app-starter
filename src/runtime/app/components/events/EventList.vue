<script setup lang="ts">
import GridFill from '#ui-kit/components/GridFill/GridFill.vue'
import TextGroup from '#ui-kit/components/TextGroup/TextGroup.vue'
import EventCard from './EventCard.vue'
import type { EventBase } from '../../../shared/tokens/events'
import type { EntityComponentType } from '@laioutr-core/core-types/orchestr'

defineProps<{
  heading?: string
  events: {
    id: string
    components: {
      base: EntityComponentType<typeof EventBase>
    }
  }[]
}>()
</script>

<template>
  <div class="event-list">
    <TextGroup v-if="heading" :heading="heading" heading-as="h2" />

    <GridFill :cols="3">
      <EventCard v-for="{ id, components } in events" :id="id" :key="id" :event="components.base" />
    </GridFill>
  </div>
</template>

<style>
@layer lui-components {
  .event-list {
    display: grid;
    gap: var(--spacing-l);
  }
}
</style>

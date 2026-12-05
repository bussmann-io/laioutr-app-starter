<script setup lang="ts">
import Card from '#ui-kit/components/Card/Card.vue'
import { $timespan, linkResolver } from '#imports'
import type { EventBase } from '../../../shared/tokens/events'
import type { EntityComponentType } from '@laioutr-core/core-types/orchestr'

const props = defineProps<{
  id: string
  event: EntityComponentType<typeof EventBase>
}>()
</script>

<template>
  <Card
    variant="outline"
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
    :href="
      linkResolver.resolve({
        type: 'reference',
        reference: {
          type: 'Event',
          id: props.id,
          slug: props.event.slug,
        },
      })
    "
  />
</template>

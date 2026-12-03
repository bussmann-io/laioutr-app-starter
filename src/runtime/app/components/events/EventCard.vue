<script setup lang="ts">
import Card from '#ui-kit/components/Card/Card.vue';
import { $timespan, linkResolver } from '#imports';
import type { EventBase } from '../../../shared/tokens/events';
import type { EntityComponentType } from '@laioutr-core/core-types/orchestr';

defineProps<{ id: string; event: EntityComponentType<typeof EventBase> }>();
</script>

<template>
  <Card
    variant="outline"
    :caption="$timespan({ min: event.startsAt, max: event.endsAt }, { timeZone: event.timeZone })"
    :heading="event.name"
    :subline="event.venue"
    :href="linkResolver.resolve({ type: 'reference', reference: { type: 'Event', id, slug: event.slug } })"
  />
</template>

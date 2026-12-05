<script lang="ts">
import { defineBlock, definitionToProps } from '#imports'
import { EventBase } from '../../../shared/tokens/events'
import EventCard from '../../components/events/EventCard.vue'

export const definition = defineBlock({
  component: 'BlockEventCard',
  studio: {
    label: 'Event card',
    description: 'Links to one event with its date and venue.',
    tags: ['Events'],
  },
  schema: [
    {
      label: 'Content',
      fields: [
        {
          type: 'query',
          name: 'event',
          label: 'Event',
          entityType: 'Event',
          singleEntity: true,
          components: [EventBase],
        },
      ],
    },
  ],
})
</script>

<script setup lang="ts">
defineProps(definitionToProps(definition))
</script>

<template>
  <EventCard v-if="event" :id="event.id" :event="event.components.base" />
</template>

<script lang="ts">
import { defineSection, definitionToProps } from '#imports'
import { EventBase } from '../../../shared/tokens/events'
import ContentFrame from '../../components/common/ContentFrame.vue'
import EventList from '../../components/events/EventList.vue'
import { backgroundFields } from '../../shared-fields/background'
import { spacingFields } from '../../shared-fields/spacing'

export const definition = defineSection({
  component: 'SectionEventList',
  studio: {
    label: 'Event list',
    description: 'Shows events as cards with date and venue.',
    tags: ['Events'],
  },
  slots: [],
  schema: [
    {
      label: 'Content',
      fields: [
        {
          type: 'text',
          name: 'heading',
          label: 'Heading',
        },
        {
          type: 'query',
          name: 'events',
          label: 'Events',
          entityType: 'Event',
          components: [EventBase],
        },
      ],
    },
    {
      label: 'Design',
      fields: [...backgroundFields, ...spacingFields],
    },
  ],
})
</script>

<script setup lang="ts">
defineProps(definitionToProps(definition))
</script>

<template>
  <ContentFrame :background="background" :custom-background="customBackground" :margin="margin" :padding="padding">
    <EventList v-if="events" :heading="heading" :events="events.entities" />
  </ContentFrame>
</template>

<script lang="ts">
import EmailInputForm from '#ui-kit/components/EmailInputForm/EmailInputForm.vue'
import { defineSection, definitionToProps } from '#imports'
import { EventBase } from '../../../shared/tokens/events'
import ContentFrame from '../../components/common/ContentFrame.vue'
import EventDetail from '../../components/events/EventDetail.vue'
import { useEventRegistration } from '../../composables/events/useEventRegistration'
import { backgroundFields } from '../../shared-fields/background'
import { spacingFields } from '../../shared-fields/spacing'

export const definition = defineSection({
  component: 'SectionEventDetail',
  studio: {
    label: 'Event detail',
    description: 'Shows one event and lets visitors register by email.',
    tags: ['Events'],
  },
  slots: [],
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
        {
          type: 'text',
          name: 'registerText',
          label: 'Register button',
        },
        {
          type: 'text',
          name: 'registeredText',
          label: 'Message after registering',
        },
        {
          type: 'text',
          name: 'fullText',
          label: 'Message when the event is full',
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
const props = defineProps(definitionToProps(definition))

const { state, register, reset } = useEventRegistration(() => props.event?.id)
</script>

<template>
  <ContentFrame :background="props.background" :custom-background="props.customBackground" :margin="props.margin" :padding="props.padding">
    <EventDetail v-if="props.event" :event="props.event.components.base">
      <EmailInputForm
        :state="state"
        :email-button="{ text: props.registerText }"
        :status-messages="{
          successText: props.registeredText,
          neutralText: props.fullText,
        }"
        @submit="register"
        @reset="reset"
      />
    </EventDetail>
  </ContentFrame>
</template>

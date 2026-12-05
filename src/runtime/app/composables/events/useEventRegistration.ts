import { computed, useMutationAction } from '#imports'
import { EventRegisterAction } from '../../../shared/tokens/events'

const formState = {
  registered: 'success',
  full: 'already-registered',
} as const

export const useEventRegistration = (eventId: () => string | undefined) => {
  const { mutate, reset, data, error, isLoading } = useMutationAction(EventRegisterAction)

  const state = computed(() => {
    if (isLoading.value) return 'loading'
    if (error.value) return 'error'
    return data.value ? formState[data.value.status] : 'initial'
  })

  const register = (email: string) => {
    const id = eventId()
    if (id)
      mutate({
        eventId: id,
        email,
      })
  }

  return {
    state,
    register,
    reset,
  }
}

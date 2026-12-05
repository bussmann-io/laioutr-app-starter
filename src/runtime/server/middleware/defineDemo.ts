import { useLogger } from 'evlog/nitro'
import { defineOrchestr } from '#imports'
import { createDemoClient } from '../client/demo/createDemoClient'

const defineDemo = defineOrchestr
  .meta({
    app: '@laioutr-org/my-org__my-app',
    label: 'Demo',
  })
  .extendRequest(({ event }) => ({ context: { demo: createDemoClient(useLogger(event)) } }))

export const defineDemoQuery = defineDemo.queryHandler
export const defineDemoAction = defineDemo.actionHandler
export const defineDemoComponentResolver = defineDemo.componentResolver

import { rm } from 'node:fs/promises'

export const teardown = async () =>
  rm(new URL('./fixtures/basic/.nuxt/test', import.meta.url), {
    recursive: true,
    force: true,
  })

import type { Resolver } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'
import { name } from '../../package.json'

export const applyRuntimeConfigTypes = (nuxt: Nuxt, resolve: Resolver['resolve']) => {
  const typed = (config: unknown, type: string) => ({
    ...(config as Record<string, unknown>),
    $schema: { tsType: `import(${JSON.stringify(resolve('./module'))}).${type}` },
  })

  nuxt.hook('app:templates', (app) => {
    const index = app.templates.findIndex((template) => template.filename === 'types/schema.d.ts')
    const schema = app.templates[index]
    const getContents = schema?.getContents
    if (!schema || !getContents) return
    app.templates[index] = {
      ...schema,
      getContents: (data) => {
        const { runtimeConfig } = data.nuxt.options
        const options = Object.create(data.nuxt.options, {
          runtimeConfig: {
            value: {
              ...runtimeConfig,
              [name]: typed(runtimeConfig[name], 'RuntimeConfigModulePrivate'),
              public: {
                ...runtimeConfig.public,
                [name]: typed(runtimeConfig.public[name], 'RuntimeConfigModulePublic'),
              },
            },
          },
        })
        return getContents({
          ...data,
          nuxt: Object.create(data.nuxt, { options: { value: options } }),
        })
      },
    }
  })
}

export const applyTypeScriptConfig = (nuxt: Nuxt, resolve: Resolver['resolve']) => {
  if (nuxt.options._prepare && nuxt.options.rootDir === resolve('..')) {
    const serverRuntime = resolve('./runtime/server')
    nuxt.hook('prepare:types', ({ tsConfig }) => {
      tsConfig.exclude = [...(tsConfig.exclude ?? []), serverRuntime, resolve('../playground')]
    })
    nuxt.hook('nitro:init', (nitro) => {
      nitro.hooks.hook('types:extend', ({ tsConfig }) => {
        if (!tsConfig) return
        tsConfig.include = [...(tsConfig.include ?? []).filter((path) => !path.endsWith('**/*')), serverRuntime]
      })
    })
  }
}

import type { Resolver } from '@nuxt/kit';
import type { Nuxt } from '@nuxt/schema';
import { name } from '../../package.json';

export const addPublicAssets = (nuxt: Nuxt, resolve: Resolver['resolve']) => {
  nuxt.options.nitro.publicAssets ??= [];
  nuxt.options.nitro.publicAssets.push({
    dir: resolve('./runtime/app/public'),
    baseURL: `/app-${name.replace(/^.*(?:\/|__)/, '')}`,
    maxAge: 0,
    fallthrough: true,
  });
};

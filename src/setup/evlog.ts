import { installModule, useLogger } from '@nuxt/kit';
import { z } from 'zod';
import { name } from '../../package.json';

const logLevel = z
  .enum(['debug', 'info', 'warn', 'error'])
  .default('info')
  .catch(({ input }) => {
    useLogger(name).warn(`LOG_LEVEL "${String(input)}" is not debug, info, warn or error, so evlog logs from info.`);
    return 'info';
  });

export const setupEvlog = () =>
  installModule('evlog/nuxt', {
    env: { service: name },
    minLevel: logLevel.parse(process.env.LOG_LEVEL),
    exclude: ['/favicon.ico', '/robots.txt', '/api/_nuxt_icon/**', '/_nuxt/**', '/_ipx/**', '/__nuxt_devtools__/**', '/.well-known/**'],
  });

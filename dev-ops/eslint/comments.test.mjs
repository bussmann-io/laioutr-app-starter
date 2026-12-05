import { RuleTester } from 'eslint'
import { describe, it } from 'vitest'
import comments from './comments.mjs'

RuleTester.describe = describe
RuleTester.it = it
RuleTester.itOnly = it.only

const ruleTester = new RuleTester()

ruleTester.run('max-lines', comments.rules['max-lines'], {
  valid: [
    '// Prices are in cents.\nconst price = 1999;',
    '// The shop returns null\n// despite the type,\n// so the id stays optional.\nconst id = null;',
    '/**\n * Upstream sends null despite the type.\n */\nconst id = null;',
    '/**\n * Formats a price.\n * @example\n * formatPrice(1999)\n * formatPrice(0)\n * formatPrice(5)\n */\nconst formatPrice = () => {};',
    '// One reason.\nconst a = 1;\n// Another reason.\nconst b = 2;',
  ],
  invalid: [
    {
      code: '// a\n// b\n// c\n// d\nconst a = 1;',
      errors: [
        {
          messageId: 'long',
          data: {
            count: 4,
            max: 3,
          },
        },
      ],
    },
    {
      code: '/*\n a\n b\n c\n d\n*/\nconst a = 1;',
      errors: [{ messageId: 'long' }],
    },
    {
      code: '// a\n// b\nconst a = 1;',
      options: [1],
      errors: [{ messageId: 'long' }],
    },
  ],
})

ruleTester.run('no-banners', comments.rules['no-banners'], {
  valid: ['// Prices are in cents.\nconst price = 1999;', '// cart --> checkout\nconst step = 1;'],
  invalid: [
    {
      code: '// ==========\nconst a = 1;',
      errors: [{ messageId: 'banner' }],
    },
    {
      code: '/* ----- Helpers ----- */\nconst a = 1;',
      errors: [{ messageId: 'banner' }],
    },
    {
      code: '/**\n * Helpers\n * *********\n */\nconst a = 1;',
      errors: [{ messageId: 'banner' }],
    },
  ],
})

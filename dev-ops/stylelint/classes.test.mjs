import stylelint from 'stylelint'
import { describe, expect, it } from 'vitest'
import classes from './classes.mjs'

const lint = async (css, file = 'EventList.vue') => {
  const { results } = await stylelint.lint({
    code: `<template>\n  <div />\n</template>\n\n<style>\n${css}\n</style>\n`,
    codeFilename: `src/runtime/app/components/events/${file}`,
    config: {
      plugins: [classes],
      customSyntax: 'postcss-html',
      rules: { 'classes/root-prefix': true },
    },
  })
  return results[0].warnings.map(({ text }) => text)
}

describe('classes/root-prefix', () => {
  it('accepts the root class and classes that start with it', async () => {
    const css = `@layer lui-components {
  .event-list .event-list__title:hover,
  .event-list--wide {
    display: grid;
  }
  .event-list {
    &.event-list--open {
      display: block;
    }
  }
  @keyframes event-list__fade {
    50% {
      opacity: 0;
    }
  }
}`
    expect(await lint(css)).toEqual([])
  })

  it('takes the root class from the file name', async () => {
    expect(await lint('.faq-list__item { display: grid; }', 'FAQList.vue')).toEqual([])
  })

  it('rejects classes that other components can have', async () => {
    expect(await lint('.event-list .icon, .event-listing, .event-list:has(.event-card__title) { display: grid; }')).toEqual([
      `".icon" is not this component's class, and styles are global. Use "event-list", or start the class with "event-list__" or "event-list--". (classes/root-prefix)`,
      `".event-listing" is not this component's class, and styles are global. Use "event-list", or start the class with "event-list__" or "event-list--". (classes/root-prefix)`,
      `".event-card__title" is not this component's class, and styles are global. Use "event-list", or start the class with "event-list__" or "event-list--". (classes/root-prefix)`,
    ])
  })
})

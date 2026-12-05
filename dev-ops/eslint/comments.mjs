const decoration = /^([-=*#_~+])\1{2,}|([-=*#_~+])\2{2,}$/

const textLines = (comment) =>
  comment.value
    .split('\n')
    .map((line) => line.replace(/^\s*\*?\s?/, '').trim())
    .filter(Boolean)

const blocksOf = (comments) =>
  comments.reduce((blocks, comment) => {
    const previous = blocks.at(-1)?.at(-1)
    const continuesLineComments =
      previous?.type === 'Line' && comment.type === 'Line' && comment.loc.start.line === previous.loc.end.line + 1
    if (continuesLineComments) blocks.at(-1).push(comment)
    else blocks.push([comment])
    return blocks
  }, [])

const maxLines = {
  meta: {
    type: 'suggestion',
    schema: [
      {
        type: 'integer',
        minimum: 1,
      },
    ],
    defaultOptions: [3],
    messages: {
      long: 'This comment runs {{count}} lines. Keep the reason to {{max}}; the rest belongs in the commit message.',
    },
  },
  create(context) {
    const [max] = context.options
    return {
      Program() {
        for (const block of blocksOf(context.sourceCode.getAllComments())) {
          const lines = block.flatMap(textLines)
          const example = lines.findIndex((line) => line.startsWith('@example'))
          const count = example === -1 ? lines.length : example
          if (count > max) {
            context.report({
              loc: {
                start: block[0].loc.start,
                end: block.at(-1).loc.end,
              },
              messageId: 'long',
              data: {
                count,
                max,
              },
            })
          }
        }
      },
    }
  },
}

const noBanners = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      banner: 'Banner comments are decoration. Name the code instead, or split the file.',
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (textLines(comment).some((line) => decoration.test(line))) {
            context.report({
              loc: comment.loc,
              messageId: 'banner',
            })
          }
        }
      },
    }
  },
}

export default {
  rules: {
    'max-lines': maxLines,
    'no-banners': noBanners,
  },
}

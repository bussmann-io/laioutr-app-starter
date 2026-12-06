import { basename, extname } from 'node:path'
import selectorParser from 'postcss-selector-parser'
import { kebabCase } from 'scule'
import stylelint from 'stylelint'

const ruleName = 'classes/root-prefix'

const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (name, root) =>
    `".${name}" is not this component's class, and styles are global. Use "${root}", or start the class with "${root}__" or "${root}--".`,
})

const rootPrefix = () => (root, result) => {
  const file = root.source.input.file
  const component = kebabCase(basename(file, extname(file)))
  const own = new RegExp(`^${component}($|__|--)`)
  root.walkRules((rule) => {
    selectorParser((selectors) => {
      selectors.walkClasses(({ value }) => {
        if (!own.test(value)) {
          stylelint.utils.report({
            ruleName,
            result,
            node: rule,
            word: `.${value}`,
            message: messages.rejected(value, component),
          })
        }
      })
    }).processSync(rule.selector)
  })
}

rootPrefix.ruleName = ruleName
rootPrefix.messages = messages

export default stylelint.createPlugin(ruleName, rootPrefix)

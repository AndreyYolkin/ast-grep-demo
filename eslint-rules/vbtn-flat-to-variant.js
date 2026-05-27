/**
 * ESLint rule: replace the `flat` prop on <v-btn> with variant="text".
 *
 * This is the ESLint/vue-eslint-parser counterpart of the ast-grep rule in
 * rules/vbtn-flat-to-variant.yml. Instead of matching an `attribute` node
 * `inside` a `v-btn` `start_tag`, we walk the template AST:
 *   VAttribute (name "flat", not a directive) -> VStartTag -> VElement (v-btn)
 *
 * Because matching is AST-based, comments mentioning "flat", CSS classes like
 * `is-flat`, `:flat` bindings, and `<v-chip flat>` are all left untouched.
 */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'replace the `flat` prop on v-btn with variant="text" (Vuetify v2 -> v3 migration)',
    },
    fixable: 'code',
    schema: [],
    messages: {
      replaceFlat:
        '`flat` prop on v-btn was replaced with variant="text" in Vuetify v3',
    },
  },

  create(context) {
    const parserServices = context.sourceCode?.parserServices

    // Not a Vue file (no template body to walk) — nothing to do.
    if (!parserServices?.defineTemplateBodyVisitor) {
      return {}
    }

    return parserServices.defineTemplateBodyVisitor({
      // Plain `flat` attribute only — directive:false excludes `:flat` / v-bind.
      "VAttribute[directive=false][key.name='flat']"(node) {
        // VAttribute -> VStartTag -> VElement
        const element = node.parent?.parent
        if (element?.type !== 'VElement' || element.rawName !== 'v-btn') {
          return
        }

        context.report({
          node,
          messageId: 'replaceFlat',
          fix(fixer) {
            return fixer.replaceText(node, 'variant="text"')
          },
        })
      },
    })
  },
}

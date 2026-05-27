import tsParser from '@typescript-eslint/parser'
import vueParser from 'vue-eslint-parser'

import vbtnFlatToVariant from './eslint-rules/vbtn-flat-to-variant.js'

export default [
  {
    files: ['**/*.vue'],
    languageOptions: {
      // Parse .vue files so we get a real <template> AST to walk.
      parser: vueParser,
      parserOptions: {
        // Delegate <script lang="ts"> to the TS parser, otherwise the default
        // JS parser throws on type annotations and aborts the whole file.
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      'vuetify-migrate': {
        rules: {
          'vbtn-flat-to-variant': vbtnFlatToVariant,
        },
      },
    },
    rules: {
      'vuetify-migrate/vbtn-flat-to-variant': 'warn',
    },
  },
]

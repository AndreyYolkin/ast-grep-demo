# Codemod demo: `v-btn flat` → `v-btn variant="text"`

This repo shows how to use `ast-grep` to safely migrate Vuetify v2 templates to Vuetify v3 by replacing:
`<v-btn flat>` with `<v-btn variant="text">`.

The goal is to change only the real `flat` prop on `v-btn`, while keeping everything else intact:

- comments that mention `flat`
- CSS classes like `is-flat` / `.flat-list`
- other components (for example, `<v-chip flat>`)

## Requirements

- Node.js + npm

## Quick start

Install dependencies:

```bash
npm install
```

Preview matches (no files are modified):

```bash
npm run check
```

Apply the codemod:

```bash
npm run run
```

Inspect the result:

```bash
git diff
```

## How it works

- [`sgconfig.yml`](./sgconfig.yml) configures `ast-grep` to parse `.vue` files as HTML (enough to match template attributes).
- The rule lives in [`rules/vbtn-flat-to-variant.yml`](./rules/vbtn-flat-to-variant.yml): it matches an `attribute` named `flat` only when it is inside a `<v-btn ...>` start tag, and replaces it with `variant="text"`.

## The same codemod with ESLint

The repo also ships the **identical** migration as an ESLint autofix rule, so you
can compare the two tools producing the same diff.

Preview matches (no files modified):

```bash
npm run check:eslint
```

Apply the codemod:

```bash
npm run run:eslint
```

How the ESLint version works:

- [`eslint.config.js`](./eslint.config.js) (flat config) parses `.vue` files with
  [`vue-eslint-parser`](https://github.com/vuejs/vue-eslint-parser), delegating
  `<script lang="ts">` to `@typescript-eslint/parser`.
- The rule lives in [`eslint-rules/vbtn-flat-to-variant.js`](./eslint-rules/vbtn-flat-to-variant.js).
  Instead of an HTML attribute regex, it walks the template AST
  (`VAttribute` → `VStartTag` → `VElement`) and reports a fixable `flat` attribute
  only when its element's `rawName` is `v-btn`. `eslint --fix` rewrites each to
  `variant="text"`.

Both approaches change the same 8 `v-btn flat` props and leave comments, the
`is-flat` / `flat-list` CSS classes, and `<v-chip flat>` untouched.

## Repository layout

```
.
├── README.md
├── sgconfig.yml
├── eslint.config.js
├── rules/
│   └── vbtn-flat-to-variant.yml
├── eslint-rules/
│   └── vbtn-flat-to-variant.js
└── src/
    └── components/
        ├── UserProfile.vue
        └── FormActions.vue
```

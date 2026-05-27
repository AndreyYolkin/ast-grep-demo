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

## Repository layout

```
.
├── README.md
├── sgconfig.yml
├── rules/
│   └── vbtn-flat-to-variant.yml
└── src/
    └── components/
        ├── UserProfile.vue
        └── FormActions.vue
```

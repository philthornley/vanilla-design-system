# vanilla-design-system

A reusable design system built on shadcn/ui and Base UI, shipped as a versioned
private npm package (`@philthornley/vanilla-ds`) and imported into multiple
projects. React 19, Next.js 16, TypeScript, Tailwind CSS v4, Storybook 10,
Vitest, in a pnpm + Turborepo monorepo.

## Repo layout

- `packages/ui`: the design system (components, tokens, styles, utils) — published as `@philthornley/vanilla-ds`
- `apps/storybook`: the component workshop, docs, and interaction/accessibility tests (scaffolded in Phase 2)
- `apps/web`: a Next.js playground that proves the components work in a real app

## Requirements

- Node 26 (see `.nvmrc`)
- pnpm (via Corepack — run `corepack enable` once)

## Getting started

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs the Next.js playground in `apps/web`.

## Adding components

Add shadcn/Base UI components into the shared package from the repo root:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This places the component source in `packages/ui/src/components`.

## Using components

Import components from the `@philthornley/vanilla-ds` package:

```tsx
import { Button } from "@philthornley/vanilla-ds/components/button";
```

## Using this package in another project

Consuming projects need Tailwind CSS v4 and two lines in their global CSS:

```css
@import "@philthornley/vanilla-ds/styles.css";
@source "../node_modules/@philthornley/vanilla-ds";
```

`@philthornley/vanilla-ds` is published privately to GitHub Packages, so each
consuming project also needs an `.npmrc` pointing the `@philthornley` scope at
GitHub Packages, plus a GitHub token with `read:packages`:

```
@philthornley:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

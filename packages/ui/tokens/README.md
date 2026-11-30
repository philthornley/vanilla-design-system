# Design tokens

Written in [DTCG](https://design-tokens.github.io/community-group/format/) JSON, compiled to CSS custom properties by [Style Dictionary](https://styledictionary.com) (`build.mjs` → `pnpm tokens:build`, wired into the `build`/`dev`/`storybook` turbo tasks so it always runs before anything that needs the CSS).

Three tiers:

- **`primitive.tokens.json`** — the raw palette, radius base, spacing scale, and type scale. Never reference these from a component; they exist so the semantic tier (and the brand phase, later) has something to alias.
- **`semantic.light.tokens.json` / `semantic.dark.tokens.json`** — what shadcn/Tailwind actually consume (`--primary`, `--border`, …). Each key aliases a primitive. This is what you edit to retheme — swap an alias and every component that uses it updates.
- **component tier** — not created yet. Add a `component.<name>.tokens.json` only when a component needs a value the semantic tier doesn't cover (most won't).

Output goes to `src/styles/generated/` (`primitives.css`, `light.css`, `dark.css`), imported by `src/styles/globals.css`. The generated files are committed — edit the token JSON, not the CSS.

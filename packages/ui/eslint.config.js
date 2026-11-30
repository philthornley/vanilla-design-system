import { config } from "@workspace/eslint-config/react-internal"

const hardcodedColorPattern =
  "/#([0-9a-fA-F]{3,4}){1,2}\\b|\\b(rgba?|hsla?|oklch|oklab|lab|lch|color)\\(/"

/** @type {import("eslint").Linter.Config} */
export default [
  {
    ignores: ["storybook-static/**"],
  },
  ...config,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `Literal[value=${hardcodedColorPattern}]`,
          message:
            "Don't hardcode colors — use a semantic design token (e.g. bg-primary, text-muted-foreground) from packages/ui/tokens instead.",
        },
        {
          selector: `TemplateElement[value.raw=${hardcodedColorPattern}]`,
          message:
            "Don't hardcode colors — use a semantic design token (e.g. bg-primary, text-muted-foreground) from packages/ui/tokens instead.",
        },
      ],
    },
  },
]

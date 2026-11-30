// Compiles the DTCG design tokens into CSS custom properties.
// Run with `pnpm --filter @philthornley/vanilla-ds tokens:build`.
import StyleDictionary from "style-dictionary"

const topLevelOnly = (token) => token.path.length === 1

const header = [
  "Generated from packages/ui/tokens — do not edit directly.",
  "Run `pnpm tokens:build` in packages/ui after changing a token file.",
]

const fileHeader = async () => header

StyleDictionary.registerFileHeader({ name: "tokens-header", fileHeader })

const outDir = "src/styles/generated/"

async function build() {
  const primitives = new StyleDictionary({
    source: ["tokens/primitive.tokens.json"],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: outDir,
        files: [
          {
            destination: "primitives.css",
            format: "css/variables",
            options: { selector: ":root", fileHeader: "tokens-header" },
          },
        ],
      },
    },
  })
  await primitives.buildAllPlatforms()

  const light = new StyleDictionary({
    source: ["tokens/primitive.tokens.json", "tokens/semantic.light.tokens.json"],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: outDir,
        files: [
          {
            destination: "light.css",
            format: "css/variables",
            filter: topLevelOnly,
            options: { selector: ":root", outputReferences: false, fileHeader: "tokens-header" },
          },
        ],
      },
    },
  })
  await light.buildAllPlatforms()

  const dark = new StyleDictionary({
    source: ["tokens/primitive.tokens.json", "tokens/semantic.dark.tokens.json"],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: outDir,
        files: [
          {
            destination: "dark.css",
            format: "css/variables",
            filter: topLevelOnly,
            options: { selector: ".dark", outputReferences: false, fileHeader: "tokens-header" },
          },
        ],
      },
    },
  })
  await dark.buildAllPlatforms()
}

await build()

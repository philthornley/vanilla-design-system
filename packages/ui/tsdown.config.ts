import { defineConfig } from "tsdown"

export default defineConfig({
  entry: [
    "src/components/*.tsx",
    "!src/components/*.stories.tsx",
    "src/hooks/*.ts",
    "src/lib/*.ts",
  ],
  outDir: "dist",
  format: "esm",
  platform: "browser",
  dts: true,
  unbundle: true,
  sourcemap: true,
  clean: true,
})

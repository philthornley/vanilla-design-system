// Assembles the published dist/styles.css from src/styles/globals.css.
//
// globals.css is written for the monorepo: it @imports the generated token
// files by relative path and @sources the local apps/ and components/
// folders so Tailwind can scan them for utility classes. None of that makes
// sense once the package is installed elsewhere, so this script inlines the
// generated token CSS and the tw-animate-css / shadcn animation CSS
// directly into one file, and drops the monorepo-only @source lines.
// Consumers add their own @source line pointing at this package instead
// (see packages/ui/tokens/README.md and the root build plan doc).
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)))

// Packages like tw-animate-css only declare a "style" export condition,
// which Node's own exports resolution doesn't know about (it's a Tailwind/
// Lightning CSS convention), so we can't require.resolve() into them at
// all. Instead, walk the normal node_modules lookup paths ourselves to find
// the package directory, then read its package.json directly.
function findPackageDir(pkgName) {
  for (const candidateRoot of require.resolve.paths(pkgName) ?? []) {
    const candidate = join(candidateRoot, pkgName)
    if (existsSync(join(candidate, "package.json"))) return candidate
  }
  throw new Error(`Could not find package directory for "${pkgName}"`)
}

function resolvePackageCss(specifier) {
  const [pkgName, exportKey = "."] = specifier.startsWith("@")
    ? [specifier.split("/").slice(0, 2).join("/"), `.${specifier.split("/").slice(2).join("/")}`]
    : [specifier.split("/")[0], specifier.includes("/") ? `./${specifier.split("/").slice(1).join("/")}` : "."]

  const pkgDir = findPackageDir(pkgName)
  const pkgJson = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))

  const exportsEntry = pkgJson.exports?.[exportKey]
  const relativePath =
    (typeof exportsEntry === "object" ? exportsEntry.style ?? exportsEntry.default : exportsEntry) ??
    pkgJson.main

  if (!relativePath) {
    throw new Error(`Could not resolve a CSS file for "${specifier}" in ${pkgJsonPath}`)
  }

  return readFileSync(join(pkgDir, relativePath), "utf8")
}

const globals = readFileSync(join(packageRoot, "src/styles/globals.css"), "utf8")

const inlined = globals
  .replace(/^@import "tw-animate-css";$/m, () => resolvePackageCss("tw-animate-css"))
  .replace(/^@import "shadcn\/tailwind\.css";$/m, () => resolvePackageCss("shadcn/tailwind.css"))
  .replace(
    /^@import "\.\/generated\/(primitives|light|dark)\.css";$/gm,
    (_match, name) => readFileSync(join(packageRoot, `src/styles/generated/${name}.css`), "utf8")
  )
  // The monorepo-only @source lines point at local apps/ and components/
  // folders that don't exist for an external consumer. Consumers add their
  // own @source line pointing at this installed package instead.
  .replace(/^@source ".*";\n/gm, "")

const header = `/**
 * Generated from src/styles/globals.css by scripts/build-styles.mjs — do
 * not edit directly. Run \`pnpm build\` in packages/ui after changing it.
 *
 * Consuming apps need two lines in their own global CSS:
 *   @import "@philthornley/vanilla-ds/styles.css";
 *   @source "../node_modules/@philthornley/vanilla-ds";
 */
`

mkdirSync(join(packageRoot, "dist"), { recursive: true })
writeFileSync(join(packageRoot, "dist/styles.css"), header + inlined)

console.log("Built dist/styles.css")

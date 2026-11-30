import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import primitives from "../../tokens/primitive.tokens.json"
import semanticDark from "../../tokens/semantic.dark.tokens.json"
import semanticLight from "../../tokens/semantic.light.tokens.json"

type ColorToken = { $type: string; $value: string }

function isColor(token: ColorToken): boolean {
  return token.$type === "color"
}

function Swatch({ name, cssVar, value }: { name: string; cssVar: string; value: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 0" }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border)",
          background: `var(${cssVar})`,
          flexShrink: 0,
        }}
      />
      <div>
        <div style={{ fontFamily: "monospace", fontSize: 13 }}>{name}</div>
        <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
          {cssVar} · {value}
        </div>
      </div>
    </div>
  )
}

function PrimitiveGroup({ title, group, tokens }: { title: string; group: string; tokens: Record<string, ColorToken> }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
      {Object.entries(tokens)
        .filter(([, token]) => isColor(token))
        .map(([key, token]) => (
          <Swatch key={key} name={key} cssVar={`--color-${group}-${key}`} value={token.$value} />
        ))}
    </section>
  )
}

function SemanticGroup({ title, tokens }: { title: string; tokens: Record<string, ColorToken> }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
      {Object.entries(tokens)
        .filter(([, token]) => isColor(token))
        .map(([key, token]) => (
          <Swatch key={key} name={key} cssVar={`--${key}`} value={token.$value} />
        ))}
    </section>
  )
}

function ColorsPage() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 480, color: "var(--foreground)" }}>
      <h2>Primitive palette</h2>
      <p style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        Raw values. Never reference these directly from a component — go through a semantic
        token below.
      </p>
      <PrimitiveGroup title="neutral" group="neutral" tokens={primitives.color.neutral} />
      <PrimitiveGroup title="red" group="red" tokens={primitives.color.red} />
      <PrimitiveGroup title="blue" group="blue" tokens={primitives.color.blue} />

      <h2>Semantic — light</h2>
      <p style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        What components actually use (e.g. <code>bg-primary</code>). Each aliases a primitive
        above; swap the alias in <code>tokens/semantic.light.tokens.json</code> to retheme.
      </p>
      <div className="light" style={{ background: "var(--background)", padding: 16, borderRadius: "var(--radius-lg)" }}>
        <SemanticGroup title="light tokens" tokens={semanticLight} />
      </div>

      <h2>Semantic — dark</h2>
      <div className="dark" style={{ background: "var(--background)", padding: 16, borderRadius: "var(--radius-lg)" }}>
        <SemanticGroup title="dark tokens" tokens={semanticDark} />
      </div>
    </div>
  )
}

const meta = {
  title: "Foundations/Colors",
  parameters: { layout: "padded" },
} satisfies Meta<typeof ColorsPage>

export default meta

type Story = StoryObj<typeof meta>

export const Colors: Story = {
  render: () => <ColorsPage />,
}

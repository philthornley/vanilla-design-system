import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { CSSProperties } from "react"

import primitives from "../../tokens/primitive.tokens.json"

function TypographyPage() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 560, color: "var(--foreground)" }}>
      <h2>Font size</h2>
      {Object.entries(primitives.typography.fontSize).map(([key, token]) => (
        <div key={key} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "8px 0" }}>
          <div style={{ width: 48, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {key}
          </div>
          <div style={{ fontSize: `var(--typography-font-size-${key})` }}>Design tokens</div>
          <div style={{ marginLeft: "auto", fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {token.$value}
          </div>
        </div>
      ))}

      <h2>Font weight</h2>
      {Object.entries(primitives.typography.fontWeight).map(([key, token]) => (
        <div key={key} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "8px 0" }}>
          <div style={{ width: 80, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {key}
          </div>
          <div
            style={{
              fontWeight: `var(--typography-font-weight-${key})` as CSSProperties["fontWeight"],
              fontSize: 18,
            }}
          >
            Design tokens
          </div>
          <div style={{ marginLeft: "auto", fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {token.$value}
          </div>
        </div>
      ))}

      <h2>Line height</h2>
      {Object.entries(primitives.typography.lineHeight).map(([key, token]) => (
        <div key={key} style={{ display: "flex", gap: 16, padding: "8px 0" }}>
          <div style={{ width: 80, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {key}
          </div>
          <p
            style={{
              lineHeight: `var(--typography-line-height-${key})`,
              maxWidth: 320,
              margin: 0,
              border: "1px dashed var(--border)",
              padding: 8,
            }}
          >
            Design tokens let a whole system retheme by swapping one file instead of hunting
            down every hard-coded value.
          </p>
          <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {token.$value}
          </div>
        </div>
      ))}
    </div>
  )
}

const meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
} satisfies Meta<typeof TypographyPage>

export default meta

type Story = StoryObj<typeof meta>

export const Typography: Story = {
  render: () => <TypographyPage />,
}

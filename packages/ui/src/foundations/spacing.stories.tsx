import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import primitives from "../../tokens/primitive.tokens.json"

function SpacingPage() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 480, color: "var(--foreground)" }}>
      <h2>Spacing scale</h2>
      <p style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        Documents Tailwind&apos;s own spacing scale as tokens, for reference and future
        overrides — Tailwind utilities (<code>p-4</code>, <code>gap-2</code>, …) already use
        these values.
      </p>
      {Object.entries(primitives.spacing).map(([key, token]) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 16, padding: "6px 0" }}>
          <div style={{ width: 24, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {key}
          </div>
          <div
            style={{
              width: `var(--spacing-${key})`,
              height: 16,
              background: "var(--primary)",
              borderRadius: 2,
              minWidth: 1,
            }}
          />
          <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {token.$value}
          </div>
        </div>
      ))}
    </div>
  )
}

const meta = {
  title: "Foundations/Spacing",
  parameters: { layout: "padded" },
} satisfies Meta<typeof SpacingPage>

export default meta

type Story = StoryObj<typeof meta>

export const Spacing: Story = {
  render: () => <SpacingPage />,
}

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const steps = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"]

function RadiiPage() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 480, color: "var(--foreground)" }}>
      <h2>Radius</h2>
      <p style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        Everything below derives from the single <code>radius.base</code> primitive (
        <code>tokens/primitive.tokens.json</code>) via <code>calc()</code> in the Tailwind
        theme — change that one value and every radius step scales with it.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 0" }}>
        <div style={{ width: 48, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
          base
        </div>
        <div
          style={{
            width: 56,
            height: 56,
            background: "var(--primary)",
            borderRadius: "var(--radii-base)",
          }}
        />
        <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
          var(--radii-base)
        </div>
      </div>
      {steps.map((key) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 0" }}>
          <div style={{ width: 48, fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            {key}
          </div>
          <div
            style={{
              width: 56,
              height: 56,
              background: "var(--primary)",
              borderRadius: `var(--radius-${key})`,
            }}
          />
          <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>
            var(--radius-{key})
          </div>
        </div>
      ))}
    </div>
  )
}

const meta = {
  title: "Foundations/Radii",
  parameters: { layout: "padded" },
} satisfies Meta<typeof RadiiPage>

export default meta

type Story = StoryObj<typeof meta>

export const Radii: Story = {
  render: () => <RadiiPage />,
}

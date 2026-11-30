import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { RadioGroup, RadioGroupItem } from "./radio-group.js"

function Demo() {
  return (
    <RadioGroup defaultValue="small" aria-label="Size" className="w-40">
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="small" /> Small
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="medium" /> Medium
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="large" /> Large
      </label>
    </RadioGroup>
  )
}

const meta = {
  title: "Components/Radio Group",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Demo />,
}

export const Interaction: Story = {
  render: () => <Demo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const small = canvas.getByRole("radio", { name: "Small" })
    const medium = canvas.getByRole("radio", { name: "Medium" })

    await expect(small).toHaveAttribute("aria-checked", "true")
    await expect(medium).toHaveAttribute("aria-checked", "false")

    await userEvent.click(medium)

    await expect(medium).toHaveAttribute("aria-checked", "true")
    await expect(small).toHaveAttribute("aria-checked", "false")
  },
}

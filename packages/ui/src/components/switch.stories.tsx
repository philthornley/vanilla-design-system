import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { Switch } from "./switch.js"

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Small: Story = {
  args: { size: "sm" },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const Interaction: Story = {
  args: { "aria-label": "Airplane mode" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const switchControl = canvas.getByRole("switch", { name: "Airplane mode" })

    await expect(switchControl).toHaveAttribute("aria-checked", "false")
    await userEvent.click(switchControl)
    await expect(switchControl).toHaveAttribute("aria-checked", "true")
  },
}

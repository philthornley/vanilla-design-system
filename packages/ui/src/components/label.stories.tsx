import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { Input } from "./input.js"
import { Label } from "./label.js"

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Email",
  },
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithControl: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="story-email">Email</Label>
      <Input id="story-email" type="email" placeholder="you@example.com" />
    </div>
  ),
}

export const Interaction: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="story-email-interaction">Email</Label>
      <Input id="story-email-interaction" type="email" placeholder="you@example.com" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const label = canvas.getByText("Email")

    await userEvent.click(label)
    const input = canvas.getByLabelText("Email")
    await expect(input).toHaveFocus()
  },
}

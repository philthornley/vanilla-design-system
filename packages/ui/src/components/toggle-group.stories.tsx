import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { ToggleGroup, ToggleGroupItem } from "./toggle-group.js"

function ToggleGroupDemo({
  multiple,
  variant,
  size,
}: {
  multiple?: boolean
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
}) {
  return (
    <ToggleGroup
      aria-label="Text alignment"
      multiple={multiple}
      variant={variant}
      size={size}
    >
      <ToggleGroupItem value="left" aria-label="Align left">
        Left
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        Center
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        Right
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

const meta = {
  title: "Components/Toggle Group",
  component: ToggleGroupDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg"],
    },
    multiple: { control: "boolean" },
  },
  args: {
    variant: "default",
    size: "default",
    multiple: false,
  },
} satisfies Meta<typeof ToggleGroupDemo>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: "outline" },
}

export const Multiple: Story = {
  args: { multiple: true },
}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = canvas.getByRole("button", { name: "Align left" })
    const center = canvas.getByRole("button", { name: "Align center" })

    await expect(left).toHaveAttribute("aria-pressed", "false")

    await userEvent.click(left)
    await expect(left).toHaveAttribute("aria-pressed", "true")

    // single-select: pressing a second item releases the first
    await userEvent.click(center)
    await expect(center).toHaveAttribute("aria-pressed", "true")
    await expect(left).toHaveAttribute("aria-pressed", "false")
  },
}

export const MultipleInteraction: Story = {
  args: { multiple: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = canvas.getByRole("button", { name: "Align left" })
    const center = canvas.getByRole("button", { name: "Align center" })

    await userEvent.click(left)
    await userEvent.click(center)

    // multi-select: both items stay pressed at once
    await expect(left).toHaveAttribute("aria-pressed", "true")
    await expect(center).toHaveAttribute("aria-pressed", "true")
  },
}

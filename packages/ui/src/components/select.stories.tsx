import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select.js"

function Demo() {
  return (
    <Select>
      <SelectTrigger aria-label="Fruit" className="w-40">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
      </SelectContent>
    </Select>
  )
}

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Demo />,
}

export const Interaction: Story = {
  render: () => <Demo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // Base UI portals the popup content to document.body, outside canvasElement.
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toHaveTextContent("Select a fruit")

    await userEvent.click(trigger)

    const option = await body.findByRole("option", { name: "Banana" })
    await userEvent.click(option)

    await expect(within(trigger).getByText("banana")).toBeVisible()
  },
}

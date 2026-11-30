import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"

import { Button } from "./button.js"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip.js"

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Tooltip>

export default meta

type Story = StoryObj<typeof meta>

function TooltipExample() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export const Default: Story = {
  render: () => <TooltipExample />,
}

export const Interaction: Story = {
  render: () => <TooltipExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole("button", { name: "Hover me" })
    await userEvent.hover(trigger)

    await waitFor(
      () => expect(body.getByText("Add to library")).toBeInTheDocument(),
      { timeout: 2000 }
    )

    await userEvent.unhover(trigger)

    await waitFor(
      () => expect(body.queryByText("Add to library")).toBeNull(),
      { timeout: 2000 }
    )
  },
}

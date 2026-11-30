import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { toast } from "sonner"
import { expect, userEvent, waitFor, within } from "storybook/test"

import { Button } from "./button.js"
import { Toaster } from "./sonner.js"

function SonnerExample() {
  return (
    <>
      <Button onClick={() => toast("Event has been created.")}>Show toast</Button>
      <Toaster />
    </>
  )
}

const meta = {
  title: "Components/Sonner",
  component: SonnerExample,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof SonnerExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))

    await waitFor(() => expect(body.getByText("Event has been created.")).toBeVisible(), {
      timeout: 2000,
    })
  },
}

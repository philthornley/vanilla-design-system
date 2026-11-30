import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CircleAlertIcon } from "lucide-react"
import { expect, within } from "storybook/test"

import { Alert, AlertDescription, AlertTitle } from "./alert.js"

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive"],
    },
  },
  args: {
    variant: "default",
  },
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Alert {...args} className="w-80">
      <CircleAlertIcon />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  args: { variant: "destructive" },
  render: (args) => (
    <Alert {...args} className="w-80">
      <CircleAlertIcon />
      <AlertTitle>Something went wrong</AlertTitle>
      <AlertDescription>Your session has expired. Please sign in again.</AlertDescription>
    </Alert>
  ),
}

export const Interaction: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const alert = canvas.getByRole("alert")
    await expect(alert).toBeVisible()
    await expect(canvas.getByText("Heads up!")).toBeVisible()
    await expect(
      canvas.getByText("You can add components to your app using the CLI.")
    ).toBeVisible()
  },
}

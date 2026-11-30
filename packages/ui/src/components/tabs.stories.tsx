import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js"

function TabsExample() {
  return (
    <Tabs defaultValue="account" className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Update your account details here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Manage your team members here.</TabsContent>
    </Tabs>
  )
}

const meta = {
  title: "Components/Tabs",
  component: TabsExample,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof TabsExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const accountTab = canvas.getByRole("tab", { name: "Password" })
    await expect(canvas.getByText("Update your account details here.")).toBeVisible()

    await userEvent.click(accountTab)

    await waitFor(() => expect(accountTab).toHaveAttribute("aria-selected", "true"))
    await expect(canvas.getByText("Change your password here.")).toBeVisible()
  },
}

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"

import { Button } from "./button.js"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet.js"

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Sheet>

export default meta

type Story = StoryObj<typeof meta>

function SheetExample() {
  return (
    <Sheet>
      <SheetTrigger render={<Button>Open sheet</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re
            done.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Cancel</Button>} />
          <Button>Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export const Default: Story = {
  render: () => <SheetExample />,
}

export const Interaction: Story = {
  render: () => <SheetExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole("button", { name: "Open sheet" })
    await userEvent.click(trigger)

    const dialog = await waitFor(() => body.getByRole("dialog"))
    await expect(
      within(dialog).getByText("Edit profile")
    ).toBeInTheDocument()

    const closeButton = within(dialog).getByRole("button", {
      name: "Cancel",
    })
    await userEvent.click(closeButton)

    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull())
  },
}

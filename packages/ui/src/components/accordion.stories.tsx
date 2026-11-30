import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion.js"

function AccordionExample() {
  return (
    <Accordion className="w-80">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes, it adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes, it comes with default styles that match the theme.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>Yes, it's animated by default.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

const meta = {
  title: "Components/Accordion",
  component: AccordionExample,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof AccordionExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const trigger = canvas.getByRole("button", { name: "Is it styled?" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")

    await userEvent.click(trigger)

    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"))
    await expect(
      canvas.getByText("Yes, it comes with default styles that match the theme.")
    ).toBeVisible()
  },
}

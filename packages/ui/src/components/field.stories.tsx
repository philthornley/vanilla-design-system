import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { Input } from "./input.js"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./field.js"

function BasicField() {
  return (
    <FieldGroup className="w-72">
      <Field>
        <FieldLabel htmlFor="field-story-email">Email</FieldLabel>
        <Input id="field-story-email" type="email" placeholder="you@example.com" />
        <FieldDescription>We'll never share your email.</FieldDescription>
      </Field>
    </FieldGroup>
  )
}

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <BasicField />,
}

export const Invalid: Story = {
  render: () => (
    <FieldGroup className="w-72">
      <Field data-invalid="true">
        <FieldLabel htmlFor="field-story-invalid">Email</FieldLabel>
        <Input id="field-story-invalid" type="email" aria-invalid defaultValue="not-an-email" />
        <FieldError errors={[{ message: "Enter a valid email address." }]} />
      </Field>
    </FieldGroup>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <FieldGroup className="w-96">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="field-story-horizontal">Email</FieldLabel>
          <FieldDescription>We'll never share your email.</FieldDescription>
        </FieldContent>
        <Input id="field-story-horizontal" type="email" className="w-48" />
      </Field>
    </FieldGroup>
  ),
}

export const Interaction: Story = {
  render: () => <BasicField />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText("Email")

    await expect(canvas.getByText("We'll never share your email.")).toBeVisible()
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
  },
}

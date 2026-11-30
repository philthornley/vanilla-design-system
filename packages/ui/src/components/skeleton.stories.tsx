import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, within } from "storybook/test"

import { Skeleton } from "./skeleton.js"

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Skeleton className="h-4 w-48" />,
}

export const Avatar: Story = {
  render: () => <Skeleton className="size-10 rounded-full" />,
}

export const CardPlaceholder: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  ),
}

export const Interaction: Story = {
  render: () => <Skeleton data-testid="skeleton" className="h-4 w-48" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const skeleton = canvas.getByTestId("skeleton")

    await expect(skeleton).toBeVisible()
    await expect(skeleton).toHaveAttribute("data-slot", "skeleton")
    await expect(skeleton.className).toContain("animate-pulse")
  },
}

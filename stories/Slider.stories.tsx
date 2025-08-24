import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Slider",
  component: Slider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    disabled: { control: "boolean" },
  },
  args: { onValueChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-80 space-y-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    step: 1,
  },
}

export const Temperature: Story = {
  args: {
    defaultValue: [0.7],
    min: 0,
    max: 2,
    step: 0.1,
  },
  decorators: [
    (Story, { args }) => (
      <div className="w-80 space-y-3">
        <div className="flex items-center justify-between">
          <Label>Temperature</Label>
          <span className="text-sm text-muted-foreground">{args.defaultValue?.[0]}</span>
        </div>
        <Story />
        <p className="text-xs text-muted-foreground">
          Controls randomness. Lower values make output more focused and deterministic.
        </p>
      </div>
    ),
  ],
}

export const MaxTokens: Story = {
  args: {
    defaultValue: [1000],
    min: 1,
    max: 4096,
    step: 1,
  },
  decorators: [
    (Story, { args }) => (
      <div className="w-80 space-y-3">
        <div className="flex items-center justify-between">
          <Label>Max Tokens</Label>
          <span className="text-sm text-muted-foreground">{args.defaultValue?.[0]}</span>
        </div>
        <Story />
        <p className="text-xs text-muted-foreground">Maximum number of tokens to generate in the response.</p>
      </div>
    ),
  ],
}

export const TopP: Story = {
  args: {
    defaultValue: [1.0],
    min: 0,
    max: 1,
    step: 0.01,
  },
  decorators: [
    (Story, { args }) => (
      <div className="w-80 space-y-3">
        <div className="flex items-center justify-between">
          <Label>Top P</Label>
          <span className="text-sm text-muted-foreground">{args.defaultValue?.[0]}</span>
        </div>
        <Story />
        <p className="text-xs text-muted-foreground">
          Controls diversity via nucleus sampling. Lower values focus on more likely tokens.
        </p>
      </div>
    ),
  ],
}

export const Disabled: Story = {
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    step: 1,
    disabled: true,
  },
}

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
    min: 0,
    max: 100,
    step: 1,
  },
}

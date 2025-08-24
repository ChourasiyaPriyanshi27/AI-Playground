import type { Meta, StoryObj } from "@storybook/react"
import { Button } from "@/components/ui/button"

const LoadingBubble = () => {
  return (
    <div className="flex gap-3 p-4 rounded-lg bg-secondary/10 mr-8">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium">GPT-4</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">Generating response...</div>
      </div>
    </div>
  )
}

const meta = {
  title: "Components/LoadingStates",
  component: LoadingBubble,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LoadingBubble>

export default meta
type Story = StoryObj<typeof meta>

export const ChatLoading: Story = {}

export const ButtonLoading: Story = {
  render: () => (
    <Button disabled>
      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
      Generating...
    </Button>
  ),
}

export const SliderLoading: Story = {
  render: () => (
    <div className="w-80 space-y-3">
      <div className="flex items-center justify-between">
        <div className="h-4 bg-muted rounded animate-pulse w-20"></div>
        <div className="h-4 bg-muted rounded animate-pulse w-8"></div>
      </div>
      <div className="h-2 bg-muted rounded animate-pulse"></div>
      <div className="h-3 bg-muted rounded animate-pulse w-3/4"></div>
    </div>
  ),
}

"use client"

import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ChatBubbleProps {
  role: "user" | "assistant"
  content: string
  modelName?: string
  timestamp: string
  onCopy?: () => void
}

const ChatBubble = ({ role, content, modelName, timestamp, onCopy }: ChatBubbleProps) => {
  return (
    <div className={cn("flex gap-3 p-4 rounded-lg", role === "user" ? "bg-primary/10 ml-8" : "bg-secondary/10 mr-8")}>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">{role === "user" ? "You" : modelName || "Assistant"}</span>
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground">{timestamp}</span>
            <Button variant="ghost" size="sm" onClick={onCopy}>
              <Copy className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <div className="text-sm whitespace-pre-wrap font-mono">{content}</div>
      </div>
    </div>
  )
}

const meta = {
  title: "Components/ChatBubble",
  component: ChatBubble,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    role: {
      control: "select",
      options: ["user", "assistant"],
    },
  },
  args: { onCopy: fn() },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChatBubble>

export default meta
type Story = StoryObj<typeof meta>

export const UserMessage: Story = {
  args: {
    role: "user",
    content: "Write a function to calculate the factorial of a number in Python.",
    timestamp: "2:34 PM",
  },
}

export const AssistantMessage: Story = {
  args: {
    role: "assistant",
    modelName: "GPT-4",
    content: `Here's a Python function to calculate the factorial of a number:

def factorial(n):
    if n < 0:
        raise ValueError("Factorial is not defined for negative numbers")
    elif n == 0 or n == 1:
        return 1
    else:
        return n * factorial(n - 1)

# Example usage:
print(factorial(5))  # Output: 120`,
    timestamp: "2:34 PM",
  },
}

export const LongMessage: Story = {
  args: {
    role: "assistant",
    modelName: "Claude 3",
    content: `This is a longer response that demonstrates how the chat bubble handles multiple lines of text and maintains proper formatting.

The response can include:
1. Multiple paragraphs
2. Code blocks
3. Lists and structured content
4. Technical explanations

The bubble will expand to accommodate the content while maintaining proper spacing and readability. The font-mono class ensures code snippets are displayed with a monospace font for better readability.`,
    timestamp: "2:35 PM",
  },
}

export const CodeResponse: Story = {
  args: {
    role: "assistant",
    modelName: "GPT-3.5 Turbo",
    content: `// React component example
import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default Counter;`,
    timestamp: "2:36 PM",
  },
}

export const ShortUserQuery: Story = {
  args: {
    role: "user",
    content: "What is React?",
    timestamp: "2:37 PM",
  },
}

export const ErrorMessage: Story = {
  args: {
    role: "assistant",
    modelName: "GPT-4",
    content:
      "I apologize, but I encountered an error while processing your request. Please try again or rephrase your question.",
    timestamp: "2:38 PM",
  },
}

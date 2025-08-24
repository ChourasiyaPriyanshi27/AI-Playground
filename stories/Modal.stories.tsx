import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "Components/Modal",
  component: Dialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: { onOpenChange: fn() },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const SaveTemplate: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Save Template</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Save Template</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Template Name</Label>
            <Input id="name" placeholder="Enter template name..." />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Input id="category" placeholder="Enter category..." />
          </div>
          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" placeholder="Template content..." className="min-h-24" />
          </div>
          <Button className="w-full">Save Template</Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
}

export const ConfirmDelete: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete Template</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Template</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete this template? This action cannot be undone.
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="outline">Cancel</Button>
            <Button variant="destructive">Delete</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  ),
}

export const Settings: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Settings</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>AI Playground Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="apiKey">API Key</Label>
            <Input id="apiKey" type="password" placeholder="Enter your API key..." />
          </div>
          <div>
            <Label htmlFor="defaultModel">Default Model</Label>
            <Input id="defaultModel" placeholder="gpt-4" />
          </div>
          <div>
            <Label htmlFor="maxHistory">Max Chat History</Label>
            <Input id="maxHistory" type="number" placeholder="50" />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline">Cancel</Button>
            <Button>Save Settings</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  ),
}

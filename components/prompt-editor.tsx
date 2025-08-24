"use client"

import { useState } from "react"
import { Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSession } from "@/contexts/session-context"

export function PromptEditor() {
  const { prompt, setPrompt, templates } = useSession()
  const [selectedTemplate, setSelectedTemplate] = useState<string>("")
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [templateName, setTemplateName] = useState("")
  const [templateCategory, setTemplateCategory] = useState("")

  const loadTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    if (template) {
      setPrompt(template.content)
      setSelectedTemplate(templateId)
    }
  }

  const saveTemplate = () => {
    console.log("Saving template:", { templateName, templateCategory, content: prompt })
    setSaveDialogOpen(false)
    setTemplateName("")
    setTemplateCategory("")
  }

  const clearPrompt = () => {
    setPrompt("")
    setSelectedTemplate("")
  }

  return (
    <Card className="flex-1 hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Prompt Editor</CardTitle>
          <div className="flex items-center gap-2">
            <Select value={selectedTemplate} onValueChange={loadTemplate}>
              <SelectTrigger
                className="w-48 hover:bg-accent/50 focus:ring-2 focus:ring-ring transition-all duration-200"
                aria-label="Load prompt template"
              >
                <SelectValue placeholder="Load template..." />
              </SelectTrigger>
              <SelectContent>
                {templates.map((template) => (
                  <SelectItem
                    key={template.id}
                    value={template.id}
                    className="hover:bg-accent/50 focus:bg-accent/50 transition-colors duration-150"
                  >
                    <div className="flex flex-col">
                      <span>{template.name}</span>
                      <span className="text-xs text-muted-foreground">{template.category}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  aria-label="Save current prompt as template"
                  className="hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 bg-transparent"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent aria-describedby="save-template-description">
                <DialogHeader>
                  <DialogTitle>Save Template</DialogTitle>
                </DialogHeader>
                <p id="save-template-description" className="sr-only">
                  Save your current prompt as a reusable template
                </p>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="template-name">Template Name</Label>
                    <Input
                      id="template-name"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                      placeholder="Enter template name..."
                      className="focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="template-category">Category</Label>
                    <Input
                      id="template-category"
                      value={templateCategory}
                      onChange={(e) => setTemplateCategory(e.target.value)}
                      placeholder="Enter category..."
                      className="focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                    />
                  </div>
                  <Button
                    onClick={saveTemplate}
                    className="w-full hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                  >
                    Save Template
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              size="sm"
              onClick={clearPrompt}
              aria-label="Clear prompt editor"
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 bg-transparent"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className="min-h-32 resize-none font-mono focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
          aria-label="AI prompt input"
          aria-describedby="prompt-help"
        />
        <p id="prompt-help" className="sr-only">
          Enter your prompt for the AI model. Use the template selector above to load pre-made prompts.
        </p>
      </CardContent>
    </Card>
  )
}

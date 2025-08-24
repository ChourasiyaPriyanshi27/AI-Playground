"use client"

import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useSession } from "@/contexts/session-context"
import { cn } from "@/lib/utils"

export function ModelSelector() {
  const { selectedModel, setSelectedModel } = useSession()
  const [open, setOpen] = useState(false)

  const models = [
    { id: "gpt-4", name: "GPT-4", provider: "OpenAI", maxTokens: 8192 },
    { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI", maxTokens: 4096 },
    { id: "claude-3", name: "Claude 3", provider: "Anthropic", maxTokens: 8192 },
    { id: "llama-2", name: "Llama 2", provider: "Meta", maxTokens: 4096 },
  ]

  return (
    <div className="space-y-2">
      <label htmlFor="model-selector" className="text-sm font-medium text-foreground">
        Model
      </label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="model-selector"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-label={
              selectedModel ? `Selected model: ${selectedModel.name} by ${selectedModel.provider}` : "Select AI model"
            }
            className="w-full justify-between bg-transparent hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-200"
          >
            {selectedModel ? (
              <div className="flex items-center gap-2">
                <span className="font-medium">{selectedModel.name}</span>
                <span className="text-xs text-muted-foreground">{selectedModel.provider}</span>
              </div>
            ) : (
              "Select model..."
            )}
            <ChevronDown
              className={cn("ml-2 h-4 w-4 shrink-0 opacity-50 transition-transform duration-200", open && "rotate-180")}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start">
          <Command role="listbox" aria-label="Available AI models">
            <CommandInput placeholder="Search models..." aria-label="Search AI models" />
            <CommandList>
              <CommandEmpty>No model found.</CommandEmpty>
              <CommandGroup>
                {models.map((model) => (
                  <CommandItem
                    key={model.id}
                    value={model.id}
                    role="option"
                    aria-selected={selectedModel?.id === model.id}
                    onSelect={() => {
                      setSelectedModel(model)
                      setOpen(false)
                    }}
                    className="hover:bg-accent/50 focus:bg-accent/50 transition-colors duration-150"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4 transition-opacity duration-150",
                        selectedModel?.id === model.id ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{model.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {model.provider} • Max tokens: {model.maxTokens.toLocaleString()}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}

"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AIModel {
  id: string
  name: string
  provider: string
  maxTokens: number
}

interface AIParameters {
  temperature: number
  maxTokens: number
  topP: number
}

interface Template {
  id: string
  name: string
  content: string
  category: string
}

interface SessionContextType {
  selectedModel: AIModel | null
  setSelectedModel: (model: AIModel) => void
  parameters: AIParameters
  setParameters: (params: AIParameters) => void
  templates: Template[]
  setTemplates: (templates: Template[]) => void
  prompt: string
  setPrompt: (prompt: string) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

const SessionContext = createContext<SessionContextType | undefined>(undefined)

const defaultParameters: AIParameters = {
  temperature: 0.7,
  maxTokens: 1000,
  topP: 1.0,
}

const mockModels: AIModel[] = [
  { id: "gpt-4", name: "GPT-4", provider: "OpenAI", maxTokens: 8192 },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI", maxTokens: 4096 },
  { id: "claude-3", name: "Claude 3", provider: "Anthropic", maxTokens: 8192 },
  { id: "llama-2", name: "Llama 2", provider: "Meta", maxTokens: 4096 },
]

const mockTemplates: Template[] = [
  {
    id: "1",
    name: "Code Review",
    content:
      "Please review the following code and provide feedback on:\n1. Code quality\n2. Performance\n3. Security\n4. Best practices\n\nCode:\n```\n[INSERT CODE HERE]\n```",
    category: "Development",
  },
  {
    id: "2",
    name: "Creative Writing",
    content:
      "Write a creative story about [TOPIC] that includes:\n- Compelling characters\n- An engaging plot\n- Vivid descriptions\n- A satisfying conclusion\n\nStyle: [SPECIFY STYLE]",
    category: "Creative",
  },
  {
    id: "3",
    name: "Data Analysis",
    content:
      "Analyze the following data and provide insights:\n\n[INSERT DATA]\n\nPlease include:\n1. Key patterns and trends\n2. Statistical summary\n3. Actionable recommendations\n4. Potential limitations",
    category: "Analysis",
  },
]

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(mockModels[0])
  const [parameters, setParameters] = useState<AIParameters>(defaultParameters)
  const [templates, setTemplates] = useState<Template[]>(mockTemplates)
  const [prompt, setPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedModel = localStorage.getItem("ai-playground-model")
    const savedParams = localStorage.getItem("ai-playground-params")
    const savedPrompt = localStorage.getItem("ai-playground-prompt")

    if (savedModel) {
      const model = JSON.parse(savedModel)
      setSelectedModel(model)
    }
    if (savedParams) {
      setParameters(JSON.parse(savedParams))
    }
    if (savedPrompt) {
      setPrompt(savedPrompt)
    }
  }, [])

  // Save to localStorage when values change
  useEffect(() => {
    if (selectedModel) {
      localStorage.setItem("ai-playground-model", JSON.stringify(selectedModel))
    }
  }, [selectedModel])

  useEffect(() => {
    localStorage.setItem("ai-playground-params", JSON.stringify(parameters))
  }, [parameters])

  useEffect(() => {
    localStorage.setItem("ai-playground-prompt", prompt)
  }, [prompt])

  return (
    <SessionContext.Provider
      value={{
        selectedModel,
        setSelectedModel,
        parameters,
        setParameters,
        templates,
        setTemplates,
        prompt,
        setPrompt,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider")
  }
  return context
}

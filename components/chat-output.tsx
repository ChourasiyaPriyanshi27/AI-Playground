"use client"

import { useState } from "react"
import { Copy, Download, Play, Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useSession } from "@/contexts/session-context"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function ChatOutput() {
  const { prompt, selectedModel, parameters, isLoading, setIsLoading } = useSession()
  const [messages, setMessages] = useState<Message[]>([])
  const [copySuccess, setCopySuccess] = useState<string | null>(null)

  const generateResponse = async () => {
    if (!prompt.trim() || !selectedModel) return

    setIsLoading(true)

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `This is a mock response from ${selectedModel.name}.\n\nParameters used:\n- Temperature: ${parameters.temperature}\n- Max Tokens: ${parameters.maxTokens}\n- Top P: ${parameters.topP}\n\nYour prompt: "${prompt}"\n\nIn a real implementation, this would be the actual AI response.`,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 2000)
  }

  const stopGeneration = () => {
    setIsLoading(false)
  }

  const copyToClipboard = async (content: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopySuccess(messageId)
      setTimeout(() => setCopySuccess(null), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const downloadAsJSON = () => {
    const data = {
      model: selectedModel,
      parameters,
      messages,
      timestamp: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ai-playground-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <Card className="flex-1 hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Output</CardTitle>
          <div className="flex items-center gap-2">
            {isLoading ? (
              <Button
                variant="destructive"
                size="sm"
                onClick={stopGeneration}
                aria-label="Stop AI generation"
                className="hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
              >
                <Square className="h-4 w-4" aria-hidden="true" />
                Stop
              </Button>
            ) : (
              <Button
                onClick={generateResponse}
                disabled={!prompt.trim() || !selectedModel}
                size="sm"
                aria-label="Generate AI response"
                className="hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Generate
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={downloadAsJSON}
              aria-label="Download conversation as JSON"
              className="hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 bg-transparent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearChat}
              aria-label="Clear conversation history"
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 bg-transparent"
            >
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96" aria-label="Conversation history">
          <div className="space-y-4" role="log" aria-live="polite" aria-label="AI conversation messages">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                No messages yet. Enter a prompt and click Generate to start.
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3 p-4 rounded-lg transition-all duration-200 hover:shadow-sm",
                    message.role === "user" ? "bg-primary/10 ml-8" : "bg-secondary/10 mr-8",
                  )}
                  role="article"
                  aria-label={`${message.role === "user" ? "Your" : "AI"} message from ${message.timestamp.toLocaleTimeString()}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        {message.role === "user" ? "You" : selectedModel?.name}
                      </span>
                      <div className="flex items-center gap-1">
                        <span
                          className="text-xs text-muted-foreground"
                          aria-label={`Sent at ${message.timestamp.toLocaleTimeString()}`}
                        >
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(message.content, message.id)}
                          aria-label={`Copy ${message.role === "user" ? "your" : "AI"} message to clipboard`}
                          className="hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                        >
                          <Copy
                            className={cn(
                              "h-3 w-3 transition-colors duration-200",
                              copySuccess === message.id && "text-green-600",
                            )}
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </div>
                    <div className="text-sm whitespace-pre-wrap font-mono">{message.content}</div>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div
                className="flex gap-3 p-4 rounded-lg bg-secondary/10 mr-8 animate-pulse"
                role="status"
                aria-label="AI is generating response"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium">{selectedModel?.name}</span>
                    <div className="flex space-x-1" aria-hidden="true">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">Generating response...</div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

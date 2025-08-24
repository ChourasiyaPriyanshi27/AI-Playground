"use client"

import { SessionProvider } from "@/contexts/session-context"
import { ModelSelector } from "@/components/model-selector"
import { ParametersPanel } from "@/components/parameters-panel"
import { PromptEditor } from "@/components/prompt-editor"
import { ChatOutput } from "@/components/chat-output"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AIPlayground() {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-background">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg transition-all"
        >
          Skip to main content
        </a>

        <header className="border-b border-border" role="banner">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">AI Playground</h1>
                <p className="text-sm text-muted-foreground">Test and experiment with AI models</p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main-content" className="container mx-auto px-4 py-6" role="main">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <nav className="lg:col-span-1 space-y-6" role="navigation" aria-label="AI model configuration">
              <section aria-labelledby="model-section">
                <h2 id="model-section" className="sr-only">
                  Model Selection
                </h2>
                <ModelSelector />
              </section>
              <section aria-labelledby="parameters-section">
                <h2 id="parameters-section" className="sr-only">
                  Model Parameters
                </h2>
                <ParametersPanel />
              </section>
            </nav>

            <div className="lg:col-span-3 space-y-6">
              <section aria-labelledby="prompt-section">
                <h2 id="prompt-section" className="sr-only">
                  Prompt Editor
                </h2>
                <PromptEditor />
              </section>
              <section aria-labelledby="output-section">
                <h2 id="output-section" className="sr-only">
                  AI Response Output
                </h2>
                <ChatOutput />
              </section>
            </div>
          </div>
        </main>
      </div>
    </SessionProvider>
  )
}

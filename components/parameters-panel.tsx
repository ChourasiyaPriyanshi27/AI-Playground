"use client"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSession } from "@/contexts/session-context"

export function ParametersPanel() {
  const { parameters, setParameters, selectedModel } = useSession()

  const updateParameter = (key: keyof typeof parameters, value: number) => {
    setParameters({
      ...parameters,
      [key]: value,
    })
  }

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <CardTitle className="text-lg">Parameters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="temperature" className="text-sm font-medium">
              Temperature
            </Label>
            <span className="text-sm text-muted-foreground font-mono" aria-live="polite">
              {parameters.temperature}
            </span>
          </div>
          <Slider
            id="temperature"
            min={0}
            max={2}
            step={0.1}
            value={[parameters.temperature]}
            onValueChange={(value) => updateParameter("temperature", value[0])}
            className="w-full"
            aria-label={`Temperature: ${parameters.temperature}. Controls randomness in AI responses.`}
            aria-describedby="temperature-help"
          />
          <p id="temperature-help" className="text-xs text-muted-foreground">
            Controls randomness. Lower values make output more focused and deterministic.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="maxTokens" className="text-sm font-medium">
              Max Tokens
            </Label>
            <span className="text-sm text-muted-foreground font-mono" aria-live="polite">
              {parameters.maxTokens}
            </span>
          </div>
          <Slider
            id="maxTokens"
            min={1}
            max={selectedModel?.maxTokens || 4096}
            step={1}
            value={[parameters.maxTokens]}
            onValueChange={(value) => updateParameter("maxTokens", value[0])}
            className="w-full"
            aria-label={`Max tokens: ${parameters.maxTokens}. Maximum response length.`}
            aria-describedby="maxTokens-help"
          />
          <p id="maxTokens-help" className="text-xs text-muted-foreground">
            Maximum number of tokens to generate in the response.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="topP" className="text-sm font-medium">
              Top P
            </Label>
            <span className="text-sm text-muted-foreground font-mono" aria-live="polite">
              {parameters.topP}
            </span>
          </div>
          <Slider
            id="topP"
            min={0}
            max={1}
            step={0.01}
            value={[parameters.topP]}
            onValueChange={(value) => updateParameter("topP", value[0])}
            className="w-full"
            aria-label={`Top P: ${parameters.topP}. Controls response diversity.`}
            aria-describedby="topP-help"
          />
          <p id="topP-help" className="text-xs text-muted-foreground">
            Controls diversity via nucleus sampling. Lower values focus on more likely tokens.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

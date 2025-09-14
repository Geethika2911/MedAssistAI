"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
  value?: string
  onChange?: (value: string) => void
  selectedSymptoms?: string[]
  onRemoveSymptom?: (symptom: string) => void
}

export function ChatInput({
  onSendMessage,
  disabled,
  value,
  onChange,
  selectedSymptoms = [],
  onRemoveSymptom,
}: ChatInputProps) {
  const [internalMessage, setInternalMessage] = useState("")

  const message = value !== undefined ? value : internalMessage
  const setMessage = onChange || setInternalMessage

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const symptomsText =
      selectedSymptoms.length > 0
        ? `Selected symptoms: ${selectedSymptoms.join(", ")}. ${message.trim()}`
        : message.trim()

    if ((message.trim() || selectedSymptoms.length > 0) && !disabled) {
      onSendMessage(symptomsText)
      setMessage("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex gap-3 items-end">
        <div className="flex-1 relative">
          {selectedSymptoms.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 pb-2 border border-border/50 rounded-t-md bg-muted/30">
              {selectedSymptoms.map((symptom) => (
                <div
                  key={symptom}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                >
                  <span>{symptom}</span>
                  {onRemoveSymptom && (
                    <button
                      type="button"
                      onClick={() => onRemoveSymptom(symptom)}
                      className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedSymptoms.length > 0
                ? "Add additional details or questions..."
                : "Ask me anything about medical conditions or symptoms..."
            }
            disabled={disabled}
            className={cn(
              "pr-12 py-3 text-sm leading-relaxed resize-none",
              "focus:ring-2 focus:ring-primary/20 border-border/50",
              "placeholder:text-muted-foreground/70",
              selectedSymptoms.length > 0 && "rounded-t-none border-t-0",
            )}
          />

          <Button
            type="submit"
            size="sm"
            disabled={disabled || (!message.trim() && selectedSymptoms.length === 0)}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
          >
            {disabled ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </form>

      <p className="text-xs text-muted-foreground mt-2 px-1">
        {selectedSymptoms.length > 0
          ? "Selected symptoms will be included in your message"
          : "Press Enter to send, Shift+Enter for new line"}
      </p>
    </div>
  )
}

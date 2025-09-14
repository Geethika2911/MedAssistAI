"use client"

import { useState, useRef, useEffect, useCallback, memo } from "react"
import { ChatMessage } from "@/components/ui/chat-message"
import { ChatInput } from "@/components/ui/chat-input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MultiStepLoader } from "@/components/ui/multi-step-loader"
import { Loader2, MessageCircle } from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface ChatInterfaceProps {
  hasUploadedFile?: boolean
  symptoms?: string[]
  inputValue?: string // Added prop for external input control
  onInputChange?: (value: string) => void // Added prop for input change callback
  selectedSymptoms?: string[]
  onRemoveSymptom?: (symptom: string) => void
  isAskDocumentTab?: boolean // Added prop to identify if this is the Ask Document tab
  tabValue?: string // Added tabValue prop to determine which API endpoint to use
}

export function ChatInterface({
  hasUploadedFile = false,
  symptoms = [],
  inputValue,
  onInputChange,
  selectedSymptoms = [],
  onRemoveSymptom,
  isAskDocumentTab = false, // Added isAskDocumentTab prop with default false
  tabValue = "askdoc", // Added tabValue prop with default value
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const loadingStates = [
    { text: "Analyzing your symptoms..." },
    { text: "Converting text to embeddings..." },
    { text: "Searching RAG medical database..." },
    { text: "Retrieving relevant documents..." },
    { text: "Generating final response using LLM..." },
  ]

  const scrollToBottom = useCallback(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleSendMessage = useCallback(async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const endpoint = tabValue === "llm" ? "/api/chat/llm" : "/api/chat/doc"

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: content }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      // Add AI response
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.answer || "I couldn't generate a response.",
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I couldn't process your request. Please try again.",
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }, [tabValue])

  return (
    <div className="h-full flex flex-col min-h-0">
      {isAskDocumentTab && (
        <MultiStepLoader loadingStates={loadingStates} loading={isLoading} duration={1500} loop={false} />
      )}

      <ScrollArea className="flex-1 min-h-0 mb-4" ref={scrollAreaRef}>
        <div className="pr-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-medium mb-2">Start Your Conversation</h4>
              <p className="text-muted-foreground text-pretty">
                Ask me anything about medical conditions, symptoms, or health-related questions
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message.content}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
            ))
          )}
          {isLoading && !isAskDocumentTab && (
            <div className="flex justify-start">
              <div className="bg-muted/80 text-muted-foreground rounded-xl px-4 py-3 flex items-center gap-2 max-w-xs">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span>Analyzing your question...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="flex-shrink-0 border-t border-border/50 pt-4">
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading}
          value={inputValue} // Pass external value to input
          onChange={onInputChange} // Pass change handler to input
          selectedSymptoms={selectedSymptoms}
          onRemoveSymptom={onRemoveSymptom}
        />
      </div>
    </div>
  )
}

export default memo(ChatInterface)

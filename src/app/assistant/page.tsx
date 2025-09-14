"use client"

import { useState } from "react"
import { ChatInterface } from "@/components/chat-interface"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { SymptomSelector } from "@/components/symptom-selector"
import { Button } from "@/components/ui/button"
import { MessageSquare, Bot, Stethoscope, Sparkles, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AssistantPage() {
  const router = useRouter()

  const [symptoms, setSymptoms] = useState<string[]>([])
  const [chatInputValue, setChatInputValue] = useState("")
  const [selectedSymptomBadges, setSelectedSymptomBadges] = useState<string[]>([])

  const handleRemoveSymptom = (symptom: string) => {
    setSelectedSymptomBadges((prev) => prev.filter((s) => s !== symptom))
  }

  const handleSymptomsChange = (symptoms: string[]) => {
    setSymptoms(symptoms)
    setSelectedSymptomBadges(symptoms)
  }

  const handleChatInputChange = (value: string) => {
    setChatInputValue(value)
  }

  return (
    <div className="h-screen flex flex-col gradient-bg">
      <div className="fixed top-4 left-4 z-50">
        <Button variant="outline" size="sm" onClick={() => router.push("/")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>

      <div className="flex-shrink-0 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Stethoscope className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-balance">Medical AI Assistant</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Get intelligent medical insights through document analysis and symptom-based consultations
          </p>
        </div>
      </div>

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 min-h-0">
        <Tabs defaultValue="askdoc" className="h-full flex flex-col">
          <div className="flex-shrink-0 mb-6">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="askdoc" className="tab-trigger-enhanced flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Ask Document
              </TabsTrigger>
              <TabsTrigger value="llm" className="tab-trigger-enhanced flex items-center gap-2">
                <Bot className="h-4 w-4" />
                AI Assistant
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="askdoc" className="flex-1 min-h-0">
            <div className="glass-card rounded-xl p-3 sm:p-4 lg:p-6 h-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 h-full">
                <div className="lg:col-span-1 flex flex-col min-h-0">
                  <div className="flex-shrink-0 flex items-center gap-2 mb-4">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold">Select Symptoms</h3>
                  </div>
                  <div className="flex-1 min-h-0">
                    <SymptomSelector
                      onConfirm={(selectedSymptoms: string[]) => {
                        setSymptoms(selectedSymptoms)
                      }}
                      selectedSymptoms={selectedSymptomBadges}
                      onSymptomsChange={handleSymptomsChange}
                    />
                  </div>
                </div>

                <div className="lg:col-span-2 flex flex-col min-h-0">
                  {symptoms.length >= 3 ? (
                    <ChatInterface
                      symptoms={symptoms}
                      inputValue={chatInputValue}
                      onInputChange={handleChatInputChange}
                      selectedSymptoms={selectedSymptomBadges}
                      onRemoveSymptom={handleRemoveSymptom}
                      isAskDocumentTab={true}
                      tabValue="askdoc"
                    />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                      <div className="p-4 rounded-full bg-muted/50">
                        <MessageSquare className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="text-lg font-medium mb-2">Ready to Help</h4>
                        <p className="text-muted-foreground text-pretty">
                          Select at least 3 symptoms to get personalized disease suggestions and medical insights
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="llm" className="flex-1 min-h-0">
            <div className="glass-card rounded-xl p-3 sm:p-4 lg:p-6 h-full flex flex-col">
              <div className="flex-shrink-0 flex items-center gap-2 mb-4 sm:mb-6">
                <Bot className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">AI Medical Assistant</h3>
              </div>
              <div className="flex-1 min-h-0">
                <ChatInterface tabValue="llm" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

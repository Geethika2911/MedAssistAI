"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Check, AlertCircle, Search, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { SYMPTOM_CATEGORIES } from "@/data/symptoms"

export function SymptomSelector({
  onConfirm,
  onSymptomSelect,
  selectedSymptoms = [],
  onSymptomsChange,
}: {
  onConfirm: (symptoms: string[]) => void
  onSymptomSelect?: (symptom: string) => void
  selectedSymptoms?: string[]
  onSymptomsChange?: (symptoms: string[]) => void
}) {
  const [selected, setSelected] = useState<string[]>(selectedSymptoms)
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    "General & Systemic": true,
    "Pain & Discomfort": true,
  })

  const toggleSymptom = (symptom: string) => {
    const newSelected = selected.includes(symptom) ? selected.filter((s) => s !== symptom) : [...selected, symptom]

    setSelected(newSelected)

    if (onSymptomsChange) {
      onSymptomsChange(newSelected)
    }
  }

  const removeSymptom = (symptom: string) => {
    const newSelected = selected.filter((s) => s !== symptom)
    setSelected(newSelected)

    if (onSymptomsChange) {
      onSymptomsChange(newSelected)
    }
  }

  const clearAll = () => {
    setSelected([])
    if (onSymptomsChange) {
      onSymptomsChange([])
    }
  }

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  const filteredCategories = Object.entries(SYMPTOM_CATEGORIES).reduce(
    (acc, [category, symptoms]) => {
      const filteredSymptoms = symptoms.filter((symptom) => symptom.toLowerCase().includes(searchTerm.toLowerCase()))
      if (filteredSymptoms.length > 0) {
        acc[category] = filteredSymptoms
      }
      return acc
    },
    {} as Record<string, string[]>,
  )

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex-shrink-0 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Select Your Symptoms</h3>
          {selected.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs">
              Clear all
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <AlertCircle className="h-4 w-4" />
          <span>Choose at least 3 symptoms for accurate analysis</span>
        </div>

        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min((selected.length / 3) * 100, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex-shrink-0 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search symptoms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {Object.entries(filteredCategories).map(([category, symptoms]) => (
          <div key={category} className="space-y-2">
            <Button
              variant="ghost"
              onClick={() => toggleCategory(category)}
              className="w-full justify-between p-2 h-auto font-medium text-sm"
            >
              <span>
                {category} ({symptoms.length})
              </span>
              {expandedCategories[category] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>

            {expandedCategories[category] && (
              <div className="grid grid-cols-2 gap-2 pl-2">
                {symptoms.map((symptom) => (
                  <Button
                    key={symptom}
                    variant={selected.includes(symptom) ? "default" : "outline"}
                    className={cn(
                      "justify-between h-auto py-2 px-3 text-left text-sm",
                      "symptom-card transition-all duration-200",
                      selected.includes(symptom) && "symptom-card-selected",
                    )}
                    onClick={() => toggleSymptom(symptom)}
                  >
                    <span className="font-medium text-xs leading-tight">{symptom}</span>
                    {selected.includes(symptom) && <Check className="h-3 w-3 ml-1 flex-shrink-0" />}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

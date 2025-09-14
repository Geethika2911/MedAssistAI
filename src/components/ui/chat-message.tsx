import type React from "react"
import { cn } from "@/lib/utils"
import { User, Bot } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { memo } from "react"

interface ChatMessageProps {
  message: string
  isUser: boolean
  timestamp: Date
}

function cleanHtmlTags(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, '\n')  // Convert <br> tags to newlines
    .replace(/<\/p>\s*<p>/gi, '\n\n')  // Convert paragraph breaks to double newlines
    .replace(/<p>/gi, '')  // Remove opening <p> tags
    .replace(/<\/p>/gi, '\n')  // Convert closing </p> tags to newlines
    .replace(/<strong>/gi, '**')  // Convert <strong> to markdown bold
    .replace(/<\/strong>/gi, '**')  // Convert </strong> to markdown bold
    .replace(/<b>/gi, '**')  // Convert <b> to markdown bold
    .replace(/<\/b>/gi, '**')  // Convert </b> to markdown bold
    .replace(/<em>/gi, '*')  // Convert <em> to markdown italic
    .replace(/<\/em>/gi, '*')  // Convert </em> to markdown italic
    .replace(/<i>/gi, '*')  // Convert <i> to markdown italic
    .replace(/<\/i>/gi, '*')  // Convert </i> to markdown italic
    .replace(/<ul>/gi, '')  // Remove <ul> tags
    .replace(/<\/ul>/gi, '')  // Remove </ul> tags
    .replace(/<li>/gi, '- ')  // Convert <li> to markdown list items
    .replace(/<\/li>/gi, '\n')  // Convert </li> to newlines
    .replace(/<h1>/gi, '# ')  // Convert <h1> to markdown
    .replace(/<\/h1>/gi, '\n')  // Convert </h1> to newlines
    .replace(/<h2>/gi, '## ')  // Convert <h2> to markdown
    .replace(/<\/h2>/gi, '\n')  // Convert </h2> to newlines
    .replace(/<h3>/gi, '### ')  // Convert <h3> to markdown
    .replace(/<\/h3>/gi, '\n')  // Convert </h3> to newlines
    .replace(/<h4>/gi, '#### ')  // Convert <h4> to markdown
    .replace(/<\/h4>/gi, '\n')  // Convert </h4> to newlines
    .replace(/\n\s*\n\s*\n/g, '\n\n')  // Remove excessive newlines
    .trim()
}

function formatMedicalResponse(message: string) {
  // First, handle the main introduction paragraph
  const parts = message.split(/\*\*([^*]+)\*\*/g)
  const formattedSections = []

  // Add introduction if it exists
  if (parts[0]?.trim()) {
    formattedSections.push(
      <div key="intro" className="mb-4">
        <p className="text-sm leading-relaxed">{parts[0].trim()}</p>
      </div>,
    )
  }

  // Process sections with bold headers
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i]
    const content = parts[i + 1]?.trim()

    if (title && content) {
      // Check if content has bullet points
      const hasBulletPoints = content.includes("* ")

      if (hasBulletPoints) {
        // Handle bullet point lists
        const bulletItems = content.split("* ").filter((item) => item.trim())

        formattedSections.push(
          <div key={i} className="mb-4 last:mb-0">
            <h4 className="font-semibold text-primary mb-2 text-sm">{title}</h4>
            <ul className="space-y-1 pl-3 border-l-2 border-primary/20">
              {bulletItems.map((item, idx) => (
                <li key={idx} className="text-sm leading-relaxed text-muted-foreground flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  <span>{item.trim()}</span>
                </li>
              ))}
            </ul>
          </div>,
        )
      } else {
        // Handle regular content with potential subsections
        const subsections = content.split(/\n\n([A-Z][^:\n]+):\n/g)

        if (subsections.length > 1) {
          // Has subsections
          formattedSections.push(
            <div key={i} className="mb-4 last:mb-0">
              <h4 className="font-semibold text-primary mb-3 text-sm">{title}</h4>
              <div className="pl-3 border-l-2 border-primary/20 space-y-3">
                {subsections[0]?.trim() && (
                  <p className="text-sm leading-relaxed text-muted-foreground">{subsections[0].trim()}</p>
                )}
                {subsections.slice(1).reduce((acc, part, idx) => {
                  if (idx % 2 === 0) {
                    // This is a subsection title
                    const subsectionContent = subsections[subsections.indexOf(part) + 1]
                    acc.push(
                      <div key={idx} className="space-y-1">
                        <h5 className="font-medium text-foreground text-xs">{part}:</h5>
                        <p className="text-sm leading-relaxed text-muted-foreground pl-2">
                          {subsectionContent?.trim()}
                        </p>
                      </div>,
                    )
                  }
                  return acc
                }, [] as React.ReactNode[])}
              </div>
            </div>,
          )
        } else {
          // Regular content without subsections
          formattedSections.push(
            <div key={i} className="mb-4 last:mb-0">
              <h4 className="font-semibold text-primary mb-2 text-sm">{title}</h4>
              <div className="pl-3 border-l-2 border-primary/20">
                <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
              </div>
            </div>,
          )
        }
      }
    }
  }

  return formattedSections.length > 0 ? (
    formattedSections
  ) : (
    <div className="space-y-3">
      {message.split("\n\n").map((paragraph, index) => (
        <p key={index} className="text-sm leading-relaxed">
          {paragraph.trim()}
        </p>
      ))}
    </div>
  )
}

export function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("flex gap-3 max-w-[85%]", isUser ? "flex-row-reverse" : "flex-row")}>
        <div
          className={cn(
            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
            isUser ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
          )}
        >
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>

        <div className="flex flex-col gap-1">
          <div
            className={cn(
              "rounded-xl px-4 py-3 shadow-sm",
              isUser ? "bg-primary text-primary-foreground" : "bg-card border border-border text-card-foreground",
            )}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap text-pretty text-sm leading-relaxed">{message}</p>
            ) : (
              <div className="prose prose-sm max-w-none prose-headings:text-primary prose-strong:text-primary prose-ul:space-y-1 prose-li:text-muted-foreground">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {cleanHtmlTags(message)}
                </ReactMarkdown>
              </div>
            )}
          </div>

          <p className={cn("text-xs text-muted-foreground px-2", isUser ? "text-right" : "text-left")}>
            {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default memo(ChatMessage)

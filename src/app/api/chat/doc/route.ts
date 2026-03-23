import { type NextRequest, NextResponse } from "next/server";
import { Pinecone } from "@pinecone-database/pinecone";
import { embeddings } from "@/lib/config/embeddings";
import { type ChatResponse, type ErrorResponse } from "@/lib/env";


const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

const indexName = process.env.PINECONE_INDEX || "rag-1";

// Text cleaner for PDF extraction artifacts
const cleanText = (text: string): string => {
  return text
    .replace(/[^\x00-\x7F]/g, "") // Remove non-ASCII chars
    .replace(/\n+/g, "\n") // Collapse multiple newlines
    .replace(/(•|#|§|ï)/g, "") // Remove special chars
    .replace(/\s+/g, " ") // Normalize whitespace
    .trim();
};

export async function POST(request: NextRequest): Promise<NextResponse<ChatResponse | ErrorResponse>> {
  try {
    const { query } = await request.json();

    if (!query?.trim()) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    // 1. Generate embedding
    const queryEmbedding = await embeddings.generateEmbedding(query);

    // 2. Query Pinecone
    const pineconeIndex = pinecone.Index(indexName);
    const results = await pineconeIndex.query({
      topK: 3, // Get top 3 most relevant chunks
      vector: queryEmbedding,
      includeMetadata: true,
    });

    // 3. Clean and prepare context
    const context =
      results.matches
        ?.map((match) => {
          const text = match.metadata?.text;
          return cleanText(
            typeof text === "string"
              ? text
              : Array.isArray(text)
              ? text.join("\n")
              : text?.toString() || ""
          );
        })
        .filter((text) => text.length > 0) || [];

    // 4. Generate response with strict prompting
    const rawText = context.join("\n\n") || "No context available.";

    const PROMPT = `
You are a medical assistant that provides clear, well-structured information.

I will provide raw text about a medical condition from a document.  
Your task is to read the text and present the information in a clear, organized format.

Please structure your response as follows:
- Use clear headings with **bold text** for main sections
- Use bullet points (•) for lists of symptoms, causes, or treatments
- Keep sentences concise and easy to understand
- Organize information logically (symptoms, causes, treatment, etc.)
- Use proper spacing between sections

Focus only on the information provided in the text.

Here is the raw document text:
""" 
${rawText} 
"""
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", // Fast and accurate model (updated)
          messages: [
            {
              role: "user",
              content: PROMPT,
            },
          ],
          temperature: 0.7,
          max_tokens: 1024,
        }),
      }
    );

    const groqResponse = await response.json();

    console.log("Groq response:", JSON.stringify(groqResponse, null, 2));

    const answer =
      groqResponse.choices?.[0]?.message?.content ||
      "I couldn't generate a response. Please try again.";

    return NextResponse.json({
      query,
      answer: answer.replace(/```/g, ""),
      context,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Chat request failed",
        details: error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}

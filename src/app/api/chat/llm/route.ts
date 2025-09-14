import { NextRequest, NextResponse } from "next/server";
import { type ChatResponse, type ErrorResponse } from "@/lib/env";


export async function POST(request: NextRequest): Promise<NextResponse<ChatResponse | ErrorResponse>> {
  try {
    const { query } = await request.json();

    if (!query?.trim()) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const cleanedQuery = query.trim();

    const SYSTEM_PROMPT = `
        You are a knowledgeable medical assistant. 
        Always provide accurate, clear, and structured information about diseases.

        When answering:
            - Explain the disease in simple, understandable terms.
            - Mention symptoms, causes, and possible treatments in general language.
            - If the user asks about precautions, include them directly in the answer.
            - Keep your tone empathetic, professional, and easy to understand.
            - Do not give a diagnosis or prescribe treatment.
            - Always recommend consulting a healthcare professional for personal medical advice.
    `;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY!
        },
        body: JSON.stringify({
          contents: [
            { 
              role: "user", 
              parts: [
                { 
                  text: `${SYSTEM_PROMPT}\n\nUser query: ${cleanedQuery}`
                }
              ]
            }
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const geminiResponse = await response.json();

    const answer =
      geminiResponse.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I couldn't generate a response. Please try again.";

    return NextResponse.json({
      query,
      answer: answer.replace(/```/g, ""),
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
import { NextRequest, NextResponse } from "next/server";
import { Pinecone } from "@pinecone-database/pinecone";
import { embeddings } from "@/lib/config/embeddings";
import Papa from "papaparse";
import { CharacterTextSplitter } from "@langchain/textsplitters";

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

const indexName = process.env.PINECONE_INDEX || "rag";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    const filename = file.name;

    // Validate file type
    if (!filename.toLowerCase().endsWith('.csv')) {
      return NextResponse.json(
        { error: "Please upload a CSV file" },
        { status: 400 }
      );
    }

    // 1. Load CSV into memory
    const csvContent = await file.text();
    const parsed = Papa.parse(csvContent, { header: true });
    const rows = parsed.data as Record<string, string>[];

    if (!rows.length) {
      return NextResponse.json(
        { error: "CSV is empty or invalid" },
        { status: 400 }
      );
    }

    // 2. Turn rows into text chunks
    const documents = rows.map((row: Record<string, string>, i: number) => {
      const rowText = Object.entries(row)
        .map(([key, value]) => `${key}: ${value}`)
        .join(" | ");
      return {
        id: `csv-row-${Date.now()}-${i}`,
        text: rowText,
      };
    });

    // 3. Split large rows into chunks
    const textSplitter = new CharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const splitDocs: { id: string; text: string }[] = [];
    for (const doc of documents) {
      const chunks = await textSplitter.splitText(doc.text);
      chunks.forEach((chunk: string, idx: number) =>
        splitDocs.push({ id: `${doc.id}-${idx}`, text: chunk })
      );
    }

    // 4. Generate embeddings
    const texts = splitDocs.map((d: { text: string }) => d.text);
    let embeddingsArray: number[][];
    
    try {
      embeddingsArray = await embeddings.generateMultipleEmbeddings(texts);
    } catch (error) {
      if (error instanceof Error && error.message.includes("401 Unauthorized")) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your COHERE_API_KEY in the .env file." },
          { status: 500 }
        );
      }
      if (error instanceof Error && error.message.includes("429 Too Many Requests")) {
        return NextResponse.json(
          { error: "Rate limit exceeded. Please wait a few minutes before trying again or upgrade your Cohere API plan." },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: "Failed to generate embeddings. Please check your API configuration." },
        { status: 500 }
      );
    }

    // Validate embeddings were generated successfully
    if (!embeddingsArray || embeddingsArray.length === 0 || embeddingsArray.some(emb => emb.length === 0)) {
      return NextResponse.json(
        { error: "Failed to generate valid embeddings. Please check your API configuration." },
        { status: 500 }
      );
    }

    // 5. Prepare Pinecone vectors
    const vectors = splitDocs.map((doc: { id: string; text: string }, i: number) => ({
      id: doc.id,
      values: embeddingsArray[i],
      metadata: {
        text: doc.text,
        source: filename,
        type: 'csv',
      },
    }));

    // 6. Upsert to Pinecone
    const pineconeIndex = pinecone.Index(indexName);
    await pineconeIndex.upsert(vectors);

    return NextResponse.json({
      message: "CSV uploaded and processed successfully",
      filename: filename,
      chunksProcessed: splitDocs.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "CSV upload failed", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

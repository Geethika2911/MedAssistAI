// Environment variable validation utility
export function validateEnvironmentVariables() {
  const requiredEnvVars = [
    'GEMINI_API_KEY',
    'COHERE_API_KEY',
    'PINECONE_API_KEY',
    'PINECONE_ENVIRONMENT'
  ] as const

  const missingVars: string[] = []
  
  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      missingVars.push(envVar)
    }
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}\n` +
      'Please add these to your .env.local file'
    )
  }

  return {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY!,
    COHERE_API_KEY: process.env.COHERE_API_KEY!,
    PINECONE_API_KEY: process.env.PINECONE_API_KEY!,
    PINECONE_ENVIRONMENT: process.env.PINECONE_ENVIRONMENT!,
  }
}

// API response types
export interface ChatResponse {
  query: string
  answer: string
  context?: string[]
}

export interface UploadResponse {
  message: string
  filename: string
  chunksProcessed: number
  pageCount?: number
}

export interface ErrorResponse {
  error: string
  details?: string
}
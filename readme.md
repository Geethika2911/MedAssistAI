# Medical AI Assistant

A comprehensive medical consultation platform that combines document analysis with symptom-based AI assistance to provide intelligent medical insights and recommendations.

![Medical AI Assistant](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🏥 Overview

The Medical AI Assistant is a modern web application that leverages advanced AI technologies to provide medical consultations through two primary modes:

- **Document Analysis**: Upload medical documents (PDF/CSV) and ask specific questions about their content
- **AI Assistant**: Get general medical information and symptom-based consultations

## 🚀 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern utility-first CSS framework
- **Shadcn/ui** - High-quality UI component library
- **Lucide React** - Beautiful icon library

### Backend & AI
- **Gemini 2.0 Flash** - Google's advanced language model for medical responses
- **Pinecone** - Vector database for semantic search and document retrieval
- **Cohere** - Text embedding generation for document vectorization
- **Vercel Analytics** - Performance and usage analytics


### Development Tools
- **Geist Font** - Modern typography (Sans & Mono)
- **ESLint & Prettier** - Code quality and formatting
- **TypeScript Config** - Strict type checking


### 🤖 AI Medical Assistant (AI Assistant Tab)
- **General Medical Queries**: Ask any health-related questions
- **Symptom-Based Consultation**: Select symptoms for personalized analysis
- **Structured Responses**: Well-formatted medical information with proper sections
- **Safety Disclaimers**: Appropriate medical advice disclaimers

### 🎯 Symptom Selection System
- **Comprehensive Database**: 60+ medical symptoms organized by categories
- **Smart Categorization**: Symptoms grouped by medical specialties
- **Search Functionality**: Quick symptom filtering with real-time search
- **Progress Tracking**: Visual indicators requiring minimum 3 symptoms
- **Collapsible Interface**: Organized categories with expand/collapse functionality


## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- API keys for required services

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# AI & Embeddings
GEMINI_API_KEY=your_gemini_api_key
COHERE_API_KEY=your_cohere_api_key

# Vector Database
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=your_index_name

# Optional: Analytics
VERCEL_ANALYTICS_ID=your_analytics_id
```

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medical-ai-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your API keys and configuration

4. **Initialize Pinecone Index**
   - Create a Pinecone index with dimension 1024 (for Cohere embeddings)
   - Update the index name in your environment variables

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 User Journey

### 1. **Landing Page**
- Users arrive at a clean, medical-themed interface
- Two primary tabs: "Ask Document" and "AI Assistant"
- Clear value proposition and feature explanation

### 2. **Document Analysis Workflow**
```
Select Symptoms → Ask Questions → Get AI Responses
```

**Step-by-step process:**
1. **Symptom Selection**: Choose from 60+ categorized symptoms (minimum 3 required)
2. **Query Interface**: Ask specific questions about the uploaded documents
3. **AI Analysis**: Receive contextual answers based on document content and symptoms

### 3. **AI Assistant Workflow**
```
Ask Questions → Get Medical Information → Follow-up Queries
```

**Step-by-step process:**
1. **Direct Queries**: Ask any medical or health-related questions
2. **AI Processing**: Gemini 2.0 Flash generates comprehensive responses
3. **Structured Information**: Receive well-formatted medical information
4. **Continuous Conversation**: Engage in follow-up discussions

### 4. **Symptom Selection Experience**
- **Browse Categories**: Explore symptoms by medical categories
- **Search Function**: Quickly find specific symptoms
- **Visual Progress**: Track selection progress with visual indicators
- **Minimum Requirement**: System ensures at least 3 symptoms for accurate analysis
- **Easy Management**: Add/remove symptoms with intuitive badge interface

### 5. **Chat Experience**
- **Real-time Responses**: Immediate AI feedback with loading states
- **Message History**: Persistent conversation tracking
- **Enhanced Formatting**: Medical information displayed with proper structure
- **Error Recovery**: Graceful handling of API failures or network issues

## 🏗️ Architecture

### Frontend Architecture
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── chat/         # Chat endpoints
│   │   └── upload/       # File upload endpoints
│   ├── globals.css       # Global styles & design system
│   └── page.tsx          # Main application page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── chat-interface.tsx # Main chat component
│   └── symptom-selector.tsx # Symptom selection component
├── data/                 # Static data
│   └── symptoms.ts       # Symptom database
└── lib/                  # Utilities and configurations
    └── config/           # API configurations
```

### API Architecture
```
/api/chat/doc     → Document-based RAG responses
/api/chat/llm     → General AI medical assistant
/api/upload/pdf   → PDF file processing & vectorization
/api/upload/csv   → CSV file processing & vectorization
```

### Data Flow
1. **Document Upload** → Text Extraction → Chunking → Embedding → Vector Storage
2. **User Query** → Vector Search → Context Retrieval → AI Generation → Formatted Response
3. **Symptom Selection** → Context Building → AI Analysis → Medical Recommendations

## 🔧 API Endpoints

### Chat Endpoints

#### `POST /api/chat/doc`
Document-based medical consultation using RAG.

**Request:**
```json
{
  "query": "What are the symptoms of diabetes?"
}
```

**Response:**
```json
{
  "query": "What are the symptoms of diabetes?",
  "answer": "Based on the uploaded documents...",
  "context": ["relevant document chunks"]
}
```

#### `POST /api/chat/llm`
General medical AI assistant for health queries.

**Request:**
```json
{
  "query": "Tell me about hypertension"
}
```

**Response:**
```json
{
  "query": "Tell me about hypertension",
  "answer": "Hypertension, also known as high blood pressure..."
}
```

### Upload Endpoints

#### `POST /api/upload/pdf`
Process and vectorize PDF medical documents.

**Request:** FormData with PDF file

**Response:**
```json
{
  "message": "PDF uploaded and processed successfully",
  "filename": "medical-report.pdf",
  "chunksProcessed": 15,
  "pageCount": 5
}
```

#### `POST /api/upload/csv`
Process and vectorize CSV medical data.

**Request:** FormData with CSV file

**Response:**
```json
{
  "message": "CSV uploaded and processed successfully",
  "filename": "patient-data.csv",
  "chunksProcessed": 25
}
```


## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch


**⚠️ Medical Disclaimer**: This application is for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns.

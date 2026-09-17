export type SupportedFileType = 'pdf' | 'txt' | 'docx' | 'md' | 'csv' | 'json';

export interface DocumentChunk {
  id: string;
  docId: string;
  docName: string;
  index: number;
  content: string;
  charStart: number;
  charEnd: number;
  wordCount: number;
  similarity?: number;
  vectorTerms?: Record<string, number>;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: SupportedFileType;
  size: number;
  text: string;
  chunks: DocumentChunk[];
  uploadedAt: string;
  wordCount: number;
  charCount: number;
  summary?: string;
  isActive: boolean;
}

export interface RAGSettings {
  chunkSize: number; // in characters (e.g. 500)
  chunkOverlap: number; // in characters (e.g. 100)
  topK: number; // number of chunks to retrieve (e.g. 4)
  model: 'gemini-3.8-flash' | 'gemini-3.7-flash' | 'gemini-flash-latest' | 'gemini-3.1-flash-lite' | 'gemini-3.1-pro-preview';
  similarityThreshold: number; // 0 to 1 (e.g. 0.20)
  temperature: number; // 0 to 1 (default 0.1)
  strictMode: boolean; // strict adherence to context
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  retrievedChunks?: DocumentChunk[];
  latencyMs?: number;
  modelUsed?: string;
  isNotFound?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface RAGQueryResponse {
  answer: string;
  retrievedChunks: DocumentChunk[];
  modelUsed: string;
  latencyMs: number;
  isFound: boolean;
}

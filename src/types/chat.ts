export interface RetrievedChunk {
  chunk_id: string
  document_id: string
  document_title: string
  chunk_index: number
  content: string
  similarity_score: number
}

export interface AskRequestPayload {
  query: string
  limit?: number
  document_ids?: string[]
  min_similarity?: number
}

export interface AskResponse {
  query: string
  model: string
  answer: string
  sources: RetrievedChunk[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  model?: string
  sources?: RetrievedChunk[]
  isError?: boolean
  timestamp: string
}

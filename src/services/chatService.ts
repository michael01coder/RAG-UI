import { chatApi } from '../api/chatApi'
import { API_CONFIG } from '../config/apiConfig'
import type { ChatMessage } from '../types/chat'

function formatTime(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export const chatService = {
  createWelcomeMessage(): ChatMessage {
    return {
      id: 'welcome-message',
      role: 'assistant',
      content:
        'Ask anything about your uploaded documents. Leave all files unselected to search your entire knowledge base, or pick a specific document from the sidebar to scope answers.',
      timestamp: formatTime(),
    }
  },

  createUserMessage(content: string): ChatMessage {
    return {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: formatTime(),
    }
  },

  async askQuestion(query: string, selectedDocumentId: string | null): Promise<ChatMessage> {
    try {
      const response = await chatApi.ask({
        query,
        limit: API_CONFIG.defaultAskLimit,
        document_ids: selectedDocumentId ? [selectedDocumentId] : undefined,
        min_similarity: API_CONFIG.defaultMinSimilarity,
      })

      return {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.answer,
        model: response.model,
        sources: response.sources,
        timestamp: formatTime(),
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach Documind backend. Verify FastAPI and Ollama are running.'

      return {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: message,
        isError: true,
        timestamp: formatTime(),
      }
    }
  },
}

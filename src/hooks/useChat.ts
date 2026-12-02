import { useCallback, useState } from 'react'
import { chatService } from '../services/chatService'
import type { ChatMessage } from '../types/chat'

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    chatService.createWelcomeMessage(),
  ])
  const [isSending, setIsSending] = useState<boolean>(false)

  const sendMessage = useCallback(
    async (rawText: string, selectedDocumentId: string | null) => {
      const trimmed = rawText.trim()
      if (!trimmed || isSending) return

      const userMessage = chatService.createUserMessage(trimmed)
      setMessages((prev) => [...prev, userMessage])
      setIsSending(true)

      try {
        const assistantMessage = await chatService.askQuestion(trimmed, selectedDocumentId)
        setMessages((prev) => [...prev, assistantMessage])
      } finally {
        setIsSending(false)
      }
    },
    [isSending]
  )

  const clearChat = useCallback(() => {
    setMessages([chatService.createWelcomeMessage()])
  }, [])

  return {
    messages,
    isSending,
    sendMessage,
    clearChat,
  }
}

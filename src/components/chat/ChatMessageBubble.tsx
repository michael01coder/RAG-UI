import { AlertCircle, Bot, User } from 'lucide-react'
import { SourceCitations } from './SourceCitations'
import type { ChatMessage } from '../../types/chat'

interface ChatMessageBubbleProps {
  message: ChatMessage
}

export function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
            message.isError ? 'bg-red-100 text-red-600' : 'bg-slate-900 text-white'
          }`}
        >
          {message.isError ? <AlertCircle className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>
      )}

      <div
        className={`max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs ${
          isUser
            ? 'bg-slate-900 text-white'
            : message.isError
              ? 'border border-red-200 bg-red-50 text-red-800'
              : 'border border-slate-200 bg-white text-slate-800'
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>

        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceCitations sources={message.sources} />
        )}

        <div
          className={`mt-1.5 flex items-center gap-2 text-[11px] ${
            isUser ? 'justify-end text-slate-300' : 'text-slate-400'
          }`}
        >
          <span>{message.timestamp}</span>
          {!isUser && message.model && <span>· {message.model}</span>}
        </div>
      </div>

      {isUser && (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-700">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  )
}

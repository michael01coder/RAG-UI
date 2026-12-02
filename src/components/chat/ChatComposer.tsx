import { useState } from 'react'
import { ArrowUp, Loader2 } from 'lucide-react'
import type { DocumentItem } from '../../types/document'

interface ChatComposerProps {
  isSending: boolean
  selectedDocument: DocumentItem | null
  onSend: (message: string) => Promise<void>
}

export function ChatComposer({ isSending, selectedDocument, onSend }: ChatComposerProps) {
  const [input, setInput] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isSending) return
    const current = input
    setInput('')
    await onSend(current)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void handleSubmit(e)
    }
  }

  return (
    <div className="border-t border-slate-200 bg-white px-6 py-4">
      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
        <div className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 transition focus-within:border-slate-900 focus-within:bg-white">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedDocument
                ? `Ask a question about "${selectedDocument.title}"...`
                : 'Ask a question across your documents...'
            }
            className="max-h-36 flex-1 resize-none bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />

          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            title="Send question"
          >
            {isSending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowUp className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-slate-400">
          Press Enter to send · Shift + Enter for new line · Grounded by local Ollama & pgvector
        </p>
      </form>
    </div>
  )
}

import { BookOpen, LogIn, RotateCcw, Sparkles } from 'lucide-react'
import type { DocumentItem } from '../../types/document'

interface TopHeaderProps {
  selectedDocument: DocumentItem | null
  onClearScope: () => void
  onClearChat: () => void
  onOpenAuthPreview: () => void
}

export function TopHeader({
  selectedDocument,
  onClearScope,
  onClearChat,
  onOpenAuthPreview,
}: TopHeaderProps) {
  return (
    <header className="flex h-15 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
          <BookOpen className="h-4.5 w-4.5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold tracking-tight text-slate-900">Documind</h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              <Sparkles className="h-3 w-3 text-slate-500" />
              Local RAG
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {selectedDocument ? (
              <span>
                Scoped to <strong className="font-medium text-slate-700">{selectedDocument.title}</strong>{' '}
                <button
                  type="button"
                  onClick={onClearScope}
                  className="ml-1 text-slate-600 underline hover:text-slate-900"
                >
                  (Search all)
                </button>
              </span>
            ) : (
              'Searching across all indexed documents'
            )}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClearChat}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
          title="Reset conversation"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Chat
        </button>

        <button
          type="button"
          onClick={onOpenAuthPreview}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
          title="Sign In / Sign Up placeholder for future auth integration"
        >
          <LogIn className="h-3.5 w-3.5" />
          Sign In
        </button>
      </div>
    </header>
  )
}

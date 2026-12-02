import { CheckCircle2, FileText, Layers, Trash2 } from 'lucide-react'
import type { DocumentItem } from '../../types/document'

interface DocumentListProps {
  documents: DocumentItem[]
  selectedDocumentId: string | null
  isLoading: boolean
  onSelect: (documentId: string) => void
  onClearSelection: () => void
  onDelete: (documentId: string) => void
}

export function DocumentList({
  documents,
  selectedDocumentId,
  isLoading,
  onSelect,
  onClearSelection,
  onDelete,
}: DocumentListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2 py-2">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-12 animate-pulse rounded-lg bg-slate-100" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
          Knowledge Base ({documents.length})
        </span>
        {selectedDocumentId && (
          <button
            type="button"
            onClick={onClearSelection}
            className="text-[11px] font-medium text-slate-600 hover:text-slate-900"
          >
            All files
          </button>
        )}
      </div>

      {/* All Documents Scope Option */}
      <button
        type="button"
        onClick={onClearSelection}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition ${
          selectedDocumentId === null
            ? 'bg-slate-900 font-medium text-white'
            : 'text-slate-700 hover:bg-slate-100'
        }`}
      >
        <Layers className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">All Indexed Documents</span>
      </button>

      {documents.length === 0 ? (
        <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-4 text-center">
          <p className="text-xs font-medium text-slate-600">No documents yet</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Upload a PDF or TXT file above to start asking questions.
          </p>
        </div>
      ) : (
        <ul className="space-y-1">
          {documents.map((doc) => {
            const isSelected = doc.id === selectedDocumentId
            return (
              <li
                key={doc.id}
                className={`group flex items-center justify-between rounded-lg border px-2.5 py-2 transition ${
                  isSelected
                    ? 'border-slate-900 bg-slate-100/90 text-slate-900'
                    : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(doc.id)}
                  className="flex min-w-0 flex-1 items-start gap-2 text-left"
                  title="Click to scope chat to this document"
                >
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-800">{doc.title}</p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                      <span className="truncate">{doc.filename}</span>
                      {doc.status === 'COMPLETED' && (
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                      )}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(doc.id)}
                  className="ml-1 rounded p-1 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-red-600"
                  title="Delete document"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

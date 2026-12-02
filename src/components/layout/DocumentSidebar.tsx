import { RefreshCw } from 'lucide-react'
import { DocumentList } from '../documents/DocumentList'
import { DocumentUploadForm } from '../documents/DocumentUploadForm'
import type { DocumentItem, UploadDocumentPayload } from '../../types/document'

interface DocumentSidebarProps {
  documents: DocumentItem[]
  selectedDocumentId: string | null
  isLoading: boolean
  isUploading: boolean
  error: string | null
  onRefresh: () => void
  onUpload: (payload: UploadDocumentPayload) => Promise<unknown>
  onSelect: (documentId: string) => void
  onClearSelection: () => void
  onDelete: (documentId: string) => void
}

export function DocumentSidebar({
  documents,
  selectedDocumentId,
  isLoading,
  isUploading,
  error,
  onRefresh,
  onUpload,
  onSelect,
  onClearSelection,
  onDelete,
}: DocumentSidebarProps) {
  return (
    <aside className="flex w-76 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-4">
        <DocumentUploadForm isUploading={isUploading} onUpload={onUpload} />
        {error && (
          <div className="mt-2 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] text-red-700">
            {error}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <DocumentList
          documents={documents}
          selectedDocumentId={selectedDocumentId}
          isLoading={isLoading}
          onSelect={onSelect}
          onClearSelection={onClearSelection}
          onDelete={onDelete}
        />
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 text-[11px] text-slate-400">
        <span>pgvector + all-MiniLM-L6-v2</span>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
          title="Refresh documents"
        >
          <RefreshCw className="h-3 w-3" />
          Sync
        </button>
      </div>
    </aside>
  )
}

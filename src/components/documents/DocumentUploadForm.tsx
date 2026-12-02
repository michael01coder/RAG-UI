import { useRef, useState } from 'react'
import { FileUp, Loader2, Plus } from 'lucide-react'
import { documentService } from '../../services/documentService'
import type { UploadDocumentPayload } from '../../types/document'

interface DocumentUploadFormProps {
  isUploading: boolean
  onUpload: (payload: UploadDocumentPayload) => Promise<unknown>
}

export function DocumentUploadForm({ isUploading, onUpload }: DocumentUploadFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [title, setTitle] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    setLocalError(null)
    if (!file) {
      setSelectedFile(null)
      return
    }
    const validationError = documentService.validateFile(file)
    if (validationError) {
      setLocalError(validationError)
      setSelectedFile(null)
      return
    }
    setSelectedFile(file)
    if (!title.trim()) {
      setTitle(documentService.deriveDefaultTitle(file.name))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedFile) {
      setLocalError('Select a .pdf or .txt file first.')
      return
    }

    setLocalError(null)
    try {
      await onUpload({
        file: selectedFile,
        title: title.trim() || documentService.deriveDefaultTitle(selectedFile.name),
      })
      setSelectedFile(null)
      setTitle('')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch {
      // Error surfaced via parent hook
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
          Add Document
        </span>
        <span className="text-[11px] text-slate-400">.PDF / .TXT</span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.txt,application/pdf,text/plain"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
      >
        <FileUp className="h-3.5 w-3.5 text-slate-500" />
        <span className="truncate">
          {selectedFile ? selectedFile.name : 'Choose PDF or Text file'}
        </span>
      </button>

      {selectedFile && (
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Document title"
          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-slate-400 focus:outline-none"
        />
      )}

      {localError && <p className="text-[11px] text-red-600">{localError}</p>}

      <button
        type="submit"
        disabled={!selectedFile || isUploading}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45"
      >
        {isUploading ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Indexing...
          </>
        ) : (
          <>
            <Plus className="h-3.5 w-3.5" />
            Upload & Index
          </>
        )}
      </button>
    </form>
  )
}

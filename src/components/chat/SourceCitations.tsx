import { useState } from 'react'
import { ChevronDown, ChevronUp, FileText } from 'lucide-react'
import type { RetrievedChunk } from '../../types/chat'

interface SourceCitationsProps {
  sources: RetrievedChunk[]
}

export function SourceCitations({ sources }: SourceCitationsProps) {
  const [expanded, setExpanded] = useState(false)

  if (!sources || sources.length === 0) return null

  return (
    <div className="mt-3 border-t border-slate-200/80 pt-2.5">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900"
      >
        <FileText className="h-3.5 w-3.5 text-slate-500" />
        <span>
          {sources.length} {sources.length === 1 ? 'Source' : 'Sources'} retrieved
        </span>
        {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {expanded && (
        <div className="mt-2 space-y-2">
          {sources.map((src, index) => (
            <div
              key={src.chunk_id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-800">
                  [Source {index + 1}] {src.document_title}
                </span>
                <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                  Chunk #{src.chunk_index} · {Math.round(src.similarity_score * 100)}% match
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed whitespace-pre-wrap text-slate-600">
                {src.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

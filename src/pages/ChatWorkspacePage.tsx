import { useEffect, useRef } from 'react'
import { Bot } from 'lucide-react'
import { ChatComposer } from '../components/chat/ChatComposer'
import { ChatMessageBubble } from '../components/chat/ChatMessageBubble'
import { DocumentSidebar } from '../components/layout/DocumentSidebar'
import { TopHeader } from '../components/layout/TopHeader'
import { useChat } from '../hooks/useChat'
import { useDocuments } from '../hooks/useDocuments'

interface ChatWorkspacePageProps {
  onOpenAuthPreview: () => void
}

export function ChatWorkspacePage({ onOpenAuthPreview }: ChatWorkspacePageProps) {
  const {
    documents,
    selectedDocument,
    selectedDocumentId,
    setSelectedDocumentId,
    toggleDocumentScope,
    isLoading,
    isUploading,
    error,
    refreshDocuments,
    uploadDocument,
    deleteDocument,
  } = useDocuments()

  const { messages, isSending, sendMessage, clearChat } = useChat()
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isSending])

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <TopHeader
        selectedDocument={selectedDocument}
        onClearScope={() => setSelectedDocumentId(null)}
        onClearChat={clearChat}
        onOpenAuthPreview={onOpenAuthPreview}
      />

      <div className="flex min-h-0 flex-1">
        <DocumentSidebar
          documents={documents}
          selectedDocumentId={selectedDocumentId}
          isLoading={isLoading}
          isUploading={isUploading}
          error={error}
          onRefresh={refreshDocuments}
          onUpload={uploadDocument}
          onSelect={toggleDocumentScope}
          onClearSelection={() => setSelectedDocumentId(null)}
          onDelete={deleteDocument}
        />

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto max-w-3xl space-y-5">
              {messages.map((msg) => (
                <ChatMessageBubble key={msg.id} message={msg} />
              ))}

              {isSending && (
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
                    Retrieving relevant chunks & generating answer...
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>

          <ChatComposer
            isSending={isSending}
            selectedDocument={selectedDocument}
            onSend={(text) => sendMessage(text, selectedDocumentId)}
          />
        </main>
      </div>
    </div>
  )
}

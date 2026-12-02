import { useCallback, useEffect, useState } from 'react'
import { documentService } from '../services/documentService'
import type { DocumentItem, UploadDocumentPayload } from '../types/document'

export function useDocuments() {
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const refreshDocuments = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const items = await documentService.fetchDocuments()
      setDocuments(items)
      setSelectedDocumentId((prev) =>
        prev && !items.some((doc) => doc.id === prev) ? null : prev
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load documents.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshDocuments()
  }, [refreshDocuments])

  const uploadDocument = useCallback(async (payload: UploadDocumentPayload) => {
    setIsUploading(true)
    setError(null)
    try {
      const created = await documentService.uploadDocument(payload)
      setDocuments((prev) => [created, ...prev])
      return created
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed.'
      setError(msg)
      throw err
    } finally {
      setIsUploading(false)
    }
  }, [])

  const deleteDocument = useCallback(async (documentId: string) => {
    setError(null)
    try {
      await documentService.deleteDocument(documentId)
      setDocuments((prev) => prev.filter((doc) => doc.id !== documentId))
      setSelectedDocumentId((prev) => (prev === documentId ? null : prev))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete document.')
    }
  }, [])

  const toggleDocumentScope = useCallback((documentId: string) => {
    setSelectedDocumentId((prev) => (prev === documentId ? null : documentId))
  }, [])

  const selectedDocument = documents.find((doc) => doc.id === selectedDocumentId) ?? null

  return {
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
  }
}

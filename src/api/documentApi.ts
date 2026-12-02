import { httpClient } from './httpClient'
import type { DocumentItem, UploadDocumentPayload } from '../types/document'

export const documentApi = {
  list(search?: string): Promise<DocumentItem[]> {
    const query = search && search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''
    return httpClient.get<DocumentItem[]>(`/documents/${query}`)
  },

  upload(payload: UploadDocumentPayload): Promise<DocumentItem> {
    const formData = new FormData()
    formData.append('file', payload.file)
    formData.append('title', payload.title)
    if (payload.description && payload.description.trim()) {
      formData.append('description', payload.description.trim())
    }
    return httpClient.postForm<DocumentItem>('/documents/', formData)
  },

  remove(documentId: string): Promise<void> {
    return httpClient.delete(`/documents/${documentId}`)
  },
}

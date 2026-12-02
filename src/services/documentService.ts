import { documentApi } from '../api/documentApi'
import type { DocumentItem, UploadDocumentPayload } from '../types/document'

const ALLOWED_EXTENSIONS = ['.pdf', '.txt']

export const documentService = {
  validateFile(file: File): string | null {
    const lowerName = file.name.toLowerCase()
    const isSupported = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext))
    if (!isSupported) {
      return 'Only .pdf and .txt files are supported.'
    }
    if (file.size === 0) {
      return 'The selected file is empty.'
    }
    return null
  },

  deriveDefaultTitle(filename: string): string {
    return filename.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim() || filename
  },

  async fetchDocuments(search?: string): Promise<DocumentItem[]> {
    return documentApi.list(search)
  },

  async uploadDocument(payload: UploadDocumentPayload): Promise<DocumentItem> {
    const validationError = this.validateFile(payload.file)
    if (validationError) {
      throw new Error(validationError)
    }
    const cleanTitle = payload.title.trim() || this.deriveDefaultTitle(payload.file.name)
    return documentApi.upload({
      ...payload,
      title: cleanTitle,
    })
  },

  async deleteDocument(documentId: string): Promise<void> {
    return documentApi.remove(documentId)
  },
}

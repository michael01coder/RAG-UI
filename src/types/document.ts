export type DocumentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | string

export interface DocumentItem {
  id: string
  title: string
  status: DocumentStatus
  filename: string
  description: string | null
}

export interface UploadDocumentPayload {
  file: File
  title: string
  description?: string
}

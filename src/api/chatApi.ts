import { httpClient } from './httpClient'
import type { AskRequestPayload, AskResponse } from '../types/chat'

export const chatApi = {
  ask(payload: AskRequestPayload): Promise<AskResponse> {
    return httpClient.postJson<AskResponse, AskRequestPayload>('/ask/', payload)
  },

  checkHealth(): Promise<{ status: string }> {
    return httpClient.get<{ status: string }>('/health')
  },
}

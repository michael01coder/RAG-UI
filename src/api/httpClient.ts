import { API_CONFIG } from '../config/apiConfig'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`
    try {
      const data = await response.json()
      if (typeof data?.detail === 'string') {
        message = data.detail
      } else if (data?.detail) {
        message = JSON.stringify(data.detail)
      }
    } catch {
      // Fallback to default status message when body is not JSON
    }
    throw new ApiError(message, response.status)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export const httpClient = {
  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${API_CONFIG.baseUrl}${path}`)
    return parseResponse<T>(res)
  },

  async postJson<TResponse, TBody>(path: string, body: TBody): Promise<TResponse> {
    const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    return parseResponse<TResponse>(res)
  },

  async postForm<TResponse>(path: string, formData: FormData): Promise<TResponse> {
    const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      method: 'POST',
      body: formData,
    })
    return parseResponse<TResponse>(res)
  },

  async delete(path: string): Promise<void> {
    const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      method: 'DELETE',
    })
    return parseResponse<void>(res)
  },
}

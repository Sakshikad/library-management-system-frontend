import axios from 'axios'

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error) && error.response?.data) {
    const data = error.response.data as {
      message?: string
      errors?: Array<{ msg?: string }>
    }
    if (typeof data.message === 'string' && data.message.length > 0) {
      return data.message
    }
    const first = data.errors?.[0]?.msg
    if (typeof first === 'string' && first.length > 0) {
      return first
    }
  }
  return fallback
}

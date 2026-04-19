import type { Book } from '../types'
import { api } from './api'

export async function fetchBooks(): Promise<Book[]> {
  const { data } = await api.get<Book[]>('/books')
  return data
}

export async function createBook(payload: {
  title: string
  author: string
  publishedYear: number
}): Promise<Book> {
  const { data } = await api.post<Book>('/books', payload)
  return data
}

export async function updateBook(
  id: string,
  payload: {
    title: string
    author: string
    publishedYear: number
  }
): Promise<Book> {
  const { data } = await api.put<Book>(`/books/${id}`, payload)
  return data
}

export async function deleteBook(id: string): Promise<void> {
  await api.delete(`/books/${id}`)
}

export async function patchBookStatus(
  id: string,
  status: 'available' | 'borrowed'
): Promise<Book> {
  const { data } = await api.patch<Book>(`/books/${id}/status`, { status })
  return data
}

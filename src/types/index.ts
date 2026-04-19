export interface User {
  id: string
  username: string
  role: 'admin' | 'user'
}

export interface Book {
  id: string
  title: string
  author: string
  status: 'available' | 'borrowed'
  publishedYear: number
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

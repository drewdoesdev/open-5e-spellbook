export type ApiResponse<T> = {
  data: T
  message?: string
  error?: string
}

export type User = {
  id: string
  name: string
  email: string
}

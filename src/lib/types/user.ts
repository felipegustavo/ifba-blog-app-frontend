export type User = {
  id?: number,
  name: string,
  email: string,
  password?: string | null,
  role?: string,
}

export type UserRegistration = {
  name: string,
  email: string,
  password: string
}

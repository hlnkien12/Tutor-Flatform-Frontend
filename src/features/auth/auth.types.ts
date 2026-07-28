export const UserRole = {
  Admin: 0,
  Tutor: 1,
  Student: 2,
} as const

export type UserRole = typeof UserRole[keyof typeof UserRole]

export interface AuthUser {
  id: string
  name: string // map từ trường FullName trong Backend trả về
  email: string
  role: UserRole
  avatarUrl?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  expiresAt: string
  user: {
    id: string
    email: string
    fullName: string
    role: UserRole
    avatarUrl?: string
  }
}

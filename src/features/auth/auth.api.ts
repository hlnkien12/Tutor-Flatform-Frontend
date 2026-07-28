import { http } from '@/lib/api/http'
import type { LoginPayload, LoginResponse } from './auth.types'

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    // Backend bọc response trong ApiResponse<T> -> { success, data, messages }
    const { data } = await http.post<{ data: LoginResponse }>('/Auth/login', payload)
    return data.data
  },

  async register(payload: any): Promise<LoginResponse> {
    const { data } = await http.post<{ data: LoginResponse }>('/Auth/register', payload)
    return data.data
  },

  async changePassword(payload: any): Promise<boolean> {
    const { data } = await http.post<{ data: boolean }>('/Auth/change-password', payload)
    return data.data
  }
}

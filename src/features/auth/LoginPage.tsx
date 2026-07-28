import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from './auth.store'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'

interface LocationState {
  from?: { pathname: string }
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, status, error } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isManualLogout = (location.state as any)?.manualLogout === true
  const redirectTo = isManualLogout ? null : (location.state as LocationState)?.from?.pathname

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    try {
      await login({ email, password })
      
      const user = useAuthStore.getState().user
      let defaultRoute = '/'
      if (user?.role === 0) defaultRoute = '/admin/dashboard'
      else if (user?.role === 1) defaultRoute = '/tutor/dashboard'
      else if (user?.role === 2) defaultRoute = '/tutors'

      const finalRedirect = redirectTo && redirectTo !== '/' ? redirectTo : defaultRoute
      navigate(finalRedirect, { replace: true })
    } catch {}
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-sm p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800">Đăng nhập</h1>
        <p className="mt-2 text-sm text-gray-500 text-center">Chào mừng bạn quay lại</p>
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Nhập email của bạn"
          />
          <Input
            label="Mật khẩu"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Nhập mật khẩu của bạn"
          />
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-200">
              {error}
            </div>
          )}
          <Button type="submit" loading={status === 'loading'} className="mt-4 w-full h-11 text-base">
            Đăng nhập
          </Button>
          <div className="mt-4 text-center text-sm text-gray-600">
            Chưa có tài khoản?{' '}
            <button
              type="button"
              className="text-blue-600 hover:underline font-medium"
              onClick={() => navigate('/register')}
            >
              Đăng ký ngay
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}

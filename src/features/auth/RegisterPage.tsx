import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from './auth.api'
import { useAuthStore } from './auth.store'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { ApiError } from '@/lib/api/http'

export function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState<1 | 2>(2) // Default to student
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    
    if (password.length < 6) {
      setError('Mật khẩu phải dài ít nhất 6 ký tự.')
      return
    }
    
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.')
      return
    }

    setError(null)
    setLoading(true)

    try {
      await authApi.register({ email, password, fullName, role })
      
      // Auto login after successful registration
      await login({ email, password })
      
      const user = useAuthStore.getState().user
      let defaultRoute = '/'
      if (user?.role === 0) defaultRoute = '/admin/dashboard'
      else if (user?.role === 1) defaultRoute = '/tutor/dashboard'
      else if (user?.role === 2) defaultRoute = '/tutors'
      
      navigate(defaultRoute, { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.fieldErrors) {
          const firstErrorField = Object.values(err.fieldErrors)[0]
          setError(firstErrorField?.[0] || err.message)
        } else {
          setError(err.message)
        }
      } else if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Đã xảy ra lỗi không xác định')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-full items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-sm p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800">Tạo tài khoản</h1>
        <p className="mt-2 text-sm text-gray-600 text-center">Tham gia Adaptive Tutor Platform ngay hôm nay</p>
        
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <Input
            label="Họ và tên"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            placeholder="Ví dụ: Nguyễn Văn A"
          />
          <Input
            label="Địa chỉ Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="nguyenvana@example.com"
          />
          <Input
            label="Mật khẩu"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Tối thiểu 6 ký tự"
          />
          <Input
            label="Xác nhận mật khẩu"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Nhập lại mật khẩu"
          />
          
          <div className="flex flex-col gap-2 mt-2">
            <span className="text-sm font-medium text-gray-700">Tôi là...</span>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  checked={role === 2} 
                  onChange={() => setRole(2)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Học viên</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  checked={role === 1} 
                  onChange={() => setRole(1)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Gia sư</span>
              </label>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-200">
              {error}
            </div>
          )}
          
          <Button type="submit" loading={loading} className="mt-4 w-full h-11 text-base">
            Đăng ký
          </Button>
          
          <div className="mt-4 text-center text-sm text-gray-600">
            Đã có tài khoản?{' '}
            <button
              type="button"
              className="text-blue-600 hover:underline font-medium"
              onClick={() => navigate('/login')}
            >
              Đăng nhập
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}

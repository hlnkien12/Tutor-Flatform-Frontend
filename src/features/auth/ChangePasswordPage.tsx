import { useState, type FormEvent } from 'react'
import { authApi } from './auth.api'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { ApiError } from '@/lib/api/http'

export function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    
    if (newPassword.length < 6) {
      setError('Mật khẩu mới phải dài ít nhất 6 ký tự.')
      setSuccess(false)
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.')
      setSuccess(false)
      return
    }

    setError(null)
    setSuccess(false)
    setLoading(true)

    try {
      await authApi.changePassword({ currentPassword, newPassword })
      setSuccess(true)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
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
    <div className="max-w-md mx-auto p-4">
      <Card className="p-6">
        <h1 className="text-2xl font-bold text-gray-800">Đổi Mật khẩu</h1>
        <p className="mt-1 text-sm text-gray-500">Cập nhật mật khẩu tài khoản của bạn</p>
        
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <Input
            label="Mật khẩu hiện tại"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <Input
            label="Mật khẩu mới"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            placeholder="Tối thiểu 6 ký tự"
          />
          <Input
            label="Xác nhận mật khẩu mới"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-200">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 text-green-600 p-3 rounded-md text-sm border border-green-200">
              Đổi mật khẩu thành công!
            </div>
          )}
          
          <Button type="submit" loading={loading} className="mt-4">
            Cập nhật Mật khẩu
          </Button>
        </form>
      </Card>
    </div>
  )
}

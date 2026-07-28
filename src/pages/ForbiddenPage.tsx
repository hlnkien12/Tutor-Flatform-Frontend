import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { ShieldAlert } from 'lucide-react'

export function ForbiddenPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <ShieldAlert size={80} className="text-red-500 mb-6" />
      <h1 className="text-4xl font-bold text-gray-900 mb-2">403 - Forbidden</h1>
      <p className="text-lg text-gray-600 text-center max-w-md mb-8">
        Bạn không có quyền truy cập vào trang này. Tính năng này có thể yêu cầu vai trò khác (như Quản trị viên hoặc Gia sư).
      </p>
      <Button onClick={() => navigate('/')} className="px-8 py-3 text-lg">
        Quay về Trang chủ
      </Button>
    </div>
  )
}

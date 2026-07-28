import { Suspense } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/auth.store'
import { supportedLocales } from '@/lib/i18n'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { clsx } from 'clsx'

// TODO: Module 9, 10
// import { creditsApi } from '@/features/credits/credits.api'
// import { NotificationsPopover } from '@/features/notifications/NotificationsPopover'
// import { useSignalR } from '@/hooks/useSignalR'

export function MainLayout() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const queryClient = useQueryClient()

  // TODO: Module 10
  // useSignalR()

  // TODO: Module 9
  // const { data: balanceData } = useQuery({
  //   queryKey: ['walletBalance'],
  //   queryFn: creditsApi.getBalance,
  //   enabled: !!user && user.role !== 0 // Admins might not need wallet balance shown
  // })

  const link = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-100'
        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
    )

  return (
    <div className="mx-auto flex min-h-screen w-full flex-col bg-gray-50/50">
      <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-white/80 border-b border-gray-200 shadow-sm dark:bg-gray-900/80 dark:border-gray-800">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <span className="text-brand-700 text-xl font-bold tracking-tight">{t('app.name')}</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-2">
              <NavLink to="/" end className={link}>
                {t('nav.home')}
              </NavLink>
              {(!user || user.role === 2) && (
                <NavLink to="/tutors" className={link}>
                  Tìm gia sư
                </NavLink>
              )}
              {user?.role === 2 && (
                <NavLink to="/bookings" className={link}>
                  Lớp học của tôi
                </NavLink>
              )}
              {user?.role === 1 && (
                <NavLink to="/settings/availabilities" className={link}>
                  Quản lý (Gia sư)
                </NavLink>
              )}
              {user?.role === 0 && (
                <NavLink to="/admin/dashboard" className={link}>
                  Vào trang Quản trị
                </NavLink>
              )}
            </nav>
          </div>
          
          <div className="flex items-center gap-3">
            {/* TODO: Module 9 */}
            {/* {user && user.role !== 0 && (
              <button
                onClick={() => navigate('/wallet')}
                className="flex items-center gap-1.5 px-3 h-9 text-sm font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors border border-brand-100/50 cursor-pointer shadow-sm"
              >
                <span className="font-bold text-gray-800">{balanceData?.creditBalance?.toLocaleString() ?? 0}</span>
                <span className="text-[10px] bg-brand-200/50 px-1 py-0.5 rounded text-brand-800 font-bold uppercase tracking-wider">Credits</span>
              </button>
            )} */}

            {/* TODO: Module 10 */}
            {/* {user && <NotificationsPopover />} */}

            <select
              aria-label="Language"
              value={i18n.resolvedLanguage}
              onChange={(e) => void i18n.changeLanguage(e.target.value)}
              className="h-9 rounded-lg border border-gray-300 bg-white px-2 text-sm shadow-sm dark:border-gray-700 dark:bg-gray-900"
            >
              {supportedLocales.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
            
            {user ? (
              <div className="flex items-center gap-3 pl-2 ml-2 border-l border-gray-200">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                  <span className="text-xs text-gray-500 font-medium capitalize">
                    {user.role === 0 ? 'Admin' : user.role === 1 ? 'Tutor' : 'Student'}
                  </span>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-lg shadow-sm"
                  onClick={() => {
                    queryClient.clear()
                    logout()
                    window.location.href = '/login'
                  }}
                >
                  {t('nav.logout')}
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 ml-2 border-l border-gray-200">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Đăng nhập</Button>
                <Button size="sm" className="rounded-lg shadow-sm" onClick={() => navigate('/register')}>Đăng ký</Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <Suspense fallback={<div className="flex-1 flex items-center justify-center"><Spinner /></div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

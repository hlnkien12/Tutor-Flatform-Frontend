import { Suspense, useState } from 'react'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/auth.store'
import { useTheme } from '@/hooks/useTheme'
import { supportedLocales } from '@/lib/i18n'
import { Spinner } from '@/components/ui/Spinner'
import { clsx } from 'clsx'

// TODO: Module 9, 10
// import { creditsApi } from '@/features/credits/credits.api'
// import { NotificationsPopover } from '@/features/notifications/NotificationsPopover'
// import { useSignalR } from '@/hooks/useSignalR'

import { 
  LayoutDashboard, 
  BookOpen, 
  UserCheck, 
  MessageSquare, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Menu,
  X,
  User,
  Search,
  // Wallet,
  TrendingUp,
  Sun,
  Moon,
  GraduationCap
} from 'lucide-react'

export function DashboardLayout() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme } = useTheme()
  const queryClient = useQueryClient()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // TODO: Module 10
  // useSignalR()

  // TODO: Module 9
  // const { data: balanceData } = useQuery({
  //   queryKey: ['walletBalance'],
  //   queryFn: creditsApi.getBalance,
  //   enabled: !!user && user.role === 1
  // })

  const adminNavItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Môn học', path: '/admin/subjects', icon: BookOpen },
    { name: 'Duyệt gia sư', path: '/admin/pending-tutors', icon: UserCheck },
    { name: 'Quản lý Đánh giá', path: '/admin/reviews', icon: MessageSquare },
    { name: 'Quản lý Người dùng', path: '/admin/users', icon: Users },
  ]

  const tutorNavItems = [
    { name: 'Dashboard', path: '/tutor/dashboard', icon: LayoutDashboard },
    { name: 'Lịch dạy', path: '/settings/availabilities', icon: Calendar },
    { name: 'Tiến độ học tập', path: '/tutor-progress', icon: TrendingUp },
    { name: 'Hồ sơ cá nhân', path: '/settings/profile', icon: User },
    { name: 'Cài đặt tài khoản', path: '/settings/password', icon: Settings },
  ]

  const commonSettings = [
    { name: 'Hồ sơ cá nhân', path: '/settings/profile', icon: User },
    { name: 'Đổi mật khẩu', path: '/settings/password', icon: Settings },
  ]

  const studentNavItems = [
    { name: 'Khám phá Gia sư', path: '/tutors', icon: Search },
    { name: 'Lớp học của tôi', path: '/bookings', icon: Calendar },
    { name: 'Tiến độ học tập', path: '/my-progress', icon: TrendingUp },
    { name: 'Hồ sơ cá nhân', path: '/settings/profile', icon: User },
    { name: 'Cài đặt tài khoản', path: '/settings/password', icon: Settings },
  ]

  let navItems: any[] = []
  if (user?.role === 0) {
    navItems = [...adminNavItems, ...commonSettings]
  } else if (user?.role === 1) {
    navItems = tutorNavItems
  } else if (user?.role === 2) {
    navItems = studentNavItems
  }

  const handleLogout = () => {
    queryClient.clear()
    logout()
    window.location.href = '/login'
  }

  return (
    <div className="flex h-screen w-full bg-[#f4f5f0] dark:bg-[#0b0d14] text-gray-900 dark:text-slate-100 overflow-hidden font-sans transition-colors duration-200">
      
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside 
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0 flex flex-col bg-white dark:bg-[#0f111a] border-r border-gray-200/60 dark:border-[#1e2235]",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-20 flex items-center px-6 justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-full bg-[#046a38] flex items-center justify-center text-white shadow-md shadow-[#046a38]/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-gray-900 dark:text-white text-lg font-black tracking-tight">{t('app.name')}</span>
          </div>
          <button className="lg:hidden text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1.5 custom-scrollbar">
          <div className="text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2 px-3">MENU</div>
          {navItems.map((item, index) => {
            const isActive = location.pathname.startsWith(item.path)
            const Icon = item.icon
            return (
              <NavLink 
                key={index} 
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all duration-200 group",
                  isActive 
                    ? "bg-[#046a38] text-white shadow-md shadow-[#046a38]/25" 
                    : "text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-slate-200"
                )}
              >
                <Icon className={clsx("w-5 h-5 flex-shrink-0 transition-colors", isActive ? "text-white" : "text-gray-500 dark:text-slate-500 group-hover:text-gray-700 dark:group-hover:text-slate-300")} />
                <span className="flex-1">{item.name}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="px-4 py-4 border-t border-gray-100 dark:border-[#1e2235]">
          <div className="text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2 px-3">GENERAL</div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-full text-sm font-semibold text-gray-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 transition-all duration-200"
          >
            <LogOut className="w-5 h-5 text-gray-400 group-hover:text-rose-600" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f4f5f0] dark:bg-[#0b0d14]">
        
        <header className="h-20 flex items-center justify-between px-6 lg:px-10 bg-[#f4f5f0] dark:bg-[#141724] z-30 transition-colors duration-200">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-200/60 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="hidden md:flex items-center bg-white dark:bg-[#0b0d14] border border-gray-200/80 dark:border-[#202436] rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-[#046a38]/20 focus-within:border-[#046a38] transition-all w-80 shadow-sm">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Tìm kiếm..." 
                className="bg-transparent border-none outline-none text-sm w-full text-gray-800 dark:text-slate-200 placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* TODO: Module 9 */}
            {/* {user?.role === 1 && (
              <button
                onClick={() => navigate('/wallet')}
                className="flex items-center gap-1.5 px-3.5 h-10 text-sm font-bold text-[#046a38] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 rounded-full transition-colors border border-emerald-200/60 cursor-pointer shadow-sm"
              >
                <Wallet className="w-4 h-4 text-[#046a38]" />
                <span className="font-extrabold text-gray-900 dark:text-white">{balanceData?.creditBalance?.toLocaleString() ?? 0}</span>
              </button>
            )} */}

            {/* TODO: Module 10 */}
            {/* <NotificationsPopover /> */}

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200/80 dark:border-[#202436] bg-white dark:bg-[#0b0d14] hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-300 transition-all cursor-pointer shadow-sm"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#046a38]" />
              )}
            </button>

            <select
              aria-label="Language"
              value={i18n.resolvedLanguage}
              onChange={(e) => void i18n.changeLanguage(e.target.value)}
              className="h-10 rounded-full border border-gray-200/80 dark:border-[#202436] bg-white dark:bg-[#0b0d14] hover:bg-gray-100 px-3 text-xs font-bold text-gray-700 dark:text-slate-300 outline-none transition-colors cursor-pointer shadow-sm"
            >
              {supportedLocales.map((l) => (
                <option key={l} value={l} className="bg-white dark:bg-[#141724] text-gray-900 dark:text-slate-100">
                  {l.toUpperCase()}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 pl-2 cursor-pointer" onClick={() => navigate('/settings/profile')}>
              <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden border-2 border-white shadow-sm">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-[#046a38] text-white flex items-center justify-center font-bold text-sm">
                    {user?.name?.[0] || 'U'}
                  </div>
                )}
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">{user?.name || 'User'}</p>
                <p className="text-[10px] text-gray-400 dark:text-slate-400">{user?.email || 'user@gmail.com'}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 lg:px-10 pb-8 pt-2 bg-[#f4f5f0] dark:bg-[#0b0d14]">
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={<div className="flex h-full items-center justify-center py-12"><Spinner /></div>}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}

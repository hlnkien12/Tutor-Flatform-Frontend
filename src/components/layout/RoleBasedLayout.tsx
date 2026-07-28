import { useAuthStore } from '@/features/auth/auth.store'
import { MainLayout } from './MainLayout'
import { DashboardLayout } from './DashboardLayout'
import { UserRole } from '@/features/auth/auth.types'

export function RoleBasedLayout() {
  const { user } = useAuthStore()

  // Admin (0), Tutor (1), and Student (2) use Dashboard Layout (Sidebar)
  if (user?.role === UserRole.Admin || user?.role === UserRole.Tutor || user?.role === UserRole.Student) {
    return <DashboardLayout />
  }

  // Guests use Main Layout (Top Navbar)
  return <MainLayout />
}

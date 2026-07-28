import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RoleBasedLayout } from '@/components/layout/RoleBasedLayout'
import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ForbiddenPage } from '@/pages/ForbiddenPage'

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })))
const UsersListPage = lazy(() => import('@/features/users/UsersListPage').then((m) => ({ default: m.UsersListPage })))

// Auth Pages
const LoginPage = lazy(() => import('@/features/auth/LoginPage').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })))
const ChangePasswordPage = lazy(() => import('@/features/auth/ChangePasswordPage').then((m) => ({ default: m.ChangePasswordPage })))

export const router = createBrowserRouter([
  // Public Routes (No Layout)
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/403', element: <ForbiddenPage /> },

  // Main App Routes (Wrapped in RoleBasedLayout)
  {
    element: <RoleBasedLayout />,
    children: [
      { index: true, element: <HomePage /> },
      
      // Protected Routes (Require Login)
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'settings/password', element: <ChangePasswordPage /> },
          
          // Require Admin Role (0)
          {
            element: <ProtectedRoute allowedRoles={[0]} />,
            children: [
              { path: 'admin/users', element: <UsersListPage /> },
            ]
          }
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

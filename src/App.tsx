import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthProvider from '@/components/AuthProvider'
import { GuestRoute, ProtectedRoute } from '@/components/RouteGuards'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import SiteLayout from '@/layouts/SiteLayout'
import HomePage from '@/pages/HomePage'

const LegalPage = lazy(() => import('@/pages/LegalPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const NewPasswordPage = lazy(() => import('@/pages/NewPasswordPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const ClassesPage = lazy(() => import('@/pages/panel/ClassesPage'))
const ProfilePage = lazy(() => import('@/pages/panel/ProfilePage'))
const ProgressPage = lazy(() => import('@/pages/panel/ProgressPage'))
const RecoverPage = lazy(() => import('@/pages/RecoverPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="legal" element={<LegalPage />} />

            <Route element={<GuestRoute />}>
              <Route element={<AuthLayout />}>
                <Route path="ingresar" element={<LoginPage />} />
                <Route path="registro" element={<RegisterPage />} />
                <Route path="recuperar" element={<RecoverPage />} />
              </Route>
            </Route>

            {/* Fuera de GuestRoute: el enlace de recuperación ya trae una sesión. */}
            <Route element={<AuthLayout />}>
              <Route path="nueva-contrasena" element={<NewPasswordPage />} />
            </Route>

            <Route path="panel" element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route index element={<Navigate to="perfil" replace />} />
                <Route path="perfil" element={<ProfilePage />} />
                <Route path="progreso" element={<ProgressPage />} />
                <Route path="clases" element={<ClassesPage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

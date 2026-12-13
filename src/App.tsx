import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthProvider from '@/components/AuthProvider'
import { GuestRoute, ProtectedRoute } from '@/components/RouteGuards'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import SiteLayout from '@/layouts/SiteLayout'
import HomePage from '@/pages/HomePage'
import LegalPage from '@/pages/LegalPage'
import LoginPage from '@/pages/LoginPage'
import NotFoundPage from '@/pages/NotFoundPage'
import ClassesPage from '@/pages/panel/ClassesPage'
import ProfilePage from '@/pages/panel/ProfilePage'
import ProgressPage from '@/pages/panel/ProgressPage'
import RegisterPage from '@/pages/RegisterPage'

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
              </Route>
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

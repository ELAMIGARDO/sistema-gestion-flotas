import { Navigate, Route, Routes } from 'react-router-dom'
import Login from '@/features/auth/pages/Login'
import Dashboard from '@/features/dashboard/pages/Dashboard'
import MainLayout from '@/components/layout/MainLayout'
import ModulePage from '@/components/ui/ModulePage'
import { modules } from '@/mocks/moduleConfig'
import { useAuth } from '@/features/auth/hooks/AuthContext'
import ProtectedRoute from './router/ProtectedRoute'

export default function App() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        {modules.map(module => <Route key={module.path} path={module.path} element={<ModulePage module={module} />} />)}
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  )
}

import { Navigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/features/auth/hooks/AuthContext'

export default function AppProviders({ children }) {
  return (
    <BrowserRouter>
      <AuthProvider>
        {children}
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </BrowserRouter>
  )
}

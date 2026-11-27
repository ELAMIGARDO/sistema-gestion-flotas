import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/auth/Login'
import Dashboard from './pages/dashboard/Dashboard'
import MainLayout from './components/layout/MainLayout'
import ModulePage from './pages/modules/ModulePage'
import { modules } from './data/moduleConfig'
import { useAuth } from './context/AuthContext'

function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/" element={<Protected><MainLayout /></Protected>}>
        <Route index element={<Dashboard />} />
        {modules.map(module => <Route key={module.path} path={module.path} element={<ModulePage module={module} />} />)}
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  )
}

import { Bell, ChevronDown } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/AuthContext'
import { modules } from '@/mocks/moduleConfig'

export default function Header() {
  const location = useLocation()
  const { user } = useAuth()
  const current = modules.find(m => location.pathname === `/${m.path}`)
  const today = new Intl.DateTimeFormat('es-PE',{day:'2-digit',month:'short',year:'numeric'}).format(new Date())
  return <header className="topbar">
    <div className="breadcrumbs"><span>Sistema</span><span className="crumb-sep">›</span><b>{current?.title || 'Dashboard'}</b></div>
    <div className="topbar-right"><span className="today">{today}</span><button className="icon-button" aria-label="Notificaciones"><Bell size={18}/></button><span className="topbar-divider"/><div className="user-chip"><span className="avatar">{(user?.name || 'UD').slice(0,2).toUpperCase()}</span><span><b>{user?.name || 'Usuario demo'}</b><small>{user?.role || 'Encargado'}</small></span><ChevronDown size={15}/></div></div>
  </header>
}

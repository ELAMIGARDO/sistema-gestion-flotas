import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Truck, UsersRound, Route, Wallet, Wrench, Search, ShieldCheck, LogOut } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/AuthContext'

const links = [
  {to:'/',label:'Inicio',icon:LayoutDashboard,end:true},
  {to:'/vehiculos',label:'Vehículos',icon:Truck},
  {to:'/conductores',label:'Conductores',icon:UsersRound},
  {to:'/viajes',label:'Viajes',icon:Route},
  {to:'/gastos',label:'Gastos',icon:Wallet},
  {to:'/mantenimientos',label:'Mantenimientos',icon:Wrench},
  {to:'/consultas',label:'Consultas',icon:Search}
]

export default function Sidebar() {
  const { logout } = useAuth()
  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Truck size={21}/></span><span><b>Flota / SGFV</b><small>SISTEMA DE GESTIÓN</small></span></div>
    <div className="nav-caption">MENÚ PRINCIPAL</div>
    <nav className="nav-list">
      {links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{label}</span></NavLink>)}
    </nav>
    <div className="sidebar-profile"><ShieldCheck size={18}/><div><b>Encargado</b><small>Acceso a todos los módulos</small></div></div>
    <div className="sidebar-spacer"/>
    <button className="logout-link" onClick={logout}><LogOut size={17}/> Cerrar sesión</button>
    <small className="sidebar-footer">ENTORNO DE DEMOSTRACIÓN</small>
  </aside>
}

import { useState } from 'react'
import { ArrowRight, ChartNoAxesCombined, Eye, EyeOff, LockKeyhole, MapPin, ShieldCheck, Truck, UserRound, Warehouse, Route } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/features/auth/hooks/AuthContext'

export default function Login() {
  const [username,setUsername] = useState('operaciones.demo')
  const [password,setPassword] = useState('')
  const [show,setShow] = useState(false)
  const [loading,setLoading] = useState(false)
  const {login} = useAuth()
  const navigate = useNavigate()
  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    try { await login({username,password}); toast.success('Bienvenido al sistema'); navigate('/') }
    catch(err) { toast.error(err.message || 'No se pudo iniciar sesión') }
    finally { setLoading(false) }
  }
  return <div className="login-page">
    <div className="login-card">
      <section className="login-presentation">
        <div className="brand login-brand"><span className="brand-mark"><Truck size={24}/></span><b>Flota / SGFV</b></div>
        <div className="login-promise"><h1>Sistema de Gestión de Flotas Vehiculares</h1><p>Cada vehículo, cada viaje y cada recurso. Toda tu operación en un solo lugar.</p></div>
        <div className="fleet-illustration">
          <div className="illustration-caption"><span>UNA FLOTA CONECTADA</span><i/></div>
          <div className="route-visual"><Warehouse size={30}/><span className="route-dashes"/><MapPin size={28}/></div>
          <div className="capabilities"><span><Truck size={15}/> Vehículos</span><span><Route size={15}/> Viajes</span><span><ChartNoAxesCombined size={15}/> Control</span></div>
        </div>
        <small className="login-slogan">CONTROL, TRAZABILIDAD Y MEJORES DECISIONES</small>
      </section>
      <section className="login-form-side">
        <div className="login-welcome"><span>BIENVENIDO A TU ESPACIO</span><h2>Inicia sesión</h2><p>Ingresa tus credenciales para gestionar la flota.</p></div>
        <form onSubmit={submit}>
          <label className="form-field"><span>Usuario</span><div className="input-with-icon"><UserRound size={16}/><input value={username} onChange={e=>setUsername(e.target.value)} autoComplete="username" required/></div></label>
          <label className="form-field"><span>Contraseña</span><div className="input-with-icon"><LockKeyhole size={16}/><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" placeholder="Ingresa tu contraseña" required/><button type="button" onClick={()=>setShow(v=>!v)} aria-label="Mostrar contraseña">{show?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label>
          <button className="show-password" type="button" onClick={()=>setShow(v=>!v)}><span className={`fake-checkbox ${show?'checked':''}`}/>{show?'Ocultar contraseña':'Mostrar contraseña'}</button>
          <button className="btn btn-primary login-submit" disabled={loading}>{loading?'Ingresando...':'Iniciar sesión'} <ArrowRight size={17}/></button>
        </form>
        <div className="login-help"><ShieldCheck size={15}/> Acceso exclusivo para personal autorizado.</div>
      </section>
    </div>
    <p className="login-footer">Proyecto universitario · Entorno de demostración · Todos los datos son ficticios</p>
  </div>
}

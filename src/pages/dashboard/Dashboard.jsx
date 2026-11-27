import { ArrowUpRight, CheckCircle2, Truck, UsersRound, Route, Wallet, Wrench, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { dashboardData } from '../../data/demoData'
import StatusBadge from '../../components/common/StatusBadge'

const icons = {truck:Truck,check:CheckCircle2,users:UsersRound,route:Route,wallet:Wallet,wrench:Wrench}
export default function Dashboard() {
  return <div className="dashboard-page">
    <div className="page-heading"><div><h1>Resumen de operaciones</h1><p>Una vista general de tu flota, sus recursos y las operaciones.</p></div><Link to="/consultas" className="btn btn-primary"><ArrowUpRight size={16}/> Ver consultas</Link></div>
    <div className="stats-grid">{dashboardData.stats.map(item=>{const Icon=icons[item.icon];return <article className="stat-card" key={item.label}><div className={`stat-icon ${item.tone}`}><Icon size={19}/></div><span className="stat-label">{item.label}</span><strong>{item.value}</strong><small>{item.hint}</small></article>})}</div>
    <div className="dashboard-panels">
      <section className="panel fleet-panel"><div className="panel-heading"><div><h2>Estado de la flota</h2><p>Distribución de vehículos registrados</p></div><Link to="/vehiculos">Ver vehículos</Link></div><div className="fleet-bar"><span/><span/><span/></div><div className="fleet-legend"><div><i className="dot green"/> Activo <b>18 unidades</b><small>75%</small></div><div><i className="dot orange"/> En taller <b>4 unidades</b><small>17%</small></div><div><i className="dot gray"/> Inactivo <b>2 unidades</b><small>8%</small></div></div></section>
      <section className="panel alerts-panel"><div className="panel-heading"><div><h2>Vehículos en taller</h2><p>Unidades que requieren seguimiento</p></div><Link to="/mantenimientos">Ver todos</Link></div><div className="alert-item"><span className="alert-symbol"><AlertTriangle size={17}/></span><div><b>BCD-456 · Sistema de frenos</b><small>Ingreso: 24 nov 2026 · Revisión pendiente</small></div><StatusBadge status="En taller"/></div><div className="alert-item"><span className="alert-symbol"><Wrench size={17}/></span><div><b>LMN-210 · Cambio de embrague</b><small>Ingreso: 22 nov 2026 · En evaluación</small></div><StatusBadge status="En taller"/></div></section>
    </div>
    <section className="panel recent-panel"><div className="panel-heading"><div><h2>Viajes recientes</h2><p>Últimos movimientos registrados</p></div><Link to="/viajes">Ver todos los viajes <ArrowUpRight size={14}/></Link></div><div className="table-wrap"><table className="data-table"><thead><tr><th>CÓDIGO</th><th>VEHÍCULO</th><th>CONDUCTOR</th><th>RECORRIDO</th><th>FECHA</th><th>ESTADO</th></tr></thead><tbody>{dashboardData.recentTrips.map(t=><tr key={t.code}><td className="strong-cell">{t.code}</td><td>{t.plate}</td><td>{t.driver}</td><td>{t.route}</td><td>{t.date}</td><td><StatusBadge status={t.status}/></td></tr>)}</tbody></table></div></section>
    <div className="dashboard-footnote"><span>Datos de demostración</span><span>Actualizado para la vista de ejemplo</span></div>
  </div>
}

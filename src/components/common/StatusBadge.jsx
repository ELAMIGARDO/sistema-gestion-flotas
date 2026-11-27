export default function StatusBadge({status}) {
  const value = String(status || 'Sin estado').toLowerCase()
  let tone = 'neutral'
  if (['activo','disponible','finalizado'].includes(value)) tone = 'success'
  else if (['en curso','programado'].includes(value)) tone = 'info'
  else if (['en taller','no disponible','inactivo'].includes(value)) tone = 'warning'
  return <span className={`status-badge ${tone}`}><i/> {status}</span>
}

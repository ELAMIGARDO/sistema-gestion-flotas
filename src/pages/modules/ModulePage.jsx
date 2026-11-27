import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, SlidersHorizontal, X, FileDown, Eye, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import Modal from '../../components/common/Modal'
import ResourceForm from '../../components/common/ResourceForm'
import DataTable from '../../components/common/DataTable'
import StatusBadge from '../../components/common/StatusBadge'

function useModuleRows(module) {
  const storageKey = `sgfv_${module.key}`
  const [rows,setRows] = useState(() => {
    try { const saved=localStorage.getItem(storageKey); return saved?JSON.parse(saved):module.seed }
    catch { return module.seed }
  })
  useEffect(()=>localStorage.setItem(storageKey,JSON.stringify(rows)),[rows,storageKey])
  return [rows,setRows]
}

export default function ModulePage({module}) {
  const [rows,setRows] = useModuleRows(module)
  const [query,setQuery] = useState('')
  const [status,setStatus] = useState('Todos')
  const [modal,setModal] = useState(null)
  const [selected,setSelected] = useState(null)
  const [category,setCategory] = useState('Todos')
  const filtered = useMemo(()=>rows.filter(row=>{
    const text=Object.values(row).join(' ').toLowerCase()
    const matches=text.includes(query.toLowerCase())
    const state=row.estado || row.disponibilidad || 'Todos'
    const matchesStatus=status==='Todos'||state===status
    const matchesCategory=category==='Todos'||row.modulo===category
    return matches&&matchesStatus&&matchesCategory
  }),[rows,query,status,category])
  const openCreate=()=>{setSelected(null);setModal('form')}
  const openEdit=row=>{setSelected(row);setModal('form')}
  const save=form=>{
    if(selected) setRows(old=>old.map(r=>r===selected?form:r))
    else setRows(old=>[{...form,id:crypto.randomUUID?.()||Date.now()},...old])
    setModal(null)
  }
  const remove=row=>{
    if(window.confirm(`¿Deseas eliminar este registro?`)){
      setRows(old=>old.filter(r=>r!==row))
      toast.success('Registro eliminado')
    }
  }
  const view=row=>{setSelected(row);setModal('detail')}
  const statusOptions=[...new Set(rows.map(r=>r.estado||r.disponibilidad).filter(Boolean))]
  const isConsultas=module.key==='consultas'
  const columns=module.columns
  return <div className="module-page">
    <div className="page-heading"><div><h1>{module.title}</h1><p>{module.description}</p></div>{!isConsultas&&<button className="btn btn-primary" onClick={openCreate}><Plus size={16}/> Registrar {module.singular}</button>}</div>
    {isConsultas&&<div className="category-tabs">{['Todos','Vehículos','Conductores','Viajes','Gastos','Mantenimientos'].map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>}
    {module.key==='gastos'&&<div className="summary-strip"><div><small>Suma de gastos</small><strong>S/ {rows.reduce((a,r)=>a+Number(r.monto||0),0).toLocaleString('es-PE',{minimumFractionDigits:2})}</strong><span>Registros en esta vista</span></div><WalletGlyph/></div>}
    <section className="panel module-table-panel">
      <div className="filters-row"><div className="search-box"><Search size={16}/><input placeholder={module.searchPlaceholder} value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')}><X size={14}/></button>}</div>
        <select value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option>{statusOptions.map(s=><option key={s}>{s}</option>)}</select>
        <button className="btn btn-ghost filter-button" onClick={()=>{setQuery('');setStatus('Todos');setCategory('Todos')}}><SlidersHorizontal size={15}/> Limpiar filtros</button>
      </div>
      <div className="table-title-row"><div><h2>{isConsultas?'Resultados de consulta':`${module.plural.charAt(0).toUpperCase()+module.plural.slice(1)} registrados`}</h2><p>{filtered.length} registros encontrados</p></div><span className="table-helper">Selecciona una fila para consultar sus acciones</span></div>
      <DataTable columns={columns} rows={filtered} onEdit={!isConsultas?openEdit:undefined} onDelete={!isConsultas?remove:undefined} onView={view}/>
      <div className="table-pagination"><span>Mostrando {filtered.length} de {rows.length} registros</span><div><button disabled>‹</button><b>1</b><button disabled>›</button></div></div>
    </section>
    {!isConsultas&&<div className="module-bottom-grid"><section className="panel helper-panel"><h3>Registro rápido</h3><p>Utiliza el botón de registro para agregar un nuevo elemento. Los campos obligatorios están marcados con asterisco.</p><button className="btn btn-primary" onClick={openCreate}><Plus size={15}/> Registrar {module.singular}</button></section><section className="panel helper-panel detail-helper"><h3>Detalle del módulo</h3><p>Los cambios de esta versión se conservan en el navegador como datos de demostración. La conexión con MySQL se realizará mediante la API de Spring Boot.</p><span className="info-tag">Modo de demostración</span></section></div>}
    {modal==='form'&&<Modal title={selected?`Editar ${module.singular}`:`Registrar ${module.singular}`} subtitle="Completa la información solicitada." onClose={()=>setModal(null)}><ResourceForm fields={module.fields} initial={selected} onCancel={()=>setModal(null)} onSave={save} submitLabel={selected?'Guardar cambios':'Guardar registro'}/></Modal>}
    {modal==='detail'&&selected&&<Modal title="Detalle del registro" subtitle="Información registrada en el sistema." onClose={()=>setModal(null)}><div className="detail-grid">{Object.entries(selected).filter(([k])=>k!=='id').map(([k,v])=><div key={k}><small>{k.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())}</small><b>{String(v)}</b></div>)}</div><div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setModal(null)}>Cerrar</button>{!isConsultas&&<button className="btn btn-primary" onClick={()=>{setModal('form')}}><Pencil size={15}/> Editar</button>}</div></Modal>}
  </div>
}

function WalletGlyph(){return <span className="summary-icon"><FileDown size={20}/></span>}

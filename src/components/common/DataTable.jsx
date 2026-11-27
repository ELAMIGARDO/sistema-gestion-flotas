import { Eye, Pencil, Trash2 } from 'lucide-react'
import StatusBadge from './StatusBadge'

const format = (value,column) => {
  if (column.format==='currency') return `S/ ${Number(value||0).toLocaleString('es-PE',{minimumFractionDigits:2})}`
  return value || '—'
}
export default function DataTable({columns,rows,onEdit,onDelete,onView}) {
  return <div className="table-wrap"><table className="data-table"><thead><tr>{columns.map(c=><th key={c.key}>{c.label}</th>)}{(onEdit||onDelete||onView)&&<th className="actions-heading">Acciones</th>}</tr></thead>
    <tbody>{rows.length===0?<tr><td colSpan={columns.length+1} className="empty-state">No se encontraron registros.</td></tr>:rows.map((row,index)=><tr key={row.id ?? row.placa ?? row.dni ?? row.codigo ?? index}>
      {columns.map(c=><td key={c.key}>{c.type==='status'?<StatusBadge status={row[c.key]}/>:format(row[c.key],c)}</td>)}
      {(onEdit||onDelete||onView)&&<td><div className="row-actions">{onView&&<button title="Ver detalle" onClick={()=>onView(row)}><Eye size={16}/></button>}{onEdit&&<button title="Editar" onClick={()=>onEdit(row)}><Pencil size={16}/></button>}{onDelete&&<button title="Eliminar" className="danger-action" onClick={()=>onDelete(row)}><Trash2 size={16}/></button>}</div></td>}
    </tr>)}</tbody></table></div>
}

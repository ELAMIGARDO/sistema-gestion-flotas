import { useState } from 'react'
import { toast } from 'sonner'

export default function ResourceForm({fields,initial,onCancel,onSave,submitLabel='Guardar'}) {
  const [form,setForm] = useState(() => Object.fromEntries(fields.map(f=>[f.name,initial?.[f.name] ?? (f.type==='select' ? f.options?.[0] || '' : '')])))
  const [error,setError] = useState('')
  const change = (name,value) => setForm(old=>({...old,[name]:value}))
  const submit = e => {
    e.preventDefault()
    const missing = fields.find(f=>f.required && !String(form[f.name] ?? '').trim())
    if (missing) { setError(`Completa el campo ${missing.label}.`); return }
    onSave(form)
    toast.success(initial ? 'Registro actualizado' : 'Registro guardado')
  }
  return <form className="resource-form" onSubmit={submit}>
    <div className="form-grid">
      {fields.map(field=><label key={field.name} className={`form-field ${field.type==='textarea'?'span-2':''}`}>
        <span>{field.label}{field.required&&<em> *</em>}</span>
        {field.type==='select' ? <select value={form[field.name]} onChange={e=>change(field.name,e.target.value)}>{field.options.map(o=><option key={o}>{o}</option>)}</select>
        : field.type==='textarea' ? <textarea rows="3" placeholder={field.placeholder} value={form[field.name]} onChange={e=>change(field.name,e.target.value)}/>
        : <input type={field.type||'text'} placeholder={field.placeholder} value={form[field.name]} onChange={e=>change(field.name,e.target.value)}/>}
      </label>)}
    </div>
    {error&&<p className="form-error">{error}</p>}
    <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button><button className="btn btn-primary" type="submit">{submitLabel}</button></div>
  </form>
}

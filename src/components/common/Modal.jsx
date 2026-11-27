import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({title,subtitle,children,onClose}) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown',onKey)
    return () => window.removeEventListener('keydown',onKey)
  },[onClose])
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <section className="modal">
      <div className="modal-header"><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
      {children}
    </section>
  </div>
}

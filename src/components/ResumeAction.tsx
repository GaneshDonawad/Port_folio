import { useId, useState } from 'react'
import { FileText } from 'lucide-react'
import { profile } from '../data/portfolio'

const documents = import.meta.glob('/public/documents/*.pdf', { eager: true, query: '?url', import: 'default' })

const localResumeUrl = documents[`/public${profile.resume}`] ? profile.resume : undefined

export function ResumeAction({ showAvailability = false, assetUrl = localResumeUrl }: { showAvailability?: boolean; assetUrl?: string }) {
  const [open, setOpen] = useState(false)
  const informationId = useId()
  if (assetUrl) return <a href={assetUrl} className="text-action" download aria-label="Download Ganesh Donawad résumé (PDF)"><FileText size={16} /> Download résumé (PDF)</a>
  if (showAvailability) return <div className="resume-availability"><p>The résumé PDF has not been added yet.</p><a className="text-action" href={`mailto:${profile.email}?subject=Resume%20request`}>Request résumé by email</a></div>
  return <div className="resume-action">
    <button className="text-action" aria-expanded={open} aria-controls={informationId} onClick={() => setOpen(!open)} onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}><FileText size={16} /> Résumé</button>
    {open && <div className="resume-note" id={informationId} role="status">The résumé will be added soon. <a href={`mailto:${profile.email}?subject=Resume%20request`}>Request it by email</a>.</div>}
  </div>
}

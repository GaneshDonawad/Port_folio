import { useState } from 'react'
import { FileText, ImageIcon, ExternalLink } from 'lucide-react'
import type { ExperienceAttachment as Attachment } from '../types/experience'

export function ExperienceAttachment({ attachment, assetUrl }: { attachment: Attachment; assetUrl?: string }) {
  const [failed, setFailed] = useState(false)
  const available = Boolean(assetUrl)
  const Icon = attachment.kind === 'image' ? ImageIcon : FileText

  return <figure className={`experience-attachment ${available && !failed ? 'has-asset' : 'awaiting-asset'}`}>
    {available && !failed ? attachment.kind === 'image' ?
      <a href={assetUrl} target="_blank" rel="noreferrer" aria-label={`View ${attachment.label} (opens in new tab)`}>
        <img src={assetUrl} alt={attachment.alt || attachment.label} loading="lazy" onError={() => setFailed(true)} />
      </a> : <div className="experience-document-ready"><FileText size={30} strokeWidth={1.3} /><span className="mono">PDF DOCUMENT</span></div>
      : <div className="experience-asset-placeholder"><Icon size={29} strokeWidth={1.2} aria-hidden="true" /><span className="mono">{failed ? 'IMAGE UNAVAILABLE' : attachment.kind === 'image' ? 'PHOTOGRAPH NOT PROVIDED' : 'DOCUMENT NOT PROVIDED'}</span></div>}
    <figcaption>
      <h3>{attachment.label}</h3>
      {available && !failed ? <div className="experience-asset-actions"><a href={assetUrl} target="_blank" rel="noreferrer">{attachment.kind === 'pdf' ? 'Open PDF' : 'View photograph'}<ExternalLink size={14} /><span className="sr-only"> (opens in new tab)</span></a><a href={assetUrl} download>Download<span className="sr-only"> {attachment.label}</span></a></div>
        : <p>{failed ? 'This photograph could not be loaded. Its supporting image needs to be checked.' : attachment.description}</p>}
      {available && attachment.label === 'Internship offer letter' && <p>An offer letter documents an offer; it is not an internship completion certificate.</p>}
    </figcaption>
  </figure>
}

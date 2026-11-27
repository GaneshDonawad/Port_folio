import { useState } from 'react'
import { FileText, ImageIcon } from 'lucide-react'
import type { EvidenceFile } from '../types/learning'
import { ProjectGallery } from './ProjectGallery'
import { availableEvidence } from '../utils/learningAssets'

export function EvidenceViewer({ files, context, imageDescription, availableFiles = availableEvidence(files) }: { files: EvidenceFile[]; context: string; imageDescription: string; availableFiles?: EvidenceFile[] }) {
  const [preview, setPreview] = useState<string | null>(null)
  const images = availableFiles.filter(file => file.kind === 'image')
  const documents = availableFiles.filter(file => file.kind === 'pdf')
  return <div className="evidence-viewer">
    <div className="learning-evidence-group"><h3><ImageIcon size={18} /> {context === 'credential' ? 'Certificate image' : 'Photographs & gallery'}</h3>{images.length ? <ProjectGallery contextLabel={context} media={images.map(file => ({ src: file.src, alt: file.label, caption: file.label }))} missingDescription={imageDescription} /> : <div className="learning-evidence-missing"><ImageIcon size={25} strokeWidth={1.2} /><div><span className="mono">IMAGE NOT PROVIDED</span><p>{imageDescription}</p></div></div>}</div>
    <div className="learning-evidence-group"><h3><FileText size={18} /> Supporting documents</h3>{documents.length ? documents.map(file => <div className="learning-pdf" key={file.src}><h4>{file.label}</h4><div className="learning-file-actions"><button onClick={() => setPreview(preview === file.src ? null : file.src)} aria-expanded={preview === file.src} aria-controls={`pdf-${file.src.replaceAll(/[^a-z0-9]/gi, '-')}`}>{preview === file.src ? 'Hide PDF preview' : 'Preview PDF'}</button><a href={file.src} target="_blank" rel="noreferrer">Open PDF<span className="sr-only"> (opens in new tab)</span></a><a href={file.src} download>Download PDF</a></div>{preview === file.src && <div className="learning-pdf-preview" id={`pdf-${file.src.replaceAll(/[^a-z0-9]/gi, '-')}`}><iframe src={file.src} title={`${file.label} PDF preview`} /><p>If your browser cannot display the PDF, use the open or download link above.</p></div>}</div>) : <div className="learning-evidence-missing"><FileText size={25} strokeWidth={1.2} /><div><span className="mono">DOCUMENT NOT PROVIDED</span><p>No supporting PDF has been supplied for this {context}. A document will be available here when a genuine file is added.</p></div></div>}</div>
  </div>
}

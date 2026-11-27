import { useRef, useState } from 'react'
import { ImageIcon, X } from 'lucide-react'
import type { ProjectMedia } from '../types/project'

export function ProjectGallery({ media, missingDescription, contextLabel = 'project' }: { media: ProjectMedia[]; missingDescription: string; contextLabel?: string }) {
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState<string[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  const available = media.filter(item => !failed.includes(item.src))
  const current = Math.min(active, available.length - 1)
  const selected = available[current]
  if (!selected) return <div className="project-media-missing"><ImageIcon size={32} strokeWidth={1.2} /><div><h3>Actual {contextLabel} media is still to come.</h3><p>{failed.length ? `The supplied image could not be loaded. Other ${contextLabel} details remain available.` : missingDescription}</p></div></div>

  function change(index: number) { setActive((index + available.length) % available.length) }
  return <div className="project-gallery" onKeyDown={event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); change(current + 1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); change(current - 1) }
  }}>
    <figure><button className="gallery-enlarge" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${selected.alt}`}><img src={selected.src} alt={selected.alt} loading="lazy" onError={() => setFailed(previous => [...previous, selected.src])} /></button><figcaption>{selected.caption}</figcaption></figure>
    <div className="gallery-controls"><button onClick={() => change(current - 1)} disabled={available.length < 2}>Previous image</button><span role="status">Image {current + 1} of {available.length}</span><button onClick={() => change(current + 1)} disabled={available.length < 2}>Next image</button></div>
    {available.length > 1 && <div className="gallery-thumbnails" aria-label="Choose an image">{available.map((item, index) => <button key={item.src} onClick={() => setActive(index)} aria-label={`Show ${item.alt}`} aria-pressed={item.src === selected.src}><img src={item.src} alt="" loading="lazy" /></button>)}</div>}
    <dialog ref={dialog} className="project-image-dialog" aria-label={`Expanded ${contextLabel} image`} onClick={event => { if (event.target === dialog.current) dialog.current.close() }}><button className="gallery-close" onClick={() => dialog.current?.close()} aria-label="Close expanded image" autoFocus><X size={24} /></button><img src={selected.src} alt={selected.alt} /><p>{selected.caption}</p></dialog>
  </div>
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { useReducedMotion } from '../hooks/useReducedMotion'

const DeskBuddyScene = lazy(() => import('../three/DeskBuddyScene'))

export function DeskBuddyFallback() {
  return <svg viewBox="0 0 600 330" role="img" aria-label="Illustrative Desk Buddy enclosure concept">
    <ellipse cx="304" cy="292" rx="110" ry="12" fill="#18251e" opacity=".1" />
    <path d="M222 59 378 44 416 72 416 244 379 272 222 269Z" fill="#a8b699" stroke="#65745b" strokeWidth="2" />
    <rect x="208" y="59" width="171" height="212" rx="29" fill="#e5eadb" stroke="#7f8f71" strokeWidth="2" />
    <rect x="228" y="84" width="131" height="123" rx="13" fill="#23352a" />
    <path d="M255 137v19m72-19v19m-52 22q18 12 35-1" fill="none" stroke="#d0f15c" strokeWidth="9" strokeLinecap="round" />
    <circle cx="294" cy="237" r="12" fill="#c5d3b5" stroke="#879975" />
    <path d="m379 66 30 16M390 89v129" stroke="#6b7e5d" fill="none" />
  </svg>
}

function ConceptDiagram({ kind }: { kind: string }) {
  if (kind === 'corelink') return <div className="corelink-diagram" aria-label="Concept diagram of the recruitment workflow" role="img">
    <div className="concept-portals"><span>CANDIDATE</span><span>RECRUITER</span><span>ADMIN</span></div>
    <div className="concept-resume"><span className="concept-avatar" /><span className="concept-resume-lines"><i /><i /><i /></span><span className="mono">RESUME</span></div>
    <div className="concept-matching"><span className="mono">CoreLink</span><strong>Meaning<br />over keywords.</strong><span className="concept-matching-line" /><span className="mono">SEMANTIC MATCHING</span></div>
    <span className="concept-review mono">SCREEN / MATCH / REVIEW</span>
  </div>
  if (kind === 'water-monitoring') return <svg viewBox="0 0 650 330" role="img" aria-label="Concept diagram connecting floating water-level detection, LoRa, and cutoff">
    <path d="M85 67v191q0 28 72 28t72-28V67" fill="#e4ece2" stroke="#78917d" strokeWidth="2" /><ellipse cx="157" cy="67" rx="72" ry="19" fill="#f2f5ec" stroke="#78917d" strokeWidth="2" />
    <path d="M86 171q72 32 142 0v85q-73 33-142 0Z" fill="#bacfc1" /><ellipse cx="157" cy="171" rx="71" ry="18" fill="#d4e1d5" stroke="#8ea997" />
    <path d="M157 90v83" stroke="#4b6654" strokeWidth="3" /><ellipse cx="157" cy="170" rx="26" ry="9" fill="#d0f15c" stroke="#6f8b48" />
    <path d="M241 143h72m62 0h64" stroke="#72876a" strokeWidth="2" strokeDasharray="5 6" />
    <circle cx="344" cy="143" r="30" fill="#eef3e6" stroke="#8d9d78" /><path d="M331 143q13-16 26 0m-31-7q18-23 36 0m-24 15h12" fill="none" stroke="#668045" strokeWidth="2" />
    <rect x="440" y="108" width="126" height="70" rx="12" fill="#2d402e" /><path d="M464 143h23l21-15m0 15h34" stroke="#d0f15c" strokeWidth="3" fill="none" />
    <g fill="#52674d" fontFamily="monospace" fontSize="12" textAnchor="middle"><text x="157" y="315">FLOAT DETECTION</text><text x="344" y="208">LoRa</text><text x="503" y="208">AUTO CUTOFF</text></g>
  </svg>
  if (kind === 'customer-churn') return <div className="churn-diagram" role="img" aria-label="Concept map of churn modeling, not measured results"><span className="mono">FROM CUSTOMER DATA TO MODEL COMPARISON</span><div className="churn-pipeline"><span>Prepare<br /><small>Clean + engineer</small></span><i /><span>Balance<br /><small>SMOTE</small></span><i /><span>Compare<br /><small>Models + evaluation</small></span></div><div className="churn-metrics">{['Precision', 'Recall', 'F1', 'ROC-AUC'].map(label => <span key={label}>{label}<i /></span>)}</div><span className="mono">A WORKFLOW, NOT A PERFORMANCE CHART</span></div>
  return <svg viewBox="0 0 650 330" role="img" aria-label="Illustrative object-detection concept, not actual model output">
    <defs><pattern id="vision-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="#ffffff" strokeOpacity=".07" /></pattern></defs>
    <rect width="650" height="330" fill="url(#vision-grid)" /><path d="M80 267h490M110 267l77-113h279l64 113" stroke="#536b5e" fill="#30463d" />
    <path d="M202 155v-47l70-28 66 32v43M272 80v69m-70-41 70 30 66-26" fill="#506950" stroke="#a0b787" />
    <rect x="181" y="61" width="175" height="118" rx="3" fill="none" stroke="#d0f15c" strokeWidth="2" /><rect x="181" y="42" width="92" height="21" fill="#d0f15c" /><text x="191" y="57" fontFamily="monospace" fontSize="12" fill="#23352a">OBJECT</text>
    <ellipse cx="429" cy="190" rx="44" ry="16" fill="#647c5f" /><path d="M385 190v-49q44-33 88 0v49" fill="#718469" stroke="#a7bb92" /><ellipse cx="429" cy="141" rx="44" ry="16" fill="#a4b291" />
    <rect x="368" y="110" width="123" height="106" rx="3" fill="none" stroke="#d0f15c" strokeWidth="2" /><rect x="368" y="91" width="92" height="21" fill="#d0f15c" /><text x="378" y="106" fontFamily="monospace" fontSize="12" fill="#23352a">OBJECT</text>
    <text x="80" y="305" fontFamily="monospace" fontSize="12" fill="#b4c7ab">IMAGE / VIDEO</text><text x="459" y="305" fontFamily="monospace" fontSize="12" fill="#b4c7ab">YOLOv7 / YOLO11</text>
  </svg>
}

export function ProjectVisual({ slug }: { slug: string }) {
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [nearViewport, setNearViewport] = useState(false)
  useEffect(() => {
    if (slug !== 'esp32-desk-buddy' || reduce || !root.current) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNearViewport(true); observer.disconnect() } }, { rootMargin: '120px' })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [slug, reduce])
  return <div ref={root} className={`project-visual project-visual-${slug}`} style={{ viewTransitionName: `project-${slug}` }}>
    {slug === 'esp32-desk-buddy' ? reduce || !nearViewport ? <DeskBuddyFallback /> : <ErrorBoundary fallback={<DeskBuddyFallback />}><Suspense fallback={<DeskBuddyFallback />}><DeskBuddyScene /></Suspense></ErrorBoundary> : <ConceptDiagram kind={slug} />}
    <span className="concept-disclaimer mono">{slug === 'esp32-desk-buddy' ? 'ILLUSTRATIVE ENCLOSURE · AUDIO PLANNED' : 'CONCEPT DIAGRAM · NOT A PROJECT SCREENSHOT'}</span>
  </div>
}

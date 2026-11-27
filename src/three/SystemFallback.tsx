export function SystemFallback() {
  return <div className="system-fallback" role="img" aria-label="A static diagram of connected computation layers">
    <svg viewBox="0 0 520 440" aria-hidden="true">
      <g transform="translate(260 215) rotate(-25)">
        {[0, 1, 2, 3].map(layer => <g key={layer} transform={`translate(${layer * 15 - 25} ${layer * 34 - 65})`}>
          <path d="M-150 0 0-90 150 0 0 90Z M-100-30 50 60 M-50-60 100 30 M-100 30 50-60 M-50 60 100-30" fill="none" stroke="#536443" strokeWidth="1" />
          {[-100, -50, 0, 50, 100].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? -30 : 0} r="5" fill="#a7cc40" />)}
        </g>)}
      </g>
    </svg>
    <span className="mono">COMPUTATION LATTICE · STATIC VIEW</span>
  </div>
}

import { useRef, useState, type PointerEvent } from 'react'

export function BotaoMagnetico() {
  const area = useRef<HTMLDivElement>(null)
  const [d, setD] = useState({ x: 0, y: 0, solto: true })

  function mover(e: PointerEvent) {
    const r = area.current!.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.35
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35
    setD({ x, y, solto: false })
  }

  return (
    <div className="mag-area" ref={area} onPointerMove={mover} onPointerLeave={() => setD({ x: 0, y: 0, solto: true })}>
      <button
        className={`mag-botao${d.solto ? ' solto' : ''}`}
        style={{ transform: `translate(${d.x}px, ${d.y}px)` }}
        aria-label="Avançar"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" style={{ transform: `translate(${d.x * 0.3}px, ${d.y * 0.3}px)` }}>
          <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

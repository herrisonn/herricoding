import { useRef, useState, type PointerEvent } from 'react'

// Etiqueta de ativo com dados sintéticos.
export function EtiquetaInclinavel() {
  const ref = useRef<HTMLDivElement>(null)
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, ativo: false })

  function mover(e: PointerEvent) {
    const r = ref.current!.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setT({ rx: (0.5 - py) * 18, ry: (px - 0.5) * 22, gx: px * 100, gy: py * 100, ativo: true })
  }

  return (
    <div className="incl-area" onPointerMove={mover} onPointerLeave={() => setT({ rx: 0, ry: 0, gx: 50, gy: 50, ativo: false })}>
      <div
        ref={ref}
        className={`incl${t.ativo ? ' ativo' : ''}`}
        style={{ transform: `perspective(600px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`, ['--gx' as string]: `${t.gx}%`, ['--gy' as string]: `${t.gy}%` }}
      >
        <span className="incl-tag">ATIVO</span>
        <strong>Bomba B-201</strong>
        <span className="incl-meta">Linha 3, setor de utilidades</span>
        <span className="incl-status"><i />Operando</span>
        <span className="incl-brilho" aria-hidden />
      </div>
    </div>
  )
}

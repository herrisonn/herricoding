import { useState } from 'react'

const alturas = [0.45, 0.8, 0.55, 1, 0.7, 0.9, 0.5, 0.75, 0.4]

export function BarrasDeSom() {
  const [tocando, setTocando] = useState(true)
  return (
    <button className={`barras${tocando ? ' tocando' : ''}`} onClick={() => setTocando(!tocando)} aria-label={tocando ? 'Pausar' : 'Tocar'} aria-pressed={tocando}>
      {alturas.map((h, i) => (
        <i key={i} style={{ ['--h' as string]: h, animationDelay: `${i * -137}ms` }} />
      ))}
    </button>
  )
}

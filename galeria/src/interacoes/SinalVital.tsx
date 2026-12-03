import { useEffect, useState } from 'react'

// Linha de batimento sintética: o mesmo pulso repetido, com o ponto correndo por cima.
function pulso(x0: number) {
  const p = (dx: number, y: number) => `${x0 + dx} ${y}`
  return `L${p(40, 30)} L${p(46, 24)} L${p(52, 30)} L${p(60, 30)} L${p(65, 10)} L${p(71, 46)} L${p(77, 30)} L${p(86, 30)} L${p(92, 26)} L${p(98, 30)} L${p(120, 30)}`
}
const caminho = `M0 30 ${pulso(0)} ${pulso(120)}`

export function SinalVital() {
  const [bpm, setBpm] = useState(72)
  useEffect(() => {
    const t = setInterval(() => setBpm(70 + Math.round(Math.random() * 6)), 1600)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="sinal" role="img" aria-label={`Sinal vital, ${bpm} pulsos por minuto`}>
      <svg viewBox="0 0 240 56" className="sinal-linha" preserveAspectRatio="none" aria-hidden>
        <path d={caminho} className="fundo" />
        <path d={caminho} className="frente" pathLength={100} />
      </svg>
      <span className="sinal-valor">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
        <b>{bpm}</b> pulsos/min
      </span>
    </div>
  )
}

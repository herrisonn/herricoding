import { useState } from 'react'
import { Rolante } from './Rolante'

export function Curtir() {
  const [curtido, setCurtido] = useState(false)
  const [estouro, setEstouro] = useState(0)
  const total = 128 + (curtido ? 1 : 0)

  function alternar() {
    setCurtido((c) => !c)
    if (!curtido) setEstouro((n) => n + 1)
  }

  return (
    <button className={`curtir${curtido ? ' ativo' : ''}`} onClick={alternar} aria-pressed={curtido} aria-label={`Curtir, ${total} curtidas`}>
      <span className="curtir-icone">
        {curtido && (
          <span className="curtir-estouro" key={estouro} aria-hidden>
            {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ ['--a' as string]: `${i * 45}deg` }} />)}
          </span>
        )}
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
      </span>
      <Rolante valor={total} />
    </button>
  )
}

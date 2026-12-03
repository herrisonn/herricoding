import { useEffect, useState } from 'react'

type Fase = 'parado' | 'salvando' | 'salvo'

export function SalvarComAviso() {
  const [fase, setFase] = useState<Fase>('parado')

  useEffect(() => {
    if (fase === 'salvando') { const t = setTimeout(() => setFase('salvo'), 900); return () => clearTimeout(t) }
    if (fase === 'salvo') { const t = setTimeout(() => setFase('parado'), 2400); return () => clearTimeout(t) }
  }, [fase])

  return (
    <div className="salvar">
      <div className={`aviso${fase === 'salvo' ? ' visivel' : ''}`} role="status">
        {fase === 'salvo' && (
          <>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg>
            Salvo no histórico
          </>
        )}
      </div>
      <button className={`salvar-btn ${fase}`} onClick={() => fase === 'parado' && setFase('salvando')} aria-busy={fase === 'salvando'}>
        <span className="salvar-texto">{fase === 'salvo' ? 'Salvo' : 'Salvar'}</span>
        <span className="salvar-giro" aria-hidden />
      </button>
    </div>
  )
}

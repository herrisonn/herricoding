import { useState } from 'react'

const rotulos = ['Ruim', 'Fraco', 'Ok', 'Bom', 'Ótimo']

export function Estrelas() {
  const [nota, setNota] = useState(4)
  const [sobre, setSobre] = useState(0)
  const [pulso, setPulso] = useState(0)
  const mostrada = sobre || nota

  return (
    <div className="estrelas">
      <div className="estrelas-linha" onPointerLeave={() => setSobre(0)} role="radiogroup" aria-label="Avaliação">
        {rotulos.map((r, i) => {
          const n = i + 1
          return (
            <button
              key={r}
              role="radio"
              aria-checked={nota === n}
              aria-label={`${n} de 5, ${r}`}
              className={`estrela${n <= mostrada ? ' cheia' : ''}${sobre ? ' previa' : ''}`}
              onPointerEnter={() => setSobre(n)}
              onFocus={() => setSobre(n)}
              onBlur={() => setSobre(0)}
              onClick={() => { setNota(n); setPulso((p) => p + 1) }}
            >
              <span className="estrela-svg" key={n <= nota ? pulso : -1} style={{ animationDelay: `${i * 50}ms` }}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
                  <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
                </svg>
              </span>
            </button>
          )
        })}
      </div>
      <span className="estrelas-rotulo">{rotulos[mostrada - 1]}</span>
    </div>
  )
}

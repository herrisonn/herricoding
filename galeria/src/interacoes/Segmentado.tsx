import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

const opcoes = ['Dia', 'Semana', 'Mês']

export function Segmentado() {
  const [atual, setAtual] = useState(1)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [marca, setMarca] = useState({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const el = refs.current[atual]
    if (el) setMarca({ left: el.offsetLeft, width: el.offsetWidth })
  }, [atual])

  function teclas(e: KeyboardEvent) {
    const passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!passo) return
    e.preventDefault()
    const novo = (atual + passo + opcoes.length) % opcoes.length
    setAtual(novo)
    refs.current[novo]?.focus()
  }

  return (
    <div className="seg" role="radiogroup" aria-label="Período" onKeyDown={teclas}>
      <span className="seg-marca" style={{ transform: `translateX(${marca.left}px)`, width: marca.width }} aria-hidden />
      {opcoes.map((o, i) => (
        <button
          key={o}
          ref={(el) => { refs.current[i] = el }}
          role="radio"
          aria-checked={atual === i}
          tabIndex={atual === i ? 0 : -1}
          className={atual === i ? 'ativo' : ''}
          onClick={() => setAtual(i)}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

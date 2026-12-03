import { useState } from 'react'
import { Rolante } from './Rolante'

const preco = 24

export function Quantidade() {
  const [n, setN] = useState(3)
  const [tremor, setTremor] = useState(false)

  function mudar(passo: number) {
    const novo = n + passo
    if (novo < 1 || novo > 9) { setTremor(true); return }
    setN(novo)
  }

  return (
    <div className="qtd">
      <div className={`qtd-linha${tremor ? ' tremer' : ''}`} onAnimationEnd={() => setTremor(false)}>
        <button className="qtd-btn" onClick={() => mudar(-1)} aria-label="Diminuir">−</button>
        <span className="qtd-num"><Rolante valor={n} /></span>
        <button className="qtd-btn mais" onClick={() => mudar(1)} aria-label="Aumentar">+</button>
      </div>
      <span className="qtd-total">Total <Rolante valor={n * preco} prefixo="R$ " /></span>
    </div>
  )
}

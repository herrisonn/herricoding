import { useState } from 'react'

export function AlternarTema() {
  const [noite, setNoite] = useState(true)
  return (
    <button role="switch" aria-checked={noite} aria-label="Tema escuro" className={`tema${noite ? ' noite' : ''}`} onClick={() => setNoite(!noite)}>
      <span className="tema-ceu" aria-hidden>
        <i /><i /><i />
      </span>
      <span className="tema-botao" aria-hidden>
        <span className="tema-cratera" /><span className="tema-cratera" />
      </span>
    </button>
  )
}

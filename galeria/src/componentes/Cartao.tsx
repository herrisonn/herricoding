import type { CSSProperties, ReactNode } from 'react'

type Props = { indice: number; nome: string; dica: string; children: ReactNode }

export function Cartao({ indice, nome, dica, children }: Props) {
  const num = String(indice + 1).padStart(2, '0')
  return (
    <article className="cartao" style={{ '--i': indice } as CSSProperties} aria-labelledby={`nome-${num}`}>
      <span className="cartao-num" aria-hidden>{num}</span>
      <div className="palco">{children}</div>
      <div className="rodape">
        <h2 id={`nome-${num}`}>{nome}</h2>
        <p>{dica}</p>
      </div>
    </article>
  )
}

import type { CSSProperties, ReactNode } from 'react'

type Props = { indice: number; atraso: number; nome: string; dica: string; children: ReactNode }

export function Cartao({ indice, atraso, nome, dica, children }: Props) {
  const num = String(indice + 1).padStart(2, '0')
  return (
    <article className="cartao" style={{ '--i': atraso } as CSSProperties} aria-labelledby={`nome-${num}`}>
      <span className="cartao-num" aria-hidden>{num}</span>
      <div className="palco">{children}</div>
      <div className="rodape">
        <h3 id={`nome-${num}`}>{nome}</h3>
        <p>{dica}</p>
      </div>
    </article>
  )
}

import { useRef, type PointerEvent } from 'react'
import { interacoes } from './interacoes'
import { Cartao } from './componentes/Cartao'

export default function App() {
  const grade = useRef<HTMLElement>(null)

  // Um único ouvinte na grade passa a posição do cursor para cada cartão,
  // assim a luz "vaza" para a borda dos vizinhos também.
  function aoMover(e: PointerEvent) {
    grade.current?.querySelectorAll<HTMLElement>('.cartao').forEach((el) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    })
  }
  function aoSair() {
    grade.current?.querySelectorAll<HTMLElement>('.cartao').forEach((el) => {
      el.style.setProperty('--mx', '-999px')
      el.style.setProperty('--my', '-999px')
    })
  }

  return (
    <>
      <header className="topo">
        <h1>Microinterações</h1>
        <p>{interacoes.length} interações para testar com o mouse e o teclado</p>
        <span className="assinatura">herricoding</span>
      </header>
      <main className="grade" ref={grade} onPointerMove={aoMover} onPointerLeave={aoSair}>
        {interacoes.map((it, i) => (
          <Cartao key={it.id} indice={i} nome={it.nome} dica={it.dica}>
            <it.Componente />
          </Cartao>
        ))}
      </main>
    </>
  )
}

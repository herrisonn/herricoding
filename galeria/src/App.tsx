import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { categorias, interacoes, type Categoria } from './interacoes'
import { Cartao } from './componentes/Cartao'

type Filtro = Categoria | 'todas'

function lerHash(): Filtro {
  const h = window.location.hash.slice(1)
  return categorias.some((c) => c.id === h) ? (h as Categoria) : 'todas'
}

export default function App() {
  const area = useRef<HTMLElement>(null)
  const [filtro, setFiltro] = useState<Filtro>(lerHash)

  useEffect(() => {
    const ouvir = () => setFiltro(lerHash())
    window.addEventListener('hashchange', ouvir)
    return () => window.removeEventListener('hashchange', ouvir)
  }, [])

  function escolher(f: Filtro) {
    setFiltro(f)
    history.replaceState(null, '', f === 'todas' ? window.location.pathname + window.location.search : `#${f}`)
  }

  // Um único ouvinte passa a posição do cursor para cada cartão,
  // assim a luz "vaza" para a borda dos vizinhos também.
  function aoMover(e: PointerEvent) {
    area.current?.querySelectorAll<HTMLElement>('.cartao').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.bottom < -300 || r.top > window.innerHeight + 300) return
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    })
  }
  function aoSair() {
    area.current?.querySelectorAll<HTMLElement>('.cartao').forEach((el) => {
      el.style.setProperty('--mx', '-999px')
      el.style.setProperty('--my', '-999px')
    })
  }

  const visiveis = categorias.filter((c) => filtro === 'todas' || c.id === filtro)
  let indice = 0

  return (
    <>
      <header className="topo">
        <h1>Microinterações</h1>
        <p>{interacoes.length} interações em {categorias.length} áreas, para testar com o mouse e o teclado</p>
        <span className="assinatura">herricoding</span>
      </header>
      <nav className="filtros" aria-label="Filtrar por área">
        {[{ id: 'todas' as Filtro, nome: 'Todas', n: interacoes.length }, ...categorias.map((c) => ({ id: c.id as Filtro, nome: c.nome, n: interacoes.filter((i) => i.categoria === c.id).length }))].map((f) => (
          <button key={f.id} className={filtro === f.id ? 'ativo' : ''} aria-pressed={filtro === f.id} onClick={() => escolher(f.id)}>
            {f.nome}<span>{f.n}</span>
          </button>
        ))}
      </nav>
      <main ref={area} onPointerMove={aoMover} onPointerLeave={aoSair}>
        {visiveis.map((c) => (
          <section key={`${filtro}-${c.id}`} className="secao" aria-labelledby={`sec-${c.id}`}>
            <div className="secao-topo">
              <h2 id={`sec-${c.id}`}>{c.nome}</h2>
              <p>{c.resumo}</p>
            </div>
            <div className="grade">
              {interacoes.filter((i) => i.categoria === c.id).map((it) => {
                const atraso = Math.min(indice++, 14)
                return (
                  <Cartao key={it.id} indice={interacoes.indexOf(it)} atraso={atraso} nome={it.nome} dica={it.dica}>
                    <it.Componente />
                  </Cartao>
                )
              })}
            </div>
          </section>
        ))}
      </main>
    </>
  )
}

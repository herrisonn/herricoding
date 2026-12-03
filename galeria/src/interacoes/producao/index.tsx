import { useLayoutEffect, useRef, useState } from 'react'
import { Rolante } from '../Rolante'
import { Anel, useIntervalo, vars } from '../comum/util'

/* OEE em três anéis */
export function AneisOEE() {
  const [v, setV] = useState({ d: 92, p: 88, q: 97 })
  const oee = Math.round((v.d * v.p * v.q) / 10000)
  const novo = () => setV({ d: 80 + Math.round(Math.random() * 18), p: 75 + Math.round(Math.random() * 22), q: 90 + Math.round(Math.random() * 9) })
  return (
    <button className="oee" onClick={novo} aria-label={`OEE ${oee}%. Clique para um novo turno`}>
      <span className="oee-aneis" aria-hidden>
        <Anel valor={v.d} raio={44} espessura={7} cor="var(--accent)" />
        <Anel valor={v.p} raio={34} espessura={7} cor="var(--ok)" />
        <Anel valor={v.q} raio={24} espessura={7} cor="var(--alerta)" />
        <b className="oee-num"><Rolante valor={oee} />%</b>
      </span>
      <span className="oee-legenda">
        <span><i style={{ background: 'var(--accent)' }} />Disp. {v.d}%</span>
        <span><i style={{ background: 'var(--ok)' }} />Perf. {v.p}%</span>
        <span><i style={{ background: 'var(--alerta)' }} />Qual. {v.q}%</span>
      </span>
    </button>
  )
}

/* Contador de peças com meta */
export function ContadorPecas() {
  const [boas, setBoas] = useState(96)
  const [refugo, setRefugo] = useState(3)
  const meta = 120
  const bateu = boas >= meta
  return (
    <div className={`pecas${bateu ? ' bateu' : ''}`}>
      <div className="pecas-topo">
        <b><Rolante valor={boas} /></b><span>/ {meta} peças</span>
      </div>
      <span className="pecas-barra"><i style={{ width: `${Math.min(100, (boas / meta) * 100)}%` }} /></span>
      <span className="pecas-meta">{bateu ? 'Meta do turno batida' : `Refugo ${refugo}, qualidade ${((boas / (boas + refugo)) * 100).toFixed(1).replace('.', ',')}%`}</span>
      <div className="pecas-botoes">
        <button onClick={() => (bateu ? (setBoas(96), setRefugo(3)) : setBoas(boas + 4))} className="boa">{bateu ? 'Novo turno' : '+4 boas'}</button>
        <button onClick={() => setRefugo(refugo + 1)} className="ref" disabled={bateu}>Refugo</button>
      </div>
    </div>
  )
}

/* Andon por estação */
const estacoes = ['Corte', 'Solda', 'Pintura', 'Montagem']
export function Andon() {
  const [chamado, setChamado] = useState<boolean[]>([false, true, false, false])
  const abertos = chamado.filter(Boolean).length
  return (
    <div className="andon">
      <div className="andon-grade">
        {estacoes.map((e, i) => (
          <button key={e} className={`andon-estacao${chamado[i] ? ' chamando' : ''}`} onClick={() => setChamado(chamado.map((c, j) => (j === i ? !c : c)))} aria-pressed={chamado[i]}>
            <span className="andon-luz" aria-hidden />{e}
          </button>
        ))}
      </div>
      <span className="andon-total" aria-live="polite">{abertos ? `${abertos} ${abertos === 1 ? 'chamado aberto' : 'chamados abertos'}` : 'Tudo rodando'}</span>
    </div>
  )
}

/* Takt time */
const takt = 8
export function TaktTime() {
  const [resta, setResta] = useState(takt)
  const [feitas, setFeitas] = useState(41)
  useIntervalo(() => setResta((r) => (r <= 0.1 ? takt : +(r - 0.1).toFixed(1))), 100)
  const p = (resta / takt) * 100
  const cor = p < 25 ? 'var(--erro)' : p < 50 ? 'var(--alerta)' : 'var(--accent)'
  return (
    <button className="takt" onClick={() => { setFeitas(feitas + 1); setResta(takt) }} aria-label={`Takt de ${takt} segundos, ${Math.ceil(resta)} restantes. Clique quando a peça ficar pronta`}>
      <Anel valor={p} raio={36} espessura={5} cor={cor}>
        <b style={{ color: cor }}>{Math.ceil(resta)}s</b>
      </Anel>
      <span className="takt-texto">Peça pronta, {feitas} no turno</span>
    </button>
  )
}

/* Quadro kanban: clique no cartão para avançar */
const colunas = ['A fazer', 'Fazendo', 'Feito']
type Cartao = { id: string; t: string; col: number }
const iniciais: Cartao[] = [
  { id: 'a', t: 'Lote 311', col: 0 },
  { id: 'b', t: 'Lote 312', col: 0 },
  { id: 'c', t: 'Lote 309', col: 1 },
  { id: 'd', t: 'Lote 307', col: 2 },
]
export function KanbanProducao() {
  const [cartoes, setCartoes] = useState(iniciais)
  const refs = useRef(new Map<string, HTMLButtonElement>())
  const antes = useRef(new Map<string, DOMRect>())

  function avancar(id: string) {
    refs.current.forEach((el, k) => antes.current.set(k, el.getBoundingClientRect()))
    setCartoes((cs) => {
      const c = cs.find((x) => x.id === id)!
      if (c.col === 2) return iniciais
      return [...cs.filter((x) => x.id !== id), { ...c, col: c.col + 1 }]
    })
  }

  // Técnica FLIP: mede antes e depois e anima a diferença.
  useLayoutEffect(() => {
    refs.current.forEach((el, k) => {
      const a = antes.current.get(k)
      if (!a) return
      const d = el.getBoundingClientRect()
      const dx = a.left - d.left, dy = a.top - d.top
      if (!dx && !dy) return
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' })
    })
    antes.current.clear()
  }, [cartoes])

  return (
    <div className="kanban">
      {colunas.map((nome, ci) => (
        <div key={nome} className="kanban-col">
          <span className="kanban-titulo">{nome}</span>
          {cartoes.filter((c) => c.col === ci).map((c) => (
            <button
              key={c.id} className={`kanban-cartao col${ci}`}
              ref={(el) => { if (el) refs.current.set(c.id, el); else refs.current.delete(c.id) }}
              onClick={() => avancar(c.id)} aria-label={`${c.t}, em ${nome}. Clique para avançar`}
            >
              {c.t}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

/* Produção por hora com meta */
const porHora = [52, 61, 58, 66, 44, 63, 70, 67]
export function ProducaoHora() {
  const [sel, setSel] = useState<number | null>(null)
  const meta = 60
  return (
    <div className="hora">
      <span className="hora-valor" aria-live="polite">{sel === null ? `Meta ${meta} peças/h` : `${6 + sel}h às ${7 + sel}h: ${porHora[sel]} peças`}</span>
      <div className="hora-barras" onPointerLeave={() => setSel(null)}>
        <span className="hora-meta" style={{ bottom: `${(meta / 80) * 100}%` }} />
        {porHora.map((v, i) => (
          <button
            key={i} className={`hora-barra${v < meta ? ' abaixo' : ''}${sel === i ? ' sel' : ''}`}
            style={vars({ '--h': `${(v / 80) * 100}%`, '--i': i })}
            onPointerEnter={() => setSel(i)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
            aria-label={`${6 + i} horas: ${v} peças`}
          />
        ))}
      </div>
    </div>
  )
}

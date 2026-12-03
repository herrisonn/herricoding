import { useEffect, useState } from 'react'
import { Rolante } from '../Rolante'
import { brl, vars } from '../comum/util'

/* Funil de vendas */
const etapas = [
  { nome: 'Leads', n: 480 },
  { nome: 'Qualificados', n: 210 },
  { nome: 'Propostas', n: 74 },
  { nome: 'Fechados', n: 22 },
]
export function FunilVendas() {
  const [sel, setSel] = useState<number | null>(null)
  return (
    <div className="funil" onPointerLeave={() => setSel(null)}>
      {etapas.map((e, i) => (
        <button
          key={e.nome} className={`funil-etapa${sel === i ? ' sel' : ''}`} style={vars({ '--w': `${30 + (e.n / 480) * 70}%`, '--i': i })}
          onPointerEnter={() => setSel(i)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
        >
          <span>{e.nome}</span><b>{e.n}</b>
        </button>
      ))}
      <span className="funil-taxa" aria-live="polite">
        {sel ? `${Math.round((etapas[sel].n / etapas[sel - 1].n) * 100)}% vieram da etapa anterior` : sel === 0 ? 'Topo do funil, este mês' : 'Passe o mouse pelas etapas'}
      </span>
    </div>
  )
}

/* Meta do mês */
export function MetaMes() {
  const meta = 100000
  const [v, setV] = useState(76000)
  const bateu = v >= meta
  return (
    <div className={`metames${bateu ? ' bateu' : ''}`}>
      <div className="metames-topo"><b>{brl(v)}</b><span>de {brl(meta)}</span></div>
      <span className="metames-barra"><i style={{ width: `${Math.min(100, (v / meta) * 100)}%` }} /><em style={{ left: '100%' }} /></span>
      <button className="metames-btn" onClick={() => setV(bateu ? 76000 : v + 8000)}>{bateu ? 'Começar novo mês' : 'Fechar venda de R$ 8 mil'}</button>
      {bateu && <span className="metames-festa" aria-hidden>{Array.from({ length: 10 }, (_, i) => <i key={i} style={vars({ '--a': `${i * 36}deg`, '--c': i % 2 ? 'var(--ok)' : 'var(--alerta)' })} />)}</span>}
    </div>
  )
}

/* Copiar cupom */
export function CopiarCupom() {
  const [copiado, setCopiado] = useState(false)
  useEffect(() => {
    if (!copiado) return
    const t = setTimeout(() => setCopiado(false), 1800)
    return () => clearTimeout(t)
  }, [copiado])
  async function copiar() {
    try { await navigator.clipboard.writeText('PARADAZERO15') } catch { /* sem permissão: só mostramos o retorno visual */ }
    setCopiado(true)
  }
  return (
    <div className="cupom">
      <span className="cupom-codigo">PARADAZERO15</span>
      <button className={`cupom-btn${copiado ? ' ok' : ''}`} onClick={copiar} aria-live="polite">
        <span className="cupom-rotulo">{copiado ? 'Copiado' : 'Copiar'}</span>
      </button>
      <small>15% no primeiro contrato de manutenção</small>
    </div>
  )
}

/* Plano mensal ou anual */
export function PlanoMensalAnual() {
  const [anual, setAnual] = useState(false)
  return (
    <div className="plano">
      <div className="plano-alternar" role="radiogroup" aria-label="Cobrança">
        <span className="plano-marca" style={{ transform: anual ? 'translateX(100%)' : 'none' }} aria-hidden />
        <button role="radio" aria-checked={!anual} onClick={() => setAnual(false)}>Mensal</button>
        <button role="radio" aria-checked={anual} onClick={() => setAnual(true)}>Anual</button>
      </div>
      <div className="plano-preco">
        <span>R$</span><b><Rolante valor={anual ? 390 : 490} /></b><span>/mês</span>
      </div>
      <span className={`plano-selo${anual ? ' on' : ''}`}>2 meses grátis</span>
    </div>
  )
}

/* Etapas da proposta */
const passos = ['Enviada', 'Vista', 'Negociação', 'Aceita']
export function EtapasProposta() {
  const [p, setP] = useState(1)
  return (
    <div className="etapas">
      <ol className="etapas-trilho" style={vars({ '--p': p / (passos.length - 1) })}>
        {passos.map((n, i) => (
          <li key={n} className={i <= p ? 'feita' : ''} aria-current={i === p ? 'step' : undefined}>
            <span className="etapas-bola">{i < p ? '✓' : i + 1}</span>
            <small>{n}</small>
          </li>
        ))}
      </ol>
      <button className="etapas-btn" onClick={() => setP((p + 1) % passos.length)}>{p === passos.length - 1 ? 'Nova proposta' : 'Avançar etapa'}</button>
    </div>
  )
}

/* Calculadora de desconto */
export function CalculadoraDesconto() {
  const [d, setD] = useState(10)
  const base = 1200
  const final = Math.round(base * (1 - d / 100))
  return (
    <div className="desc">
      <div className="desc-precos">
        <s>{brl(base)}</s>
        <b>R$ <Rolante valor={final} /></b>
        <span className="desc-selo" key={d}>-{d}%</span>
      </div>
      <input type="range" min={0} max={30} step={5} value={d} onChange={(e) => setD(Number(e.target.value))} aria-label="Desconto" style={vars({ '--p': `${(d / 30) * 100}%` })} />
      <small>Kit de sensores, desconto de {d}%</small>
    </div>
  )
}

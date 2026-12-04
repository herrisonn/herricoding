import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { dataCurta, num } from '../dados/modelo'
import { vars } from './base'

function useLargura<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(600)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/* Tendência da leitura com faixas normal, alarme e crítico (inspirada no painel Grafana do Herri) */
export function Tendencia({ leituras, alarme, critico, unidade }: { leituras: [string, number][]; alarme: number; critico: number; unidade: string }) {
  const [ref, w] = useLargura<HTMLDivElement>()
  const [sel, setSel] = useState<number | null>(null)
  const h = 210, m = { e: 40, d: 12, t: 12, b: 26 }
  if (!leituras.length) return <div className="vazio">Sem leituras registradas para este equipamento.</div>
  const topo = Math.max(critico * 1.15, ...leituras.map((l) => l[1]) )
  const xs = (i: number) => m.e + (i * (w - m.e - m.d)) / Math.max(1, leituras.length - 1)
  const ys = (v: number) => m.t + (1 - v / topo) * (h - m.t - m.b)
  const linha = leituras.map((l, i) => `${i ? 'L' : 'M'}${xs(i)} ${ys(l[1])}`).join(' ')
  const ticks = [0, alarme, critico]
  const i = sel ?? leituras.length - 1
  const passo = Math.ceil(leituras.length / Math.max(2, Math.floor((w - 60) / 70)))
  return (
    <div className="tendencia" ref={ref}>
      <svg width={w} height={h} role="img" aria-label={`Leituras de ${dataCurta(leituras[0][0])} a ${dataCurta(leituras[leituras.length - 1][0])}, última ${num(leituras[leituras.length - 1][1], 2)} ${unidade}`}
        onPointerLeave={() => setSel(null)}>
        <rect x={m.e} width={w - m.e - m.d} y={ys(topo)} height={ys(critico) - ys(topo)} className="faixa-critico" />
        <rect x={m.e} width={w - m.e - m.d} y={ys(critico)} height={ys(alarme) - ys(critico)} className="faixa-alarme" />
        <rect x={m.e} width={w - m.e - m.d} y={ys(alarme)} height={ys(0) - ys(alarme)} className="faixa-normal" />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={m.e} x2={w - m.d} y1={ys(t)} y2={ys(t)} className="grade-linha" />
            <text x={m.e - 6} y={ys(t) + 4} className="eixo" textAnchor="end">{num(t, t % 1 ? 1 : 0)}</text>
          </g>
        ))}
        {leituras.map((l, k) => (k % passo === 0 || k === leituras.length - 1) && (
          <text key={l[0]} x={xs(k)} y={h - 6} className="eixo" textAnchor={k === 0 ? 'start' : k === leituras.length - 1 ? 'end' : 'middle'}>{dataCurta(l[0])}</text>
        ))}
        <path d={linha} className="tend-linha" />
        <line x1={xs(i)} x2={xs(i)} y1={m.t} y2={h - m.b} className="tend-guia" />
        {leituras.map((l, k) => <circle key={l[0]} cx={xs(k)} cy={ys(l[1])} r={k === i ? 5 : 3} className={`tend-ponto${k === i ? ' on' : ''}`} />)}
        {leituras.map((l, k) => (
          <rect key={'h' + l[0]} x={xs(k) - (w - m.e) / leituras.length / 2} y={0} width={(w - m.e) / leituras.length} height={h} fill="transparent"
            onPointerEnter={() => setSel(k)} />
        ))}
      </svg>
      <div className="tend-dica" style={{ left: Math.min(w - 150, Math.max(0, xs(i) - 75)) }}>
        <b>{num(leituras[i][1], 2)} {unidade}</b><span>{dataCurta(leituras[i][0])}</span>
      </div>
      <div className="legenda">
        <span><i className="l-linha" />Leitura ({unidade})</span>
        <span><i className="l-normal" />Normal</span>
        <span><i className="l-alarme" />Alarme a partir de {num(alarme, alarme % 1 ? 1 : 0)}</span>
        <span><i className="l-critico" />Crítico a partir de {num(critico, critico % 1 ? 1 : 0)}</span>
      </div>
    </div>
  )
}

/* Colunas empilhadas por mês: falhas com aviso e sem aviso */
export function ColunasFalhas({ meses }: { meses: { rotulo: string; com: number; sem: number }[] }) {
  const [sel, setSel] = useState<number | null>(null)
  const max = Math.max(1, ...meses.map((m) => m.com + m.sem))
  const topo = Math.ceil(max / 2) * 2
  return (
    <div className="colunas">
      <div className="colunas-area" onPointerLeave={() => setSel(null)}>
        {[topo, topo / 2, 0].map((t) => <span key={t} className="colunas-grade" style={{ bottom: `calc(22px + (100% - 22px) * ${t / topo})` }}><em>{t}</em></span>)}
        {meses.map((m, i) => (
          <button key={m.rotulo} className={`coluna${sel === i ? ' on' : ''}${sel !== null && sel !== i ? ' apaga' : ''}`}
            onPointerEnter={() => setSel(i)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
            aria-label={`${m.rotulo}: ${m.com + m.sem} falhas, ${m.com} com aviso e ${m.sem} sem aviso`}>
            <span className="coluna-pilha">
              {m.sem > 0 && <i className="s2" style={{ height: `${(m.sem / topo) * 100}%` }} />}
              {m.com > 0 && <i className="s1" style={{ height: `${(m.com / topo) * 100}%` }} />}
            </span>
            <small>{m.rotulo.split(' ')[0]}</small>
            {sel === i && (
              <span className="dica">
                <b>{m.rotulo}</b>
                <span><i className="s1" />Com aviso {m.com}</span>
                <span><i className="s2" />Sem aviso {m.sem}</span>
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="legenda">
        <span><i className="q s1" />Avisada pela preditiva</span>
        <span><i className="q s2" />Sem aviso</span>
      </div>
    </div>
  )
}

/* Barras horizontais com rótulo e valor direto */
export function BarrasH({ itens, formato, referencia, refRotulo }: {
  itens: { chave: string; rotulo: ReactNode; valor: number; detalhe?: string; onClick?: () => void }[]
  formato: (v: number) => string; referencia?: number; refRotulo?: string
}) {
  const max = Math.max(...itens.map((i) => i.valor), referencia ?? 0) * 1.08
  return (
    <div className="barras" style={vars({ '--ref': referencia ? `${(referencia / max) * 100}%` : '-10%' })}>
      {itens.map((it, k) => {
        const Tag = it.onClick ? 'button' : 'div'
        return (
          <Tag key={it.chave} className="barra-linha" onClick={it.onClick} style={vars({ '--i': k })} title={it.detalhe}>
            <span className="barra-rotulo">{it.rotulo}</span>
            <span className="barra-trilho">
              <i style={{ width: `${(it.valor / max) * 100}%` }} />
              {referencia !== undefined && <span className="barra-ref" aria-hidden />}
            </span>
            <b className="barra-valor">{formato(it.valor)}</b>
          </Tag>
        )
      })}
      {referencia !== undefined && <p className="barras-nota"><i className="ref-tracinho" />{refRotulo}</p>}
    </div>
  )
}

/* Mapa de calor: linhas × colunas, uma cor (azul) de claro a escuro */
export function MapaCalor({ linhas, colunas, valores, unidade }: { linhas: string[]; colunas: string[]; valores: number[][]; unidade: [string, string] }) {
  const [sel, setSel] = useState<[number, number] | null>(null)
  const max = Math.max(1, ...valores.flat())
  const total = valores.flat().reduce((s, v) => s + v, 0)
  return (
    <div className="calor">
      <div className="calor-grade" style={vars({ '--cols': colunas.length })} onPointerLeave={() => setSel(null)}>
        <span />
        {colunas.map((c) => <span key={c} className="calor-col">{c}</span>)}
        {linhas.map((l, i) => (
          <Fragment key={l}>
            <span className="calor-lin">{l}</span>
            {colunas.map((c, j) => (
              <button key={l + c} className={`calor-celula${sel && sel[0] === i && sel[1] === j ? ' on' : ''}`} style={vars({ '--n': valores[i][j] / max })}
                onPointerEnter={() => setSel([i, j])} onFocus={() => setSel([i, j])} onBlur={() => setSel(null)}
                aria-label={`${c}, ${l}: ${valores[i][j]} ${valores[i][j] === 1 ? unidade[0] : unidade[1]}`}>
                {valores[i][j] > 0 && <span>{valores[i][j]}</span>}
              </button>
            ))}
          </Fragment>
        ))}
      </div>
      <p className="calor-legenda" aria-live="polite">
        {sel ? <><b>{colunas[sel[1]]}, {linhas[sel[0]]}</b>: {valores[sel[0]][sel[1]]} {valores[sel[0]][sel[1]] === 1 ? unidade[0] : unidade[1]} ({num((valores[sel[0]][sel[1]] / total) * 100)}% do total)</> : `${total} ${unidade[1]} no período. Passe o mouse ou o dedo nas células.`}
      </p>
      <div className="calor-escala" aria-hidden><span>0</span><i /><span>{max}</span></div>
    </div>
  )
}

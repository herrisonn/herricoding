import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { Estado, Prioridade } from '../dados/modelo'
import { ORDEM_PRIO } from '../dados/modelo'

export const vars = (o: Record<string, string | number>) => o as CSSProperties

/* Peças trazidas da galeria (galeria/src/interacoes), agora alimentadas por dados. */

export function Anel({ valor, raio = 30, espessura = 6, cor, trilho = 'var(--surface-3)', children }: {
  valor: number; raio?: number; espessura?: number; cor: string; trilho?: string; children?: ReactNode
}) {
  const c = 2 * Math.PI * raio
  const lado = (raio + espessura) * 2
  return (
    <span className="anel" style={{ width: lado, height: lado }}>
      <svg viewBox={`0 0 ${lado} ${lado}`} aria-hidden>
        <circle cx={lado / 2} cy={lado / 2} r={raio} fill="none" stroke={trilho} strokeWidth={espessura} />
        <circle cx={lado / 2} cy={lado / 2} r={raio} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0, Math.min(100, valor)) / 100)} className="anel-arco" />
      </svg>
      {children && <span className="anel-meio">{children}</span>}
    </span>
  )
}

export function Odometro({ valor, digitos }: { valor: number; digitos?: number }) {
  const txt = digitos ? String(valor).padStart(digitos, '0') : String(valor)
  return (
    <span className="odo" aria-label={String(valor)} role="text">
      {txt.split('').map((d, i) => (
        <span className="odo-casa" key={txt.length - i} aria-hidden>
          <span className="odo-coluna" style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
            {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  )
}

const ICONE_ESTADO: Record<Estado, string> = { 'Crítico': '■', Alarme: '▲', Alerta: '◆', Normal: '●', 'Sem dado': '○' }
export function ChipEstado({ estado }: { estado: Estado }) {
  return <span className={`chip-estado e-${estado.normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase()}`}><i aria-hidden>{ICONE_ESTADO[estado]}</i>{estado}</span>
}

const COR_PRIO: Record<Prioridade, string> = { Baixa: 'var(--ink-3)', 'Média': 'var(--accent)', Alta: 'var(--alerta)', Urgente: 'var(--erro)' }
export function ChipPrioridade({ p, onMudar }: { p: Prioridade; onMudar?: (p: Prioridade) => void }) {
  const corpo = (
    <>
      <span className="prio-ponto" />
      <span className="prio-nome" key={p}>{p}</span>
    </>
  )
  if (!onMudar) return <span className={`prio-chip pequeno${p === 'Urgente' ? ' urgente' : ''}`} style={vars({ '--cor': COR_PRIO[p] })}>{corpo}</span>
  const prox = ORDEM_PRIO[(ORDEM_PRIO.indexOf(p) + 3) % 4]
  return (
    <button className={`prio-chip${p === 'Urgente' ? ' urgente' : ''}`} style={vars({ '--cor': COR_PRIO[p] })} onClick={() => onMudar(prox)}
      aria-label={`Prioridade ${p}. Clique para mudar para ${prox}`}>{corpo}</button>
  )
}

/* Deslizar para fechar a OS */
export function Deslizar({ texto, feitoTexto, bloqueado, motivo, onFeito }: {
  texto: string; feitoTexto: string; bloqueado?: boolean; motivo?: string; onFeito: () => void
}) {
  const trilho = useRef<HTMLDivElement>(null)
  const inicio = useRef(0)
  const [x, setX] = useState(0)
  const [arrastando, setArrastando] = useState(false)
  const [feito, setFeito] = useState(false)
  const [tremer, setTremer] = useState(0)
  const max = () => (trilho.current ? trilho.current.clientWidth - 48 : 140)
  useEffect(() => { if (feito) { const t = setTimeout(onFeito, 650); return () => clearTimeout(t) } }, [feito, onFeito])

  function baixar(e: PointerEvent<HTMLButtonElement>) {
    if (feito) return
    if (bloqueado) { setTremer((v) => v + 1); return }
    e.currentTarget.setPointerCapture(e.pointerId)
    inicio.current = e.clientX - x
    setArrastando(true)
  }
  const mover = (e: PointerEvent) => { if (arrastando) setX(Math.max(0, Math.min(max(), e.clientX - inicio.current))) }
  function soltar() {
    if (!arrastando) return
    setArrastando(false)
    if (x > max() * 0.85) { setX(max()); setFeito(true) } else setX(0)
  }
  function teclar(e: KeyboardEvent) {
    if (!(e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') || feito) return
    e.preventDefault()
    if (bloqueado) { setTremer((v) => v + 1); return }
    setX(max()); setFeito(true)
  }
  return (
    <div className={`deslizar${feito ? ' feito' : ''}${arrastando ? ' arrastando' : ''}${bloqueado ? ' travado' : ''}`} ref={trilho} key={tremer}>
      <span className="deslizar-preenche" style={{ width: x + 44 }} />
      <span className="deslizar-texto">{feito ? feitoTexto : bloqueado ? motivo : texto}</span>
      <button className="deslizar-alca" style={{ transform: `translateX(${x}px)` }}
        onPointerDown={baixar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} onKeyDown={teclar}
        aria-label={feito ? feitoTexto : bloqueado ? motivo : `${texto}, arraste ou aperte Enter`} aria-disabled={bloqueado}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          {feito ? <path d="M5 12.5l4.2 4.2L19 7" /> : bloqueado ? <><rect x="6" y="11" width="12" height="9" rx="2" /><path d="M9 11V8a3 3 0 0 1 6 0v3" /></> : <path d="M9 6l6 6-6 6" />}
        </svg>
      </button>
    </div>
  )
}

/* Segurar para bloquear (bloqueio e etiquetagem) */
export function SegurarBloquear({ tag }: { tag: string }) {
  const [segurando, setSegurando] = useState(false)
  const [bloqueado, setBloqueado] = useState(false)
  const t = useRef<number>()
  function comecar() { setSegurando(true); t.current = window.setTimeout(() => { setBloqueado((b) => !b); setSegurando(false) }, 1200) }
  function parar() { setSegurando(false); clearTimeout(t.current) }
  function tecla(e: KeyboardEvent, baixo: boolean) {
    if (e.key !== ' ' && e.key !== 'Enter') return
    e.preventDefault()
    if (baixo && !e.repeat) comecar()
    if (!baixo) parar()
  }
  return (
    <div className="segurar">
      <button className={`segurar-btn${segurando ? ' segurando' : ''}${bloqueado ? ' bloqueado' : ''}`}
        onPointerDown={comecar} onPointerUp={parar} onPointerLeave={parar} onKeyDown={(e) => tecla(e, true)} onKeyUp={(e) => tecla(e, false)}
        aria-pressed={bloqueado} aria-label={bloqueado ? `${tag} bloqueado, segure para liberar` : `Segure para bloquear ${tag}`}>
        <svg className="segurar-anel" viewBox="0 0 72 72" aria-hidden><circle cx="36" cy="36" r="33" /></svg>
        <svg className="segurar-cadeado" viewBox="0 0 24 24" aria-hidden>
          <rect x="5" y="11" width="14" height="10" rx="2" /><path className="haste" d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      </button>
      <span className="segurar-texto">{bloqueado ? `${tag} bloqueado, etiqueta 07` : segurando ? 'Segure...' : 'Segure para bloquear (LOTO)'}</span>
    </div>
  )
}

/* Controle segmentado com pílula que desliza */
export function Segmentado<T extends string>({ opcoes, valor, onMudar, rotulo, contagem }: {
  opcoes: T[]; valor: T; onMudar: (v: T) => void; rotulo: string; contagem?: Partial<Record<T, number>>
}) {
  const i = opcoes.indexOf(valor)
  return (
    <div className="seg" role="radiogroup" aria-label={rotulo} style={vars({ '--n': opcoes.length, '--i': i })}>
      <span className="seg-pilula" aria-hidden />
      {opcoes.map((o) => (
        <button key={o} role="radio" aria-checked={o === valor} className={o === valor ? 'on' : ''} onClick={() => onMudar(o)}>
          {o}{contagem?.[o] !== undefined && <small>{contagem[o]}</small>}
        </button>
      ))}
    </div>
  )
}

export function Bloco({ titulo, sub, acao, children, className = '' }: { titulo: string; sub?: string; acao?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`bloco ${className}`}>
      <header className="bloco-topo">
        <div><h2>{titulo}</h2>{sub && <p>{sub}</p>}</div>
        {acao}
      </header>
      {children}
    </section>
  )
}

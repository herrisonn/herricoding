import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Odometro, useIntervalo, vars } from '../comum/util'

/* Deslizar para fechar a OS */
export function DeslizarFecharOS() {
  const trilho = useRef<HTMLDivElement>(null)
  const inicio = useRef(0)
  const [x, setX] = useState(0)
  const [arrastando, setArrastando] = useState(false)
  const [feito, setFeito] = useState(false)
  const max = () => (trilho.current ? trilho.current.clientWidth - 48 : 140)

  useEffect(() => {
    if (!feito) return
    const t = setTimeout(() => { setFeito(false); setX(0) }, 2200)
    return () => clearTimeout(t)
  }, [feito])

  function baixar(e: PointerEvent<HTMLButtonElement>) {
    if (feito) return
    e.currentTarget.setPointerCapture(e.pointerId)
    inicio.current = e.clientX - x
    setArrastando(true)
  }
  function mover(e: PointerEvent) {
    if (arrastando) setX(Math.max(0, Math.min(max(), e.clientX - inicio.current)))
  }
  function soltar() {
    if (!arrastando) return
    setArrastando(false)
    if (x > max() * 0.85) { setX(max()); setFeito(true) } else setX(0)
  }
  function teclar(e: KeyboardEvent) {
    if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') && !feito) { e.preventDefault(); setX(max()); setFeito(true) }
  }
  const p = x / max()

  return (
    <div className={`deslizar${feito ? ' feito' : ''}${arrastando ? ' arrastando' : ''}`} ref={trilho} style={vars({ '--p': p })}>
      <span className="deslizar-preenche" style={{ width: x + 44 }} />
      <span className="deslizar-texto">{feito ? 'OS 1042 fechada' : 'Arraste para fechar a OS'}</span>
      <button
        className="deslizar-alca" style={{ transform: `translateX(${x}px)` }}
        onPointerDown={baixar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} onKeyDown={teclar}
        aria-label={feito ? 'OS fechada' : 'Fechar OS 1042, arraste ou aperte Enter'}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          {feito ? <path d="M5 12.5l4.2 4.2L19 7" /> : <path d="M9 6l6 6-6 6" />}
        </svg>
      </button>
    </div>
  )
}

/* Checklist de inspeção */
const itensInspecao = ['Nível de óleo', 'Vibração', 'Temperatura', 'Ruído anormal']
export function ChecklistInspecao() {
  const [ok, setOk] = useState<boolean[]>([true, false, false, false])
  const feitos = ok.filter(Boolean).length
  const completo = feitos === ok.length
  return (
    <div className={`check${completo ? ' completo' : ''}`}>
      <div className="check-topo">
        <span>Inspeção diária</span>
        <b>{feitos}/{ok.length}</b>
      </div>
      <span className="check-barra"><i style={{ width: `${(feitos / ok.length) * 100}%` }} /></span>
      <ul>
        {itensInspecao.map((t, i) => (
          <li key={t}>
            <button role="checkbox" aria-checked={ok[i]} className={ok[i] ? 'marcado' : ''} onClick={() => setOk(ok.map((v, j) => (j === i ? !v : v)))}>
              <span className="check-caixa"><svg viewBox="0 0 24 24" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>
              {t}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Prioridade da OS */
const niveis = [
  { nome: 'Baixa', cor: 'var(--ink-3)' },
  { nome: 'Média', cor: 'var(--accent)' },
  { nome: 'Alta', cor: 'var(--alerta)' },
  { nome: 'Urgente', cor: 'var(--erro)' },
]
export function PrioridadeOS() {
  const [n, setN] = useState(1)
  const nivel = niveis[n]
  return (
    <div className="prio">
      <button className={`prio-chip${n === 3 ? ' urgente' : ''}`} style={vars({ '--cor': nivel.cor })} onClick={() => setN((n + 1) % niveis.length)} aria-label={`Prioridade ${nivel.nome}, clique para mudar`}>
        <span className="prio-ponto" />
        <span className="prio-nome" key={nivel.nome}>{nivel.nome}</span>
      </button>
      <span className="prio-escala" aria-hidden>
        {niveis.map((x, i) => <i key={x.nome} className={i <= n ? 'on' : ''} style={vars({ '--cor': nivel.cor })} />)}
      </span>
    </div>
  )
}

/* Horímetro */
export function Horimetro() {
  const [h, setH] = useState(12847)
  useIntervalo(() => setH((v) => v + 1), 1100)
  return (
    <div className="horimetro">
      <span className="horimetro-visor"><Odometro valor={h} digitos={6} /><small>h</small></span>
      <span className="horimetro-rotulo">Compressor C-02, próxima preventiva em {13000 - h} h</span>
    </div>
  )
}

/* Segurar para bloquear (bloqueio e etiquetagem) */
export function SegurarBloquear() {
  const [segurando, setSegurando] = useState(false)
  const [bloqueado, setBloqueado] = useState(false)
  const t = useRef<number>()

  function comecar() {
    setSegurando(true)
    t.current = window.setTimeout(() => { setBloqueado((b) => !b); setSegurando(false) }, 1200)
  }
  function parar() { setSegurando(false); clearTimeout(t.current) }
  function tecla(e: KeyboardEvent, baixo: boolean) {
    if (e.key !== ' ' && e.key !== 'Enter') return
    e.preventDefault()
    if (baixo && !e.repeat) comecar()
    if (!baixo) parar()
  }

  return (
    <div className="segurar">
      <button
        className={`segurar-btn${segurando ? ' segurando' : ''}${bloqueado ? ' bloqueado' : ''}`}
        onPointerDown={comecar} onPointerUp={parar} onPointerLeave={parar}
        onKeyDown={(e) => tecla(e, true)} onKeyUp={(e) => tecla(e, false)}
        aria-pressed={bloqueado} aria-label={bloqueado ? 'Equipamento bloqueado, segure para liberar' : 'Segure para bloquear o equipamento'}
      >
        <svg className="segurar-anel" viewBox="0 0 72 72" aria-hidden><circle cx="36" cy="36" r="33" /></svg>
        <svg className="segurar-cadeado" viewBox="0 0 24 24" aria-hidden>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path className="haste" d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      </button>
      <span className="segurar-texto">{bloqueado ? 'Bloqueado, etiqueta 07' : segurando ? 'Segure...' : 'Segure para bloquear'}</span>
    </div>
  )
}

/* Reservar peça */
export function ReservarPeca() {
  const [qtd, setQtd] = useState(4)
  const [pulo, setPulo] = useState(0)
  const estado = qtd === 0 ? 'zero' : qtd <= 2 ? 'baixo' : 'ok'
  return (
    <div className={`peca ${estado}`}>
      <div className="peca-linha">
        <span className="peca-icone" aria-hidden>
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></svg>
        </span>
        <span className="peca-nome"><b>Rolamento 6205</b><small>Almoxarifado A3</small></span>
        <span className="peca-qtd" key={pulo}>{qtd}</span>
      </div>
      <span className="peca-aviso" aria-live="polite">{estado === 'zero' ? 'Sem estoque' : estado === 'baixo' ? 'Estoque baixo' : 'Disponível'}</span>
      <button className="peca-btn" onClick={() => { if (qtd === 0) setQtd(4); else setQtd(qtd - 1); setPulo(pulo + 1) }}>
        {qtd === 0 ? 'Repor estoque' : 'Reservar 1'}
      </button>
    </div>
  )
}

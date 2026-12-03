import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Odometro, useIntervalo, vars } from '../comum/util'

/* Pilha de notificações de campanha */
const mensagens = [
  { t: 'Webinar de confiabilidade', d: '312 inscritos hoje' },
  { t: 'E-mail de preventiva', d: 'Taxa de abertura 41%' },
  { t: 'Post sobre OEE', d: '1,2 mil visualizações' },
  { t: 'Campanha de sensores', d: '18 pedidos de orçamento' },
]
export function NotificacoesCampanha() {
  const [n, setN] = useState(2)
  const [pausa, setPausa] = useState(false)
  useIntervalo(() => setN((v) => v + 1), pausa ? null : 2200)
  const visiveis = [n, n - 1, n - 2]
  return (
    <div className="notif" onPointerEnter={() => setPausa(true)} onPointerLeave={() => setPausa(false)} aria-live="polite">
      {visiveis.map((k, pos) => {
        const m = mensagens[((k % mensagens.length) + mensagens.length) % mensagens.length]
        return (
          <div key={k} className="notif-item" style={vars({ '--pos': pos })} aria-hidden={pos > 0}>
            <span className="notif-icone" aria-hidden />
            <span><b>{m.t}</b><small>{m.d}</small></span>
          </div>
        )
      })}
    </div>
  )
}

/* Seguidores subindo */
export function Seguidores() {
  const [n, setN] = useState(18420)
  const [ganho, setGanho] = useState<{ k: number; v: number } | null>(null)
  useIntervalo(() => {
    const v = 1 + Math.floor(Math.random() * 9)
    setN((x) => x + v)
    setGanho({ k: Date.now(), v })
  }, 1500)
  return (
    <div className="seg-mkt">
      <span className="seg-mkt-num"><Odometro valor={n} /></span>
      {ganho && <span className="seg-mkt-ganho" key={ganho.k}>+{ganho.v}</span>}
      <small>seguidores na página da empresa</small>
    </div>
  )
}

/* Teste A/B */
export function TesteAB() {
  const [rodada, setRodada] = useState(0)
  const [prog, setProg] = useState(0)
  useEffect(() => { setProg(0) }, [rodada])
  useIntervalo(() => setProg((p) => Math.min(100, p + 4)), prog < 100 ? 60 : null)
  const a = 3.1, b = 3.7
  const fim = prog >= 100
  return (
    <div className="ab">
      {[{ nome: 'A', v: a, txt: 'Peça uma demonstração' }, { nome: 'B', v: b, txt: 'Veja a máquina falando' }].map((x) => (
        <div key={x.nome} className={`ab-linha${fim && x.v === b ? ' vence' : ''}`}>
          <span className="ab-nome">{x.nome}</span>
          <span className="ab-barra"><i style={{ width: `${(prog / 100) * (x.v / 4) * 100}%` }} /></span>
          <b>{((prog / 100) * x.v).toFixed(1).replace('.', ',')}%</b>
          <small>{x.txt}</small>
        </div>
      ))}
      <span className="ab-resultado" aria-live="polite">{fim ? 'B vence, com 19% mais cliques' : 'Medindo cliques...'}</span>
      <button className="ab-btn" onClick={() => setRodada(rodada + 1)} disabled={!fim}>Rodar de novo</button>
    </div>
  )
}

/* Botão compartilhar que se abre */
const destinos = [
  { nome: 'Copiar link', d: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1' },
  { nome: 'E-mail', d: 'M4 6h16v12H4zM4 7l8 6 8-6' },
  { nome: 'Mensagem', d: 'M4 5h16v11H9l-5 4z' },
]
export function Compartilhar() {
  const [aberto, setAberto] = useState(false)
  const [feito, setFeito] = useState<string | null>(null)
  useEffect(() => {
    if (!feito) return
    const t = setTimeout(() => { setFeito(null); setAberto(false) }, 1500)
    return () => clearTimeout(t)
  }, [feito])
  return (
    <div className={`comp${aberto ? ' aberto' : ''}`}>
      <div className="comp-linha">
        {destinos.map((x, i) => (
          <button key={x.nome} className="comp-destino" style={vars({ '--i': i })} tabIndex={aberto ? 0 : -1} aria-hidden={!aberto} onClick={() => setFeito(x.nome)} aria-label={x.nome}>
            <svg viewBox="0 0 24 24" aria-hidden><path d={x.d} /></svg>
          </button>
        ))}
        <button className="comp-principal" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label={aberto ? 'Fechar' : 'Compartilhar'}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </div>
      <span className="comp-texto" aria-live="polite">{feito ? `${feito}: pronto` : aberto ? 'Escolha onde enviar' : 'Compartilhar o estudo de caso'}</span>
    </div>
  )
}

/* Contagem regressiva para lançamento */
const duas = (n: number) => String(n).padStart(2, '0')
export function ContagemRegressiva() {
  const [s, setS] = useState(2 * 86400 + 14 * 3600 + 32 * 60 + 10)
  useIntervalo(() => setS((v) => Math.max(0, v - 1)), 1000)
  const partes = [
    { r: 'dias', v: Math.floor(s / 86400) },
    { r: 'horas', v: Math.floor((s % 86400) / 3600) },
    { r: 'min', v: Math.floor((s % 3600) / 60) },
    { r: 'seg', v: s % 60 },
  ]
  return (
    <div className="contagem">
      <span className="contagem-titulo">Lançamento do sensor V2</span>
      <div className="contagem-blocos">
        {partes.map((p) => (
          <span key={p.r} className="contagem-bloco">
            <b key={p.v}>{duas(p.v)}</b>
            <small>{p.r}</small>
          </span>
        ))}
      </div>
    </div>
  )
}

/* Inscrição na newsletter */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [estado, setEstado] = useState<'parado' | 'erro' | 'enviando' | 'ok'>('parado')
  const form = useRef<HTMLFormElement>(null)
  function enviar(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEstado('erro')
      form.current?.animate(
        [{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }],
        { duration: 360 },
      )
      return
    }
    setEstado('enviando')
    setTimeout(() => setEstado('ok'), 700)
  }
  if (estado === 'ok')
    return (
      <div className="news ok" role="status">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg>
        <b>Inscrição confirmada</b>
        <button className="news-voltar" onClick={() => { setEmail(''); setEstado('parado') }}>Testar de novo</button>
      </div>
    )
  return (
    <form ref={form} className={`news ${estado}`} onSubmit={enviar} noValidate>
      <label className="sr" htmlFor="news-email">E-mail</label>
      <input id="news-email" type="email" placeholder="voce@empresa.com" value={email} onChange={(e) => { setEmail(e.target.value); if (estado === 'erro') setEstado('parado') }} aria-invalid={estado === 'erro'} />
      <button type="submit" aria-label="Inscrever">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12l16-7-6 16-3-7z" /></svg>
      </button>
      <small>{estado === 'erro' ? 'Confira o e-mail' : 'Boletim mensal de manutenção'}</small>
    </form>
  )
}

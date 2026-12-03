import { useState } from 'react'
import { vars } from '../comum/util'

/* Lógica ladder: dois contatos em série acionam a bobina */
export function LogicaLadder() {
  const [i0, setI0] = useState(true)
  const [i1, setI1] = useState(false)
  const q = i0 && i1
  return (
    <div className={`ladder${q ? ' ligado' : ''}`}>
      <svg viewBox="0 0 220 70" aria-hidden>
        <line x1="6" y1="8" x2="6" y2="62" className="ladder-trilho on" />
        <line x1="214" y1="8" x2="214" y2="62" className="ladder-trilho" />
        <line x1="6" y1="35" x2="38" y2="35" className="ladder-fio on" />
        <line x1="62" y1="35" x2="92" y2="35" className={`ladder-fio${i0 ? ' on' : ''}`} />
        <line x1="116" y1="35" x2="150" y2="35" className={`ladder-fio${q ? ' on' : ''}`} />
        <line x1="186" y1="35" x2="214" y2="35" className={`ladder-fio${q ? ' on' : ''}`} />
        <circle cx="168" cy="35" r="16" className={`ladder-bobina${q ? ' on' : ''}`} />
      </svg>
      <button className={`ladder-contato c0${i0 ? ' fechado' : ''}`} onClick={() => setI0(!i0)} aria-pressed={i0} aria-label="Entrada I0.0, sensor de porta">
        <span /><small>I0.0</small>
      </button>
      <button className={`ladder-contato c1${i1 ? ' fechado' : ''}`} onClick={() => setI1(!i1)} aria-pressed={i1} aria-label="Entrada I0.1, botão de partida">
        <span /><small>I0.1</small>
      </button>
      <span className="ladder-saida" aria-live="polite">Q0.0 motor {q ? 'ligado' : 'desligado'}</span>
    </div>
  )
}

/* Esteira transportadora */
export function Esteira() {
  const [ligada, setLigada] = useState(true)
  return (
    <div className={`esteira${ligada ? ' ligada' : ''}`}>
      <div className="esteira-cena" aria-hidden>
        <div className="esteira-caixas">{[0, 1, 2].map((i) => <i key={i} style={vars({ '--d': `${i * -1.2}s` })} />)}</div>
        <div className="esteira-correia" />
        <div className="esteira-rolos">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
      </div>
      <button className="esteira-btn" onClick={() => setLigada(!ligada)} aria-pressed={ligada}>
        <span className="esteira-led" />{ligada ? 'Ligada, 0,6 m/s' : 'Parada'}
      </button>
    </div>
  )
}

/* Válvula de esfera */
export function Valvula() {
  const [aberta, setAberta] = useState(false)
  return (
    <button className={`valvula${aberta ? ' aberta' : ''}`} onClick={() => setAberta(!aberta)} role="switch" aria-checked={aberta} aria-label="Válvula XV-101">
      <svg viewBox="0 -14 200 104" aria-hidden>
        <rect x="0" y="52" width="200" height="18" rx="3" className="valvula-cano" />
        <path d="M0 61 H200" className="valvula-fluxo" />
        <rect x="84" y="44" width="32" height="34" rx="6" className="valvula-corpo" />
        <line x1="100" y1="44" x2="100" y2="30" className="valvula-haste" />
        <g className="valvula-alavanca"><rect x="70" y="22" width="60" height="10" rx="5" /></g>
      </svg>
      <span className="valvula-texto">XV-101 {aberta ? 'aberta' : 'fechada'}</span>
    </button>
  )
}

/* Nível do tanque */
export function NivelTanque() {
  const [nivel, setNivel] = useState(62)
  const alarme = nivel >= 85 ? 'alto' : nivel <= 15 ? 'baixo' : ''
  return (
    <div className={`tanque ${alarme}`}>
      <div className="tanque-corpo" aria-hidden>
        <div className="tanque-liquido" style={{ height: `${nivel}%` }}>
          <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="tanque-onda"><path d="M0 5 Q15 0 30 5 T60 5 T90 5 T120 5 V10 H0Z" /></svg>
        </div>
        <span className="tanque-marca" style={{ bottom: '85%' }} />
        <span className="tanque-marca" style={{ bottom: '15%' }} />
      </div>
      <div className="tanque-lado">
        <b>{nivel}%</b>
        <small>{alarme === 'alto' ? 'Nível alto' : alarme === 'baixo' ? 'Nível baixo' : 'TQ-01 normal'}</small>
        <input type="range" min={0} max={100} value={nivel} onChange={(e) => setNivel(Number(e.target.value))} aria-label="Nível do tanque" style={vars({ '--p': `${nivel}%` })} />
      </div>
    </div>
  )
}

/* Botão de emergência */
export function BotaoEmergencia() {
  const [acionado, setAcionado] = useState(false)
  return (
    <div className={`emerg${acionado ? ' acionado' : ''}`}>
      <button className="emerg-btn" onClick={() => setAcionado(!acionado)} aria-pressed={acionado} aria-label={acionado ? 'Emergência acionada, clique para girar e soltar' : 'Acionar parada de emergência'}>
        <span className="emerg-cogumelo"><span className="emerg-seta" aria-hidden>↻</span></span>
      </button>
      <span className="emerg-texto" aria-live="polite">{acionado ? 'Linha parada, gire para soltar' : 'Pressione em caso de risco'}</span>
    </div>
  )
}

/* Sinaleiro de torre */
const estadosTorre = [
  { nome: 'Operando', luz: 2, pisca: false },
  { nome: 'Atenção', luz: 1, pisca: true },
  { nome: 'Falha', luz: 0, pisca: true },
  { nome: 'Desligada', luz: -1, pisca: false },
]
export function Sinaleiro() {
  const [e, setE] = useState(0)
  const est = estadosTorre[e]
  return (
    <button className="torre" onClick={() => setE((e + 1) % estadosTorre.length)} aria-label={`Sinaleiro: ${est.nome}. Clique para mudar`}>
      <span className="torre-corpo" aria-hidden>
        {['vermelho', 'amarelo', 'verde'].map((c, i) => (
          <i key={c} className={`${c}${est.luz === i ? ' acesa' : ''}${est.luz === i && est.pisca ? ' pisca' : ''}`} />
        ))}
        <span className="torre-base" />
      </span>
      <span className="torre-nome" key={est.nome}>{est.nome}</span>
    </button>
  )
}

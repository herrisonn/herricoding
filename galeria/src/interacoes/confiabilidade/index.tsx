import { useState } from 'react'
import { Rolante } from '../Rolante'
import { Anel, useIntervalo, vars } from '../comum/util'

/* Medidor de MTBF */
export function MedidorMTBF() {
  const [mtbf, setMtbf] = useState(640)
  const ang = -90 + (mtbf / 1000) * 180
  return (
    <button className="mtbf" onClick={() => setMtbf(180 + Math.round(Math.random() * 780))} aria-label={`MTBF ${mtbf} horas, clique para recalcular`}>
      <svg viewBox="0 0 160 92" aria-hidden>
        <path d="M14 84a66 66 0 0 1 132 0" className="mtbf-trilho" />
        <path d="M14 84a66 66 0 0 1 132 0" className="mtbf-faixa" pathLength={100} style={{ strokeDashoffset: 100 - mtbf / 10 }} />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (Math.PI * (180 - i * 45)) / 180
          return <line key={i} x1={80 + 56 * Math.cos(a)} y1={84 - 56 * Math.sin(a)} x2={80 + 50 * Math.cos(a)} y2={84 - 50 * Math.sin(a)} className="mtbf-marca" />
        })}
        <g className="mtbf-ponteiro" style={{ transform: `rotate(${ang}deg)` }}>
          <line x1="80" y1="84" x2="80" y2="34" />
          <circle cx="80" cy="84" r="5" />
        </g>
      </svg>
      <span className="mtbf-valor"><Rolante valor={mtbf} /> h</span>
      <span className="mtbf-rotulo">MTBF, clique para recalcular</span>
    </button>
  )
}

/* Curva da banheira */
const fases = ['Mortalidade infantil', 'Vida útil', 'Desgaste']
const curva = 'M10 14 C 26 58, 44 66, 70 68 L 150 68 C 176 68, 194 60, 210 14'
export function CurvaBanheira() {
  const [t, setT] = useState(0)
  useIntervalo(() => setT((v) => (v + 1) % 60), 100)
  const fase = t < 15 ? 0 : t < 45 ? 1 : 2
  return (
    <div className="banheira">
      <svg viewBox="0 0 220 84" aria-hidden>
        <rect x="0" y="0" width="73" height="84" className={`banheira-zona${fase === 0 ? ' on' : ''}`} />
        <rect x="73" y="0" width="74" height="84" className={`banheira-zona${fase === 1 ? ' on' : ''}`} />
        <rect x="147" y="0" width="73" height="84" className={`banheira-zona${fase === 2 ? ' on' : ''}`} />
        <path d={curva} className="banheira-linha" />
        <circle r="5" className="banheira-ponto">
          <animateMotion dur="6s" repeatCount="indefinite" path={curva} />
        </circle>
      </svg>
      <span className="banheira-fase" key={fase}>{fases[fase]}</span>
    </div>
  )
}

/* Saúde do ativo */
export function SaudeAtivo() {
  const [s, setS] = useState(82)
  useIntervalo(() => setS((v) => Math.max(28, v - 1)), 350)
  const cor = s > 70 ? 'var(--ok)' : s > 45 ? 'var(--alerta)' : 'var(--erro)'
  return (
    <div className="saude">
      <Anel valor={s} raio={34} espessura={7} cor={cor}>
        <b style={{ color: cor }}>{s}%</b>
      </Anel>
      <button className="saude-btn" onClick={() => setS(100)}>Fazer manutenção</button>
    </div>
  )
}

/* Calculadora de NPR (severidade x ocorrência x detecção) */
export function CalculadoraNPR() {
  const [v, setV] = useState({ S: 7, O: 4, D: 5 })
  const npr = v.S * v.O * v.D
  const cor = npr < 100 ? 'var(--ok)' : npr < 200 ? 'var(--alerta)' : 'var(--erro)'
  return (
    <div className="npr" style={vars({ '--cor': cor })}>
      {(['S', 'O', 'D'] as const).map((k) => (
        <label key={k} className="npr-linha">
          <span>{k}</span>
          <input type="range" min={1} max={10} value={v[k]} onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })} style={vars({ '--p': `${((v[k] - 1) / 9) * 100}%` })} />
          <b>{v[k]}</b>
        </label>
      ))}
      <div className="npr-total">
        NPR <strong><Rolante valor={npr} /></strong>
      </div>
    </div>
  )
}

/* Disponibilidade com linha de tendência */
const disp = [97.1, 97.8, 98.4, 96.2, 97.5, 98.9, 99.1, 98.2, 98.7, 99.3, 99.0, 99.4]
const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
export function Disponibilidade() {
  const [i, setI] = useState(disp.length - 1)
  const px = (k: number) => 8 + (k * 184) / (disp.length - 1)
  const py = (val: number) => 58 - ((val - 95.5) / 4.5) * 50
  const linha = disp.map((d, k) => `${k ? 'L' : 'M'}${px(k)} ${py(d)}`).join(' ')
  return (
    <div className="disp" onPointerLeave={() => setI(disp.length - 1)}>
      <span className="disp-valor"><b>{disp[i].toFixed(1).replace('.', ',')}%</b> {meses[i]}</span>
      <svg viewBox="0 0 200 64" aria-hidden>
        <path d={`${linha} L${px(disp.length - 1)} 64 L8 64Z`} className="disp-area" />
        <path d={linha} className="disp-linha" />
        <line x1={px(i)} x2={px(i)} y1="0" y2="64" className="disp-guia" />
        <circle cx={px(i)} cy={py(disp[i])} r="4" className="disp-ponto" />
        {disp.map((_, k) => (
          <rect key={k} x={px(k) - 8} y="0" width="16" height="64" fill="transparent" onPointerEnter={() => setI(k)} />
        ))}
      </svg>
      <span className="disp-rotulo">Passe o mouse pelos meses</span>
    </div>
  )
}

/* Mapa de calor de falhas */
const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const falhas = [0, 1, 0, 2, 1, 0, 0, 3, 1, 0, 4, 2, 1, 0, 1, 0, 2, 5, 3, 0, 1, 0, 0, 1, 2, 1, 0, 0]
export function MapaCalorFalhas() {
  const [sel, setSel] = useState<number | null>(null)
  return (
    <div className="calor">
      <div className="calor-grade" onPointerLeave={() => setSel(null)}>
        {falhas.map((f, k) => (
          <button
            key={k} className="calor-celula" style={vars({ '--n': f / 5 })}
            onPointerEnter={() => setSel(k)} onFocus={() => setSel(k)} onBlur={() => setSel(null)}
            aria-label={`${dias[k % 7]}, semana ${Math.floor(k / 7) + 1}: ${f} falhas`}
          />
        ))}
      </div>
      <span className="calor-legenda" aria-live="polite">
        {sel === null ? 'Falhas por dia, últimas 4 semanas' : `${dias[sel % 7]}, semana ${Math.floor(sel / 7) + 1}: ${falhas[sel]} ${falhas[sel] === 1 ? 'falha' : 'falhas'}`}
      </span>
    </div>
  )
}

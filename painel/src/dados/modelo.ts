import bruto from './dados.json'

export type Estado = 'Crítico' | 'Alarme' | 'Alerta' | 'Normal' | 'Sem dado'
export type Prioridade = 'Baixa' | 'Média' | 'Alta' | 'Urgente'
export type EstadoOS = 'Aberta' | 'Em andamento' | 'Aguardando peça' | 'Fechada'
export type TipoOS = 'Corretiva' | 'Preventiva' | 'Preditiva'

export interface Ativo {
  id: number; tag: string; equipamento: string; planta: string; area: string; classe: 'A' | 'B' | 'C'
  tecnica: string; indicador: string; unidade: string; alarme: number; critico: number
  ultimaLeitura: number | null; estado: Estado; leituras: [string, number][]
  diasDesdeRenovacao: number; beta: number; eta: number; chance90: number
  falhas12m: number; horasParada12m: number; horimetro: number; proximaPreventiva?: string
}
export interface Falha { id: number; ativo: number; modo: number; inicio: string; fim: string; horas: number; avisada: boolean }
export interface Modo { id: number; equipamento: string; modo: string; S: number; O: number; D: number; rpn: number; tecnica: string }
export interface OS {
  numero: number; ativo: number; tipo: TipoOS; prioridade: Prioridade; estado: EstadoOS; titulo: string
  abertura: string; fechamento?: string; vencimento?: string; horas?: number; peca: string | null
  local?: string; estoque?: number; modo?: number; avisada?: boolean; checklist: string[]
}

const d = bruto as unknown as { dataBase: string; plantas: string[]; ativos: Ativo[]; falhas: Falha[]; modos: Modo[]; os: OS[] }
export const DATA_BASE = d.dataBase
export const PLANTAS = d.plantas
export const ATIVOS = d.ativos
export const FALHAS = d.falhas
export const MODOS = d.modos
export const OS_INICIAIS = d.os
export const ativoPorId = new Map(ATIVOS.map((a) => [a.id, a]))
export const modoPorId = new Map(MODOS.map((m) => [m.id, m]))

const BASE = new Date(`${DATA_BASE}T18:00`)
export const HORAS_ANO = 8760
const umAnoAntes = new Date(BASE.getTime() - 365 * 864e5)
export const inicio12m = umAnoAntes.toISOString().slice(0, 10)

export function falhasNaJanela(ativos: Ativo[], de = inicio12m, ate = DATA_BASE + 'T23:59') {
  const ids = new Set(ativos.map((a) => a.id))
  return FALHAS.filter((f) => ids.has(f.ativo) && f.inicio >= de && f.inicio <= ate)
}

/* Regras do README do Power BI CI Confiabilidade:
   MTBF = horas de operação no período ÷ número de falhas; MTTR = média das horas de reparo;
   disponibilidade inerente = MTBF ÷ (MTBF + MTTR). */
export function confiabilidade(ativos: Ativo[], falhas = falhasNaJanela(ativos)) {
  const parada = falhas.reduce((s, f) => s + f.horas, 0)
  const operacao = ativos.length * HORAS_ANO - parada
  const n = falhas.length
  const mtbf = n ? operacao / n : operacao
  const mttr = n ? parada / n : 0
  const disp = mtbf / (mtbf + mttr)
  const avisadas = falhas.filter((f) => f.avisada).length
  return { n, parada, mtbf, mttr, disp, avisadas, pctAvisadas: n ? avisadas / n : 0 }
}

/* OEE: a disponibilidade vem das paradas reais do recorte; desempenho e qualidade são simulados,
   porque o Power BI de origem não tem dados de produção. */
const SIMULADO: Record<string, { p: number; q: number }> = {
  Prisma: { p: 0.89, q: 0.975 }, Jequitibá: { p: 0.84, q: 0.962 }, Pioneira: { p: 0.91, q: 0.981 },
}
export function oee(ativos: Ativo[]) {
  const plantas = [...new Set(ativos.map((a) => a.planta))]
  const p = plantas.reduce((s, x) => s + SIMULADO[x].p, 0) / plantas.length
  const q = plantas.reduce((s, x) => s + SIMULADO[x].q, 0) / plantas.length
  const f30 = falhasNaJanela(ativos, new Date(BASE.getTime() - 30 * 864e5).toISOString().slice(0, 10))
  const dsp = 1 - f30.reduce((s, f) => s + f.horas, 0) / (ativos.length * 720)
  return { d: dsp, p, q, oee: dsp * p * q }
}

export const ORDEM_ESTADO: Estado[] = ['Crítico', 'Alarme', 'Alerta', 'Normal', 'Sem dado']
export const ORDEM_PRIO: Prioridade[] = ['Urgente', 'Alta', 'Média', 'Baixa']

export function saude(a: Ativo) {
  if (a.ultimaLeitura === null) return null
  return Math.max(3, Math.round(100 * (1 - a.ultimaLeitura / a.critico)))
}

export const num = (v: number, casas = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
export const pct = (v: number, casas = 0) => `${num(v * 100, casas)}%`
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
export function dataCurta(iso: string) {
  const [a, m, d2] = iso.slice(0, 10).split('-')
  return `${Number(d2)} ${MESES[Number(m) - 1]}${a !== DATA_BASE.slice(0, 4) ? ' ' + a.slice(2) : ''}`
}
export const mesCurto = (iso: string) => `${MESES[Number(iso.slice(5, 7)) - 1]} ${iso.slice(2, 4)}`
export function diasAte(iso: string) { return Math.round((new Date(iso + 'T12:00').getTime() - new Date(DATA_BASE + 'T12:00').getTime()) / 864e5) }
export function diasDesde(iso: string) { return Math.max(0, Math.floor((BASE.getTime() - new Date(iso).getTime()) / 864e5)) }

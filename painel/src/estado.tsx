import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { ATIVOS, OS_INICIAIS, DATA_BASE, type OS, type Prioridade } from './dados/modelo'

type Acao =
  | { t: 'fechar'; numero: number }
  | { t: 'prioridade'; numero: number; p: Prioridade }
  | { t: 'reservar'; numero: number }
  | { t: 'iniciar'; numero: number }
  | { t: 'check'; numero: number; i: number }

interface EstadoApp { os: OS[]; checks: Record<number, boolean[]>; reservas: Record<number, boolean> }

function reduz(s: EstadoApp, a: Acao): EstadoApp {
  const muda = (fn: (o: OS) => OS) => s.os.map((o) => (o.numero === a.numero ? fn(o) : o))
  switch (a.t) {
    case 'fechar': return { ...s, os: muda((o) => ({ ...o, estado: 'Fechada', fechamento: `${DATA_BASE}T18:00` })) }
    case 'prioridade': return { ...s, os: muda((o) => ({ ...o, prioridade: a.p })) }
    case 'iniciar': return { ...s, os: muda((o) => ({ ...o, estado: 'Em andamento' })) }
    case 'reservar': {
      const os = muda((o) => ({ ...o, estoque: Math.max(0, (o.estoque ?? 0) - 1), estado: o.estado === 'Aguardando peça' ? 'Em andamento' : o.estado }))
      return { ...s, os, reservas: { ...s.reservas, [a.numero]: true } }
    }
    case 'check': {
      const o = s.os.find((x) => x.numero === a.numero)!
      const atual = s.checks[a.numero] ?? o.checklist.map(() => false)
      return { ...s, checks: { ...s.checks, [a.numero]: atual.map((v, i) => (i === a.i ? !v : v)) } }
    }
  }
}

interface Aviso { id: number; texto: string }
interface Ctx {
  os: OS[]; checks: Record<number, boolean[]>; reservas: Record<number, boolean>; disparar: (a: Acao) => void
  planta: string; setPlanta: (p: string) => void; ativos: typeof ATIVOS
  avisos: Aviso[]; avisar: (t: string) => void
}
const Contexto = createContext<Ctx>(null!)
export const useApp = () => useContext(Contexto)

export function Provedor({ children }: { children: ReactNode }) {
  const [s, disparar] = useReducer(reduz, { os: OS_INICIAIS, checks: {}, reservas: {} })
  const [planta, setPlanta] = useState('Todas')
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const avisar = useCallback((texto: string) => {
    const id = Date.now() + Math.random()
    setAvisos((v) => [...v, { id, texto }])
    setTimeout(() => setAvisos((v) => v.filter((x) => x.id !== id)), 3200)
  }, [])
  const ativos = useMemo(() => (planta === 'Todas' ? ATIVOS : ATIVOS.filter((a) => a.planta === planta)), [planta])
  const ids = useMemo(() => new Set(ativos.map((a) => a.id)), [ativos])
  const os = useMemo(() => s.os.filter((o) => ids.has(o.ativo)), [s.os, ids])
  return (
    <Contexto.Provider value={{ os, checks: s.checks, reservas: s.reservas, disparar, planta, setPlanta, ativos, avisos, avisar }}>
      {children}
    </Contexto.Provider>
  )
}

// Rota pelo hash: funciona aberto como arquivo e dentro da prévia publicada.
export function useRota() {
  const ler = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [partes, setPartes] = useState(ler)
  useEffect(() => {
    const f = () => { setPartes(ler()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return partes
}
export const ir = (caminho: string) => { window.location.hash = '/' + caminho }

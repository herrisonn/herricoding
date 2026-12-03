import { useEffect, useRef, type CSSProperties } from 'react'

// Variáveis CSS inline sem brigar com o TypeScript.
export const vars = (o: Record<string, string | number>) => o as CSSProperties

export function useIntervalo(fn: () => void, ms: number | null) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => {
    if (ms === null) return
    const t = setInterval(() => ref.current(), ms)
    return () => clearInterval(t)
  }, [ms])
}

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

// Odômetro: cada dígito é uma coluna 0 a 9 que desliza.
export function Odometro({ valor, digitos }: { valor: number; digitos?: number }) {
  const txt = digitos ? String(valor).padStart(digitos, '0') : String(valor)
  return (
    <span className="odo" aria-label={String(valor)} role="text">
      {txt.split('').map((d, i) =>
        /\d/.test(d) ? (
          <span className="odo-casa" key={txt.length - i} aria-hidden>
            <span className="odo-coluna" style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
              {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
            </span>
          </span>
        ) : (
          <span key={`s${i}`} aria-hidden>{d}</span>
        ),
      )}
    </span>
  )
}

// Anel de progresso em SVG, 0 a 100.
export function Anel({ valor, raio = 30, espessura = 6, cor, trilho = 'var(--surface-3)', children }: {
  valor: number; raio?: number; espessura?: number; cor: string; trilho?: string; children?: React.ReactNode
}) {
  const c = 2 * Math.PI * raio
  const lado = (raio + espessura) * 2
  return (
    <span className="anel" style={{ width: lado, height: lado }}>
      <svg viewBox={`0 0 ${lado} ${lado}`} aria-hidden>
        <circle cx={lado / 2} cy={lado / 2} r={raio} fill="none" stroke={trilho} strokeWidth={espessura} />
        <circle
          cx={lado / 2} cy={lado / 2} r={raio} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0, Math.min(100, valor)) / 100)}
          className="anel-arco"
        />
      </svg>
      {children && <span className="anel-meio">{children}</span>}
    </span>
  )
}

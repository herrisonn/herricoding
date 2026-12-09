import { useEffect, useRef, useState } from 'react'

// Número que rola para cima quando sobe e para baixo quando desce.
export function Rolante({ valor, prefixo = '' }: { valor: number; prefixo?: string }) {
  const anterior = useRef(valor)
  const [direcao, setDirecao] = useState<'sobe' | 'desce'>('sobe')

  useEffect(() => {
    if (valor !== anterior.current) setDirecao(valor > anterior.current ? 'sobe' : 'desce')
    anterior.current = valor
  }, [valor])

  return (
    <span className="rolante" aria-live="polite">
      <span key={valor} className={`rolante-num ${direcao}`}>{prefixo}{valor.toLocaleString('pt-BR')}</span>
    </span>
  )
}

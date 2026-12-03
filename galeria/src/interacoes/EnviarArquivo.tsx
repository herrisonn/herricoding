import { useEffect, useState } from 'react'

const raio = 26
const volta = 2 * Math.PI * raio

export function EnviarArquivo() {
  const [prog, setProg] = useState<number | null>(null)

  useEffect(() => {
    if (prog === null || prog >= 100) return
    const t = setTimeout(() => setProg((p) => Math.min(100, (p ?? 0) + 4 + Math.random() * 9)), 90)
    return () => clearTimeout(t)
  }, [prog])

  const fase = prog === null ? 'parado' : prog >= 100 ? 'pronto' : 'enviando'
  const rotulo = fase === 'parado' ? 'Enviar arquivo' : fase === 'pronto' ? 'Enviado, clique para enviar outro' : `Enviando, ${Math.round(prog!)}%`

  return (
    <div className="enviar">
      <button className={`enviar-btn ${fase}`} onClick={() => setProg(fase === 'enviando' ? prog : fase === 'pronto' ? null : 0)} aria-label={rotulo}>
        <svg className="enviar-anel" viewBox="0 0 64 64" aria-hidden>
          <circle cx="32" cy="32" r={raio} className="trilho" />
          <circle cx="32" cy="32" r={raio} className="progresso" style={{ strokeDasharray: volta, strokeDashoffset: volta * (1 - (prog ?? 0) / 100) }} />
        </svg>
        <svg className="enviar-icone seta" viewBox="0 0 24 24" aria-hidden><path d="M12 17V6M7 11l5-5 5 5" /></svg>
        <svg className="enviar-icone ok" viewBox="0 0 24 24" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg>
      </button>
      <span className="enviar-texto" aria-live="polite">{fase === 'parado' ? 'relatorio.pdf' : fase === 'pronto' ? 'Pronto' : `${Math.round(prog!)}%`}</span>
    </div>
  )
}

import { useEffect, useState } from 'react'

export function Esqueleto() {
  const [carregando, setCarregando] = useState(true)
  const [volta, setVolta] = useState(0)

  useEffect(() => {
    setCarregando(true)
    const t = setTimeout(() => setCarregando(false), 1600)
    return () => clearTimeout(t)
  }, [volta])

  return (
    <button className="esq" onClick={() => setVolta((v) => v + 1)} aria-label="Recarregar" aria-busy={carregando}>
      {carregando ? (
        <span className="esq-corpo carregando" key="c">
          <span className="esq-avatar" /><span className="esq-linhas"><span /><span /></span>
          <span className="esq-bloco" />
        </span>
      ) : (
        <span className="esq-corpo pronto" key="p">
          <span className="esq-avatar real">HB</span>
          <span className="esq-linhas real"><b>OS 1042 fechada</b><small>Troca de rolamento, 2h10</small></span>
          <span className="esq-bloco real">Vibração voltou ao normal depois da troca.</span>
        </span>
      )}
    </button>
  )
}

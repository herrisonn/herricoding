import { Provedor, ir, useApp, useRota } from './estado'
import { DATA_BASE, PLANTAS, dataCurta } from './dados/modelo'
import { Segmentado } from './pecas/base'
import VisaoGeral from './telas/VisaoGeral'
import OrdensServico from './telas/OrdensServico'
import Equipamentos from './telas/Equipamentos'
import Ficha from './telas/Ficha'
import Confiabilidade from './telas/Confiabilidade'

const MENU = [
  { rota: '', nome: 'Visão geral', icone: <path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z" /> },
  { rota: 'os', nome: 'Ordens de serviço', icone: <><path d="M8 4h8v3H8z" /><path d="M6 6H5v14h14V6h-1" /><path d="M9 12h6M9 16h4" /></> },
  { rota: 'equipamentos', nome: 'Equipamentos', icone: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></> },
  { rota: 'confiabilidade', nome: 'Confiabilidade', icone: <path d="M3 17l5-6 4 3 5-7 4 4" /> },
]

function Casca() {
  const rota = useRota()
  const { planta, setPlanta, os, avisos } = useApp()
  const atual = rota[0] ?? ''
  const abertas = os.filter((o) => o.estado !== 'Fechada').length
  let tela
  if (atual === 'os') tela = <OrdensServico numero={rota[1] ? Number(rota[1]) : null} />
  else if (atual === 'equipamentos' && rota[1]) tela = <Ficha id={Number(rota[1])} />
  else if (atual === 'equipamentos') tela = <Equipamentos />
  else if (atual === 'confiabilidade') tela = <Confiabilidade />
  else tela = <VisaoGeral />

  return (
    <div className="casca">
      <nav className="menu" aria-label="Telas">
        <div className="marca"><span className="marca-logo" aria-hidden /> <b>Manutenção</b></div>
        {MENU.map((m) => (
          <a key={m.nome} href={`#/${m.rota}`} className={atual === m.rota ? 'on' : ''} aria-current={atual === m.rota ? 'page' : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden>{m.icone}</svg>
            <span>{m.nome}</span>
            {m.rota === 'os' && abertas > 0 && <small className="menu-conta">{abertas}</small>}
          </a>
        ))}
        <p className="menu-nota">Dados fictícios do gerador do Power BI CI Confiabilidade. Data-base {dataCurta(DATA_BASE)} 2026.</p>
      </nav>
      <div className="conteudo">
        <div className="barra-topo">
          <Segmentado rotulo="Planta" opcoes={['Todas', ...PLANTAS]} valor={planta} onMudar={(p) => { setPlanta(p); if (atual === 'equipamentos' && rota[1]) ir('equipamentos') }} />
          <span className="data-base">Data-base <b>30/09/2026</b></span>
        </div>
        <main key={atual + (rota[1] ?? '')} className="tela">{tela}</main>
      </div>
      <div className="avisos" aria-live="polite">
        {avisos.map((a) => <div key={a.id} className="aviso"><svg viewBox="0 0 24 24" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg>{a.texto}</div>)}
      </div>
    </div>
  )
}

export default function App() {
  return <Provedor><Casca /></Provedor>
}

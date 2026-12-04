import { useApp, ir } from '../estado'
import { FALHAS, MODOS, ativoPorId, confiabilidade, dataCurta, diasAte, falhasNaJanela, modoPorId, num, pct, saude } from '../dados/modelo'
import { Anel, Bloco, ChipEstado, ChipPrioridade, Odometro, SegurarBloquear, vars } from '../pecas/base'
import { BarrasH, Tendencia } from '../pecas/graficos'

export default function Ficha({ id }: { id: number }) {
  const { os } = useApp()
  const a = ativoPorId.get(id)
  if (!a) return <div className="vazio">Equipamento não encontrado. <a href="#/equipamentos">Voltar</a></div>
  const s = saude(a)
  const c = confiabilidade([a], falhasNaJanela([a]))
  const falhas = FALHAS.filter((f) => f.ativo === id).slice().reverse()
  const osAtivo = os.filter((o) => o.ativo === id).slice(0, 8)
  const modos = MODOS.filter((m) => m.equipamento === a.equipamento).sort((x, y) => y.rpn - x.rpn)
  const prev = a.proximaPreventiva ? diasAte(a.proximaPreventiva) : null
  const cor = s === null ? 'var(--ink-3)' : s > 45 ? 'var(--ok)' : s > 20 ? 'var(--alerta)' : 'var(--erro)'

  return (
    <>
      <button className="voltar" onClick={() => ir('equipamentos')}>← Equipamentos</button>
      <header className="tela-topo ficha-topo">
        <div>
          <h1>{a.tag} <span>{a.equipamento}</span></h1>
          <p><span className={`classe c-${a.classe}`}>{a.classe}</span> Classe {a.classe}, Planta {a.planta}, {a.area}. Rota de {a.tecnica.toLowerCase()} ({a.indicador.toLowerCase()}).</p>
        </div>
        <ChipEstado estado={a.estado} />
      </header>

      <div className="kpis ficha-kpis">
        <div className="kpi kpi-saude" style={vars({ '--i': 0 })}>
          <Anel valor={s ?? 0} raio={34} espessura={7} cor={cor}><b style={{ color: cor }}>{s === null ? '–' : `${s}%`}</b></Anel>
          <div><h3>Saúde</h3><p>{a.ultimaLeitura === null ? 'Sem leitura desde o último reparo' : `${num(a.ultimaLeitura, 2)} ${a.unidade}, alarme em ${num(a.alarme, 1)} e crítico em ${num(a.critico, 1)}`}</p></div>
        </div>
        <div className="kpi" style={vars({ '--i': 1 })}>
          <h3>Chance de falhar em 90 dias</h3>
          <b className="kpi-num">{pct(a.chance90)}</b>
          <p>Weibull do tipo: β {num(a.beta, 2)}, η {num(a.eta)} dias; {a.diasDesdeRenovacao} dias desde o último reparo</p>
        </div>
        <div className="kpi" style={vars({ '--i': 2 })}>
          <h3>Falhas em 12 meses</h3>
          <b className="kpi-num">{c.n}</b>
          <p>{c.n ? `MTBF ${num(c.mtbf)} h, MTTR ${num(c.mttr, 1)} h` : 'Nenhuma falha no período'}</p>
        </div>
        <div className="kpi kpi-horimetro" style={vars({ '--i': 3 })}>
          <h3>Horímetro</h3>
          <span className="horimetro-visor"><Odometro valor={a.horimetro} digitos={6} /><small>h</small></span>
          <p>{prev === null ? 'Classe C, sem preventiva programada' : prev < 0 ? `Preventiva atrasada ${-prev} dias` : `Próxima preventiva em ${dataCurta(a.proximaPreventiva!)} (${prev} dias)`}</p>
        </div>
      </div>

      <Bloco titulo={`Tendência de ${a.indicador.toLowerCase()}`} sub="Últimas 14 leituras da rota, com as faixas de alarme e crítico">
        <Tendencia leituras={a.leituras} alarme={a.alarme} critico={a.critico} unidade={a.unidade} />
      </Bloco>

      <div className="duas">
        <Bloco titulo="Modos de falha do FMEA" sub={`RPN = S × O × D para ${a.equipamento.toLowerCase()}; 125 ou mais é alto`}>
          <BarrasH itens={modos.map((m) => ({ chave: String(m.id), rotulo: <>{m.modo}<small>{m.tecnica}, S{m.S} O{m.O} D{m.D}</small></>, valor: m.rpn, detalhe: `${m.modo}: ${m.S} × ${m.O} × ${m.D} = ${m.rpn}` }))}
            formato={(v) => String(v)} referencia={125} refRotulo="RPN alto a partir de 125" />
        </Bloco>
        <Bloco titulo="Bloqueio para intervenção" sub="Bloqueio e etiquetagem antes de abrir o equipamento">
          <div className="centro"><SegurarBloquear tag={a.tag} /></div>
        </Bloco>
      </div>

      <div className="duas">
        <Bloco titulo="Histórico de falhas" sub="Últimos 24 meses">
          {falhas.length === 0 ? <div className="vazio">Nenhuma falha em 24 meses.</div> : (
            <ul className="historico">
              {falhas.map((f) => (
                <li key={f.id}>
                  <span className={`hist-ponto ${f.avisada ? 'com' : 'sem'}`} aria-hidden />
                  <span><b>{modoPorId.get(f.modo)?.modo}</b><small>{dataCurta(f.inicio)}, {num(f.horas, 1)} h parado, {f.avisada ? 'avisada pela preditiva' : 'sem aviso'}</small></span>
                </li>
              ))}
            </ul>
          )}
        </Bloco>
        <Bloco titulo="Ordens de serviço" sub="Mais recentes primeiro">
          {osAtivo.length === 0 ? <div className="vazio">Nenhuma OS nos últimos 12 meses.</div> : (
            <ul className="lista-os">
              {osAtivo.map((o) => (
                <li key={o.numero}>
                  <button onClick={() => ir(`os/${o.numero}`)}>
                    <ChipPrioridade p={o.prioridade} />
                    <span className="os-texto"><b>{o.titulo}</b><small>OS {o.numero}, {o.tipo.toLowerCase()}, {dataCurta(o.abertura)}</small></span>
                    <span className="os-estado">{o.estado}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Bloco>
      </div>
    </>
  )
}

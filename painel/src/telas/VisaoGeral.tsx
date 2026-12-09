import { useApp, ir } from '../estado'
import { ORDEM_ESTADO, ORDEM_PRIO, PLANTAS, ATIVOS, confiabilidade, falhasNaJanela, num, oee, pct, dataCurta, diasDesde, ativoPorId, inicio12m, type Ativo } from '../dados/modelo'
import { Anel, Bloco, ChipEstado, ChipPrioridade, vars } from '../pecas/base'
import { Rolante } from '../pecas/Rolante'

function Variacao({ atual, antes, melhorSobe, unidade = '' }: { atual: number; antes: number; melhorSobe: boolean; unidade?: string }) {
  if (!antes) return null
  const d = (atual - antes) / antes
  const bom = melhorSobe ? d >= 0 : d <= 0
  return <span className={`variacao ${bom ? 'bom' : 'ruim'}`}>{d >= 0 ? '↑' : '↓'} {num(Math.abs(d) * 100)}%{unidade} <em>vs 12 meses antes</em></span>
}

export default function VisaoGeral() {
  const { ativos, os, setPlanta, planta } = useApp()
  const c = confiabilidade(ativos)
  const antes = confiabilidade(ativos, falhasNaJanela(ativos, String(Number(inicio12m.slice(0, 4)) - 1) + inicio12m.slice(4), inicio12m))
  const o = oee(ativos)
  const abertas = os.filter((x) => x.estado !== 'Fechada')
  const urgentes = abertas.filter((x) => x.prioridade === 'Urgente').length
  const fila = [...ativos].filter((a) => a.estado !== 'Normal' && a.estado !== 'Sem dado' || a.chance90 > 0.35)
    .sort((a, b) => ORDEM_ESTADO.indexOf(a.estado) - ORDEM_ESTADO.indexOf(b.estado) || b.chance90 - a.chance90).slice(0, 6)
  const atencao = [...abertas].sort((a, b) => ORDEM_PRIO.indexOf(a.prioridade) - ORDEM_PRIO.indexOf(b.prioridade) || a.abertura.localeCompare(b.abertura)).slice(0, 5)

  return (
    <>
      <header className="tela-topo">
        <h1>Visão geral</h1>
        <p>{ativos.length} equipamentos em {planta === 'Todas' ? '3 plantas' : `Planta ${planta}`}. Indicadores dos últimos 12 meses, OEE dos últimos 30 dias.</p>
      </header>

      <div className="kpis">
        <div className="kpi kpi-oee" style={vars({ '--i': 0 })}>
          <span className="oee-aneis" aria-hidden>
            <Anel valor={o.d * 100} raio={44} espessura={7} cor="var(--accent)" />
            <Anel valor={o.p * 100} raio={34} espessura={7} cor="var(--ok)" />
            <Anel valor={o.q * 100} raio={24} espessura={7} cor="var(--alerta)" />
            <b className="oee-num"><Rolante valor={Math.round(o.oee * 100)} />%</b>
          </span>
          <div className="oee-legenda">
            <h3>OEE</h3>
            <span><i style={{ background: 'var(--accent)' }} />Disponibilidade {pct(o.d, 1)}</span>
            <span><i style={{ background: 'var(--ok)' }} />Desempenho {pct(o.p)}*</span>
            <span><i style={{ background: 'var(--alerta)' }} />Qualidade {pct(o.q, 1)}*</span>
            <small>* simulados: o Power BI não tem dados de produção</small>
          </div>
        </div>
        <div className="kpi" style={vars({ '--i': 1 })}>
          <h3>MTBF</h3>
          <b className="kpi-num"><Rolante valor={Math.round(c.mtbf)} /><small>h</small></b>
          <Variacao atual={c.mtbf} antes={antes.mtbf} melhorSobe />
          <p>{c.n} falhas em {num(ativos.length * 8760)} h de operação</p>
        </div>
        <div className="kpi" style={vars({ '--i': 2 })}>
          <h3>MTTR</h3>
          <b className="kpi-num">{num(c.mttr, 1)}<small>h</small></b>
          <Variacao atual={c.mttr} antes={antes.mttr} melhorSobe={false} />
          <p>{num(c.parada)} h de reparo no total</p>
        </div>
        <div className="kpi" style={vars({ '--i': 3 })}>
          <h3>Falhas avisadas pela preditiva</h3>
          <b className="kpi-num">{pct(c.pctAvisadas)}</b>
          <span className="kpi-barra"><i style={{ width: pct(c.pctAvisadas) }} /></span>
          <p>{c.avisadas} de {c.n} falhas tiveram aviso antes</p>
        </div>
        <button className="kpi kpi-link" style={vars({ '--i': 4 })} onClick={() => ir('os')}>
          <h3>OS abertas</h3>
          <b className="kpi-num"><Rolante valor={abertas.length} /></b>
          <span className="kpi-chips">
            {urgentes > 0 && <span className="mini-tag erro">{urgentes} urgente{urgentes > 1 ? 's' : ''}</span>}
            <span className="mini-tag">{abertas.filter((x) => x.estado === 'Aguardando peça').length} aguardando peça</span>
          </span>
          <p>Ver a fila de OS →</p>
        </button>
      </div>

      <Bloco titulo="Andon das plantas" sub="Toque numa planta para filtrar o painel inteiro">
        <div className="andon">
          {PLANTAS.map((p) => {
            const at = ATIVOS.filter((a) => a.planta === p)
            const pior = ORDEM_ESTADO.find((e) => at.some((a) => a.estado === e))!
            const nivel = pior === 'Crítico' ? 'critico' : pior === 'Alarme' || pior === 'Alerta' ? 'alarme' : 'ok'
            const ab = os.filter((x) => x.estado !== 'Fechada' && ativoPorId.get(x.ativo)!.planta === p).length
            const naoNormais = at.filter((a) => ['Crítico', 'Alarme', 'Alerta'].includes(a.estado))
            return (
              <button key={p} className={`andon-planta ${nivel}${planta === p ? ' on' : ''}`} onClick={() => setPlanta(planta === p ? 'Todas' : p)} aria-pressed={planta === p}>
                <span className="andon-luz" aria-hidden />
                <span className="andon-nome"><b>Planta {p}</b><small>{at.length} equipamentos{planta === 'Todas' && ab ? `, ${ab} OS abertas` : ''}</small></span>
                <span className="andon-status">{nivel === 'ok' ? 'Tudo normal' : naoNormais.map((a) => `${a.tag} em ${a.estado.toLowerCase()}`).join(', ')}</span>
              </button>
            )
          })}
        </div>
      </Bloco>

      <div className="duas">
        <Bloco titulo="Fila de decisão" sub="Equipamentos fora do normal ou com mais de 35% de chance de falhar em 90 dias (Weibull)">
          {fila.length === 0 ? <div className="vazio">Nenhum equipamento pede decisão agora.</div> : (
            <ul className="fila">
              {fila.map((a: Ativo, k) => (
                <li key={a.id} style={vars({ '--i': k })}>
                  <button onClick={() => ir(`equipamentos/${a.id}`)}>
                    <span className="fila-tag"><b>{a.tag}</b><small>{a.equipamento}, {a.planta}</small></span>
                    <ChipEstado estado={a.estado} />
                    <span className="fila-leitura">{a.ultimaLeitura === null ? 'Sem leitura' : `${num(a.ultimaLeitura, 2)} ${a.unidade}`}</span>
                    <span className="fila-chance" title="Chance de falhar em 90 dias pela curva de Weibull do tipo de equipamento">
                      <span className="mini-trilho"><i style={{ width: pct(a.chance90) }} /></span>{pct(a.chance90)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Bloco>
        <Bloco titulo="OS que pedem atenção" sub="Abertas, por prioridade e idade" acao={<a className="link" href="#/os">Ver todas</a>}>
          {atencao.length === 0 ? <div className="vazio">Nenhuma OS aberta.</div> : (
            <ul className="lista-os">
              {atencao.map((x, k) => {
                const a = ativoPorId.get(x.ativo)!
                return (
                  <li key={x.numero} style={vars({ '--i': k })}>
                    <button onClick={() => ir(`os/${x.numero}`)}>
                      <ChipPrioridade p={x.prioridade} />
                      <span className="os-texto"><b>{x.titulo}</b><small>OS {x.numero}, {a.tag}, {x.tipo.toLowerCase()}, aberta há {diasDesde(x.abertura)} dias</small></span>
                      <span className="os-estado">{x.estado}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </Bloco>
      </div>
      <p className="rodape-nota">Regras de MTBF, MTTR e disponibilidade iguais às do Power BI CI Confiabilidade. Última falha registrada em {dataCurta(falhasNaJanela(ativos).slice(-1)[0]?.inicio ?? inicio12m)}.</p>
    </>
  )
}

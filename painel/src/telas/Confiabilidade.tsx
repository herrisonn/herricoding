import { useApp, ir } from '../estado'
import { MODOS, ativoPorId, confiabilidade, falhasNaJanela, mesCurto, num, pct, DATA_BASE } from '../dados/modelo'
import { Bloco, vars } from '../pecas/base'
import { BarrasH, ColunasFalhas, MapaCalor } from '../pecas/graficos'

const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const TURNOS = ['Turno A (6h às 14h)', 'Turno B (14h às 22h)', 'Turno C (22h às 6h)']

export default function Confiabilidade() {
  const { ativos } = useApp()
  const f12 = falhasNaJanela(ativos)
  const c = confiabilidade(ativos, f12)

  const meses: { rotulo: string; com: number; sem: number }[] = []
  const [ano, mes] = DATA_BASE.split('-').map(Number)
  for (let k = 11; k >= 0; k--) {
    const d = new Date(ano, mes - 1 - k, 1)
    const chave = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const fm = f12.filter((f) => f.inicio.startsWith(chave))
    meses.push({ rotulo: mesCurto(chave), com: fm.filter((f) => f.avisada).length, sem: fm.filter((f) => !f.avisada).length })
  }

  const tipos = [...new Set(ativos.map((a) => a.equipamento))]
  const porTipo = tipos.map((t) => {
    const at = ativos.filter((a) => a.equipamento === t)
    return { t, qtd: at.length, ...confiabilidade(at, f12.filter((f) => ativoPorId.get(f.ativo)!.equipamento === t)) }
  }).filter((x) => x.n > 0).sort((a, b) => a.mtbf - b.mtbf)
  const semFalha = tipos.filter((t) => !porTipo.some((x) => x.t === t))

  const f24 = falhasNaJanela(ativos, String(Number(DATA_BASE.slice(0, 4)) - 2) + DATA_BASE.slice(4))
  const calor = TURNOS.map(() => DIAS.map(() => 0))
  f24.forEach((f) => {
    const d = new Date(f.inicio)
    const h = d.getHours(); const turno = h >= 6 && h < 14 ? 0 : h >= 14 && h < 22 ? 1 : 2
    calor[turno][(d.getDay() + 6) % 7]++
  })

  const piores = ativos.map((a) => ({ a, horas: f12.filter((f) => f.ativo === a.id).reduce((s, f) => s + f.horas, 0), n: f12.filter((f) => f.ativo === a.id).length }))
    .filter((x) => x.horas > 0).sort((x, y) => y.horas - x.horas).slice(0, 5)

  const tiposSet = new Set(tipos)
  const modos = MODOS.filter((m) => tiposSet.has(m.equipamento)).sort((a, b) => b.rpn - a.rpn).slice(0, 8)

  return (
    <>
      <header className="tela-topo">
        <h1>Confiabilidade</h1>
        <p>Últimos 12 meses, {ativos.length} equipamentos, {c.n} falhas. Disponibilidade inerente = MTBF ÷ (MTBF + MTTR).</p>
      </header>
      <div className="kpis kpis-4">
        {[
          ['MTBF', `${num(c.mtbf)} h`, 'horas de operação ÷ falhas'],
          ['MTTR', `${num(c.mttr, 1)} h`, 'média das horas de reparo'],
          ['Disponibilidade inerente', pct(c.disp, 2), `${num(c.parada)} h paradas no ano`],
          ['Avisadas pela preditiva', pct(c.pctAvisadas), `${c.avisadas} de ${c.n} falhas`],
        ].map(([t, v, p], i) => (
          <div className="kpi" key={t} style={vars({ '--i': i })}><h3>{t}</h3><b className="kpi-num">{v}</b><p>{p}</p></div>
        ))}
      </div>

      <Bloco titulo="Falhas por mês" sub="Quantas a preditiva avisou antes e quantas pegaram a equipe de surpresa">
        <ColunasFalhas meses={meses} />
      </Bloco>

      <div className="duas">
        <Bloco titulo="MTBF por tipo de equipamento" sub={`Menor MTBF no topo: quem falha mais vezes${semFalha.length ? `. Sem falha no ano: ${semFalha.join(', ').toLowerCase()}` : ''}`}>
          <BarrasH itens={porTipo.map((x) => ({ chave: x.t, rotulo: <>{x.t}<small>{x.qtd} equipamentos, {x.n} {x.n === 1 ? 'falha' : 'falhas'}</small></>, valor: Math.round(x.mtbf), detalhe: `${x.t}: ${x.qtd} equipamentos` }))}
            formato={(v) => `${num(v)} h`} referencia={c.mtbf} refRotulo={`Média do recorte: ${num(c.mtbf)} h`} />
        </Bloco>
        <Bloco titulo="Quando as falhas acontecem" sub="Falhas por dia da semana e turno, últimos 24 meses">
          <MapaCalor linhas={TURNOS} colunas={DIAS} valores={calor} unidade={['falha', 'falhas']} />
        </Bloco>
      </div>

      <div className="duas">
        <Bloco titulo="5 equipamentos com mais horas paradas" sub="Toque para abrir a ficha">
          {piores.length === 0 ? <div className="vazio">Nenhuma parada em 12 meses.</div> : (
            <BarrasH itens={piores.map((x) => ({ chave: String(x.a.id), rotulo: <>{x.a.tag}<small>{x.a.equipamento}, {x.n} {x.n === 1 ? 'falha' : 'falhas'}</small></>, valor: x.horas, onClick: () => ir(`equipamentos/${x.a.id}`) }))}
              formato={(v) => `${num(v, 1)} h`} />
          )}
        </Bloco>
        <Bloco titulo="Modos de falha com maior risco" sub="FMEA do Power BI: RPN = severidade × ocorrência × detecção">
          <table className="tabela">
            <thead><tr><th>Modo de falha</th><th>S</th><th>O</th><th>D</th><th>RPN</th></tr></thead>
            <tbody>
              {modos.map((m) => (
                <tr key={m.id}>
                  <td><b>{m.modo}</b><small>{m.equipamento}, {m.tecnica.toLowerCase()}</small></td>
                  <td>{m.S}</td><td>{m.O}</td><td>{m.D}</td>
                  <td><span className={`rpn${m.rpn >= 125 ? ' alto' : ''}`}>{m.rpn}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Bloco>
      </div>
    </>
  )
}

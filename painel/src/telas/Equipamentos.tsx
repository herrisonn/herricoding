import { useState } from 'react'
import { useApp, ir } from '../estado'
import { ORDEM_ESTADO, dataCurta, diasAte, num, pct, saude, type Ativo, type Estado } from '../dados/modelo'
import { Anel, ChipEstado, Segmentado, vars } from '../pecas/base'

type Classe = 'Todas' | 'A' | 'B' | 'C'
const corSaude = (s: number | null) => (s === null ? 'var(--ink-3)' : s > 45 ? 'var(--ok)' : s > 20 ? 'var(--alerta)' : 'var(--erro)')

export default function Equipamentos() {
  const { ativos } = useApp()
  const [classe, setClasse] = useState<Classe>('Todas')
  const [estados, setEstados] = useState<Estado[]>([])
  const lista = ativos.filter((a) => (classe === 'Todas' || a.classe === classe) && (!estados.length || estados.includes(a.estado)))
  const grupos = (['A', 'B', 'C'] as const).map((c) => ({ c, itens: lista.filter((a) => a.classe === c).sort((x, y) => ORDEM_ESTADO.indexOf(x.estado) - ORDEM_ESTADO.indexOf(y.estado) || y.chance90 - x.chance90) })).filter((g) => g.itens.length)
  const conta = { Todas: ativos.length, A: ativos.filter((a) => a.classe === 'A').length, B: ativos.filter((a) => a.classe === 'B').length, C: ativos.filter((a) => a.classe === 'C').length }
  const presentes = ORDEM_ESTADO.filter((e) => ativos.some((a) => a.estado === e))
  let k = 0
  return (
    <>
      <header className="tela-topo">
        <h1>Equipamentos</h1>
        <p>{ativos.length} equipamentos por criticidade. Saúde = quanto falta para a última leitura chegar ao limite crítico.</p>
      </header>
      <div className="filtros-linha">
        <Segmentado rotulo="Criticidade" opcoes={['Todas', 'A', 'B', 'C'] as Classe[]} valor={classe} onMudar={setClasse} contagem={conta} />
        {presentes.map((e) => (
          <button key={e} className={`filtro-chip${estados.includes(e) ? ' on' : ''}`} aria-pressed={estados.includes(e)}
            onClick={() => setEstados(estados.includes(e) ? estados.filter((x) => x !== e) : [...estados, e])}>
            {e} <small>{ativos.filter((a) => a.estado === e).length}</small>
          </button>
        ))}
      </div>
      {grupos.length === 0 && <div className="vazio">Nenhum equipamento com esses filtros.</div>}
      {grupos.map((g) => (
        <section key={g.c} className="grupo">
          <h2 className="grupo-titulo"><span className={`classe c-${g.c}`}>{g.c}</span>Classe {g.c}<small>{g.c === 'A' ? 'parada afeta produção ou segurança' : g.c === 'B' ? 'tem redundância ou impacto moderado' : 'impacto baixo, corretiva aceitável'}</small></h2>
          <div className="grade-ativos">
            {g.itens.map((a) => <Cartao key={a.id} a={a} i={k++} />)}
          </div>
        </section>
      ))}
    </>
  )
}

function Cartao({ a, i }: { a: Ativo; i: number }) {
  const s = saude(a)
  const prev = a.proximaPreventiva ? diasAte(a.proximaPreventiva) : null
  return (
    <button className="ativo" style={vars({ '--i': Math.min(i, 14) })} onClick={() => ir(`equipamentos/${a.id}`)}>
      <div className="ativo-topo">
        <span><b>{a.tag}</b><small>{a.equipamento}</small></span>
        <ChipEstado estado={a.estado} />
      </div>
      <div className="ativo-meio">
        <Anel valor={s ?? 0} raio={26} espessura={6} cor={corSaude(s)}>
          <b style={{ color: corSaude(s) }}>{s === null ? '–' : `${s}%`}</b>
        </Anel>
        <dl>
          <div><dt>Leitura</dt><dd>{a.ultimaLeitura === null ? 'sem leitura' : `${num(a.ultimaLeitura, 1)} ${a.unidade}`}</dd></div>
          <div><dt>Falha em 90 d</dt><dd>{pct(a.chance90)}</dd></div>
          <div><dt>Preventiva</dt><dd className={prev !== null && prev < 0 ? 'atrasada' : ''}>{prev === null ? 'sem plano' : prev < 0 ? `atrasada ${-prev} d` : dataCurta(a.proximaPreventiva!)}</dd></div>
        </dl>
      </div>
      <span className="ativo-rodape">Planta {a.planta}, {a.area}</span>
    </button>
  )
}

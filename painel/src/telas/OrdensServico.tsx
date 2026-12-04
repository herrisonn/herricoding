import { useCallback, useMemo, useState } from 'react'
import { useApp, ir } from '../estado'
import { ORDEM_PRIO, ativoPorId, dataCurta, diasAte, diasDesde, modoPorId, num, type OS, type TipoOS } from '../dados/modelo'
import { Bloco, ChipEstado, ChipPrioridade, Deslizar, Segmentado, vars } from '../pecas/base'

type Filtro = 'Abertas' | 'Aguardando peça' | 'Fechadas'
const TIPOS: TipoOS[] = ['Corretiva', 'Preventiva', 'Preditiva']

export default function OrdensServico({ numero }: { numero: number | null }) {
  const { os } = useApp()
  const [filtro, setFiltro] = useState<Filtro>('Abertas')
  const [tipos, setTipos] = useState<TipoOS[]>([])
  const [busca, setBusca] = useState('')
  const conta = {
    Abertas: os.filter((o) => o.estado !== 'Fechada').length,
    'Aguardando peça': os.filter((o) => o.estado === 'Aguardando peça').length,
    Fechadas: os.filter((o) => o.estado === 'Fechada').length,
  }
  const lista = useMemo(() => {
    const b = busca.trim().toLowerCase()
    return os
      .filter((o) => (filtro === 'Abertas' ? o.estado !== 'Fechada' : filtro === 'Fechadas' ? o.estado === 'Fechada' : o.estado === 'Aguardando peça'))
      .filter((o) => !tipos.length || tipos.includes(o.tipo))
      .filter((o) => !b || `${o.numero} ${o.titulo} ${ativoPorId.get(o.ativo)!.tag}`.toLowerCase().includes(b))
      .sort((a, b2) => filtro === 'Fechadas' ? (b2.fechamento ?? '').localeCompare(a.fechamento ?? '') :
        ORDEM_PRIO.indexOf(a.prioridade) - ORDEM_PRIO.indexOf(b2.prioridade) || a.abertura.localeCompare(b2.abertura))
  }, [os, filtro, tipos, busca])
  const sel = numero ? os.find((o) => o.numero === numero) : null

  return (
    <>
      <header className="tela-topo">
        <h1>Ordens de serviço</h1>
        <p>{conta.Abertas} abertas e {conta.Fechadas} fechadas nos últimos 12 meses. Corretivas vêm das falhas, preditivas dos achados e preventivas do plano de 90 dias.</p>
      </header>
      <div className={`os-layout${sel ? ' com-detalhe' : ''}`}>
        <div className="os-lista-col">
          <div className="filtros-linha">
            <Segmentado rotulo="Estado da OS" opcoes={['Abertas', 'Aguardando peça', 'Fechadas'] as Filtro[]} valor={filtro} onMudar={setFiltro} contagem={conta} />
          </div>
          <div className="filtros-linha">
            {TIPOS.map((t) => (
              <button key={t} className={`filtro-chip${tipos.includes(t) ? ' on' : ''}`} aria-pressed={tipos.includes(t)}
                onClick={() => setTipos(tipos.includes(t) ? tipos.filter((x) => x !== t) : [...tipos, t])}>{t}</button>
            ))}
            <label className="busca">
              <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>
              <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar OS ou tag" aria-label="Buscar OS ou tag" />
            </label>
          </div>
          {lista.length === 0 ? <div className="vazio">Nenhuma OS com esses filtros.</div> : (
            <ul className="lista-os grande">
              {lista.map((o, k) => {
                const a = ativoPorId.get(o.ativo)!
                const venc = o.vencimento ? diasAte(o.vencimento) : null
                return (
                  <li key={o.numero} style={vars({ '--i': Math.min(k, 12) })}>
                    <button className={sel?.numero === o.numero ? 'on' : ''} onClick={() => ir(`os/${o.numero}`)} aria-current={sel?.numero === o.numero}>
                      <ChipPrioridade p={o.prioridade} />
                      <span className="os-texto">
                        <b>{o.titulo}</b>
                        <small>OS {o.numero}, {a.tag}, Planta {a.planta}, {o.tipo.toLowerCase()}</small>
                      </span>
                      <span className="os-lado">
                        <span className={`os-estado e-${o.estado === 'Aguardando peça' ? 'peca' : o.estado === 'Fechada' ? 'fechada' : 'aberta'}`}>{o.estado}</span>
                        <small>{o.estado === 'Fechada' ? `fechada ${dataCurta(o.fechamento!)}` : venc !== null ? (venc < 0 ? `venceu há ${-venc} d` : `vence em ${venc} d`) : `há ${diasDesde(o.abertura)} dias`}</small>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        {sel && <Detalhe o={sel} key={sel.numero} />}
      </div>
    </>
  )
}

function Detalhe({ o }: { o: OS }) {
  const { checks, reservas, disparar, avisar } = useApp()
  const a = ativoPorId.get(o.ativo)!
  const modo = o.modo ? modoPorId.get(o.modo) : undefined
  const marcados = checks[o.numero] ?? o.checklist.map(() => o.estado === 'Fechada')
  const feitos = marcados.filter(Boolean).length
  const completo = feitos === marcados.length
  const fechada = o.estado === 'Fechada'
  const estoque = o.estoque ?? 0
  const reservada = reservas[o.numero]
  const fechar = useCallback(() => { disparar({ t: 'fechar', numero: o.numero }); avisar(`OS ${o.numero} fechada`) }, [disparar, avisar, o.numero])

  return (
    <aside className="os-detalhe" aria-label={`OS ${o.numero}`}>
      <button className="voltar" onClick={() => ir('os')}>← Voltar para a lista</button>
      <div className="det-topo">
        <div>
          <span className="det-num">OS {o.numero}, {o.tipo.toLowerCase()}</span>
          <h2>{o.titulo}</h2>
        </div>
        {fechada ? <ChipPrioridade p={o.prioridade} /> : <ChipPrioridade p={o.prioridade} onMudar={(p) => disparar({ t: 'prioridade', numero: o.numero, p })} />}
      </div>
      <dl className="det-dados">
        <div><dt>Equipamento</dt><dd><a href={`#/equipamentos/${a.id}`}>{a.tag}</a> {a.equipamento}</dd></div>
        <div><dt>Local</dt><dd>Planta {a.planta}, {a.area}</dd></div>
        <div><dt>Aberta em</dt><dd>{dataCurta(o.abertura)}</dd></div>
        <div><dt>{fechada ? 'Fechada em' : o.vencimento ? 'Vencimento' : 'Estado'}</dt><dd>{fechada ? dataCurta(o.fechamento!) : o.vencimento ? dataCurta(o.vencimento) : o.estado}</dd></div>
        <div><dt>Condição agora</dt><dd><ChipEstado estado={a.estado} /></dd></div>
        {modo && <div><dt>Modo de falha (FMEA)</dt><dd>{modo.modo}, RPN {modo.rpn}</dd></div>}
        {o.horas !== undefined && <div><dt>Horas de reparo</dt><dd>{num(o.horas, 1)} h{o.avisada !== undefined && (o.avisada ? ', avisada pela preditiva' : ', sem aviso')}</dd></div>}
      </dl>

      <Bloco titulo="Checklist" className="sub" acao={<b className="check-conta">{feitos}/{marcados.length}</b>}>
        <div className={`check${completo ? ' completo' : ''}`}>
          <span className="check-barra"><i style={{ width: `${(feitos / marcados.length) * 100}%` }} /></span>
          <ul>
            {o.checklist.map((t, i) => (
              <li key={t}>
                <button role="checkbox" aria-checked={marcados[i]} disabled={fechada} className={marcados[i] ? 'marcado' : ''} onClick={() => disparar({ t: 'check', numero: o.numero, i })}>
                  <span className="check-caixa"><svg viewBox="0 0 24 24" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>{t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Bloco>

      {o.peca && (
        <Bloco titulo="Peça" className="sub">
          <div className={`peca ${reservada ? 'ok' : estoque === 0 ? 'zero' : estoque <= 2 ? 'baixo' : 'ok'}`}>
            <div className="peca-linha">
              <span className="peca-icone" aria-hidden><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></svg></span>
              <span className="peca-nome"><b>{o.peca}</b><small>Almoxarifado {o.local}</small></span>
              <span className="peca-qtd" key={estoque}>{estoque}</span>
            </div>
            <span className="peca-aviso">{reservada ? 'Reservada para esta OS' : estoque === 0 ? 'Sem estoque, compra solicitada' : estoque <= 2 ? 'Estoque baixo' : 'Disponível'}</span>
            {!fechada && !reservada && (
              <button className="peca-btn" disabled={estoque === 0} onClick={() => { disparar({ t: 'reservar', numero: o.numero }); avisar(`${o.peca} reservado`) }}>
                {estoque === 0 ? 'Aguardando compra' : 'Reservar 1'}
              </button>
            )}
          </div>
        </Bloco>
      )}

      {!fechada && o.estado === 'Aberta' && (
        <button className="botao" onClick={() => { disparar({ t: 'iniciar', numero: o.numero }); avisar(`OS ${o.numero} em andamento`) }}>Iniciar atendimento</button>
      )}
      {!fechada && (
        <Deslizar texto={`Arraste para fechar a OS ${o.numero}`} feitoTexto={`OS ${o.numero} fechada`}
          bloqueado={!completo} motivo={`Conclua o checklist (${feitos}/${marcados.length})`} onFeito={fechar} />
      )}
      {fechada && <p className="det-fechada">Esta OS está fechada. O histórico fica na ficha do equipamento.</p>}
    </aside>
  )
}

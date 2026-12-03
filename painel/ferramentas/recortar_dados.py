"""Recorta os dados fictícios do Power BI CI Confiabilidade para o painel de manutenção.

Uso: python recortar_dados.py <pasta dados/ do Portfolio_BI_Confiabilidade> <saída dados.json>

Os dados de origem são fictícios (gerados por ferramentas/gerar_dados.py do projeto Power BI).
As OS não existem na origem: são derivadas de falhas (corretivas), achados (preditivas)
e de um plano preventivo de 90 dias inventado aqui, sempre de forma determinística.
"""
import json, sys, zlib
from datetime import datetime, timedelta
import pandas as pd

ORIGEM, SAIDA = sys.argv[1], sys.argv[2]
PLANTAS = ['Planta Prisma', 'Planta Jequitibá', 'Planta Pioneira']
BASE = datetime(2026, 9, 30, 18, 0)
INICIO_12M = BASE - timedelta(days=365)

def h(*partes):  # sorteio determinístico 0..1
    return (zlib.crc32('|'.join(map(str, partes)).encode()) % 10000) / 10000

le = lambda n, **k: pd.read_csv(f'{ORIGEM}/{n}', **k)
ativos = le('Cadastro_Ativos.csv')
ativos['Tag'] = ativos.Ativo.str.split(' ').str[0]
ativos['Planta'] = ativos.Ativo.str.split(' [|] ').str[1]
ativos = ativos[ativos.Planta.isin(PLANTAS)].copy()
ids = set(ativos.AtivoID)
ind = le('dIndicador.csv').set_index('Equipamento')
modos = le('dModoFalha.csv')
weib = le('dWeibull.csv').set_index('Equipamento')
falhas = le('fFalha.csv', parse_dates=['Início da parada', 'Fim do reparo'])
falhas = falhas[falhas.AtivoID.isin(ids) & (falhas['Início da parada'] <= BASE)].sort_values('Início da parada')
leit = le('fLeitura.csv', parse_dates=['Data da leitura'])
leit = leit[leit.AtivoID.isin(ids) & (leit['Data da leitura'] <= BASE)].sort_values('Data da leitura')
achados = le('Achado.csv', parse_dates=['Data do achado'])
achados = achados[achados.AtivoID.isin(ids) & (achados['Data do achado'] <= BASE)]
interv = le('fIntervencao.csv', parse_dates=['Data da intervenção'])
interv = interv[interv.AtivoID.isin(ids)]

PECAS = {
    'rolamento': ('Rolamento 6309 2RS', 'A3-12'), 'mancal': ('Bucha de mancal', 'A3-14'),
    'selo': ('Selo mecânico 45 mm', 'B1-02'), 'óleo': ('Óleo ISO VG 68 (20 L)', 'C2-01'),
    'lubrificante': ('Óleo ISO VG 220 (20 L)', 'C2-03'), 'engrenagem': ('Kit de engrenagens', 'B2-07'),
    'válvula': ('Kit de válvulas do compressor', 'B1-09'), 'acoplamento': ('Elemento de acoplamento', 'A2-04'),
    'conex': ('Kit de terminais e conectores', 'D1-01'), 'queimador': ('Bico do queimador', 'D2-05'),
    'refratário': ('Massa refratária (25 kg)', 'D2-08'), 'isolamento': ('Verniz isolante classe F', 'D1-06'),
}
def peca_do_modo(nome):
    n = nome.lower()
    for k, v in PECAS.items():
        if k in n: return v
    return ('Kit de vedação e fixadores', 'A1-01')

CHECK = {
    'Vibração': ['Vibração global no mancal', 'Temperatura do mancal', 'Ruído anormal', 'Fixação da base', 'Lubrificação'],
    'Análise de óleo': ['Coleta de amostra de óleo', 'Nível de óleo', 'Vazamentos', 'Respiro e filtro', 'Temperatura'],
    'Termografia': ['Termografia das conexões', 'Aperto de terminais', 'Isolamento visual', 'Ventilação', 'Limpeza'],
}

def estado(valor, alarme, critico):
    if valor is None: return 'Sem dado'
    if valor >= critico: return 'Crítico'
    if valor >= alarme: return 'Alarme'
    if valor >= alarme * 0.8: return 'Alerta'
    return 'Normal'

saida_ativos = []
for _, a in ativos.iterrows():
    eq = a.Equipamento; i = ind.loc[eq]
    fa = falhas[falhas.AtivoID == a.AtivoID]
    ultimo_reparo = fa['Fim do reparo'].max() if len(fa) else None
    iv = interv[(interv.AtivoID == a.AtivoID) & (interv['Data da intervenção'] <= BASE)]
    renov = max([d for d in [ultimo_reparo, iv['Data da intervenção'].max() if len(iv) else None] if d is not None and not pd.isna(d)], default=None)
    lt = leit[leit.AtivoID == a.AtivoID]
    serie = [[d.strftime('%Y-%m-%d'), round(float(v), 2)] for d, v in zip(lt['Data da leitura'], lt.Valor)][-14:]
    lt_renov = lt[lt['Data da leitura'] > renov] if renov is not None else lt
    ult = float(lt_renov.Valor.iloc[-1]) if len(lt_renov) else None
    idade = (BASE - renov).days if renov is not None else 900
    w = weib.loc[eq]; b, eta = float(w.Beta), float(w['Eta (dias)'])
    import math
    chance90 = 1 - math.exp((idade / eta) ** b - ((idade + 90) / eta) ** b)
    f12 = fa[fa['Início da parada'] >= INICIO_12M]
    saida_ativos.append({
        'id': int(a.AtivoID), 'tag': a.Tag, 'equipamento': eq, 'planta': a.Planta.replace('Planta ', ''),
        'area': a['Área'], 'classe': a.TipoAtivo.replace('Classe ', ''),
        'tecnica': i['Técnica'], 'indicador': i.Indicador, 'unidade': i.Unidade,
        'alarme': float(i['Limite de alarme']), 'critico': float(i['Limite crítico']),
        'ultimaLeitura': ult, 'estado': estado(ult, float(i['Limite de alarme']), float(i['Limite crítico'])),
        'leituras': serie, 'diasDesdeRenovacao': idade, 'beta': b, 'eta': eta, 'chance90': round(chance90, 3),
        'falhas12m': int(len(f12)), 'horasParada12m': round(float(f12['Horas de reparo'].sum()), 1),
        'horimetro': int(18000 + h(a.AtivoID, 'hor') * 40000),
    })

modo_idx = modos.set_index('ModoFalhaID')
saida_falhas = []
for _, f in falhas[falhas['Início da parada'] >= BASE - timedelta(days=730)].iterrows():
    m = modo_idx.loc[f.ModoFalhaID]
    saida_falhas.append({
        'id': int(f.FalhaID), 'ativo': int(f.AtivoID), 'modo': int(f.ModoFalhaID),
        'inicio': f['Início da parada'].strftime('%Y-%m-%dT%H:%M'), 'fim': f['Fim do reparo'].strftime('%Y-%m-%dT%H:%M'),
        'horas': float(f['Horas de reparo']), 'avisada': bool(f['Detectada pela preditiva']),
    })

eqs = set(ativos.Equipamento)
saida_modos = [{'id': int(r.ModoFalhaID), 'equipamento': r.Equipamento, 'modo': r['Modo de falha'], 'S': int(r.Severidade),
                'O': int(r['Ocorrência']), 'D': int(r['Detecção']), 'rpn': int(r.RPN), 'tecnica': r['Técnica de detecção']}
               for _, r in modos.iterrows() if r.Equipamento in eqs]

# Ordens de serviço
os_ = []; num = [4100]
ativo_idx = {a['id']: a for a in saida_ativos}
def nova(**k):
    num[0] += 1; k['numero'] = num[0]; os_.append(k)
def prio_sev(s): return 'Urgente' if s >= 9 else 'Alta' if s >= 7 else 'Média'
def modos_do(eq): return [m for m in saida_modos if m['equipamento'] == eq]

for f in saida_falhas:
    if f['inicio'] < INICIO_12M.strftime('%Y-%m-%d'): continue
    m = modo_idx.loc[f['modo']]; a = ativo_idx[f['ativo']]
    nova(ativo=f['ativo'], tipo='Corretiva', prioridade=prio_sev(int(m.Severidade)), estado='Fechada',
         titulo=f"{m['Modo de falha']} no {a['equipamento'].lower()}", abertura=f['inicio'], fechamento=f['fim'],
         horas=f['horas'], peca=peca_do_modo(m['Modo de falha'])[0], modo=f['modo'], avisada=f['avisada'])

ac12 = achados[achados['Data do achado'] >= INICIO_12M].sort_values('Data do achado')
for _, ac in ac12.iterrows():
    a = ativo_idx[int(ac.AtivoID)]; ms = [m for m in modos_do(a['equipamento']) if m['tecnica'] == a['tecnica']] or modos_do(a['equipamento'])
    m = ms[int(h(ac.AchadoID) * len(ms))]
    iv = interv[interv.AchadoID == ac.AchadoID]
    fechada = len(iv) and iv['Data da intervenção'].iloc[0] <= BASE
    if fechada:
        fim = iv['Data da intervenção'].iloc[0] + timedelta(hours=14)
        nova(ativo=a['id'], tipo='Preditiva', prioridade='Alta' if m['S'] >= 8 else 'Média', estado='Fechada',
             titulo=f"Achado de {a['tecnica'].lower()}: {m['modo'].lower()}", abertura=ac['Data do achado'].strftime('%Y-%m-%dT08:00'),
             fechamento=fim.strftime('%Y-%m-%dT%H:%M'), horas=round(2 + h(ac.AchadoID, 'h') * 6, 1), peca=peca_do_modo(m['modo'])[0], modo=m['id'])
    elif (BASE - ac['Data do achado']).days <= 75:
        r = h(ac.AchadoID, 'e'); est = 'Aberta' if r < .4 else 'Em andamento' if r < .7 else 'Aguardando peça'
        nova(ativo=a['id'], tipo='Preditiva', prioridade='Alta' if m['S'] >= 8 else 'Média', estado=est,
             titulo=f"Achado de {a['tecnica'].lower()}: {m['modo'].lower()}", abertura=ac['Data do achado'].strftime('%Y-%m-%dT08:00'),
             peca=peca_do_modo(m['modo'])[0], modo=m['id'])

abertos = {o['ativo'] for o in os_ if o['estado'] != 'Fechada'}
for a in saida_ativos:
    if a['estado'] in ('Crítico', 'Alarme') and a['id'] not in abertos:
        ms = sorted(modos_do(a['equipamento']), key=lambda m: -m['rpn']); m = next((x for x in ms if x['tecnica'] == a['tecnica']), ms[0])
        dias = int(1 + h(a['id'], 'ab') * 6)
        nova(ativo=a['id'], tipo='Preditiva', prioridade='Urgente' if a['estado'] == 'Crítico' else 'Alta',
             estado='Aberta' if h(a['id'], 'st') < .6 else 'Em andamento',
             titulo=f"{a['indicador']} em {a['estado'].lower()}: {str(a['ultimaLeitura']).replace('.', ',')} {a['unidade']}",
             abertura=(BASE - timedelta(days=dias)).strftime('%Y-%m-%dT07:30'), peca=peca_do_modo(m['modo'])[0], modo=m['id'])

# Plano preventivo de 90 dias (inventado): OS abertas para as que vencem até 7 dias à frente
for a in saida_ativos:
    if a['classe'] == 'C': continue
    prox = BASE - timedelta(days=30) + timedelta(days=int(h(a['id'], 'prev') * 120))
    a['proximaPreventiva'] = prox.strftime('%Y-%m-%d')
    if prox <= BASE + timedelta(days=7):
        nova(ativo=a['id'], tipo='Preventiva', prioridade='Média' if prox > BASE else 'Alta',
             estado='Aberta' if h(a['id'], 'pe') < .7 else 'Em andamento',
             titulo=f"Preventiva trimestral do {a['equipamento'].lower()}", abertura=(prox - timedelta(days=7)).strftime('%Y-%m-%dT07:00'),
             vencimento=prox.strftime('%Y-%m-%d'), peca=None)

for o in os_:
    a = ativo_idx[o['ativo']]; o['checklist'] = CHECK.get(a['tecnica'], CHECK['Vibração'])
    if o.get('peca'):
        cod = next((v[1] for v in PECAS.values() if v[0] == o['peca']), 'A1-01')
        o['local'] = cod; o['estoque'] = int(h(o['numero'], 'est') * 6)
    if o['estado'] == 'Aguardando peça': o['estoque'] = 0

os_.sort(key=lambda o: o['abertura'], reverse=True)
json.dump({'dataBase': BASE.strftime('%Y-%m-%d'), 'plantas': [p.replace('Planta ', '') for p in PLANTAS],
           'ativos': saida_ativos, 'falhas': saida_falhas, 'modos': saida_modos, 'os': os_},
          open(SAIDA, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
ab = [o for o in os_ if o['estado'] != 'Fechada']
print(len(saida_ativos), 'ativos', len(saida_falhas), 'falhas 24m', len(os_), 'OS', len(ab), 'abertas')
print(pd.Series([a['estado'] for a in saida_ativos]).value_counts().to_dict())
print(pd.Series([o['prioridade'] for o in ab]).value_counts().to_dict(), pd.Series([o['estado'] for o in ab]).value_counts().to_dict())

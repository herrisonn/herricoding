import type { ComponentType } from 'react'
import { BotaoMagnetico } from './BotaoMagnetico'
import { Curtir } from './Curtir'
import { AlternarTema } from './AlternarTema'
import { Segmentado } from './Segmentado'
import { Estrelas } from './Estrelas'
import { Quantidade } from './Quantidade'
import { EtiquetaInclinavel } from './EtiquetaInclinavel'
import { SalvarComAviso } from './SalvarComAviso'
import { Esqueleto } from './Esqueleto'
import { BarrasDeSom } from './BarrasDeSom'
import { EnviarArquivo } from './EnviarArquivo'
import { SinalVital } from './SinalVital'

import * as M from './manutencao'
import * as C from './confiabilidade'
import * as A from './automacao'
import * as P from './producao'
import * as V from './comercial'
import * as K from './marketing'

export type Categoria = 'base' | 'manutencao' | 'confiabilidade' | 'automacao' | 'producao' | 'comercial' | 'marketing'
export type Interacao = { id: string; nome: string; dica: string; categoria: Categoria; Componente: ComponentType }

export const categorias: { id: Categoria; nome: string; resumo: string }[] = [
  { id: 'base', nome: 'Base', resumo: 'Peças comuns a qualquer tela' },
  { id: 'manutencao', nome: 'Manutenção', resumo: 'Ordens de serviço, inspeção, bloqueio e peças' },
  { id: 'confiabilidade', nome: 'Confiabilidade', resumo: 'MTBF, saúde do ativo, NPR e falhas' },
  { id: 'automacao', nome: 'Automação', resumo: 'Lógica de CLP, válvulas, tanques e sinaleiros' },
  { id: 'producao', nome: 'Produção', resumo: 'OEE, takt, andon, kanban e metas' },
  { id: 'comercial', nome: 'Comercial', resumo: 'Funil, metas de venda, propostas e preços' },
  { id: 'marketing', nome: 'Marketing', resumo: 'Campanhas, testes A/B, inscrições e lançamentos' },
]

// A ordem aqui é a ordem na grade. Uma interação nova é um componente e uma linha na lista da sua área.
const base: Omit<Interacao, 'categoria'>[] = [
  { id: 'magnetico', nome: 'Botão magnético', dica: 'Chegue perto com o mouse', Componente: BotaoMagnetico },
  { id: 'curtir', nome: 'Curtir', dica: 'Clique no coração', Componente: Curtir },
  { id: 'tema', nome: 'Alternar tema', dica: 'Dia ou noite', Componente: AlternarTema },
  { id: 'segmentado', nome: 'Seletor segmentado', dica: 'Use clique ou setas', Componente: Segmentado },
  { id: 'estrelas', nome: 'Avaliação', dica: 'Passe o mouse e clique', Componente: Estrelas },
  { id: 'quantidade', nome: 'Quantidade', dica: 'Tente passar de 9', Componente: Quantidade },
  { id: 'etiqueta', nome: 'Etiqueta inclinável', dica: 'Mova o mouse por cima', Componente: EtiquetaInclinavel },
  { id: 'salvar', nome: 'Salvar com aviso', dica: 'Clique em salvar', Componente: SalvarComAviso },
  { id: 'esqueleto', nome: 'Carregando', dica: 'Clique para recarregar', Componente: Esqueleto },
  { id: 'barras', nome: 'Barras de som', dica: 'Tocar e pausar', Componente: BarrasDeSom },
  { id: 'enviar', nome: 'Enviar arquivo', dica: 'Progresso até o fim', Componente: EnviarArquivo },
  { id: 'sinal', nome: 'Sinal vital', dica: 'Batimento de uma máquina', Componente: SinalVital },
]

const porArea = (categoria: Categoria, lista: Omit<Interacao, 'categoria'>[]) => lista.map((x) => ({ ...x, categoria }))

export const interacoes: Interacao[] = [
  ...porArea('base', base),
  ...porArea('manutencao', [
    { id: 'fechar-os', nome: 'Deslizar para fechar OS', dica: 'Arraste a alça até o fim', Componente: M.DeslizarFecharOS },
    { id: 'checklist', nome: 'Checklist de inspeção', dica: 'Marque os quatro itens', Componente: M.ChecklistInspecao },
    { id: 'prioridade', nome: 'Prioridade da OS', dica: 'Clique para subir o nível', Componente: M.PrioridadeOS },
    { id: 'horimetro', nome: 'Horímetro', dica: 'Horas de uso girando', Componente: M.Horimetro },
    { id: 'loto', nome: 'Segurar para bloquear', dica: 'Segure o botão por 1 segundo', Componente: M.SegurarBloquear },
    { id: 'peca', nome: 'Reservar peça', dica: 'Reserve até zerar', Componente: M.ReservarPeca },
  ]),
  ...porArea('confiabilidade', [
    { id: 'mtbf', nome: 'Medidor de MTBF', dica: 'Clique para recalcular', Componente: C.MedidorMTBF },
    { id: 'banheira', nome: 'Curva da banheira', dica: 'As três fases da vida', Componente: C.CurvaBanheira },
    { id: 'saude', nome: 'Saúde do ativo', dica: 'Cai sozinha, a manutenção recupera', Componente: C.SaudeAtivo },
    { id: 'npr', nome: 'Calculadora de NPR', dica: 'Severidade, ocorrência e detecção', Componente: C.CalculadoraNPR },
    { id: 'disponibilidade', nome: 'Disponibilidade', dica: 'Passe o mouse na linha', Componente: C.Disponibilidade },
    { id: 'calor', nome: 'Mapa de calor de falhas', dica: 'Passe o mouse nos dias', Componente: C.MapaCalorFalhas },
  ]),
  ...porArea('automacao', [
    { id: 'ladder', nome: 'Lógica ladder', dica: 'Feche os dois contatos', Componente: A.LogicaLadder },
    { id: 'esteira', nome: 'Esteira', dica: 'Ligar e parar', Componente: A.Esteira },
    { id: 'valvula', nome: 'Válvula', dica: 'Clique para abrir', Componente: A.Valvula },
    { id: 'tanque', nome: 'Nível do tanque', dica: 'Arraste até os alarmes', Componente: A.NivelTanque },
    { id: 'emergencia', nome: 'Botão de emergência', dica: 'Aperte e depois solte', Componente: A.BotaoEmergencia },
    { id: 'sinaleiro', nome: 'Sinaleiro', dica: 'Clique para trocar o estado', Componente: A.Sinaleiro },
  ]),
  ...porArea('producao', [
    { id: 'oee', nome: 'Anéis de OEE', dica: 'Clique para um novo turno', Componente: P.AneisOEE },
    { id: 'contador', nome: 'Contador de peças', dica: 'Chegue à meta do turno', Componente: P.ContadorPecas },
    { id: 'andon', nome: 'Andon', dica: 'Chame ajuda na estação', Componente: P.Andon },
    { id: 'takt', nome: 'Takt time', dica: 'Clique quando a peça ficar pronta', Componente: P.TaktTime },
    { id: 'kanban', nome: 'Kanban', dica: 'Clique no cartão para avançar', Componente: P.KanbanProducao },
    { id: 'por-hora', nome: 'Produção por hora', dica: 'Passe o mouse nas barras', Componente: P.ProducaoHora },
  ]),
  ...porArea('comercial', [
    { id: 'funil', nome: 'Funil de vendas', dica: 'Veja a conversão de cada etapa', Componente: V.FunilVendas },
    { id: 'meta-mes', nome: 'Meta do mês', dica: 'Feche vendas até bater', Componente: V.MetaMes },
    { id: 'cupom', nome: 'Copiar cupom', dica: 'Clique em copiar', Componente: V.CopiarCupom },
    { id: 'plano', nome: 'Plano mensal ou anual', dica: 'O preço rola junto', Componente: V.PlanoMensalAnual },
    { id: 'proposta', nome: 'Etapas da proposta', dica: 'Avance até aceita', Componente: V.EtapasProposta },
    { id: 'desconto', nome: 'Calculadora de desconto', dica: 'Arraste o desconto', Componente: V.CalculadoraDesconto },
  ]),
  ...porArea('marketing', [
    { id: 'notificacoes', nome: 'Notificações de campanha', dica: 'Pare com o mouse em cima', Componente: K.NotificacoesCampanha },
    { id: 'seguidores', nome: 'Seguidores', dica: 'Odômetro ao vivo', Componente: K.Seguidores },
    { id: 'ab', nome: 'Teste A/B', dica: 'Veja quem vence', Componente: K.TesteAB },
    { id: 'compartilhar', nome: 'Compartilhar', dica: 'Abra o leque', Componente: K.Compartilhar },
    { id: 'contagem', nome: 'Contagem regressiva', dica: 'Para o lançamento', Componente: K.ContagemRegressiva },
    { id: 'newsletter', nome: 'Newsletter', dica: 'Tente um e-mail errado', Componente: K.Newsletter },
  ]),
]

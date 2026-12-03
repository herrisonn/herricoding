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

export type Interacao = { id: string; nome: string; dica: string; Componente: ComponentType }

// A ordem aqui é a ordem na grade. Para criar a 13ª, basta um arquivo novo e uma linha nesta lista.
export const interacoes: Interacao[] = [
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


export type StatusJogo =
  | 'Quero jogar'
  | 'Jogando'
  | 'Finalizado'
  | 'Abandonado';

export interface Jogo {

  id: string;
  idApi: number;

  nome: string;
  capa: string;
  descricao: string;

  plataformas: string[];
  plataformaEscolhida: string;
  generos: string[];

  dataLancamento: string;

  avaliacaoApi: number;
  avaliacao: number | null;

  status: StatusJogo;

  tags: string[];
  observacoes: string;

  dataAdicao: string;

}

export interface ScoreBreakdownItem {
  criterio: string;
  pontos: number;
  maximo: number;
  valor: string;
  descricao: string;
}

export interface Docente {
  siape: string;
  nome: string;
  sexo: string;
  formacao: string;
  tipo_jornada_trabalho: string;
  vinculo: string;
  categoria: string;
  classe_funcional: string;
  id_unidade_lotacao: string;
  lotacao: string;
  admissao: string;
  anos_ufrn: number;
  nota_objetiva: number;
  pts_titulacao: number;
  pts_classe: number;
  pts_regime: number;
  pts_vinculo: number;
  pts_experiencia: number;
  nota_comunidade: number;
  total_avaliacoes: number;
  rank_geral: number;
}

export interface Avaliacao {
  id: number;
  autor: string;
  didatica: number;
  pontualidade: number;
  acessibilidade: number;
  clareza: number;
  comentario: string;
  created_at: string;
}

export interface DocenteDetail extends Docente {
  score_breakdown: ScoreBreakdownItem[];
  lotacao_stats: {
    rank_lotacao: number;
    total_na_lotacao: number;
    media_lotacao: number;
  };
  avaliacoes: Avaliacao[];
  medias_comunidade: {
    didatica: number;
    pontualidade: number;
    acessibilidade: number;
    clareza: number;
  } | null;
}

export interface DocentesResponse {
  items: Docente[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface FaixaDistribuicao {
  faixa: string;
  total: number;
  cor: string;
}

export interface StatsResponse {
  total_docentes: number;
  total_unidades: number;
  media_geral: number;
  maior_nota: number;
  menor_nota: number;
  media_anos_ufrn: number;
  total_doutores: number;
  total_de: number;
  total_titulares: number;
  pct_doutores: number;
  pct_dedicacao_exclusiva: number;
  pct_titulares: number;
  distribuicao_faixas: FaixaDistribuicao[];
  total_avaliacoes: number;
  por_formacao: { label: string; total: number }[];
  por_classe: { label: string; total: number }[];
  top_unidades: { lotacao: string; total_docentes: number; media_nota: number }[];
}

export interface FilterOption {
  value: string;
  count: number;
}

export interface FiltersResponse {
  lotacoes: FilterOption[];
  formacoes: FilterOption[];
  jornadas: FilterOption[];
  classes: FilterOption[];
  vinculos: FilterOption[];
}

export interface UnidadeItem {
  lotacao: string;
  total_docentes: number;
  media_nota: number;
  maior_nota: number;
  menor_nota?: number;
  media_anos?: number;
  pct_doutores: number;
  pct_de: number;
  total_titulares?: number;
}


import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Menu } from '../../componentes/menu/menu';
import { Armazenamento } from '../../servicos/armazenamento';
import { Jogo, StatusJogo } from '../../modelos/jogo';

@Component({
  selector: 'app-biblioteca',
  standalone: true,
  imports: [Menu, FormsModule, RouterLink],
  templateUrl: './biblioteca.html',
  styleUrl: './biblioteca.css'
})
export class Biblioteca implements OnInit {

  jogos: Jogo[] = [];

  jogoEditando: Jogo | null = null;

  textoTags: string = '';

  // Variáveis dos filtros

  termoPesquisa: string = '';

  filtroStatus: string = 'Todos';

  filtroPlataforma: string = 'Todas';

  ordenacao: string = 'recentes';

  statusDisponiveis: StatusJogo[] = [
    'Quero jogar',
    'Jogando',
    'Finalizado',
    'Abandonado'
  ];

  constructor(
    private armazenamento: Armazenamento
  ) {}

  ngOnInit(): void {
    this.carregarJogos();
  }

  // Carregar jogos da biblioteca

  carregarJogos(): void {

    this.jogos = this.armazenamento.listarJogos();

    if (
      this.filtroPlataforma !== 'Todas' &&
      !this.plataformasDisponiveis.includes(this.filtroPlataforma)
    ) {
      this.filtroPlataforma = 'Todas';
    }

  }

  // Plataformas disponíveis

  get plataformasDisponiveis(): string[] {

    return [...new Set(
      this.jogos
        .map(jogo => jogo.plataformaEscolhida)
        .filter(
          (plataforma): plataforma is string =>
            typeof plataforma === 'string' &&
            plataforma.trim() !== ''
        )
    )].sort();

  }

  // Filtrar e ordenar jogos

  get jogosFiltrados(): Jogo[] {

    let resultado = [...this.jogos];

    const termo = this.termoPesquisa
      .trim()
      .toLowerCase();

    // Pesquisa por nome e tags

    if (termo) {

      resultado = resultado.filter(jogo =>

        jogo.nome.toLowerCase().includes(termo) ||

        jogo.tags.some(tag =>
          tag.toLowerCase().includes(termo)
        )

      );

    }

    // Filtro por status

    if (this.filtroStatus !== 'Todos') {

      resultado = resultado.filter(
        jogo => jogo.status === this.filtroStatus
      );

    }

    // Filtro por plataforma

    if (this.filtroPlataforma !== 'Todas') {

      resultado = resultado.filter(
        jogo =>
          jogo.plataformaEscolhida ===
          this.filtroPlataforma
      );

    }

    // Ordenação

    switch (this.ordenacao) {

      case 'nome-az':

        resultado.sort((a, b) =>
          a.nome.localeCompare(b.nome, 'pt-BR')
        );

        break;

      case 'nome-za':

        resultado.sort((a, b) =>
          b.nome.localeCompare(a.nome, 'pt-BR')
        );

        break;

      case 'maior-nota':

        resultado.sort((a, b) =>
          (b.avaliacao ?? -1) -
          (a.avaliacao ?? -1)
        );

        break;

      case 'menor-nota':

        resultado.sort((a, b) =>
          (a.avaliacao ?? 11) -
          (b.avaliacao ?? 11)
        );

        break;

      case 'antigos':

        resultado.sort((a, b) =>
          new Date(a.dataAdicao).getTime() -
          new Date(b.dataAdicao).getTime()
        );

        break;

      default:

        resultado.sort((a, b) =>
          new Date(b.dataAdicao).getTime() -
          new Date(a.dataAdicao).getTime()
        );

        break;

    }

    return resultado;

  }

  // Selecionar status

  selecionarStatus(status: string): void {

    this.filtroStatus = status;

  }

  // Limpar filtros

  limparFiltros(): void {

    this.termoPesquisa = '';
    this.filtroStatus = 'Todos';
    this.filtroPlataforma = 'Todas';
    this.ordenacao = 'recentes';

  }

  // Editar jogo

  editarJogo(jogo: Jogo): void {

    this.jogoEditando = {
      ...jogo,
      tags: [...jogo.tags]
    };

    this.textoTags = jogo.tags.join(', ');

  }

  // Cancelar edição

  cancelarEdicao(): void {

    this.jogoEditando = null;
    this.textoTags = '';

  }

  // Salvar edição

  salvarEdicao(): void {

    if (!this.jogoEditando) {
      return;
    }

    const nota = this.jogoEditando.avaliacao;

    if (
      nota !== null &&
      (!Number.isFinite(nota) || nota < 0 || nota > 10)
    ) {

      alert('A avaliação deve estar entre 0 e 10.');

      return;

    }

    this.jogoEditando.tags = [
      ...new Set(
        this.textoTags
          .split(',')
          .map(tag => tag.trim())
          .filter(tag => tag !== '')
      )
    ];

    this.armazenamento.atualizarJogo(
      this.jogoEditando
    );

    this.carregarJogos();

    this.cancelarEdicao();

  }

  // Excluir jogo

  excluirJogo(jogo: Jogo): void {

    const confirmar = confirm(
      `Deseja excluir ${jogo.nome} da biblioteca?`
    );

    if (!confirmar) {
      return;
    }

    this.armazenamento.excluirJogo(jogo.id);

    this.carregarJogos();

  }

  // Cores dos status

  classeStatus(status: StatusJogo): string {

    switch (status) {

      case 'Quero jogar':
        return 'quero-jogar';

      case 'Jogando':
        return 'jogando';

      case 'Finalizado':
        return 'finalizado';

      case 'Abandonado':
        return 'abandonado';

      default:
        return '';

    }

  }

}

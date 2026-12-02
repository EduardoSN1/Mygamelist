
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Menu } from '../../componentes/menu/menu';
import { Autenticacao } from '../../servicos/autenticacao';
import { Armazenamento } from '../../servicos/armazenamento';
import { Jogo, StatusJogo } from '../../modelos/jogo';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [Menu, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {

  nome: string = '';

  jogos: Jogo[] = [];
  jogosRecentes: Jogo[] = [];

  totalJogos: number = 0;
  queroJogar: number = 0;
  jogando: number = 0;
  finalizados: number = 0;
  abandonados: number = 0;

  avaliacaoMedia: string = '0,0';

  constructor(
    private autenticacao: Autenticacao,
    private armazenamento: Armazenamento
  ) {}

  ngOnInit(): void {

    const usuario = this.autenticacao.usuarioAtual();

    this.nome = usuario?.nome || 'Jogador';

    this.carregarDados();

  }

  carregarDados(): void {

    this.jogos = this.armazenamento.listarJogos();

    this.calcularEstatisticas();

    this.carregarJogosRecentes();

  }

  calcularEstatisticas(): void {

    this.totalJogos = this.jogos.length;

    this.queroJogar = this.jogos.filter(
      jogo => jogo.status === 'Quero jogar'
    ).length;

    this.jogando = this.jogos.filter(
      jogo => jogo.status === 'Jogando'
    ).length;

    this.finalizados = this.jogos.filter(
      jogo => jogo.status === 'Finalizado'
    ).length;

    this.abandonados = this.jogos.filter(
      jogo => jogo.status === 'Abandonado'
    ).length;

    this.calcularMedia();

  }

  calcularMedia(): void {

    const notas = this.jogos
      .map(jogo => jogo.avaliacao)
      .filter(
        (nota): nota is number =>
          nota !== null && Number.isFinite(nota)
      );

    if (notas.length === 0) {

      this.avaliacaoMedia = '0,0';
      return;

    }

    const soma = notas.reduce(
      (total, nota) => total + nota,
      0
    );

    const media = soma / notas.length;

    this.avaliacaoMedia = media.toLocaleString(
      'pt-BR',
      {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      }
    );

  }

  carregarJogosRecentes(): void {

    this.jogosRecentes = [...this.jogos]

      .sort(
        (a, b) =>
          new Date(b.dataAdicao).getTime() -
          new Date(a.dataAdicao).getTime()
      )

      .slice(0, 4);

  }

  classeStatus(status: StatusJogo): string {

    switch (status) {

      case 'Quero jogar':
        return 'status-quero-jogar';

      case 'Jogando':
        return 'status-jogando';

      case 'Finalizado':
        return 'status-finalizado';

      case 'Abandonado':
        return 'status-abandonado';

    }

  }

}

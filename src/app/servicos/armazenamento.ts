
import { Injectable } from '@angular/core';
import { Jogo } from '../modelos/jogo';
import { Autenticacao } from './autenticacao';

@Injectable({
  providedIn: 'root'
})
export class Armazenamento {

  constructor(private autenticacao: Autenticacao) {}

  private obterChave(): string {

    const usuario = this.autenticacao.usuarioAtual();

    if (!usuario) {
      throw new Error('Usuário não autenticado.');
    }

    return `gamelist_biblioteca_${usuario.id}`;

  }

  listarJogos(): Jogo[] {

    const dados = localStorage.getItem(this.obterChave());

    return dados ? JSON.parse(dados) : [];

  }

  salvarJogos(jogos: Jogo[]): void {

    localStorage.setItem(
      this.obterChave(),
      JSON.stringify(jogos)
    );

  }

  adicionarJogo(jogo: Jogo): boolean {

    const jogos = this.listarJogos();

    const existe = jogos.some(
      item => item.idApi === jogo.idApi
    );

    if (existe) {
      return false;
    }

    jogos.push(jogo);

    this.salvarJogos(jogos);

    return true;

  }

  excluirJogo(id: string): void {

    const jogos = this.listarJogos().filter(
      jogo => jogo.id !== id
    );

    this.salvarJogos(jogos);

  }

  atualizarJogo(jogoAtualizado: Jogo): void {

    const jogos = this.listarJogos().map(
      jogo => jogo.id === jogoAtualizado.id
        ? jogoAtualizado
        : jogo
    );

    this.salvarJogos(jogos);

  }

}

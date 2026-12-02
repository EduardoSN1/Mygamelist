
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Autenticacao } from '../../servicos/autenticacao';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  nome: string = '';
  inicial: string = '';

  constructor(
    private autenticacao: Autenticacao,
    private router: Router
  ) {
    const usuario = this.autenticacao.usuarioAtual();

    this.nome = usuario?.nome || 'Jogador';
    this.inicial = this.nome.charAt(0).toUpperCase();
  }

  sair(): void {
    this.autenticacao.sair();
    this.router.navigate(['/login']);
  }

}


import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Autenticacao } from '../../servicos/autenticacao';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  senha: string = '';

  constructor(
    private autenticacao: Autenticacao,
    private router: Router
  ) {}

  entrar(): void {

    if (!this.email || !this.senha) {
      alert('Preencha todos os campos!');
      return;
    }

    const sucesso = this.autenticacao.entrar(
      this.email,
      this.senha
    );

    if (!sucesso) {
      alert('E-mail ou senha incorretos!');
      return;
    }

    this.router.navigate(['/inicio']);

  }

}

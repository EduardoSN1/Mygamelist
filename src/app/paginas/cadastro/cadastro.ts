
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Autenticacao } from '../../servicos/autenticacao';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {

  nome: string = '';
  email: string = '';
  senha: string = '';
  confirmarSenha: string = '';

  constructor(
    private autenticacao: Autenticacao,
    private router: Router
  ) {}

  cadastrar(): void {

    if (
      !this.nome.trim() ||
      !this.email.trim() ||
      !this.senha ||
      !this.confirmarSenha
    ) {
      alert('Preencha todos os campos!');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      alert('Digite um e-mail válido!');
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }

    if (this.senha !== 'gamelist123') {
      alert('Utilize a senha demonstrativa: gamelist123');
      return;
    }

    const sucesso = this.autenticacao.cadastrar(
      this.nome,
      this.email
    );

    if (!sucesso) {
      alert('Este e-mail já está cadastrado!');
      return;
    }

    alert('Conta criada com sucesso!');

    this.router.navigate(['/login']);
  }

}

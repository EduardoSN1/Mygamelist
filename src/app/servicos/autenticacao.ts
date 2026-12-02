
import { Injectable } from '@angular/core';
import { Usuario } from '../modelos/usuario';

@Injectable({
  providedIn: 'root'
})
export class Autenticacao {

  private chaveUsuarios = 'gamelist_usuarios';
  private chaveSessao = 'gamelist_sessao';

  listarUsuarios(): Usuario[] {
    return JSON.parse(
      localStorage.getItem(this.chaveUsuarios) || '[]'
    );
  }

  cadastrar(nome: string, email: string): boolean {

    const usuarios = this.listarUsuarios();

    email = email.trim().toLowerCase();

    const existe = usuarios.some(
      usuario => usuario.email === email
    );

    if (existe) {
      return false;
    }

    const novoUsuario: Usuario = {
      id: crypto.randomUUID(),
      nome: nome.trim(),
      email: email
    };

    usuarios.push(novoUsuario);

    localStorage.setItem(
      this.chaveUsuarios,
      JSON.stringify(usuarios)
    );

    return true;
  }

  entrar(email: string, senha: string): boolean {

    const usuarios = this.listarUsuarios();

    const usuario = usuarios.find(
      u => u.email === email.trim().toLowerCase()
    );

    if (!usuario || senha !== 'gamelist123') {
      return false;
    }

    localStorage.setItem(
      this.chaveSessao,
      JSON.stringify(usuario)
    );

    return true;
  }

  usuarioAtual(): Usuario | null {
    return JSON.parse(
      localStorage.getItem(this.chaveSessao) || 'null'
    );
  }

  estaLogado(): boolean {
    return this.usuarioAtual() !== null;
  }

  sair(): void {
    localStorage.removeItem(this.chaveSessao);
  }

}

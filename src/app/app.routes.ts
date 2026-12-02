
import { Routes } from '@angular/router';

import { Login } from './paginas/login/login';
import { Cadastro } from './paginas/cadastro/cadastro';
import { Inicio } from './paginas/inicio/inicio';
import { Biblioteca } from './paginas/biblioteca/biblioteca';
import { Pesquisa } from './paginas/pesquisa/pesquisa';

import { autenticacaoGuard } from './guardas/autenticacao-guard';
import { visitanteGuard } from './guardas/visitante-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [visitanteGuard],
    title: 'Login | GameList'
  },

  {
    path: 'cadastro',
    component: Cadastro,
    canActivate: [visitanteGuard],
    title: 'Cadastro | GameList'
  },

  {
    path: 'inicio',
    component: Inicio,
    canActivate: [autenticacaoGuard],
    title: 'Início | GameList'
  },

  {
    path: 'biblioteca',
    component: Biblioteca,
    canActivate: [autenticacaoGuard],
    title: 'Minha biblioteca | GameList'
  },

  {
    path: 'pesquisa',
    component: Pesquisa,
    canActivate: [autenticacaoGuard],
    title: 'Pesquisar jogos | GameList'
  },

  {
    path: '**',
    redirectTo: 'inicio'
  }

];


import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { Autenticacao } from '../servicos/autenticacao';

export const autenticacaoGuard: CanActivateFn = () => {

  const autenticacao = inject(Autenticacao);
  const router = inject(Router);

  if (autenticacao.estaLogado()) {
    return true;
  }

  return router.createUrlTree(['/login']);

};

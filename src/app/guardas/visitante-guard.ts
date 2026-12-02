
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { Autenticacao } from '../servicos/autenticacao';

export const visitanteGuard: CanActivateFn = () => {

  const autenticacao = inject(Autenticacao);
  const router = inject(Router);

  if (autenticacao.estaLogado()) {
    return router.createUrlTree(['/inicio']);
  }

  return true;

};

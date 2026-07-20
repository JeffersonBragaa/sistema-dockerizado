import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Guard funcional — padrão moderno do Angular 19
// Protege rotas que exigem autenticação
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  // Redireciona para login preservando a URL tree (sem reload)
  return router.createUrlTree(['/login']);
};

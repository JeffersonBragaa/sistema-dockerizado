import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  const reqComToken = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(reqComToken).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ocorreu um erro desconhecido';

      if (error.error instanceof ErrorEvent) {
        // Erro do lado do cliente ou de rede
        errorMessage = `Erro: ${error.error.message}`;
      } else {
        // Erro retornado pelo backend
        if (error.error && error.error.mensagem) {
          errorMessage = error.error.mensagem;
        } else {
          errorMessage = `Código do Erro: ${error.status}\nMensagem: ${error.message}`;
        }
      }

      // Lida com erros específicos globalmente
      const ehRotaProtegida = !req.url.includes('/auth/');
      
      if (error.status === 401 || error.status === 403) {
        if (ehRotaProtegida) {
          authService.logout();
        }
      } else if (error.status === 0) {
        errorMessage = 'Servidor indisponível ou offline. Verifique sua conexão.';
      } else if (error.status === 500) {
        errorMessage = 'Erro interno do servidor. Tente novamente mais tarde.';
      }

      // Podemos lançar o erro modificado ou apenas os dados necessários
      const customError = new Error(errorMessage) as Error & { status?: number };
      customError.status = error.status;

      return throwError(() => customError);
    })
  );
};

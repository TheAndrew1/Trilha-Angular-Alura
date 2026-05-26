import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { MensagemService } from '../../services/mensagem.service';

export const errosInterceptor: HttpInterceptorFn = (req, next) => {
  const mensagemService = inject(MensagemService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = "Ocorreu um erro desconhecido";

      if (error.error instanceof ErrorEvent) {
        errorMessage = `Erro do cliente: ${error.error.message}`;
      } else if (error.status === 404) {
        errorMessage = "Recurso não encontrado";
      } else if (error.status === 500) {
        errorMessage = "Erro interno do servidor";
      } else if (error.status === 401) {
        errorMessage = "Você não está autorizado a acessar este recurso";
      }

      mensagemService.openSnackBar(errorMessage);
      console.error(error);
      console.error(errorMessage);

      return throwError (() => new Error("Ops, ocorreu um erro!"));
    })
  );
};

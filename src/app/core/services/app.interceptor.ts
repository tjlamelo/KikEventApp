import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { UserHelper } from '../../shared/helpers/user';
import { LocalStorage } from '../../shared/helpers/localStorage';

export const appInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  // 1. GESTION DU TOKEN D'AUTHENTIFICATION
  let authReq = req;
  if (UserHelper.isConnect()) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${LocalStorage.getItem('KIKEVENTADMIN_space_token')}`
      }
    });
  }

  return next(authReq).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        // Keep hook for future centralized success handling.
      }
    }),
    catchError((error: HttpErrorResponse) => {
      return handleHttpError(error, router);
    })
  );
};

/**
 * GESTIONNAIRE D'ERREURS CENTRALISÉ
 * Interprète la structure BaseResponse du Backend
 */
function handleHttpError(
  error: HttpErrorResponse,
  router: Router
): Observable<never> {
  let message = error.error?.message || 'Une erreur est survenue';

  // On récupère le message envoyé par BaseResponse (Backend)
  // error.error correspond au JSON retourné par ton buildResponse(...)
  if (error.error instanceof ErrorEvent) {
    // Erreur côté Client (Réseau/Navigateur)
    message = 'Erreur réseau - Vérifiez votre connexion';
  } else {
    // Erreur côté Serveur (interprétation des status de ta BaseResponse)
    switch (error.status) {
      case 0:
        message = 'Serveur injoignable (CORS ou Down)';
        break;
      case 400:
        break;
      case 401:
        message = error.error?.message || 'Session expirée - Reconnexion requise';
        router.navigate(['/login']);
        break;
      case 403:
        message = 'Vous n\'avez pas les droits nécessaires';
        router.navigate(['/']);
        break;
      case 404:
        message = error.error?.message || 'Ressource introuvable';
        break;
      case 409:
        break;
      case 422:
        break;
      case 500:
        message = 'Erreur serveur interne (500)';
        break;
      case 503:
        message = 'Service temporairement indisponible';
        break;
      default:
        // Garde le message extrait de error.error.message par défaut
        break;
    }
  }

  console.error('[HTTP ERROR]', error.status, message);
  return throwError(() => error);
}
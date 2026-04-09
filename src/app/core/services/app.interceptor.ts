import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { UserHelper } from '../../shared/helpers/user';
import { LocalStorage } from '../../shared/helpers/localStorage';
import { UiToastService } from '../../shared/services/ui-toast.service';
import { environment } from '../../../environments/environment';

export const appInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const toastService = inject(UiToastService);
  const isApiCall = req.url.startsWith(environment.apiUrl);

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
        if (!isApiCall) {
          return;
        }
        const message = extractApiMessage(event.body);
        const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
        // Ne pas spammer l'utilisateur avec des toasts sur les requetes de lecture.
        if (message && isMutation) {
          void toastService.showSuccess(message);
        }
      }
    }),
    catchError((error: HttpErrorResponse) => {
      return handleHttpError(error, router, toastService, isApiCall, req);
    })
  );
};

/**
 * GESTIONNAIRE D'ERREURS CENTRALISÉ
 * Interprète la structure BaseResponse du Backend
 */
function handleHttpError(
  error: HttpErrorResponse,
  router: Router,
  toastService: UiToastService,
  isApiCall: boolean,
  req: HttpRequest<unknown>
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

  // Pas de toast sur les requetes de lecture (GET), meme en erreur.
  const shouldSilence = req.method === 'GET';

  if (isApiCall && !shouldSilence) {
    void toastService.showError(message);
    console.error('[HTTP ERROR]', error.status, message);
  }
  return throwError(() => error);
}

function extractApiMessage(body: any): string {
  if (!body) return '';
  if (typeof body?.message === 'string' && body.message.trim().length > 0) {
    return body.message.trim();
  }
  return '';
}
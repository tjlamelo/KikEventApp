import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Login, LoginReturnType } from '../models/auth/login.model';
import { RegisterRequest } from '../models/auth/register-request.model';
import ResponseType from '../models/api_resp.model';
import { environment } from '../../../environments/environment';
import { LocalStorage } from '../../shared/helpers/localStorage';
import { UserHelper } from '../../shared/helpers/user';
import { UserService } from './user.service';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  enabled?: boolean;
  roles: string[];
  permissions?: string[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private httpClient = inject(HttpClient);
  private router = inject(Router);
  private userService = inject(UserService);
  private readonly AUTH_URL = '/auth';
  private readonly ME_URL = '/me';

  private userSubject = new BehaviorSubject<AuthUser | null>(null);
  public user$ = this.userSubject.asObservable();

  startGoogleAuth(): void {
    const baseUrl = (environment.baseUrl ?? '').replace(/\/+$/, '');
    const startPath = (environment.googleAuthStartPath ?? 'oauth2/authorization/google').replace(/^\/+/, '');
    // Let backend OAuth config drive redirect_uri to avoid Google mismatch.
    window.location.href = `${baseUrl}/${startPath}`;
  }

  completeGoogleAuthFromCurrentUrl(): boolean {
    const url = new URL(window.location.href);
    const queryParams = url.searchParams;
    const hashParams = new URLSearchParams((url.hash || '').replace(/^#/, ''));

    const accessToken =
      queryParams.get('access_token') ??
      queryParams.get('token') ??
      queryParams.get('jwt') ??
      hashParams.get('access_token') ??
      hashParams.get('token') ??
      hashParams.get('jwt');

    const email = queryParams.get('email') ?? hashParams.get('email') ?? '';
    const username = queryParams.get('username') ?? hashParams.get('username') ?? email.split('@')[0] ?? 'google-user';
    const id = Number(queryParams.get('id') ?? hashParams.get('id') ?? 0);

    if (!accessToken) {
      return false;
    }

    const googleUser: AuthUser = {
      id,
      username,
      email,
      roles: ['USER'],
      permissions: [],
    };

    LocalStorage.setItem('KIKEVENTADMIN_space_token', accessToken);
    LocalStorage.setItem('KIKEVENTADMIN_space_user', JSON.stringify(googleUser));
    this.userSubject.next(googleUser);
    this.router.navigate(['/dashboard']);
    return true;
  }

  login(data: Login): Observable<LoginReturnType> {
    return this.httpClient
      .post<LoginReturnType>(`${environment.apiUrl}${this.AUTH_URL}/login`, data)
      .pipe(
        tap((res) => {
          if (res?.status === 200 && res?.data?.access_token) {
            LocalStorage.setItem('KIKEVENTADMIN_space_token', res.data.access_token);
            LocalStorage.setItem('KIKEVENTADMIN_space_user', JSON.stringify(res.data.user));
            this.userSubject.next(this.normalizeAuthUser(res.data.user));
            this.router.navigate(['/dashboard']);
          }
        }),
        catchError((err) => throwError(() => err))
      );
  }

  register(data: RegisterRequest): Observable<ResponseType<{ id: number; username: string; email: string }>> {
    return this.httpClient
      .post<ResponseType<{ id: number; username: string; email: string }>>(`${environment.apiUrl}${this.AUTH_URL}/register`, data)
      .pipe(catchError((err) => throwError(() => err)));
  }

  logout(): void {
    this.userService.clearCurrentUserCache();
    this.userSubject.next(null);
    UserHelper.logoutUser();
    this.router.navigate(['/login']);
  }

  loadUser(): void {
    this.httpClient.get<ResponseType<any>>(`${environment.apiUrl}${this.ME_URL}`).subscribe({
      next: (res) => {
        if (res?.status === 200) {
          const normalized = this.normalizeAuthUser(res.data);
          this.userSubject.next(normalized);
          LocalStorage.setItem('KIKEVENTADMIN_space_user', JSON.stringify(normalized));
        } else {
          this.userSubject.next(null);
        }
      },
      error: () => this.userSubject.next(null),
    });
  }

  hasRole(role: string): boolean {
    const user = this.userSubject.value;
    return !!user?.roles?.includes(role.toUpperCase());
  }

  hasAnyRole(roles: string[]): boolean {
    const user = this.userSubject.value;
    return roles.some((r) => user?.roles?.includes(r.toUpperCase()));
  }

  hasPermission(permission: string): boolean {
    const user = this.userSubject.value;
    if (!user?.permissions) return false;
    return user.permissions.some((p) => p.trim().toLowerCase() === permission.trim().toLowerCase());
  }

  hasAnyPermission(permissions: string[]): boolean {
    const user = this.userSubject.value;
    if (!user?.permissions) return false;
    return permissions.some((permission) =>
      user.permissions!.some((p) => p.trim().toLowerCase() === permission.trim().toLowerCase())
    );
  }

  private normalizeAuthUser(raw: any): AuthUser {
    const rawRoles = raw?.roles ?? [];
    const roles = rawRoles
      .map((r: any) => (typeof r === 'string' ? r : (r?.name ?? '')))
      .filter(Boolean)
      .map((r: string) => r.toUpperCase());

    const permissions = (raw?.permissions ?? [])
      .map((p: any) => (typeof p === 'string' ? p : p?.name))
      .filter(Boolean);

    return {
      id: Number(raw?.id ?? 0),
      username: raw?.username ?? '',
      email: raw?.email ?? '',
      enabled: raw?.enabled,
      roles,
      permissions,
    };
  }
}

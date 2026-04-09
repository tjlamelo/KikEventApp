import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import ResponseType from '../models/api_resp.model';
import { LocalStorage } from '../../shared/helpers/localStorage';
import { UserHelper } from '../../shared/helpers/user';

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface AdminUserStatusPayload {
  enabled: boolean;
}

export interface AdminResetPasswordPayload {
  newPassword: string;
}

export interface AdminRolePayload {
  roleName: string;
}

export interface OrganizerVerificationPayload {
  type: 'INDIVIDUAL' | 'COMPANY';
  displayName: string;
  biography?: string;
  websiteUrl?: string;
  companyDetails?: {
    legalName: string;
    registrationNumber: string;
    taxIdentificationNumber?: string;
    headOfficeAddress?: string;
    contactEmail?: string;
    phoneNumber?: string;
    legalRepresentativeName?: string;
  };
  documentType: string;
  fileUrl: string;
  documentNumber?: string;
}

export interface AdminOrganizerDecisionPayload {
  approved: boolean;
  rejectionReason?: string | null;
}

export interface UserProfilePayload {
  firstName?: string | null;
  lastName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;
  private readonly cacheTtlMs = 5 * 60 * 1000;

  private readonly meCacheKey = 'KIKEVENTADMIN_cache_me';
  private readonly profileCacheKey = 'KIKEVENTADMIN_cache_profile';
  private readonly organizerCacheKey = 'KIKEVENTADMIN_cache_organizer_request';

  getMe(forceRefresh = false): Observable<ResponseType<any>> {
    return this.getCachedOrFetch(this.meCacheKey, () => this.http.get<ResponseType<any>>(`${this.base}/me`), forceRefresh);
  }

  getMyProfile(forceRefresh = false): Observable<ResponseType<any>> {
    return this.getCachedOrFetch(
      this.profileCacheKey,
      () => this.http.get<ResponseType<any>>(`${this.base}/profiles/me`),
      forceRefresh
    );
  }

  updateMyProfile(payload: UserProfilePayload): Observable<ResponseType<any>> {
    return this.http.put<ResponseType<any>>(`${this.base}/profiles/me`, payload).pipe(
      tap((res) => this.writeCache(this.profileCacheKey, res))
    );
  }

  changeMyPassword(payload: ChangePasswordPayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/me/password`, payload);
  }

  getAllUsers(): Observable<ResponseType<any>> {
    return this.http.get<ResponseType<any>>(`${this.base}/admin/users`);
  }

  getUserById(id: number): Observable<ResponseType<any>> {
    return this.http.get<ResponseType<any>>(`${this.base}/admin/users/${id}`);
  }

  updateUserStatus(id: number, payload: AdminUserStatusPayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/admin/users/${id}/status`, payload);
  }

  adminResetPassword(id: number, payload: AdminResetPasswordPayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/admin/users/${id}/password`, payload);
  }

  assignRole(id: number, payload: AdminRolePayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/admin/users/${id}/roles/assign`, payload);
  }

  removeRole(id: number, payload: AdminRolePayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/admin/users/${id}/roles/remove`, payload);
  }

  submitOrganizerRequest(payload: OrganizerVerificationPayload): Observable<ResponseType<any>> {
    return this.http.post<ResponseType<any>>(`${this.base}/organizer/request`, payload).pipe(
      tap(() => this.clearOrganizerRequestCache())
    );
  }

  getMyOrganizerRequest(forceRefresh = false): Observable<ResponseType<any>> {
    return this.getCachedOrFetch(
      this.organizerCacheKey,
      () => this.http.get<ResponseType<any>>(`${this.base}/organizer/request`),
      forceRefresh
    );
  }

  listOrganizerRequests(): Observable<ResponseType<any>> {
    return this.http.get<ResponseType<any>>(`${this.base}/admin/organizer-requests`);
  }

  getOrganizerRequestByUserId(userId: number): Observable<ResponseType<any>> {
    return this.http.get<ResponseType<any>>(`${this.base}/admin/organizer-requests/${userId}`);
  }

  decideOrganizerRequest(userId: number, payload: AdminOrganizerDecisionPayload): Observable<ResponseType<any>> {
    return this.http.patch<ResponseType<any>>(`${this.base}/admin/organizer-requests/${userId}/decision`, payload);
  }

  clearCurrentUserCache(): void {
    this.deleteCache(this.meCacheKey);
    this.deleteCache(this.profileCacheKey);
    this.deleteCache(this.organizerCacheKey);
  }

  clearOrganizerRequestCache(): void {
    this.deleteCache(this.organizerCacheKey);
  }

  private getCachedOrFetch(
    baseKey: string,
    requestFactory: () => Observable<ResponseType<any>>,
    forceRefresh: boolean
  ): Observable<ResponseType<any>> {
    if (!forceRefresh) {
      const cached = this.readCache(baseKey);
      if (cached) {
        return of(cached);
      }
    }

    return requestFactory().pipe(
      tap((res) => this.writeCache(baseKey, res))
    );
  }

  private readCache(baseKey: string): ResponseType<any> | null {
    const scopedKey = this.getScopedKey(baseKey);
    const raw = LocalStorage.getItem(scopedKey);
    if (!raw) return null;

    try {
      const parsed = JSON.parse(raw) as { savedAt: number; payload: ResponseType<any> };
      if (!parsed?.savedAt || !parsed?.payload) {
        this.deleteCache(baseKey);
        return null;
      }

      const isExpired = Date.now() - parsed.savedAt > this.cacheTtlMs;
      if (isExpired) {
        this.deleteCache(baseKey);
        return null;
      }

      return parsed.payload;
    } catch {
      this.deleteCache(baseKey);
      return null;
    }
  }

  private writeCache(baseKey: string, payload: ResponseType<any>): void {
    const scopedKey = this.getScopedKey(baseKey);
    LocalStorage.setItem(
      scopedKey,
      JSON.stringify({
        savedAt: Date.now(),
        payload
      })
    );
  }

  private deleteCache(baseKey: string): void {
    LocalStorage.delete(this.getScopedKey(baseKey));
  }

  private getScopedKey(baseKey: string): string {
    const userId = UserHelper.getUserId();
    return `${baseKey}_${userId ?? 'anonymous'}`;
  }
}

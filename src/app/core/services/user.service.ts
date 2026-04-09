import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import ResponseType from '../models/api_resp.model';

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

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  getMe(): Observable<ResponseType<any>> {
    return this.http.get<ResponseType<any>>(`${this.base}/me`);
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
    return this.http.post<ResponseType<any>>(`${this.base}/organizer/request`, payload);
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
}

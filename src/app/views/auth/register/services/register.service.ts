import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { RegisterRequest } from '../../../../core/models/auth/register-request.model';
import ResponseType from '../../../../core/models/api_resp.model';

@Injectable({ providedIn: 'root' })
export class RegisterService {
  private readonly authService = inject(AuthService);

  submit(payload: RegisterRequest): Observable<ResponseType<{ id: number; username: string; email: string }>> {
    return this.authService.register(payload);
  }
}

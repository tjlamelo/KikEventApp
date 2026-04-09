import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { Login, LoginReturnType } from '../../../../core/models/auth/login.model';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly authService = inject(AuthService);

  submit(payload: Login): Observable<LoginReturnType> {
    return this.authService.login(payload);
  }
}

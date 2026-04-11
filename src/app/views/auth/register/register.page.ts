import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { RegisterRequest } from '../../../core/models/auth/register-request.model';
import { RegisterService } from './services/register.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonIcon, IonContent, CommonModule, FormsModule, RouterLink]
})
export class RegisterPage implements OnInit {
  username = '';
  email = '';
  password = '';
  phoneNumber: number | null = null;
  isSubmitting = false;
  /** Message metier affiche sous le formulaire (le toast interceptor reste la source principale). */
  formError = '';

  constructor(
    private readonly registerService: RegisterService,
    private readonly router: Router,
    private readonly authService: AuthService
  ) { }

  ngOnInit() {
  }

  onRegister(form: NgForm): void {
    if (form.invalid || this.isSubmitting || this.phoneNumber == null) {
      return;
    }

    this.formError = '';

    const payload: RegisterRequest = {
      username: this.username.trim(),
      email: this.email.trim(),
      password: this.password,
      phoneNumber: this.phoneNumber
    };

    this.isSubmitting = true;
    this.registerService
      .submit(payload)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (res) => {
          if (res.status === 201) {
            this.router.navigate(['/login']);
          }
        },
        error: (err: HttpErrorResponse) => {
          // Evite "ERROR [object Object]" dans la console (subscribe sans error handler).
          // Message utilisateur : deja affiche par app.interceptor (toast).
          const msg =
            typeof err.error?.message === 'string'
              ? err.error.message
              : err.status === 409
                ? 'Cet email est deja utilise.'
                : '';
          this.formError = msg;
        },
      });
  }

  onGoogleRegister(): void {
    this.authService.startGoogleAuth();
  }
}

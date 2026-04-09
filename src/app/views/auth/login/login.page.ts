import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { LoginService } from './services/login.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonIcon, IonContent, CommonModule, FormsModule, RouterLink]
})
export class LoginPage implements OnInit {
  email = '';
  password = '';
  isSubmitting = false;

  constructor(
    private readonly loginService: LoginService,
    private readonly authService: AuthService
  ) { }

  ngOnInit() {
  }

  onLogin(form: NgForm): void {
    if (form.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.loginService
      .submit({
        email: this.email.trim(),
        password: this.password
      })
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe();
  }

  onGoogleLogin(): void {
    this.authService.startGoogleAuth();
  }
}

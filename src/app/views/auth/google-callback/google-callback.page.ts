import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonSpinner } from '@ionic/angular/standalone';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-google-callback',
  standalone: true,
  imports: [IonContent, IonSpinner, CommonModule],
  template: `
    <ion-content [fullscreen]="true">
      <div class="min-h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
        <ion-spinner name="crescent"></ion-spinner>
        <p class="text-sm text-slate-600">Connexion Google en cours...</p>
      </div>
    </ion-content>
  `,
})
export class GoogleCallbackPage implements OnInit {
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    const success = this.authService.completeGoogleAuthFromCurrentUrl();
    if (!success) {
      this.router.navigate(['/login']);
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  camera, 
  sparkles, 
  shieldCheckmark, 
  fingerPrintOutline, 
  chevronDown, 
  person, 
  linkOutline, 
  checkmarkCircle, 
  alertCircle, 
  saveOutline,
  logOutOutline
} from 'ionicons/icons';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { UserService, UserProfilePayload } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonSpinner, IonIcon, IonContent, CommonModule, FormsModule, RouterLink, BottomNavComponent, AppTopHeaderComponent]
})
export class SettingsPage implements OnInit {
  me: any = null;

  firstName = '';
  lastName = '';
  avatarUrl = '';
  bio = '';

  currentPassword = '';
  newPassword = '';
  confirmNewPassword = '';

  isLoadingProfile = false;
  isSubmittingProfile = false;
  isLoadingMe = false;
  isSubmittingPassword = false;
  message = '';
  error = '';
  meError = '';
  passwordMessage = '';
  passwordError = '';

  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService
  ) {
   addIcons({ 
  camera, 
  sparkles, 
  shieldCheckmark, 
  fingerPrintOutline, 
  chevronDown, 
  person, 
  linkOutline, 
  checkmarkCircle, 
  alertCircle, 
  saveOutline,
  logOutOutline
});
  }

  logout(): void {
    this.authService.logout();
  }

  ngOnInit() {
    this.loadMe();
    this.loadProfile();
  }

  loadMe(): void {
    this.isLoadingMe = true;
    this.meError = '';
    this.userService
      .getMe()
      .pipe(finalize(() => (this.isLoadingMe = false)))
      .subscribe({
        next: (res) => {
          this.me = res.data ?? null;
        },
        error: () => {
          this.meError = 'Impossible de charger les informations du compte.';
        }
      });
  }

  loadProfile(): void {
    this.isLoadingProfile = true;
    this.error = '';
    this.userService
      .getMyProfile()
      .pipe(finalize(() => (this.isLoadingProfile = false)))
      .subscribe({
        next: (res) => {
          const profile = (res.data ?? {}) as UserProfilePayload;
          this.firstName = profile.firstName ?? '';
          this.lastName = profile.lastName ?? '';
          this.avatarUrl = profile.avatarUrl ?? '';
          this.bio = profile.bio ?? '';
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 404) {
            // Cas normal au premier accès: aucun profil créé.
            return;
          }
          this.error = 'Impossible de charger le profil.';
        }
      });
  }

  onSaveProfile(form: NgForm): void {
    if (form.invalid || this.isSubmittingProfile) {
      return;
    }

    this.isSubmittingProfile = true;
    this.message = '';
    this.error = '';

    const payload: UserProfilePayload = {
      firstName: this.firstName.trim() || null,
      lastName: this.lastName.trim() || null,
      avatarUrl: this.avatarUrl.trim() || null,
      bio: this.bio.trim() || null
    };

    this.userService
      .updateMyProfile(payload)
      .pipe(finalize(() => (this.isSubmittingProfile = false)))
      .subscribe({
        next: (res) => {
          this.message = res.message || 'Profil mis a jour avec succes.';
        },
        error: () => {
          this.error = 'La mise a jour du profil a echoue.';
        }
      });
  }

  onChangePassword(form: NgForm): void {
    if (form.invalid || this.isSubmittingPassword) {
      return;
    }
    if (this.newPassword !== this.confirmNewPassword) {
      this.passwordError = 'La confirmation du mot de passe ne correspond pas.';
      this.passwordMessage = '';
      return;
    }

    this.isSubmittingPassword = true;
    this.passwordMessage = '';
    this.passwordError = '';

    this.userService
      .changeMyPassword({
        currentPassword: this.currentPassword,
        newPassword: this.newPassword
      })
      .pipe(finalize(() => (this.isSubmittingPassword = false)))
      .subscribe({
        next: (res) => {
          this.passwordMessage = res.message || 'Mot de passe modifie avec succes.';
          this.currentPassword = '';
          this.newPassword = '';
          this.confirmNewPassword = '';
          form.resetForm();
        },
        error: () => {
          this.passwordError = 'Echec de la modification du mot de passe.';
        }
      });
  }

}

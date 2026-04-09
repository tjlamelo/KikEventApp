import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // Recommandé pour standalone
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { notificationsOutline, searchOutline } from 'ionicons/icons';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-top-header',
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonBackButton,
    IonButton, 
    IonIcon
  ],
  templateUrl: './app-top-header.component.html',
  // styleUrls: ['./app-top-header.component.scss']
})
export class AppTopHeaderComponent {
  // Supprime les "" à la fin des lignes
  @Input() title: string = 'Explorer'; 
  @Input() subtitle: string = 'KikEvent'; 
  @Input() showBackButton?: boolean;
  @Input() defaultBackHref: string = '/dashboard';

  private readonly rootRoutes = new Set(['/dashboard', '/login', '/register']);

  constructor(private readonly router: Router) {
    // Enregistre les icônes pour le header
    addIcons({ searchOutline, notificationsOutline });
  }

  get shouldShowBackButton(): boolean {
    if (this.showBackButton !== undefined) {
      return this.showBackButton;
    }
    const currentPath = (this.router.url || '').split('?')[0];
    return !this.rootRoutes.has(currentPath);
  }
}
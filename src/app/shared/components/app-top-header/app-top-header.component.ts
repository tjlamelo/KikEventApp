import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // Recommandé pour standalone
import { addIcons } from 'ionicons';
import { notificationsOutline, searchOutline } from 'ionicons/icons';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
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

  constructor() {
    // Enregistre les icônes pour le header
    addIcons({ searchOutline, notificationsOutline });
  }
}
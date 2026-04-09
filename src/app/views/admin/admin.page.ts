import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { peopleOutline, statsChartOutline, alertCircleOutline } from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  templateUrl: './admin.page.html',
  imports: [CommonModule, IonContent, IonIcon, AppTopHeaderComponent, BottomNavComponent],
})
export class AdminPage {
  cards = [
    { label: 'Utilisateurs actifs', value: '1 284', icon: 'people-outline' },
    { label: 'Evenements publies', value: '46', icon: 'stats-chart-outline' },
    { label: 'Signalements', value: '3', icon: 'alert-circle-outline' },
  ];

  constructor() {
    addIcons({ peopleOutline, statsChartOutline, alertCircleOutline });
  }
}

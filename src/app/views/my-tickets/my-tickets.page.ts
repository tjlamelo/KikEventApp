import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  qrCode, 
  calendar, 
  location, 
  arrowForward, 
  qrCodeOutline, 
  calendarOutline, 
  locationOutline 
} from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-my-tickets',
  standalone: true,
  templateUrl: './my-tickets.page.html',
  imports: [CommonModule, IonContent, IonIcon, AppTopHeaderComponent, BottomNavComponent],
})
export class MyTicketsPage {
  tickets = [
    { id: 'KT-1024', event: 'Afro Night Live', date: '12 Avril 2026', place: 'Yaounde Conference Hall', status: 'Valide' },
    { id: 'KT-1057', event: 'Startup Weekend', date: '27 Avril 2026', place: 'ISJ Campus', status: 'Valide' },
    { id: 'KT-1088', event: 'Cinema Under Stars', date: '03 Mai 2026', place: 'Bastos Open Air', status: 'En attente' },
  ];

  constructor() {
 addIcons({ 
  qrCode, 
  calendar, 
  location, 
  arrowForward, 
  qrCodeOutline, 
  calendarOutline, 
  locationOutline 
});
  }
}

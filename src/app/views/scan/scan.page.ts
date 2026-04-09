import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { qrCodeOutline, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-scan',
  standalone: true,
  templateUrl: './scan.page.html',
  imports: [CommonModule, IonContent, IonIcon, AppTopHeaderComponent, BottomNavComponent],
})
export class ScanPage {
  lastScans = [
    { attendee: 'Nadine M.', ticketId: 'KT-1024', result: 'accepted', at: '14:21' },
    { attendee: 'Patrick N.', ticketId: 'KT-1088', result: 'rejected', at: '14:18' },
    { attendee: 'Carine F.', ticketId: 'KT-1057', result: 'accepted', at: '14:15' },
  ];

  constructor() {
    addIcons({ qrCodeOutline, checkmarkCircleOutline, closeCircleOutline });
  }
}

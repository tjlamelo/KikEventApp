import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, callOutline, locationOutline } from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.page.html',
  imports: [CommonModule, IonContent, IonIcon, AppTopHeaderComponent, BottomNavComponent],
})
export class ProfilePage {
  profile = {
    name: 'Joel Tchassem',
    email: 'tjlepro@gmail.com',
    phone: '+237 699 12 34 56',
    city: 'Yaounde, Cameroun',
    role: 'Utilisateur Premium',
  };

  constructor() {
    addIcons({ mailOutline, callOutline, locationOutline });
  }
}

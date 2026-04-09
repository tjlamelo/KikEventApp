import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  personOutline, 
  rocketOutline, 
  qrCodeOutline, 
  optionsOutline, 
  location, 
  star,
  calendarOutline
} from 'ionicons/icons';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, CommonModule, FormsModule, BottomNavComponent, AppTopHeaderComponent]
})
export class DashboardPage implements OnInit {

  // Données fictives pour la démo
  tickets = [
    { eventName: 'Concert de Burna Boy', day: '15', month: 'AVR' },
    { eventName: 'Tech Conference ISJ', day: '22', month: 'MAI' }
  ];

  events = [
    { 
      title: 'Soirée Gala Institut Saint Jean', 
      location: 'Yaoundé, Cameroun', 
      price: 5000, 
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800'
    },
    { 
      title: 'Workshop Flutter & Spring', 
      location: 'Online', 
      price: 0, 
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800'
    },
        { 
      title: 'Launching Day', 
      location: 'Online', 
      price: 0, 
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800'
    }
  ];

  constructor(private readonly router: Router) {
addIcons({ 
  personOutline, 
  rocketOutline, 
  qrCodeOutline, 
  optionsOutline, 
  location, 
  star, 
  calendarOutline 
});
  }

  ngOnInit() {}

  goTo(path: string): void {
    this.router.navigate([path]);
  }
}
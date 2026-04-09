import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  searchOutline, 
  informationCircleOutline, 
  chevronUp, 
  calendarOutline, 
  location, 
  star, 
  cardOutline, 
  checkmarkCircle 
} from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';

type EventItem = {
  id: number;
  title: string;
  location: string;
  date: string;
  description: string;
  image: string;
  price: number;
  rating: number;
};

@Component({
  selector: 'app-events',
  standalone: true,
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss'],
  imports: [IonSpinner, IonContent, IonIcon, CommonModule, AppTopHeaderComponent, BottomNavComponent]
})
export class EventsPage {
  events: EventItem[] = [
    {
      id: 1,
      title: 'Soiree Gala Institut Saint Jean',
      location: 'Yaounde, Cameroun',
      date: '2026-05-15 19:00',
      description: 'Soiree premium avec artistes, networking et animations live.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800',
      price: 5000,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Workshop Flutter & Spring',
      location: 'Online',
      date: '2026-06-03 10:00',
      description: 'Atelier pratique mobile + backend avec cas reels et Q/R.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800',
      price: 0,
      rating: 4.9
    },
    {
      id: 3,
      title: 'Afro Beat Live Session',
      location: 'Douala, Cameroun',
      date: '2026-06-21 20:00',
      description: 'Concert live afro beat, ambiance festive, zone VIP.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800',
      price: 10000,
      rating: 4.6
    }
  ];

  expandedEventId: number | null = null;
  processingPaymentEventId: number | null = null;
  paidEventIds = new Set<number>();

  constructor() {
  addIcons({ 
  searchOutline, 
  informationCircleOutline, 
  chevronUp, 
  calendarOutline, 
  location, 
  star, 
  cardOutline, 
  checkmarkCircle 
});}

  toggleDetails(eventId: number): void {
    this.expandedEventId = this.expandedEventId === eventId ? null : eventId;
  }

  simulatePayment(eventItem: EventItem): void {
    if (eventItem.price === 0 || this.processingPaymentEventId === eventItem.id || this.paidEventIds.has(eventItem.id)) {
      return;
    }
    this.processingPaymentEventId = eventItem.id;
    setTimeout(() => {
      this.paidEventIds.add(eventItem.id);
      this.processingPaymentEventId = null;
    }, 1200);
  }

  isPaid(eventId: number): boolean {
    return this.paidEventIds.has(eventId);
  }
}

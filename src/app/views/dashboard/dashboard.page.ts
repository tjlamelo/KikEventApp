import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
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
import { EventsTicketsService } from '../../core/services/events-tickets.service';

const PLACEHOLDER_IMG =
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, IonSpinner, CommonModule, FormsModule, BottomNavComponent, AppTopHeaderComponent]
})
export class DashboardPage implements OnInit {
  private readonly router = inject(Router);
  private readonly eventsApi = inject(EventsTicketsService);

  tickets: { eventName: string; day: string; month: string }[] = [];
  events: {
    title: string;
    location: string;
    price: number | null;
    rating: string;
    image: string;
  }[] = [];
  dashLoading = false;

  constructor() {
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

  ngOnInit(): void {
    this.dashLoading = true;
    this.eventsApi.listPublished(0, 6).subscribe({
      next: (res) => {
        if (res.status === 200 && res.data?.events) {
          this.events = res.data.events.slice(0, 6).map((e) => ({
            title: e.title,
            location: this.locLabel(e),
            price: e.ticketPriceXaf != null ? Number(e.ticketPriceXaf) : null,
            rating: e.category || '★',
            image: PLACEHOLDER_IMG
          }));
        }
      },
      error: () => {
        this.dashLoading = false;
      },
      complete: () => {
        this.eventsApi.getMyTickets().subscribe({
          next: (tr) => {
            if (tr.status === 200 && tr.data?.tickets?.length) {
              this.tickets = tr.data.tickets
                .filter((t) => !t.used)
                .slice(0, 4)
                .map((t) => {
                  const d = t.createdAt ? new Date(t.createdAt) : new Date();
                  return {
                    eventName: t.eventTitle,
                    day: String(d.getDate()).padStart(2, '0'),
                    month: d.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()
                  };
                });
            }
          },
          complete: () => {
            this.dashLoading = false;
          },
          error: () => {
            this.dashLoading = false;
          }
        });
      }
    });
  }

  private locLabel(e: { location?: { label?: string; city?: string } | null; onlineMeeting?: boolean }): string {
    if (e.onlineMeeting) return 'En ligne';
    const l = e.location;
    if (!l) return 'Lieu';
    return [l.label, l.city].filter(Boolean).join(', ') || 'Lieu';
  }

  goTo(path: string): void {
    void this.router.navigate([path]);
  }
}
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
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
import { EventsTicketsService, PublishedEventRow } from '../../core/services/events-tickets.service';
import { UserHelper } from '../../shared/helpers/user';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

const PLACEHOLDER_IMG =
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800';

@Component({
  selector: 'app-events',
  standalone: true,
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss'],
  imports: [IonSpinner, IonContent, IonIcon, CommonModule, AppTopHeaderComponent, BottomNavComponent]
})
export class EventsPage implements OnInit {
  private readonly api = inject(EventsTicketsService);
  private readonly router = inject(Router);

  events: PublishedEventRow[] = [];
  loadError = '';
  isLoadingList = false;

  expandedEventId: number | null = null;
  processingPaymentEventId: number | null = null;
  /** event ids for which we already own at least one ticket (session heuristic after purchase) */
  purchasedEventIds = new Set<number>();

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
    });
  }

  ngOnInit(): void {
    this.loadEvents();
    if (UserHelper.isConnect()) {
      this.refreshOwnedEvents();
    }
  }

  loadEvents(): void {
    this.isLoadingList = true;
    this.loadError = '';
    this.api
      .listPublished(0, 50)
      .pipe(finalize(() => (this.isLoadingList = false)))
      .subscribe({
        next: (res) => {
          if (res.status === 200 && res.data?.events) {
            this.events = res.data.events;
          } else {
            this.loadError = res.message || 'Impossible de charger les événements.';
          }
        },
        error: (err: HttpErrorResponse) => {
          this.loadError = err?.error?.message || 'Erreur réseau.';
        }
      });
  }

  private refreshOwnedEvents(): void {
    this.api.getMyTickets().subscribe({
      next: (res) => {
        const list = res.data?.tickets ?? [];
        for (const t of list) {
          if (!t.used && t.eventId != null) {
            this.purchasedEventIds.add(t.eventId);
          }
        }
      },
      error: () => {
        /* ignore */
      }
    });
  }

  locationLabel(ev: PublishedEventRow): string {
    const loc = ev.location;
    if (!loc) {
      return ev.onlineMeeting ? 'En ligne' : 'Lieu à confirmer';
    }
    const parts = [loc.label, loc.city, loc.country].filter(Boolean);
    return parts.length ? parts.join(', ') : 'Lieu';
  }

  displayDate(ev: PublishedEventRow): string {
    if (!ev.startsAt) return '—';
    const d = new Date(ev.startsAt);
    if (Number.isNaN(d.getTime())) return String(ev.startsAt).slice(0, 16);
    return d.toLocaleString('fr-FR');
  }

  dateShort(ev: PublishedEventRow): string {
    if (!ev.startsAt) return '—';
    const d = new Date(ev.startsAt);
    if (Number.isNaN(d.getTime())) return String(ev.startsAt).slice(0, 10);
    return d.toLocaleDateString('fr-FR');
  }

  priceLabel(ev: PublishedEventRow): number | null {
    const p = ev.ticketPriceXaf;
    return p == null ? null : Number(p);
  }

  isFree(ev: PublishedEventRow): boolean {
    const p = this.priceLabel(ev);
    return p === 0;
  }

  remainingTickets(ev: PublishedEventRow): number | null {
    if (ev.maxTickets == null) return null;
    const sold = ev.ticketsSold ?? 0;
    return Math.max(0, ev.maxTickets - sold);
  }

  toggleDetails(eventId: number): void {
    this.expandedEventId = this.expandedEventId === eventId ? null : eventId;
  }

  buyTicket(ev: PublishedEventRow): void {
    if (!UserHelper.isConnect()) {
      void this.router.navigate(['/login']);
      return;
    }
    const price = this.priceLabel(ev);
    if (price == null) {
      return;
    }
    /* 0 FCFA = billet gratuit émis comme les autres */
    if (this.processingPaymentEventId === ev.id || this.purchasedEventIds.has(ev.id)) {
      return;
    }
    const rem = this.remainingTickets(ev);
    if (rem !== null && rem <= 0) {
      return;
    }
    this.processingPaymentEventId = ev.id;
    this.api
      .purchaseTickets(ev.id, 1)
      .pipe(finalize(() => (this.processingPaymentEventId = null)))
      .subscribe({
        next: (res) => {
          if (res.status === 200 || res.status === 201) {
            this.purchasedEventIds.add(ev.id);
          }
        },
        error: () => {
          /* toast via interceptor */
        }
      });
  }

  isPaid(eventId: number): boolean {
    return this.purchasedEventIds.has(eventId);
  }

  eventImage(_ev: PublishedEventRow): string {
    return PLACEHOLDER_IMG;
  }
}

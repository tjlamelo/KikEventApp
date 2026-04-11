import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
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
import { EventsTicketsService, MyTicketRow } from '../../core/services/events-tickets.service';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-my-tickets',
  standalone: true,
  templateUrl: './my-tickets.page.html',
  imports: [CommonModule, IonContent, IonIcon, IonSpinner, AppTopHeaderComponent, BottomNavComponent],
})
export class MyTicketsPage implements OnInit {
  private readonly api = inject(EventsTicketsService);

  tickets: MyTicketRow[] = [];
  loading = false;
  error = '';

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

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api
      .getMyTickets()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (res) => {
          if (res.status === 200) {
            this.tickets = res.data?.tickets ?? [];
          } else {
            this.error = res.message || 'Erreur';
          }
        },
        error: (err: HttpErrorResponse) => {
          this.error = err?.error?.message || 'Impossible de charger vos billets.';
        }
      });
  }

  statusLabel(t: MyTicketRow): string {
    if (t.used) return 'Utilisé';
    return 'Valide';
  }

  formatDate(t: MyTicketRow): string {
    const raw = t.createdAt;
    if (!raw) return '—';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw).slice(0, 16);
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  async copyCode(t: MyTicketRow): Promise<void> {
    const code = t.qrPayload || t.ticketCode;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* ignore */
    }
  }
}

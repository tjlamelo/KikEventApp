import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { qrCodeOutline, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';
import { EventsTicketsService } from '../../core/services/events-tickets.service';
import { finalize } from 'rxjs';

type ScanRow = { label: string; detail: string; accepted: boolean; at: string };

@Component({
  selector: 'app-scan',
  standalone: true,
  templateUrl: './scan.page.html',
  imports: [CommonModule, FormsModule, IonContent, IonIcon, IonSpinner, AppTopHeaderComponent, BottomNavComponent],
})
export class ScanPage {
  private readonly api = inject(EventsTicketsService);

  ticketCodeInput = '';
  scanning = false;
  lastMessage = '';
  lastScans: ScanRow[] = [];

  constructor() {
    addIcons({ qrCodeOutline, checkmarkCircleOutline, closeCircleOutline });
  }

  submitScan(): void {
    const code = this.ticketCodeInput.trim();
    if (!code || this.scanning) return;
    this.scanning = true;
    this.lastMessage = '';
    this.api
      .scanTicket(code.replace(/-/g, ''))
      .pipe(finalize(() => (this.scanning = false)))
      .subscribe({
        next: (res) => {
          const ok = res.status === 200;
          const data = (res.data ?? {}) as Record<string, unknown>;
          const title = typeof data['eventTitle'] === 'string' ? data['eventTitle'] : 'Billet';
          const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
          this.lastMessage = res.message || (ok ? 'OK' : 'Refusé');
          this.lastScans.unshift({
            label: ok ? String(title) : 'Échec',
            detail: ok ? `Billet #${data['ticketId'] ?? ''}` : (res.message || 'Invalide'),
            accepted: ok,
            at: now
          });
          this.lastScans = this.lastScans.slice(0, 20);
          if (ok) {
            this.ticketCodeInput = '';
          }
        },
        error: () => {
          const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
          this.lastScans.unshift({
            label: 'Erreur',
            detail: 'Requête impossible',
            accepted: false,
            at: now
          });
          this.lastScans = this.lastScans.slice(0, 20);
        }
      });
  }
}

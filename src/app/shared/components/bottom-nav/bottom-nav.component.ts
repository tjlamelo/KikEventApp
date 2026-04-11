import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { addIcons } from 'ionicons';
import { 
  compassOutline, 
  ticketOutline, 
  scanOutline, 
  personOutline
} from 'ionicons/icons';
import { IonIcon } from '@ionic/angular/standalone';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, IonIcon],
  templateUrl: './bottom-nav.component.html', // Déporté pour plus de clarté
  
})
export class BottomNavComponent {
  private readonly baseNavItems: Array<{ label: string; path: string; icon: string; isCentral?: boolean }> = [
    { label: 'Explorer', path: '/dashboard', icon: 'compass-outline' },
    { label: 'Billets', path: '/my-tickets', icon: 'ticket-outline' },
    { label: 'Profil', path: '/settings', icon: 'person-outline' },
  ];

  // Admin retire du mobile: interface admin dediee.
  get navItems() {
    const items = [...this.baseNavItems];

    const isController = this.authService.hasAnyRole(['CONTROLER', 'CONTROLLER', 'ADMIN']);
    if (isController) {
      items.splice(2, 0, { label: 'Scan', path: '/scan', icon: 'scan-outline', isCentral: true });
    }

    return items;
  }

  activePath = '';

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService
  ) {
    // Enregistrement des icônes nécessaires [cite: 62, 125]
    addIcons({ compassOutline, ticketOutline, scanOutline, personOutline });
    
    this.activePath = this.router.url;
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.activePath = event.urlAfterRedirects;
      });
  }

  isActiveRoute(path: string): boolean {
    return this.activePath === path || this.activePath.startsWith(`${path}/`);
  }
}
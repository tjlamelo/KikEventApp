import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { addIcons } from 'ionicons';
import { 
  compassOutline, 
  ticketOutline, 
  scanOutline, 
  personOutline, 
  gridOutline 
} from 'ionicons/icons';
import { IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, IonIcon],
  templateUrl: './bottom-nav.component.html', // Déporté pour plus de clarté
  
})
export class BottomNavComponent {
  // Navigation adaptée aux objectifs fonctionnels de KikEvent [cite: 21]
  readonly navItems = [
    { label: 'Explorer', path: '/dashboard', icon: 'compass-outline' },
    { label: 'Billets', path: '/my-tickets', icon: 'ticket-outline' },
    { label: 'Scan', path: '/scan', icon: 'scan-outline', isCentral: true },
    { label: 'Admin', path: '/admin', icon: 'grid-outline' },
    { label: 'Profil', path: '/profile', icon: 'person-outline' },
  ];

  activePath = '';

  constructor(private readonly router: Router) {
    // Enregistrement des icônes nécessaires [cite: 62, 125]
    addIcons({ compassOutline, ticketOutline, scanOutline, personOutline, gridOutline });
    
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
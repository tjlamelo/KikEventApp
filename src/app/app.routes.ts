import { Routes } from '@angular/router';
import { IsGuestGuard } from './shared/guards/isGuest.guard';
import { IsAuthenticateGuard } from './shared/guards/isAuth.guard';
import { RoleGuard } from './shared/guards/Role.guard';

export const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  
  {
    path: 'login',
    canActivate: [IsGuestGuard],
    loadComponent: () => import('./views/auth/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    canActivate: [IsGuestGuard],
    loadComponent: () => import('./views/auth/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'auth/google/callback',
    loadComponent: () => import('./views/auth/google-callback/google-callback.page').then(m => m.GoogleCallbackPage)
  },
  {
    path: 'settings',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/settings/settings.page').then( m => m.SettingsPage)
  },
  {
    path: 'profile',
    pathMatch: 'full',
    redirectTo: 'settings'
  },
  {
    path: 'my-tickets',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/my-tickets/my-tickets.page').then(m => m.MyTicketsPage)
  },
  {
    path: 'scan',
    canActivate: [IsAuthenticateGuard, RoleGuard],
    data: { roles: ['CONTROLER', 'CONTROLLER'] },
    loadComponent: () => import('./views/scan/scan.page').then(m => m.ScanPage)
  },
  {
    path: 'organizer-requests',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/organizer-requests/organizer-requests.page').then(m => m.OrganizerRequestsPage)
  },
  {
    path: 'events',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/events/events.page').then(m => m.EventsPage)
  },
  
  {
    path: 'dashboard',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/dashboard/dashboard.page').then( m => m.DashboardPage)
  }
];

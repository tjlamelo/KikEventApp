import { Routes } from '@angular/router';
import { IsGuestGuard } from './shared/guards/isGuest.guard';
import { IsAuthenticateGuard } from './shared/guards/isAuth.guard';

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
    path: 'dashboard',
    canActivate: [IsAuthenticateGuard],
    loadComponent: () => import('./views/dashboard/dashboard.page').then( m => m.DashboardPage)
  }
];

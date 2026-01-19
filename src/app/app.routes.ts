import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  
  {
    path: 'login',
    loadComponent: () => import('./views/auth/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./views/auth/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./views/settings/settings.page').then( m => m.SettingsPage)
  },
  
  {
    path: 'dashboard',
    loadComponent: () => import('./views/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./views/settings/settings.page').then( m => m.SettingsPage)
  },
];

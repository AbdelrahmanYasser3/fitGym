import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent) },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
      { path: 'meals', loadComponent: () => import('./pages/meals/meals.component').then(m => m.MealsComponent) },
      { path: 'events', loadComponent: () => import('./pages/events/events-list/events-list.component').then(m => m.EventsListComponent) },
      { path: 'events/:id', loadComponent: () => import('./pages/events/event-detail/event-detail.component').then(m => m.EventDetailComponent) },
      { path: 'coaches', loadComponent: () => import('./pages/coaches/coaches-list/coaches-list.component').then(m => m.CoachesListComponent) },
      { path: 'coaches/:id', loadComponent: () => import('./pages/coaches/coach-profile/coach-profile.component').then(m => m.CoachProfileComponent) },
      { path: 'ai-coach', loadComponent: () => import('./pages/ai-coach/ai-coach.component').then(m => m.AiCoachComponent) },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'orders', loadComponent: () => import('./pages/admin/admin-orders/admin-orders.component').then(m => m.AdminOrdersComponent) },
      { path: 'meals', loadComponent: () => import('./pages/admin/admin-meals/admin-meals.component').then(m => m.AdminMealsComponent) },
      { path: 'events', loadComponent: () => import('./pages/admin/admin-events/admin-events.component').then(m => m.AdminEventsComponent) },
      { path: 'coaches', loadComponent: () => import('./pages/admin/admin-coaches/admin-coaches.component').then(m => m.AdminCoachesComponent) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];

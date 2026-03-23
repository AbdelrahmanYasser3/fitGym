import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <!-- Mobile toggle -->
    <button (click)="toggleSidebar()"
      class="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
      <i [class]="isOpen() ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
    </button>

    <!-- Overlay -->
    @if (isOpen()) {
      <div (click)="isOpen.set(false)" class="lg:hidden fixed inset-0 bg-black/60 z-40"></div>
    }

    <!-- Sidebar -->
    <aside [class]="'fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300 lg:translate-x-0 ' + (isOpen() ? 'translate-x-0' : '-translate-x-full')">
      <div class="flex flex-col h-full">
        <!-- Logo -->
        <div class="p-6 border-b border-border">
          <a routerLink="/admin/dashboard" class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center font-bold text-black">AF</div>
            <div>
              <span class="text-lg font-bold text-white">Act<span class="text-primary">Fit</span></span>
              <p class="text-xs text-muted">Admin Panel</p>
            </div>
          </a>
        </div>

        <!-- Nav -->
        <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
          <p class="px-3 py-2 text-xs font-semibold text-muted uppercase tracking-wider">Management</p>
          @for (item of menuItems; track item.path) {
            <a [routerLink]="item.path" routerLinkActive="!bg-primary/10 !text-primary !border-primary/30"
               (click)="isOpen.set(false)"
               class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-primary hover:bg-primary/5 border border-transparent transition-all duration-200">
              <i [class]="item.icon + ' w-5 text-center'"></i>
              {{ item.label }}
            </a>
          }
        </nav>

        <!-- Back to main -->
        <div class="p-4 border-t border-border">
          <a routerLink="/home"
             class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
            <i class="fa-solid fa-arrow-left w-5 text-center"></i>
            Back to App
          </a>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  isOpen = signal(false);

  menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'fa-solid fa-chart-pie' },
    { path: '/admin/orders', label: 'Orders', icon: 'fa-solid fa-receipt' },
    { path: '/admin/meals', label: 'Meals', icon: 'fa-solid fa-utensils' },
    { path: '/admin/events', label: 'Events', icon: 'fa-solid fa-calendar-days' },
    { path: '/admin/coaches', label: 'Coaches', icon: 'fa-solid fa-user-tie' },
  ];

  toggleSidebar(): void {
    this.isOpen.set(!this.isOpen());
  }
}

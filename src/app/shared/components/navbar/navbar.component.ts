import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MealService } from '../../../core/services/meal.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a routerLink="/home" class="flex items-center gap-2 group">
            <div class="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center font-bold text-black text-sm">AF</div>
            <span class="text-xl font-bold text-white group-hover:text-primary transition-colors">Act<span class="text-primary">Fit</span></span>
          </a>

          <!-- Desktop Nav Links -->
          <div class="hidden md:flex items-center gap-1">
            @for (link of navLinks; track link.path) {
              <a [routerLink]="link.path" routerLinkActive="!text-primary !bg-primary/10"
                 [routerLinkActiveOptions]="{exact: link.exact}"
                 class="px-4 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                <i [class]="link.icon + ' mr-2'"></i>{{ link.label }}
              </a>
            }
          </div>

          <!-- Right side -->
          <div class="flex items-center gap-3">
            <!-- Cart badge -->
            <a routerLink="/cart" class="relative p-2 text-gray-400 hover:text-primary transition-colors">
              <i class="fa-solid fa-cart-shopping text-lg"></i>
              @if (cartCount() > 0) {
                <span class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-black text-xs font-bold flex items-center justify-center">
                  {{ cartCount() }}
                </span>
              }
            </a>

            <!-- User avatar -->
            <button (click)="gotoProfile()" class="hidden sm:flex items-center gap-2 pl-3 border-l border-border hover:opacity-95 transition-colors">
              <div class="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-black font-bold text-xs">
                {{ userInitials() }}
              </div>
              <span class="text-sm font-medium text-gray-300">{{ userName() }}</span>
            </button>

            <!-- Logout -->
            <button (click)="logout()" class="p-2 text-gray-500 hover:text-danger transition-colors" title="Logout">
              <i class="fa-solid fa-right-from-bracket"></i>
            </button>

            <!-- Mobile menu button -->
            <button (click)="toggleMobile()" class="md:hidden p-2 text-gray-400 hover:text-primary transition-colors">
              <i [class]="mobileOpen() ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-lg'"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile menu -->
      @if (mobileOpen()) {
        <div class="md:hidden border-t border-border bg-card/95 backdrop-blur-xl">
          <div class="px-4 py-3 space-y-1">
            @for (link of navLinks; track link.path) {
              <a [routerLink]="link.path" routerLinkActive="!text-primary !bg-primary/10"
                 [routerLinkActiveOptions]="{exact: link.exact}"
                 (click)="mobileOpen.set(false)"
                 class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
                <i [class]="link.icon"></i>{{ link.label }}
              </a>
            }
            <div class="pt-2 border-t border-border mt-2">
              <div class="flex items-center gap-3 px-4 py-3">
                <div class="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-black font-bold text-xs">
                  {{ userInitials() }}
                </div>
                <span class="text-sm font-medium text-gray-300">{{ userName() }}</span>
              </div>
            </div>
          </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  private auth = inject(AuthService);
  private mealService = inject(MealService);
  private router = inject(Router);

  mobileOpen = signal(false);
  cartCount = this.mealService.cartCount;

  navLinks = [
    { path: '/home', label: 'Home', icon: 'fa-solid fa-house', exact: true },
    { path: '/events', label: 'Events & Trips', icon: 'fa-solid fa-calendar-days', exact: false },
    { path: '/meals', label: 'Meals & Nutrition', icon: 'fa-solid fa-utensils', exact: false },
    { path: '/coaches', label: 'Coaches', icon: 'fa-solid fa-dumbbell', exact: false },
    { path: '/ai-coach', label: 'AI Coach', icon: 'fa-solid fa-robot', exact: false },
  ];

  userName = () => this.auth.user()?.fullName ?? 'Guest';
  userInitials = () => {
    const name = this.auth.user()?.fullName ?? 'G';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  toggleMobile(): void {
    this.mobileOpen.set(!this.mobileOpen());
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  gotoProfile(): void {
    this.router.navigate(['/profile']);
  }
}

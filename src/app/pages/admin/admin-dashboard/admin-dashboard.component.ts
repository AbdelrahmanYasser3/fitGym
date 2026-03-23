import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MealService } from '../../../core/services/meal.service';
import { EventService } from '../../../core/services/event.service';
import { CoachService } from '../../../core/services/coach.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  template: `
    <div>
      <div class="mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-white mb-1">Admin Dashboard</h1>
        <p class="text-muted text-sm">Manage your gym operations</p>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        @for (stat of stats; track stat.label) {
          <div class="glass rounded-2xl p-5 hover:border-primary/20 transition-all duration-300 group">
            <div class="flex items-center justify-between mb-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" [style.background]="stat.bg">
                <i [class]="stat.icon + ' text-lg'" [style.color]="stat.color"></i>
              </div>
              <span class="text-xs font-medium px-2 py-1 rounded-full" [style.background]="stat.bg" [style.color]="stat.color">
                {{ stat.change }}
              </span>
            </div>
            <p class="text-2xl font-bold text-white">{{ stat.value }}</p>
            <p class="text-sm text-muted">{{ stat.label }}</p>
          </div>
        }
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Recent Orders -->
        <div class="glass rounded-2xl p-6">
          <div class="flex items-center justify-between mb-5">
            <h2 class="text-lg font-bold text-white">Recent Orders</h2>
            <a routerLink="/admin/orders" class="text-sm text-primary hover:text-primary-light transition-colors">View All</a>
          </div>
          <div class="space-y-3">
            @for (order of recentOrders(); track order.id) {
              <div class="flex items-center justify-between p-3 rounded-xl bg-surface">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <i class="fa-solid fa-receipt text-primary text-sm"></i>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-white">#{{ order.id }}</p>
                    <p class="text-xs text-muted">{{ order.customerName }}</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm font-semibold text-white">\${{ order.total.toFixed(2) }}</p>
                  <span class="text-xs font-medium px-2 py-0.5 rounded-full"
                    [class]="order.status === 'delivered' ? 'bg-primary/10 text-primary' : order.status === 'preparing' ? 'bg-warning/10 text-warning' : order.status === 'pending' ? 'bg-info/10 text-info' : 'bg-danger/10 text-danger'">
                    {{ order.status }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="glass rounded-2xl p-6">
          <h2 class="text-lg font-bold text-white mb-5">Quick Actions</h2>
          <div class="grid grid-cols-2 gap-3">
            @for (action of quickActions; track action.label) {
              <a [routerLink]="action.path"
                class="p-4 rounded-xl bg-surface border border-border hover:border-primary/30 transition-all duration-200 group text-center">
                <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-black transition-colors">
                  <i [class]="action.icon + ' text-primary group-hover:text-black transition-colors'"></i>
                </div>
                <p class="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{{ action.label }}</p>
              </a>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {
  private mealService = inject(MealService);
  private eventService = inject(EventService);
  private coachService = inject(CoachService);

  recentOrders = this.mealService.allOrders;

  stats = [
    { icon: 'fa-solid fa-receipt', label: 'Total Orders', value: '156', change: '+12%', color: '#39E076', bg: 'rgba(57,224,118,0.1)' },
    { icon: 'fa-solid fa-utensils', label: 'Active Meals', value: '24', change: '+3', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    { icon: 'fa-solid fa-calendar-days', label: 'Events', value: '8', change: '+2', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    { icon: 'fa-solid fa-user-tie', label: 'Coaches', value: '6', change: 'Active', color: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
  ];

  quickActions = [
    { icon: 'fa-solid fa-plus', label: 'Add Meal', path: '/admin/meals' },
    { icon: 'fa-solid fa-calendar-plus', label: 'Add Event', path: '/admin/events' },
    { icon: 'fa-solid fa-user-plus', label: 'Add Coach', path: '/admin/coaches' },
    { icon: 'fa-solid fa-chart-bar', label: 'View Reports', path: '/admin/orders' },
  ];
}

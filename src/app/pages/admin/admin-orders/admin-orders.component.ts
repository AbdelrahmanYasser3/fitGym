import { Component, inject } from '@angular/core';
import { MealService } from '../../../core/services/meal.service';

@Component({
  selector: 'app-admin-orders',
  template: `
    <div>
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-white mb-1">Orders Management</h1>
        <p class="text-muted text-sm">View and manage customer orders</p>
      </div>

      <div class="glass rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Order ID</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Customer</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Date</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Total</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              @for (order of orders(); track order.id) {
                <tr class="border-b border-border/50 hover:bg-surface/50 transition-colors">
                  <td class="px-6 py-4 text-sm font-medium text-white">#{{ order.id }}</td>
                  <td class="px-6 py-4 text-sm text-gray-300">{{ order.customerName }}</td>
                  <td class="px-6 py-4 text-sm text-gray-400">{{ order.date }}</td>
                  <td class="px-6 py-4 text-sm font-semibold text-primary">\${{ order.total.toFixed(2) }}</td>
                  <td class="px-6 py-4">
                    <span class="text-xs font-medium px-3 py-1 rounded-full"
                      [class]="order.status === 'delivered' ? 'bg-primary/10 text-primary' : order.status === 'preparing' ? 'bg-warning/10 text-warning' : order.status === 'pending' ? 'bg-info/10 text-info' : 'bg-danger/10 text-danger'">
                      {{ order.status }}
                    </span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class AdminOrdersComponent {
  private mealService = inject(MealService);
  orders = this.mealService.allOrders;
}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SubscriptionService } from '../../core/services/subscription.service';

@Component({
  selector: 'app-payment-success',
  template: `
    <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div class="glass rounded-2xl p-8">
        <div class="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
          <i class="fa-solid fa-circle-check text-4xl text-black"></i>
        </div>
        <h2 class="text-2xl font-bold text-white mb-2">Payment Successful</h2>
        <p class="text-muted mb-6">Thank you! Your order has been confirmed.</p>

        @if (sub.selectedPlan) {
          <div class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Membership Plan</p>
            <h3 class="text-lg font-semibold text-white">{{ sub.selectedPlan.name }}</h3>
            <p class="text-sm text-primary">\${{ sub.selectedPlan.price }} / month</p>
          </div>
        }

        @if (sub.selectedCoach) {
          <div class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Coach Subscription</p>
            <h3 class="text-lg font-semibold text-white">{{ sub.selectedCoach.name }}</h3>
            <p class="text-sm text-primary">\${{ sub.selectedCoach.monthlyPrice }} / month</p>
          </div>
        }

        @if (!sub.selectedPlan && !sub.selectedCoach) {
          <div class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Order Type</p>
            <h3 class="text-lg font-semibold text-white">Meal Order</h3>
            <p class="text-sm text-primary">Your meals are being prepared!</p>
          </div>
        }

        <div class="mt-6 flex gap-3 justify-center flex-wrap">
          <button (click)="goProfile()" class="px-6 py-2.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
            <i class="fa-solid fa-user mr-2"></i>View Profile
          </button>
          <button (click)="goHome()" class="px-6 py-2.5 rounded-xl border border-border text-sm text-gray-300 hover:border-primary/30 hover:text-primary transition-all">
            <i class="fa-solid fa-house mr-2"></i>Back to Home
          </button>
        </div>
      </div>
    </div>
  `
})
export class PaymentSuccessComponent {
  private router = inject(Router);
  private subscriptionService = inject(SubscriptionService);

  sub = this.subscriptionService.getSubscription();

  goProfile() {
    this.router.navigate(['/profile']);
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}

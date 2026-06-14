import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SubscriptionService } from '../../core/services/subscription.service';
import { PaymentService } from '../../core/services/payment.service';

@Component({
    selector: 'app-payment-success',
    imports: [CommonModule],
    template: `
    <div class="min-h-screen flex items-center justify-center px-4 py-24 bg-black">
      <div class="w-full max-w-2xl text-center">
        <div class="bg-[#111] rounded-2xl p-10 shadow-lg text-center">
          <div class="w-24 h-24 rounded-full bg-[#0fcf6b] flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-check text-4xl text-black"></i>
          </div>

          <h1 class="text-4xl font-bold text-white mb-2">Order Confirmed!</h1>
          <p class="text-muted mb-6">Thank you for your order. Your healthy meals will be prepared fresh and delivered soon.</p>

          <div *ngIf="sub.selectedPlan" class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Membership Plan</p>
            <h3 class="text-lg font-semibold text-white">{{ sub.selectedPlan?.name }}</h3>
            <p class="text-sm text-primary">\${{ sub.selectedPlan?.price }} / month</p>
          </div>

          <div *ngIf="sub.selectedCoach" class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Coach Subscription</p>
            <h3 class="text-lg font-semibold text-white">{{ sub.selectedCoach?.name }}</h3>
            <p class="text-sm text-primary">\${{ sub.selectedCoach?.monthlyPrice }} / month</p>
          </div>

          <div *ngIf="!sub.selectedPlan && !sub.selectedCoach" class="glass rounded-xl p-4 mb-4 text-left">
            <p class="text-xs text-muted mb-1">Order Type</p>
            <h3 class="text-lg font-semibold text-white">Meal Order</h3>
            <p class="text-sm text-primary">Your meals are being prepared!</p>
          </div>

          <div class="mt-6 flex gap-3 justify-center flex-wrap">
            <button (click)="orderMore()" class="px-6 py-2.5 rounded-xl border border-[#0fcf6b] text-[#0fcf6b] font-semibold hover:opacity-90 transition-all">
              <i class="fa-solid fa-box-open me-2"></i>Order More
            </button>
            <button (click)="goHome()" class="px-6 py-2.5 rounded-xl bg-[#0fcf6b] text-black font-semibold hover:opacity-90 transition-all">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PaymentSuccessComponent {
    private router = inject(Router);
    private subscriptionService = inject(SubscriptionService);
    private paymentService = inject(PaymentService);

    sub = this.subscriptionService.getSubscription();

    goProfile() {
        this.router.navigate(['/profile']);
    }

    goHome() {
        this.router.navigate(['/home']);
    }

    orderMore() {
        const context = this.paymentService.currentPaymentContext();
        if (context) {
            if (context.type === 'coach') {
                this.router.navigate(['/coaches']);
                return;
            }
            if (context.type === 'plan') {
                this.router.navigate(['/membership-plans']);
                return;
            }
            if (context.type === 'event') {
                this.router.navigate(['/events']);
                return;
            }
            if (context.type === 'order') {
                this.router.navigate(['/meals']);
                return;
            }
        }

        // Fallback based on subscription state if context is not available
        if (this.sub.selectedCoach) {
            this.router.navigate(['/coaches']);
        } else if (this.sub.selectedPlan) {
            this.router.navigate(['/membership-plans']);
        } else {
            this.router.navigate(['/meals']);
        }
    }
}

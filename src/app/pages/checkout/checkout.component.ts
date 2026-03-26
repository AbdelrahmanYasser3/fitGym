import { Component, inject } from '@angular/core';
import { SubscriptionService } from '../../core/services/subscription.service';
import { MealService } from '../../core/services/meal.service';
import { PaymentService } from '../../core/services/payment.service';
import { UniversalPaymentComponent } from '../../shared/components/universal-payment/universal-payment.component';

@Component({
  selector: 'app-checkout',
  imports: [UniversalPaymentComponent],
  template: `
    <div class="py-12">
      <app-universal-payment></app-universal-payment>
    </div>
  `
})
export class CheckoutComponent {
  private subscriptionService = inject(SubscriptionService);
  private mealService = inject(MealService);
  private paymentService = inject(PaymentService);

  constructor() {
    // Fallback: If context wasn't explicitly set by the originating page (e.g., page refresh),
    // we attempt to reconstruct it from global states.
    if (!this.paymentService.currentPaymentContext()) {
      const s = this.subscriptionService.getSubscription();
      
      if (s.selectedPlan) {
        this.paymentService.setContext({
          type: 'plan',
          itemName: s.selectedPlan.name,
          price: s.selectedPlan.price,
          isMonthly: true,
          onSuccess: () => {
            this.subscriptionService.confirmSubscription({ plan: s.selectedPlan, coach: s.selectedCoach, startedAt: new Date().toISOString() });
          }
        });
      } else if (s.selectedCoach) {
        this.paymentService.setContext({
          type: 'coach',
          itemName: s.selectedCoach.name,
          price: s.selectedCoach.monthlyPrice,
          isMonthly: true,
          onSuccess: () => {
            this.subscriptionService.confirmSubscription({ plan: s.selectedPlan, coach: s.selectedCoach, startedAt: new Date().toISOString() });
          }
        });
      } else if (this.mealService.cartCount() > 0) {
        this.paymentService.setContext({
          type: 'order',
          itemName: `ActFit Meals (${this.mealService.cartCount()} items)`,
          price: this.mealService.total(),
          isMonthly: false,
          onSuccess: () => {
            this.mealService.checkout();
          }
        });
      }
    }
  }
}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SubscriptionService, Plan } from '../../core/services/subscription.service';
import { PaymentService } from '../../core/services/payment.service';

interface PlanCard extends Plan {
  features: string[];
  popular?: boolean;
}

@Component({
  selector: 'app-membership-plans',
  template: `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="text-center mb-10">
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-3">Membership Plans</h1>
        <p class="text-muted max-w-md mx-auto">Choose a plan that fits your goals. Cancel anytime. All plans include gym access.</p>
      </div>

      <div class="grid sm:grid-cols-3 gap-6">
        @for (plan of plans; track plan.id) {
          <div class="relative bg-card rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-lg"
               [class]="plan.popular ? 'border-primary/40 hover:shadow-primary/10' : 'border-transparent hover:border-primary/20 hover:shadow-primary/5'">
            @if (plan.popular) {
              <div class="gradient-primary text-center py-1.5 text-xs font-bold text-black tracking-wider">
                MOST POPULAR
              </div>
            }
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-1">{{ plan.name }}</h3>
              <p class="text-sm text-muted mb-5">{{ plan.description }}</p>

              <div class="mb-6">
                <span class="text-4xl font-bold text-white">\${{ plan.price }}</span>
                <span class="text-sm text-muted"> / month</span>
              </div>

              <ul class="space-y-3 mb-6">
                @for (feature of plan.features; track feature) {
                  <li class="flex items-center gap-2.5 text-sm text-gray-300">
                    <i class="fa-solid fa-check text-primary text-xs"></i>
                    {{ feature }}
                  </li>
                }
              </ul>

              <button (click)="selectPlan(plan)"
                class="w-full py-3 rounded-xl font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                [class]="plan.popular ? 'gradient-primary text-black hover:opacity-90' : 'bg-primary/10 text-primary hover:bg-primary/20'">
                <i class="fa-solid fa-bolt"></i> Get Started
              </button>
            </div>
          </div>
        }
      </div>

      <!-- Discount info -->
      <div class="mt-10 glass rounded-2xl p-6 text-center">
        <h3 class="text-lg font-semibold text-white mb-2">Have a discount code?</h3>
        <p class="text-sm text-muted mb-3">You can apply discount codes at checkout. Try <span class="text-primary font-mono">ACTFIT10</span> for 10% off!</p>
      </div>
    </div>
  `
})
export class MembershipPlansComponent {
  private subscriptionService = inject(SubscriptionService);
  private router = inject(Router);
  private paymentService = inject(PaymentService);

  plans: PlanCard[] = [
    {
      id: 'basic', name: 'Basic', price: 19,
      description: 'Perfect for getting started',
      features: [
        'Gym facility access',
        'Group fitness classes',
        'Locker room access',
        'Basic workout plans',
      ]
    },
    {
      id: 'gold', name: 'Gold', price: 39,
      description: 'Best value for active members',
      popular: true,
      features: [
        'All Basic features',
        'Discounted personal training',
        'Nutrition consultation',
        'Priority class booking',
        'Sauna & pool access',
      ]
    },
    {
      id: 'platinum', name: 'Platinum', price: 69,
      description: 'The ultimate fitness experience',
      features: [
        'All Gold features',
        'Monthly 1:1 coaching session',
        'Custom meal plans',
        'Recovery zone access',
        'Guest passes (2/month)',
        'Free merchandise',
      ]
    },
  ];

  selectPlan(plan: PlanCard): void {
    this.subscriptionService.setPlan(plan);
    this.paymentService.setContext({
      type: 'plan',
      itemName: plan.name,
      price: plan.price,
      isMonthly: true,
      onSuccess: () => {
        const s = this.subscriptionService.getSubscription();
        this.subscriptionService.confirmSubscription({ 
          plan: plan, 
          coach: s.selectedCoach, 
          startedAt: new Date().toISOString() 
        });
      }
    });
    this.router.navigate(['/checkout']);
  }
}

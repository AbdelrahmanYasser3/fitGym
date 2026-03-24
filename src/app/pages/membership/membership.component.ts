import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MembershipService } from '../../core/services/membership.service';
import { MembershipPlan } from '../../core/models/membership.model';

@Component({
  selector: 'app-membership',
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <!-- Header -->
      <div class="text-center mb-14">
        <h1 class="text-4xl sm:text-5xl font-bold text-white mb-3">Membership Packages</h1>
        <p class="text-muted text-lg max-w-xl mx-auto">Choose the perfect plan to fuel your fitness journey</p>
      </div>

      <!-- Plans Grid -->
      <div class="grid md:grid-cols-3 gap-6 lg:gap-8 items-start max-w-5xl mx-auto">
        @for (plan of plans(); track plan.id) {
          <div class="relative group transition-all duration-500"
            [class]="plan.featured ? 'md:-mt-4 md:mb-4 z-10' : ''">

            @if (plan.featured) {
              <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-black text-xs font-bold tracking-wider uppercase z-20">
                Most Popular
              </div>
            }

            <div class="glass rounded-2xl p-7 sm:p-8 transition-all duration-500 hover:shadow-2xl relative overflow-hidden"
              [class]="plan.featured
                ? 'border-primary/40 shadow-lg shadow-primary/10 hover:shadow-primary/20 scale-[1.02]'
                : 'hover:border-primary/20 hover:scale-[1.02]'">

              <!-- Glow effect for featured -->
              @if (plan.featured) {
                <div class="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                <div class="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
              }

              <div class="relative z-10">
                <!-- Icon -->
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl"
                  [class]="plan.featured ? 'gradient-primary text-black' : 'bg-surface border border-border text-primary'">
                  <i [class]="plan.icon"></i>
                </div>

                <!-- Plan Name -->
                <h3 class="text-xl font-bold text-white mb-1">{{ plan.name }}</h3>

                <!-- Price -->
                <div class="flex items-baseline gap-1 mb-6">
                  <span class="text-4xl font-extrabold text-white">\${{ plan.price }}</span>
                  <span class="text-sm text-muted">/{{ plan.period }}</span>
                </div>

                <!-- Features -->
                <ul class="space-y-3 mb-8">
                  @for (feature of plan.features; track feature) {
                    <li class="flex items-start gap-3 text-sm">
                      <i class="fa-solid fa-circle-check text-primary mt-0.5 text-xs"></i>
                      <span class="text-gray-300">{{ feature }}</span>
                    </li>
                  }
                </ul>

                <!-- CTA -->
                <button (click)="selectPlan(plan)"
                  class="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98]"
                  [class]="plan.featured
                    ? 'gradient-primary text-black hover:opacity-90 shadow-lg shadow-primary/20'
                    : 'bg-surface border border-border text-white hover:border-primary/40 hover:text-primary'">
                  {{ plan.ctaText }}
                  <i class="fa-solid fa-arrow-right ml-2 text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Bottom note -->
      <div class="text-center mt-12">
        <p class="text-xs text-muted">
          <i class="fa-solid fa-shield-halved text-primary mr-1"></i>
          All plans include a 7-day free trial. Cancel anytime.
        </p>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class MembershipComponent {
  private membershipService = inject(MembershipService);
  private router = inject(Router);

  plans = this.membershipService.allPlans;

  selectPlan(plan: MembershipPlan): void {
    this.router.navigate(['/membership/checkout', plan.id]);
  }
}

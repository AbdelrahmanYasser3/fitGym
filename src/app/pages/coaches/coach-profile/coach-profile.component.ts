import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CoachService } from '../../../core/services/coach.service';
import { SubscriptionService } from '../../../core/services/subscription.service';
import { Coach } from '../../../core/models/coach.model';
import { PaymentService } from '../../../core/services/payment.service';

@Component({
  selector: 'app-coach-profile',
  imports: [RouterLink],
  template: `
    @if (coach()) {
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <a routerLink="/coaches" class="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6">
          <i class="fa-solid fa-arrow-left"></i> Back to Coaches
        </a>

        <div class="glass rounded-2xl overflow-hidden">
          <div class="grid md:grid-cols-3">
            <!-- Photo -->
            <div class="relative h-72 md:h-auto">
              <img [src]="coach()!.image" [alt]="coach()!.name" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-r from-transparent to-card/50 hidden md:block"></div>
            </div>

            <!-- Info -->
            <div class="md:col-span-2 p-6 sm:p-8">
              <div class="flex items-center gap-3 mb-2">
                <span class="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center gap-1">
                  <i class="fa-solid fa-star text-[10px]"></i> {{ coach()!.rating }}
                </span>
                <span class="text-sm text-muted">{{ coach()!.clients }}+ clients trained</span>
              </div>
              <h1 class="text-3xl font-bold text-white mb-1">{{ coach()!.name }}</h1>
              <p class="text-lg text-primary font-medium mb-4">{{ coach()!.specialization }}</p>
              <p class="text-gray-300 leading-relaxed mb-6">{{ coach()!.bio }}</p>

              <div class="grid sm:grid-cols-2 gap-4 mb-6">
                <div class="p-4 rounded-xl bg-surface">
                  <p class="text-xs text-muted mb-1">Experience</p>
                  <p class="text-lg font-bold text-white">{{ coach()!.experience }}+ Years</p>
                </div>
                <div class="p-4 rounded-xl bg-surface">
                  <p class="text-xs text-muted mb-1">Availability</p>
                  <p class="text-sm font-medium text-white">{{ coach()!.availability }}</p>
                </div>
              </div>

              <div class="mb-6">
                <h3 class="text-sm font-semibold text-white mb-3">Certifications</h3>
                <div class="flex flex-wrap gap-2">
                  @for (cert of coach()!.certifications; track cert) {
                    <span class="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-gray-300">
                      <i class="fa-solid fa-certificate text-primary mr-1"></i>{{ cert }}
                    </span>
                  }
                </div>
              </div>

              <!-- Pricing -->
              <div class="p-4 rounded-xl bg-surface mb-6">
                <p class="text-xs text-muted mb-1">Monthly Subscription</p>
                <div class="flex items-baseline gap-1">
                  <span class="text-3xl font-bold text-white">\${{ coach()!.monthlyPrice }}</span>
                  <span class="text-sm text-muted">/ month</span>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <button (click)="subscribeNow()" class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2">
                  <i class="fa-solid fa-credit-card"></i> Subscribe Now
                </button>
                <button class="px-6 py-3 rounded-xl bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-all flex items-center gap-2">
                  <i class="fa-solid fa-message"></i> Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="flex items-center justify-center min-h-[60vh]">
        <div class="text-center">
          <i class="fa-solid fa-user-slash text-4xl text-muted mb-4"></i>
          <p class="text-lg text-white font-medium">Coach not found</p>
          <a routerLink="/coaches" class="mt-4 inline-flex items-center gap-2 text-primary text-sm">
            <i class="fa-solid fa-arrow-left"></i> Back to Coaches
          </a>
        </div>
      </div>
    }
  `
})
export class CoachProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private coachService = inject(CoachService);
  private router = inject(Router);
  private subscriptionService = inject(SubscriptionService);
  private paymentService = inject(PaymentService);

  coach = signal<Coach | undefined>(undefined);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.coach.set(this.coachService.getCoachById(id));
  }

  subscribeNow(): void {
    const c = this.coach();
    if (!c) return;
    this.subscriptionService.setCoach(c);
    this.paymentService.setContext({
      type: 'coach',
      itemName: c.name,
      price: c.monthlyPrice,
      isMonthly: true,
      onSuccess: () => {
        const s = this.subscriptionService.getSubscription();
        this.subscriptionService.confirmSubscription({ 
          plan: s.selectedPlan, 
          coach: c, 
          startedAt: new Date().toISOString() 
        });
      }
    });
    this.router.navigate(['/checkout']);
  }
}

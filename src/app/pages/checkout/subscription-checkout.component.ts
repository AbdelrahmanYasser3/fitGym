import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MembershipService } from '../../core/services/membership.service';
import { MembershipPlan } from '../../core/models/membership.model';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-membership-checkout',
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Back -->
      <button (click)="goBack()" class="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6 group">
        <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Plans
      </button>

      <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Subscribe to {{ selectedPlan()?.name }}</h1>
      <p class="text-muted mb-8">Complete your subscription to get started</p>

      @if (selectedPlan(); as plan) {
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- LEFT: Selected Plan Details -->
          <div class="flex-1 space-y-6">
            <!-- Plan Card -->
            <div class="glass rounded-2xl p-6 relative overflow-hidden">
              <div class="absolute -top-16 -right-16 w-32 h-32 bg-primary/8 rounded-full blur-3xl"></div>
              <div class="relative z-10">
                <div class="flex items-center gap-4 mb-4">
                  <div class="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-2xl text-black">
                    <i [class]="plan.icon"></i>
                  </div>
                  <div>
                    <h2 class="text-xl font-bold text-white">{{ plan.name }} Plan</h2>
                    <p class="text-sm text-muted">Everything you need to reach your goals</p>
                  </div>
                </div>
                <div class="flex items-baseline gap-1 mb-5">
                  <span class="text-3xl font-extrabold text-white">\${{ plan.price }}</span>
                  <span class="text-sm text-muted">/{{ plan.period }}</span>
                </div>
                <ul class="space-y-2.5">
                  @for (feature of plan.features; track feature) {
                    <li class="flex items-start gap-3 text-sm">
                      <i class="fa-solid fa-circle-check text-primary mt-0.5 text-xs"></i>
                      <span class="text-gray-300">{{ feature }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>

          <!-- RIGHT: Order Summary + Payment -->
          <div class="w-full lg:w-[420px] lg:flex-none">
            <div class="glass rounded-2xl p-6 lg:sticky lg:top-24 space-y-6">
              <h3 class="text-lg font-bold text-white">Order Summary</h3>

              <!-- Discount Code -->
              <div>
                <label class="block text-xs font-medium text-gray-400 mb-2">Discount Code</label>
                <div class="flex gap-2">
                  <input type="text" [value]="discountCode()" (input)="discountCode.set($any($event.target).value)"
                    placeholder="Enter code"
                    class="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  <button (click)="applyDiscount()"
                    class="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <!-- Payment Form -->
              <form [formGroup]="paymentForm" class="space-y-4">
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Cardholder Name</label>
                  <input formControlName="cardholderName" type="text" placeholder="John Doe"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  @if (paymentForm.get('cardholderName')?.touched && paymentForm.get('cardholderName')?.invalid) {
                    <p class="text-xs text-danger mt-1">Cardholder name is required</p>
                  }
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Card Number</label>
                  <input formControlName="cardNumber" type="text" placeholder="1234 5678 9012 3456" maxlength="19"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  @if (paymentForm.get('cardNumber')?.touched && paymentForm.get('cardNumber')?.invalid) {
                    <p class="text-xs text-danger mt-1">Valid card number is required</p>
                  }
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Expiry Date</label>
                    <input formControlName="expiryDate" type="text" placeholder="MM/YY" maxlength="5"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">CVV</label>
                    <input formControlName="cvv" type="text" placeholder="123" maxlength="4"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                </div>
              </form>

              <!-- Summary -->
              <div class="space-y-3 border-t border-border pt-4">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">{{ plan.name }} Plan</span>
                  <span class="text-white">\${{ plan.price.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">Duration</span>
                  <span class="text-white">1 Month</span>
                </div>
                @if (discountApplied()) {
                  <div class="flex justify-between text-sm">
                    <span class="text-primary">Discount (10%)</span>
                    <span class="text-primary">-\${{ (plan.price * 0.1).toFixed(2) }}</span>
                  </div>
                }
                <div class="flex justify-between text-lg font-bold pt-2 border-t border-border">
                  <span class="text-white">Total</span>
                  <span class="text-primary">\${{ getFinalPrice(plan).toFixed(2) }}</span>
                </div>
              </div>

              <!-- Security note -->
              <div class="flex items-center gap-2 text-xs text-muted p-3 rounded-xl bg-surface">
                <i class="fa-solid fa-shield-halved text-primary"></i>
                <span>Your payment is secure and encrypted</span>
              </div>

              <!-- CTA -->
              <button (click)="subscribe()" [disabled]="processing()"
                class="w-full py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm disabled:opacity-50">
                @if (processing()) {
                  <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Processing...
                } @else {
                  <i class="fa-solid fa-lock"></i>
                  Subscribe Now
                }
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class MembershipCheckoutComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private membershipService = inject(MembershipService);
  private toastService = inject(ToastService);

  selectedPlan = signal<MembershipPlan | null>(null);
  discountCode = signal('');
  discountApplied = signal(false);
  processing = signal(false);

  paymentForm: FormGroup = this.fb.group({
    cardholderName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.minLength(16)]],
    expiryDate: ['', Validators.required],
    cvv: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    const planId = this.route.snapshot.paramMap.get('planId');
    if (planId) {
      const plan = this.membershipService.getPlanById(planId);
      if (plan) {
        this.selectedPlan.set(plan);
      } else {
        this.router.navigate(['/membership']);
      }
    }
  }

  applyDiscount(): void {
    const code = this.discountCode().toUpperCase();
    if (code === 'ACTFIT10' || code === 'MEMBER20' || code === 'FIT15') {
      this.discountApplied.set(true);
      this.toastService.success('Discount code applied!');
    } else {
      this.toastService.error('Invalid discount code');
    }
  }

  getFinalPrice(plan: MembershipPlan): number {
    return this.discountApplied() ? plan.price * 0.9 : plan.price;
  }

  subscribe(): void {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      this.toastService.error('Please fill in all payment details');
      return;
    }

    this.processing.set(true);
    setTimeout(() => {
      const plan = this.selectedPlan();
      if (plan) {
        this.membershipService.subscribe(plan.id);
        this.router.navigate(['/membership/success']);
      }
      this.processing.set(false);
    }, 1800);
  }

  goBack(): void {
    this.router.navigate(['/membership']);
  }
}

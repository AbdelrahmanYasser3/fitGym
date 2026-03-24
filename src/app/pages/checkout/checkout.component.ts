import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SubscriptionService } from '../../core/services/subscription.service';
import { MealService } from '../../core/services/meal.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-2xl font-bold text-white mb-6">
        <i class="fa-solid fa-credit-card text-primary mr-2"></i>Checkout
      </h1>

      @if (!hasItems()) {
        <div class="glass rounded-2xl p-12 text-center">
          <div class="w-20 h-20 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-cart-shopping text-3xl text-muted"></i>
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">Nothing to checkout</h3>
          <p class="text-sm text-muted mb-6">Add items to your cart or select a plan first.</p>
          <a href="/home" class="px-6 py-2.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
            <i class="fa-solid fa-house mr-2"></i>Back to Home
          </a>
        </div>
      } @else {
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Payment Form -->
          <form [formGroup]="paymentForm" (ngSubmit)="submit()" class="glass p-6 rounded-2xl">
            <h3 class="text-lg font-semibold text-white mb-4">Payment Details</h3>

            <div class="mb-4">
              <label class="block text-sm text-muted mb-2">Cardholder Name</label>
              <input formControlName="cardholderName" placeholder="John Doe" class="w-full input" />
              @if (paymentForm.get('cardholderName')?.touched && paymentForm.get('cardholderName')?.invalid) {
                <p class="text-xs text-danger mt-1">Name is required</p>
              }
            </div>

            <div class="mb-4">
              <label class="block text-sm text-muted mb-2">Card Number</label>
              <input formControlName="cardNumber" maxlength="16" placeholder="1234 5678 9012 3456" class="w-full input" />
              @if (paymentForm.get('cardNumber')?.touched && paymentForm.get('cardNumber')?.invalid) {
                <p class="text-xs text-danger mt-1">Valid card number required (min 12 digits)</p>
              }
            </div>

            <div class="flex gap-3 mb-4">
              <div class="flex-1">
                <label class="block text-sm text-muted mb-2">Expiry (MM/YY)</label>
                <input formControlName="expiry" placeholder="12/28" class="w-full input" />
                @if (paymentForm.get('expiry')?.touched && paymentForm.get('expiry')?.invalid) {
                  <p class="text-xs text-danger mt-1">Required</p>
                }
              </div>
              <div style="width:120px">
                <label class="block text-sm text-muted mb-2">CVV</label>
                <input formControlName="cvv" maxlength="4" placeholder="123" class="w-full input" />
                @if (paymentForm.get('cvv')?.touched && paymentForm.get('cvv')?.invalid) {
                  <p class="text-xs text-danger mt-1">Required</p>
                }
              </div>
            </div>

            <div class="mb-5">
              <label class="block text-sm text-muted mb-2">Discount Code</label>
              <div class="flex gap-2">
                <input formControlName="discountCode" placeholder="Enter code" class="flex-1 input" />
                <button type="button" (click)="applyDiscount()"
                  class="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-tag"></i> Apply
                </button>
              </div>
              @if (discountMessage()) {
                <p class="text-xs mt-2" [class]="discountApplied() ? 'text-primary' : 'text-danger'">
                  {{ discountMessage() }}
                </p>
              }
            </div>

            <button [disabled]="processing() || paymentForm.invalid" type="submit"
              class="w-full py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              @if (processing()) {
                <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                Processing...
              } @else {
                <i class="fa-solid fa-lock mr-1"></i> Pay \${{ finalTotal().toFixed(2) }}
              }
            </button>
          </form>

          <!-- Order Summary -->
          <div class="glass p-6 rounded-2xl h-fit">
            <h3 class="text-lg font-semibold text-white mb-4">Order Summary</h3>

            @if (selectedPlan) {
              <div class="flex items-center gap-4 p-4 rounded-xl bg-surface mb-4">
                <div class="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <i class="fa-solid fa-crown text-black"></i>
                </div>
                <div>
                  <p class="text-xs text-muted">Membership Plan</p>
                  <h4 class="text-lg font-bold text-white">{{ selectedPlan.name }}</h4>
                  <p class="text-sm text-primary">\${{ selectedPlan.price }} / month</p>
                </div>
              </div>
            }

            @if (selectedCoach) {
              <div class="flex items-center gap-4 p-4 rounded-xl bg-surface mb-4">
                <div class="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <i class="fa-solid fa-user-tie text-black"></i>
                </div>
                <div>
                  <p class="text-xs text-muted">Coach Subscription</p>
                  <h4 class="text-lg font-bold text-white">{{ selectedCoach.name }}</h4>
                  <p class="text-sm text-primary">\${{ selectedCoach.monthlyPrice }} / month</p>
                </div>
              </div>
            }

            @if (isMealCheckout) {
              <div class="space-y-3 mb-4 max-h-[40vh] overflow-y-auto pr-1">
                @for (item of cartItems(); track item.meal.id) {
                  <div class="flex items-center gap-3 p-3 rounded-xl bg-surface">
                    <img [src]="item.meal.image" [alt]="item.meal.name" class="w-12 h-12 rounded-xl object-cover" />
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-white truncate">{{ item.meal.name }}</p>
                      <p class="text-xs text-muted">Qty: {{ item.quantity }}</p>
                    </div>
                    <p class="text-sm font-semibold text-primary">\${{ (item.meal.price * item.quantity).toFixed(2) }}</p>
                  </div>
                }
              </div>
            }

            <div class="space-y-3 border-t border-border pt-4">
              <div class="flex justify-between text-sm">
                <span class="text-gray-400">Subtotal</span>
                <span class="text-white">\${{ subtotal().toFixed(2) }}</span>
              </div>
              @if (discountPercent() > 0) {
                <div class="flex justify-between text-sm">
                  <span class="text-primary">Discount ({{ discountPercent() }}%)</span>
                  <span class="text-primary">-\${{ discountValue().toFixed(2) }}</span>
                </div>
              }
              <div class="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span class="text-white">Total</span>
                <span class="text-primary">\${{ finalTotal().toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private subscriptionService = inject(SubscriptionService);
  private mealService = inject(MealService);
  private toast = inject(ToastService);

  processing = signal(false);
  discountMessage = signal('');
  discountApplied = signal(false);
  discountPercent = signal(0);

  paymentForm = this.fb.group({
    cardholderName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.minLength(12)]],
    expiry: ['', Validators.required],
    cvv: ['', [Validators.required, Validators.minLength(3)]],
    discountCode: ['']
  });

  selectedPlan: any = null;
  selectedCoach: any = null;
  isMealCheckout = false;
  cartItems = this.mealService.cart;

  constructor() {
    const s = this.subscriptionService.getSubscription();
    this.selectedPlan = s.selectedPlan;
    this.selectedCoach = s.selectedCoach;

    // If no subscription items, check if we have meal cart items
    if (!this.selectedPlan && !this.selectedCoach) {
      this.isMealCheckout = this.mealService.cartCount() > 0;
    }
  }

  hasItems(): boolean {
    return !!this.selectedPlan || !!this.selectedCoach || (this.isMealCheckout && this.mealService.cartCount() > 0);
  }

  subtotal = () => {
    if (this.selectedPlan) return this.selectedPlan.price;
    if (this.selectedCoach) return this.selectedCoach.monthlyPrice;
    if (this.isMealCheckout) return this.mealService.subtotal();
    return 0;
  };

  discountValue = () => this.subtotal() * (this.discountPercent() / 100);
  finalTotal = () => this.subtotal() - this.discountValue();

  applyDiscount(): void {
    const code = this.paymentForm.get('discountCode')?.value?.trim();
    if (!code) return;

    const validCodes: Record<string, number> = {
      'ACTFIT10': 10,
      'MEMBER20': 20,
      'FIT15': 15,
    };

    const percent = validCodes[code.toUpperCase()];
    if (percent) {
      this.discountPercent.set(percent);
      this.discountApplied.set(true);
      this.discountMessage.set(`Code "${code.toUpperCase()}" applied — ${percent}% off!`);
    } else {
      this.discountPercent.set(0);
      this.discountApplied.set(false);
      this.discountMessage.set('Invalid discount code. Try ACTFIT10, FIT15, or MEMBER20.');
    }
  }

  submit(): void {
    if (this.paymentForm.invalid) {
      this.toast.error('Please fill in all payment details');
      this.paymentForm.markAllAsTouched();
      return;
    }

    this.processing.set(true);
    setTimeout(() => {
      if (this.isMealCheckout) {
        this.mealService.checkout();
      }

      if (this.selectedPlan || this.selectedCoach) {
        this.subscriptionService.confirmSubscription({
          plan: this.selectedPlan ?? null,
          coach: this.selectedCoach ?? null,
          startedAt: new Date().toISOString()
        });
      }

      this.processing.set(false);
      this.toast.success('Payment successful!');
      this.router.navigate(['/payment-success']);
    }, 1500);
  }
}

import { Component, inject, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService, PaymentMethod } from '../../../core/services/payment.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-universal-payment',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    @if (context()) {
      <div class="max-w-4xl mx-auto py-6">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <i class="fa-solid fa-credit-card text-primary"></i>
            {{ getTitle() }}
          </h2>
          <span class="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold capitalize">
            {{ context()!.type }} Setup
          </span>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Dynamic Form Section -->
          <div class="glass p-6 rounded-2xl">
            <h3 class="text-lg font-semibold text-white mb-4">Payment Method</h3>

            <div class="grid grid-cols-2 gap-3 mb-6">
              <!-- Available Payment Methods -->
              @for (method of availableMethods(); track method.id) {
                <button type="button" (click)="selectMethod(method.id)"
                  class="p-4 rounded-xl border transition-all flex flex-col items-center justify-center gap-2"
                  [class]="selectedMethod() === method.id ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-muted hover:border-primary/40 hover:text-white'">
                  <i [class]="method.icon + ' text-xl'"></i>
                  <span class="text-sm font-semibold">{{ method.label }}</span>
                </button>
              }
            </div>

            <!-- Card Form -->
            @if (selectedMethod() === 'card') {
              <form [formGroup]="cardForm" class="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div>
                  <label class="block text-sm text-muted mb-2">Cardholder Name</label>
                  <input formControlName="name" placeholder="John Doe" class="w-full input" />
                </div>
                <div>
                  <label class="block text-sm text-muted mb-2">Card Number</label>
                  <input formControlName="cardNumber" maxlength="16" placeholder="0000 0000 0000 0000" class="w-full input" />
                </div>
                <div class="flex gap-4">
                  <div class="flex-1">
                    <label class="block text-sm text-muted mb-2">Expiry (MM/YY)</label>
                    <input formControlName="expiry" placeholder="MM/YY" class="w-full input" />
                  </div>
                  <div class="flex-1">
                    <label class="block text-sm text-muted mb-2">CVV</label>
                    <input formControlName="cvv" maxlength="4" placeholder="123" class="w-full input" />
                  </div>
                </div>
              </form>
            }

            <!-- Wallet Form -->
            @if (selectedMethod() === 'wallet') {
              <form [formGroup]="walletForm" class="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div class="p-3 mb-2 rounded-lg bg-orange-500/10 border border-orange-500/20 flex gap-3 text-orange-400">
                  <i class="fa-solid fa-circle-info mt-0.5"></i>
                  <p class="text-sm">Mobile Wallets are currently only supported in Egypt region.</p>
                </div>
                <div>
                  <label class="block text-sm text-muted mb-2">Provider</label>
                  <select formControlName="provider" class="w-full input bg-surface">
                    <option value="vodafone">Vodafone Cash</option>
                    <option value="orange">Orange Cash</option>
                    <option value="etisalat">Etisalat Cash</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm text-muted mb-2">Mobile Number</label>
                  <input formControlName="phone" placeholder="01X XXXX XXXX" class="w-full input" />
                </div>
              </form>
            }

            <!-- PayPal -->
            @if (selectedMethod() === 'paypal') {
              <div class="py-8 text-center animate-in fade-in slide-in-from-bottom-2">
                <i class="fa-brands fa-paypal text-5xl text-[#00457C] mb-4"></i>
                <p class="text-sm text-muted mb-4">You will be redirected to PayPal to complete your secure payment.</p>
              </div>
            }

            <!-- Bank Transfer -->
            @if (selectedMethod() === 'bank') {
              <div class="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div class="p-4 rounded-xl bg-surface border border-border">
                  <h4 class="text-sm font-semibold text-white mb-2">Bank Details</h4>
                  <p class="text-xs text-muted font-mono mb-1">Bank: National Bank of Egypt</p>
                  <p class="text-xs text-muted font-mono mb-1">Account Name: ActFit SaaS</p>
                  <p class="text-xs text-muted font-mono">IBAN: EG12345678901234567890</p>
                </div>
                <div>
                  <label class="block text-sm text-muted mb-2">Upload Transfer Receipt</label>
                  <div class="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <i class="fa-solid fa-cloud-arrow-up text-2xl text-muted mb-2"></i>
                    <p class="text-sm text-muted">Click to upload receipt image</p>
                  </div>
                </div>
              </div>
            }

            <div class="mt-8 border-t border-border pt-6">
              <button [disabled]="!isFormValid() || processing()" (click)="processPayment()"
                class="w-full py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                @if (processing()) {
                  <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Processing...
                } @else if (selectedMethod() === 'paypal') {
                  <i class="fa-brands fa-paypal"></i> Pay with PayPal
                } @else {
                  <i class="fa-solid fa-lock"></i> Secure Pay \${{ context()!.price.toFixed(2) }}
                }
              </button>
            </div>
          </div>

          <!-- Order Summary Section -->
          <div class="glass p-6 rounded-2xl h-fit sticky top-24">
            <h3 class="text-lg font-semibold text-white mb-6">Order Summary</h3>

            <div class="flex items-start gap-4 p-4 rounded-xl bg-surface mb-6">
              <div class="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <i [class]="getSummaryIcon() + ' text-black text-xl'"></i>
              </div>
              <div class="flex-1">
                <p class="text-xs text-muted uppercase tracking-wider">{{ context()!.type }} details</p>
                <h4 class="text-lg font-bold text-white leading-tight mt-1 mb-1">{{ context()!.itemName }}</h4>
                <p class="text-sm text-primary font-semibold">
                  \${{ context()!.price.toFixed(2) }}
                  @if (context()!.isMonthly) {
                    <span class="text-muted text-xs font-normal"> / month</span>
                  }
                </p>
              </div>
            </div>

            <!-- Total -->
            <div class="pt-4 border-t border-border flex justify-between items-center">
              <span class="text-white font-medium">Total</span>
              <span class="text-2xl font-bold text-primary">\${{ context()!.price.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class UniversalPaymentComponent implements OnInit {
  paymentService = inject(PaymentService);
  toast = inject(ToastService);
  fb = inject(FormBuilder);
  router = inject(Router);

  context = this.paymentService.currentPaymentContext;
  selectedMethod = this.paymentService.selectedPaymentMethod;
  processing = signal(false);

  allMethods = [
    { id: 'card' as PaymentMethod, label: 'Card', icon: 'fa-regular fa-credit-card', types: ['plan', 'coach', 'order', 'event'] },
    { id: 'paypal' as PaymentMethod, label: 'PayPal', icon: 'fa-brands fa-paypal', types: ['plan', 'coach', 'order', 'event'] },
    { id: 'wallet' as PaymentMethod, label: 'Wallet', icon: 'fa-solid fa-mobile-screen', types: ['order', 'event'] },
    { id: 'bank' as PaymentMethod, label: 'Bank', icon: 'fa-solid fa-building-columns', types: ['order', 'event'] },
  ];

  cardForm = this.fb.group({
    name: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.minLength(16)]],
    expiry: ['', Validators.required],
    cvv: ['', [Validators.required, Validators.minLength(3)]]
  });

  walletForm = this.fb.group({
    provider: ['vodafone', Validators.required],
    phone: ['', [Validators.required, Validators.minLength(11)]]
  });

  constructor() {
    effect(() => {
      // Auto-select first available method when context changes
      if (this.context() && !this.selectedMethod()) {
        const methods = this.availableMethods();
        if (methods.length > 0) {
          this.selectMethod(methods[0].id);
        }
      }
    });
  }

  ngOnInit() {
    // If accessed directly without context, return to home
    if (!this.context()) {
      this.toast.error('No payment context found.');
      this.router.navigate(['/home']);
    }
  }

  getTitle(): string {
    const type = this.context()?.type;
    if (type === 'plan') return 'Subscribe to Plan';
    if (type === 'coach') return 'Subscribe to Coach';
    if (type === 'event') return 'Reserve Your Spot';
    return 'Complete Your Order';
  }

  getSummaryIcon(): string {
    const type = this.context()?.type;
    if (type === 'plan') return 'fa-solid fa-crown';
    if (type === 'coach') return 'fa-solid fa-dumbbell';
    if (type === 'event') return 'fa-solid fa-calendar-check';
    return 'fa-solid fa-bag-shopping';
  }

  availableMethods() {
    const type = this.context()?.type;
    if (!type) return [];
    // Smart behavior: only card & paypal for subscriptions (plans/coaches)
    // All methods for orders
    return this.allMethods.filter(m => m.types.includes(type));
  }

  selectMethod(method: PaymentMethod) {
    this.paymentService.setMethod(method);
    this.cardForm.reset();
    this.walletForm.reset();
  }

  isFormValid(): boolean {
    const method = this.selectedMethod();
    if (!method) return false;
    if (method === 'card') return this.cardForm.valid;
    if (method === 'wallet') return this.walletForm.valid;
    if (method === 'paypal' || method === 'bank') return true; // simplified validation for these types
    return false;
  }

  processPayment() {
    if (!this.isFormValid()) {
      if (this.selectedMethod() === 'card') this.cardForm.markAllAsTouched();
      if (this.selectedMethod() === 'wallet') this.walletForm.markAllAsTouched();
      return;
    }

    this.processing.set(true);

    // Simulate API call
    setTimeout(() => {
      this.processing.set(false);
      
      // Edge case: simulate random network fail roughly 1 in 10 times
      if (Math.random() < 0.1) {
        this.toast.error('Network error. Please try again.');
        return;
      }

      this.toast.success('Payment successfully processed!');
      this.paymentService.handleSuccess();
    }, 1500);
  }
}

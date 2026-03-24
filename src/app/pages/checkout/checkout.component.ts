import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { MealService } from '../../core/services/meal.service';

type PaymentMethod = 'paypal' | 'vodafone' | 'credit-card' | 'apple-pay' | null;

@Component({
  selector: 'app-checkout',
  template: `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      <!-- Back button -->
      <button (click)="goBack()" class="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6 group">
        <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Meals
      </button>

      @if (cart().length === 0 && !orderPlaced()) {
        <!-- Empty Cart State -->
        <div class="glass rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div class="w-20 h-20 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-5">
            <i class="fa-solid fa-cart-shopping text-3xl text-muted"></i>
          </div>
          <h2 class="text-xl font-bold text-white mb-2">Your cart is empty</h2>
          <p class="text-sm text-muted mb-6">Add some meals before checking out.</p>
          <button (click)="goBack()" class="px-6 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
            Browse Meals
          </button>
        </div>
      } @else if (!orderPlaced()) {
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Checkout</h1>
        <p class="text-muted mb-8">Review your order and select a payment method</p>

        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Left Column: Payment Methods -->
          <div class="flex-1 space-y-6">

            <!-- Step 1: Order Summary -->
            <div class="glass rounded-2xl p-6">
              <div class="flex items-center gap-3 mb-5">
                <div class="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-black">1</div>
                <h2 class="text-lg font-semibold text-white">Order Summary</h2>
              </div>
              <div class="space-y-3">
                @for (item of cart(); track item.meal.id) {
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
            </div>

            <!-- Step 2: Payment Method -->
            <div class="glass rounded-2xl p-6">
              <div class="flex items-center gap-3 mb-5">
                <div class="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-black">2</div>
                <h2 class="text-lg font-semibold text-white">Payment Method</h2>
              </div>
              <div class="grid sm:grid-cols-2 gap-3">
                <!-- PayPal -->
                <button (click)="selectPayment('paypal')" id="payment-paypal"
                  class="payment-option p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group"
                  [class]="selectedPayment() === 'paypal' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border bg-surface hover:border-primary/30 hover:bg-card'">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    [class]="selectedPayment() === 'paypal' ? 'bg-primary/20 text-primary' : 'bg-card text-blue-400'">
                    <i class="fa-brands fa-paypal"></i>
                  </div>
                  <div class="text-left">
                    <p class="text-sm font-semibold text-white">PayPal</p>
                    <p class="text-xs text-muted">Pay with your PayPal account</p>
                  </div>
                  @if (selectedPayment() === 'paypal') {
                    <i class="fa-solid fa-circle-check text-primary ml-auto"></i>
                  }
                </button>

                <!-- Vodafone Cash -->
                <button (click)="selectPayment('vodafone')" id="payment-vodafone"
                  class="payment-option p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group"
                  [class]="selectedPayment() === 'vodafone' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border bg-surface hover:border-primary/30 hover:bg-card'">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    [class]="selectedPayment() === 'vodafone' ? 'bg-primary/20 text-primary' : 'bg-card text-red-400'">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                  </div>
                  <div class="text-left">
                    <p class="text-sm font-semibold text-white">Vodafone Cash</p>
                    <p class="text-xs text-muted">Pay via Vodafone wallet</p>
                  </div>
                  @if (selectedPayment() === 'vodafone') {
                    <i class="fa-solid fa-circle-check text-primary ml-auto"></i>
                  }
                </button>

                <!-- Credit Card -->
                <button (click)="selectPayment('credit-card')" id="payment-credit-card"
                  class="payment-option p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group"
                  [class]="selectedPayment() === 'credit-card' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border bg-surface hover:border-primary/30 hover:bg-card'">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    [class]="selectedPayment() === 'credit-card' ? 'bg-primary/20 text-primary' : 'bg-card text-purple-400'">
                    <i class="fa-solid fa-credit-card"></i>
                  </div>
                  <div class="text-left">
                    <p class="text-sm font-semibold text-white">Credit / Debit Card</p>
                    <p class="text-xs text-muted">Visa, Mastercard, Amex</p>
                  </div>
                  @if (selectedPayment() === 'credit-card') {
                    <i class="fa-solid fa-circle-check text-primary ml-auto"></i>
                  }
                </button>

                <!-- Apple Pay -->
                <button (click)="selectPayment('apple-pay')" id="payment-apple-pay"
                  class="payment-option p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group"
                  [class]="selectedPayment() === 'apple-pay' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border bg-surface hover:border-primary/30 hover:bg-card'">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    [class]="selectedPayment() === 'apple-pay' ? 'bg-primary/20 text-primary' : 'bg-card text-gray-300'">
                    <i class="fa-brands fa-apple-pay"></i>
                  </div>
                  <div class="text-left">
                    <p class="text-sm font-semibold text-white">Apple Pay</p>
                    <p class="text-xs text-muted">Quick tap-to-pay</p>
                  </div>
                  @if (selectedPayment() === 'apple-pay') {
                    <i class="fa-solid fa-circle-check text-primary ml-auto"></i>
                  }
                </button>
              </div>

              @if (selectedPayment() === 'vodafone') {
                <div class="mt-5 p-4 rounded-xl bg-surface border border-border animate-fade-in">
                  <label class="block text-xs font-medium text-gray-400 mb-2">Vodafone Cash Phone Number</label>
                  <input type="tel" [value]="vodafoneNumber()" (input)="vodafoneNumber.set($any($event.target).value)"
                    placeholder="01xx xxx xxxx"
                    class="w-full px-4 py-3 rounded-xl bg-card border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                </div>
              }

              @if (selectedPayment() === 'credit-card') {
                <div class="mt-5 space-y-3 p-4 rounded-xl bg-surface border border-border animate-fade-in">
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" maxlength="19"
                      class="w-full px-4 py-3 rounded-xl bg-card border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <label class="block text-xs font-medium text-gray-400 mb-2">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" maxlength="5"
                        class="w-full px-4 py-3 rounded-xl bg-card border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                    </div>
                    <div>
                      <label class="block text-xs font-medium text-gray-400 mb-2">CVV</label>
                      <input type="text" placeholder="123" maxlength="4"
                        class="w-full px-4 py-3 rounded-xl bg-card border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Right Column: Price Summary & Confirm -->
          <div class="w-full lg:w-80 lg:flex-none">
            <div class="glass rounded-2xl p-6 lg:sticky lg:top-24">
              <h3 class="text-lg font-bold text-white mb-5">Price Details</h3>

              <div class="space-y-3 mb-5">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">Subtotal ({{ cartCount() }} items)</span>
                  <span class="text-white">\${{ subtotal().toFixed(2) }}</span>
                </div>
                @if (discountAmount() > 0) {
                  <div class="flex justify-between text-sm">
                    <span class="text-primary">Discount ({{ appliedDiscount() }}%)</span>
                    <span class="text-primary">-\${{ discountAmount().toFixed(2) }}</span>
                  </div>
                }
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">Delivery</span>
                  <span class="text-primary font-medium">Free</span>
                </div>
                <div class="border-t border-border pt-3 flex justify-between text-xl font-bold">
                  <span class="text-white">Total</span>
                  <span class="text-primary">\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              @if (selectedPayment()) {
                <div class="flex items-center gap-2 text-xs text-muted mb-4 p-3 rounded-xl bg-surface">
                  <i class="fa-solid fa-shield-halved text-primary"></i>
                  <span>Your payment is secure and encrypted</span>
                </div>
              }

              <button (click)="confirmPayment()" id="confirm-payment-btn"
                [disabled]="!selectedPayment() || processing()"
                class="w-full py-3.5 rounded-xl font-semibold transition-all transform flex items-center justify-center gap-2 text-sm"
                [class]="selectedPayment() && !processing()
                  ? 'gradient-primary text-black hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-card text-muted border border-border cursor-not-allowed'">
                @if (processing()) {
                  <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Processing...
                } @else {
                  <i class="fa-solid fa-lock"></i>
                  {{ selectedPayment() ? 'Confirm & Pay $' + total().toFixed(2) : 'Select a Payment Method' }}
                }
              </button>
            </div>
          </div>
        </div>
      } @else {
        <!-- Success State -->
        <div class="max-w-lg mx-auto text-center py-16 animate-fade-in">
          <div class="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-bounce-in">
            <i class="fa-solid fa-check text-4xl text-black"></i>
          </div>
          <h2 class="text-3xl font-bold text-white mb-3">Payment Successful!</h2>
          <p class="text-muted mb-2">Your order has been placed successfully.</p>
          <p class="text-sm text-gray-500 mb-8">
            Order #{{ placedOrder()?.id }} · Paid via
            <span class="text-primary font-medium">{{ getPaymentLabel(confirmedMethod()) }}</span>
          </p>
          <div class="glass rounded-2xl p-6 mb-8 text-left">
            <div class="flex justify-between text-sm mb-2">
              <span class="text-gray-400">Total Paid</span>
              <span class="text-primary font-bold text-lg">\${{ placedOrder()?.total?.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Status</span>
              <span class="text-yellow-400 font-medium">Preparing</span>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button (click)="goBack()"
              class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
              <i class="fa-solid fa-utensils mr-2"></i> Order More
            </button>
            <button (click)="goHome()"
              class="px-8 py-3 rounded-xl bg-card border border-border text-white font-semibold hover:border-primary/30 transition-all">
              <i class="fa-solid fa-house mr-2"></i> Go Home
            </button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes bounce-in {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.1); }
      70% { transform: scale(0.9); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-fade-in { animation: fade-in 0.4s ease-out; }
    .animate-bounce-in { animation: bounce-in 0.6s ease-out; }
  `]
})
export class CheckoutComponent {
  private mealService = inject(MealService);
  private router = inject(Router);

  cart = this.mealService.cart;
  cartCount = this.mealService.cartCount;
  subtotal = this.mealService.subtotal;
  discountAmount = this.mealService.discount;
  total = this.mealService.total;
  appliedDiscount = this.mealService.appliedDiscount;

  selectedPayment = signal<PaymentMethod>(null);
  vodafoneNumber = signal('');
  processing = signal(false);
  orderPlaced = signal(false);
  placedOrder = signal<any>(null);
  confirmedMethod = signal<PaymentMethod>(null);

  selectPayment(method: PaymentMethod): void {
    this.selectedPayment.set(method);
  }

  getPaymentLabel(method: PaymentMethod): string {
    const labels: Record<string, string> = {
      'paypal': 'PayPal',
      'vodafone': 'Vodafone Cash',
      'credit-card': 'Credit / Debit Card',
      'apple-pay': 'Apple Pay',
    };
    return method ? labels[method] || '' : '';
  }

  confirmPayment(): void {
    if (!this.selectedPayment() || this.processing()) return;

    this.processing.set(true);
    this.confirmedMethod.set(this.selectedPayment());

    // Simulate payment processing
    setTimeout(() => {
      const order = this.mealService.checkout();
      this.placedOrder.set(order);
      this.orderPlaced.set(true);
      this.processing.set(false);
    }, 1800);
  }

  goBack(): void {
    this.router.navigate(['/meals']);
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}

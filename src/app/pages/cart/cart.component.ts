import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MealService } from '../../core/services/meal.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-cart',
  imports: [FormsModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Back -->
      <button (click)="goBack()" class="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6 group">
        <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Meals
      </button>

      @if (cart().length === 0) {
        <!-- Empty Cart -->
        <div class="glass rounded-2xl p-12 sm:p-16 text-center max-w-lg mx-auto animate-fade-in">
          <div class="w-24 h-24 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-cart-shopping text-4xl text-muted"></i>
          </div>
          <h2 class="text-2xl font-bold text-white mb-2">Your Cart is Empty</h2>
          <p class="text-muted mb-8">Add some delicious meals to get started</p>
          <button (click)="goBack()"
            class="px-8 py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] inline-flex items-center gap-2">
            <i class="fa-solid fa-utensils"></i>
            Browse Meals
          </button>
        </div>
      } @else {
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Your Cart</h1>
        <p class="text-muted mb-8">{{ cartCount() }} items in your cart</p>

        <div class="flex flex-col lg:flex-row gap-8">
          <!-- LEFT: Cart Items -->
          <div class="flex-1 space-y-4">
            @for (item of cart(); track item.meal.id) {
              <div class="glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 group hover:border-primary/20 transition-all">
                <img [src]="item.meal.image" [alt]="item.meal.name"
                  class="w-full sm:w-24 h-40 sm:h-24 rounded-xl object-cover" />
                <div class="flex-1 min-w-0">
                  <h3 class="text-base font-semibold text-white mb-1">{{ item.meal.name }}</h3>
                  <p class="text-xs text-muted mb-2 line-clamp-1">{{ item.meal.description }}</p>
                  <p class="text-sm font-bold text-primary">\${{ item.meal.price.toFixed(2) }}</p>
                </div>
                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-2">
                    <button (click)="updateQty(item.meal.id, item.quantity - 1)"
                      class="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                      <i class="fa-solid fa-minus text-xs"></i>
                    </button>
                    <span class="text-sm font-bold text-white w-8 text-center">{{ item.quantity }}</span>
                    <button (click)="updateQty(item.meal.id, item.quantity + 1)"
                      class="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                      <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                  </div>
                  <span class="text-sm font-bold text-white w-20 text-right">\${{ (item.meal.price * item.quantity).toFixed(2) }}</span>
                  <button (click)="removeItem(item.meal.id)"
                    class="p-2 rounded-lg text-gray-500 hover:text-danger hover:bg-danger/10 transition-all">
                    <i class="fa-solid fa-trash-can text-sm"></i>
                  </button>
                </div>
              </div>
            }

            <!-- Clear Cart -->
            <button (click)="clearCart()"
              class="flex items-center gap-2 text-sm text-gray-500 hover:text-danger transition-colors mt-2">
              <i class="fa-solid fa-trash"></i>
              Clear Cart
            </button>
          </div>

          <!-- RIGHT: Order Summary -->
          <div class="w-full lg:w-[400px] lg:flex-none">
            <div class="glass rounded-2xl p-6 lg:sticky lg:top-24 space-y-5">
              <h3 class="text-lg font-bold text-white">Order Summary</h3>

              <!-- Discount -->
              <div>
                <label class="block text-xs font-medium text-gray-400 mb-2">Discount Code</label>
                <div class="flex gap-2">
                  <input type="text" [(ngModel)]="discountCode" placeholder="Enter code"
                    class="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  <button (click)="applyDiscount()"
                    class="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <!-- Payment Form -->
              <div class="space-y-3">
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Cardholder Name</label>
                  <input type="text" placeholder="John Doe"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" maxlength="19"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Expiry</label>
                    <input type="text" placeholder="MM/YY" maxlength="5"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">CVV</label>
                    <input type="text" placeholder="123" maxlength="4"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                </div>
              </div>

              <!-- Price Summary -->
              <div class="space-y-3 border-t border-border pt-4">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">Subtotal</span>
                  <span class="text-white">\${{ subtotal().toFixed(2) }}</span>
                </div>
                @if (discountAmount() > 0) {
                  <div class="flex justify-between text-sm">
                    <span class="text-primary">Discount ({{ appliedDiscount() }}%)</span>
                    <span class="text-primary">-\${{ discountAmount().toFixed(2) }}</span>
                  </div>
                }
                <div class="flex justify-between text-xl font-bold pt-2 border-t border-border">
                  <span class="text-white">Total</span>
                  <span class="text-primary">\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              <button (click)="placeOrder()" [disabled]="processing()"
                class="w-full py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm disabled:opacity-50">
                @if (processing()) {
                  <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Processing...
                } @else {
                  <i class="fa-solid fa-bag-shopping"></i>
                  Place Order
                }
              </button>
            </div>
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
    .animate-fade-in { animation: fade-in 0.4s ease-out; }
  `]
})
export class CartComponent {
  private mealService = inject(MealService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  cart = this.mealService.cart;
  cartCount = this.mealService.cartCount;
  subtotal = this.mealService.subtotal;
  discountAmount = this.mealService.discount;
  total = this.mealService.total;
  appliedDiscount = this.mealService.appliedDiscount;

  discountCode = '';
  processing = signal(false);

  updateQty(id: number, qty: number): void {
    this.mealService.updateQuantity(id, qty);
  }

  removeItem(id: number): void {
    this.mealService.removeFromCart(id);
    this.toastService.info('Item removed from cart');
  }

  clearCart(): void {
    this.mealService.clearCart();
    this.toastService.info('Cart cleared');
  }

  applyDiscount(): void {
    if (!this.discountCode) return;
    const success = this.mealService.applyDiscount(this.discountCode);
    if (success) {
      this.toastService.success(`Discount "${this.discountCode.toUpperCase()}" applied!`);
    } else {
      this.toastService.error('Invalid discount code');
    }
  }

  placeOrder(): void {
    this.processing.set(true);
    setTimeout(() => {
      this.mealService.checkout();
      this.processing.set(false);
      this.router.navigate(['/order-result', 'success']);
    }, 1800);
  }

  goBack(): void {
    this.router.navigate(['/meals']);
  }
}

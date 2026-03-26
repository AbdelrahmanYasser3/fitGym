import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MealService } from '../../core/services/meal.service';
import { Meal } from '../../core/models/meal.model';
import { PaymentService } from '../../core/services/payment.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, FormsModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-white mb-1 flex items-center gap-3">
          <i class="fa-solid fa-cart-shopping text-primary"></i> Your Cart
        </h1>
        <p class="text-muted">{{ cartCount() }} items in your cart</p>
      </div>

      @if (cart().length === 0) {
        <!-- Empty Cart -->
        <div class="glass rounded-2xl p-12 text-center">
          <div class="w-24 h-24 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-basket-shopping text-4xl text-muted"></i>
          </div>
          <h3 class="text-xl font-semibold text-white mb-2">Your cart is empty</h3>
          <p class="text-sm text-muted mb-6 max-w-sm mx-auto">Explore our delicious, macro-balanced meals and add your favorites to the cart.</p>
          <a routerLink="/meals"
            class="inline-flex items-center gap-2 px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            <i class="fa-solid fa-utensils"></i> Browse Meals
          </a>
        </div>
      } @else {
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Cart Items -->
          <div class="lg:col-span-2 space-y-3">
            @for (item of cart(); track item.meal.id) {
              <div class="glass rounded-2xl p-4 flex items-center gap-4 group">
                <img [src]="item.meal.image" [alt]="item.meal.name" class="w-20 h-20 rounded-xl object-cover" />
                <div class="flex-1 min-w-0">
                  <h3 class="text-base font-semibold text-white truncate">{{ item.meal.name }}</h3>
                  <p class="text-xs text-muted mb-2">{{ item.meal.category }}</p>
                  <div class="flex items-center gap-3 text-xs text-muted">
                    <span><i class="fa-solid fa-fire text-orange-400 mr-1"></i>{{ item.meal.calories }} cal</span>
                    <span><i class="fa-solid fa-drumstick-bite text-red-400 mr-1"></i>{{ item.meal.protein }}g</span>
                  </div>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <p class="text-sm font-bold text-primary">\${{ (item.meal.price * item.quantity).toFixed(2) }}</p>
                  <div class="flex items-center gap-1.5">
                    <button (click)="updateQuantity(item.meal.id, item.quantity - 1)"
                      class="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-colors">
                      <i class="fa-solid fa-minus text-xs"></i>
                    </button>
                    <span class="text-sm font-medium text-white w-8 text-center">{{ item.quantity }}</span>
                    <button (click)="updateQuantity(item.meal.id, item.quantity + 1)"
                      class="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-colors">
                      <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                  </div>
                </div>
                <button (click)="removeFromCart(item.meal.id)"
                  class="p-2 text-gray-500 hover:text-danger transition-colors">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            }

            <button (click)="clearCart()"
              class="w-full py-2.5 rounded-xl border border-border text-sm text-gray-400 hover:text-danger hover:border-danger/30 transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-trash"></i> Clear Cart
            </button>
          </div>

          <!-- Summary -->
          <div class="lg:col-span-1">
            <div class="glass rounded-2xl p-6 sticky top-24">
              <h3 class="text-lg font-bold text-white mb-5">Order Summary</h3>

              <!-- Discount Code -->
              <div class="mb-5">
                <label class="block text-xs font-medium text-gray-400 mb-2">Discount Code</label>
                <div class="flex gap-2">
                  <input type="text" [(ngModel)]="discountCode" placeholder="Enter code"
                    class="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  <button (click)="applyDiscount()"
                    class="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                    Apply
                  </button>
                </div>
                @if (discountMessage()) {
                  <p class="text-xs mt-2" [class]="discountSuccess() ? 'text-primary' : 'text-danger'">
                    {{ discountMessage() }}
                  </p>
                }

                <!-- Available codes hint -->
                <div class="mt-3 p-3 rounded-lg bg-surface">
                  <p class="text-xs text-muted mb-2">Available codes:</p>
                  <div class="space-y-1">
                    @for (code of availableCodes; track code.code) {
                      <div class="flex items-center justify-between">
                        <button (click)="copyCode(code.code)" class="text-xs text-primary font-mono hover:underline flex items-center gap-1">
                          <i class="fa-solid fa-copy text-[10px]"></i> {{ code.code }}
                        </button>
                        <span class="text-xs text-muted">{{ code.label }}</span>
                      </div>
                    }
                  </div>
                </div>
              </div>

              <div class="space-y-3 border-t border-border pt-4 mb-5">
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
                <div class="flex justify-between text-lg font-bold pt-2 border-t border-border">
                  <span class="text-white">Total</span>
                  <span class="text-primary">\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              <button (click)="checkout()"
                class="w-full py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                <i class="fa-solid fa-bag-shopping"></i> Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CartComponent {
  private mealService = inject(MealService);
  private router = inject(Router);
  private paymentService = inject(PaymentService);

  cart = this.mealService.cart;
  cartCount = this.mealService.cartCount;
  subtotal = this.mealService.subtotal;
  discountAmount = this.mealService.discount;
  total = this.mealService.total;
  appliedDiscount = this.mealService.appliedDiscount;

  discountCode = '';
  discountMessage = signal('');
  discountSuccess = signal(false);

  availableCodes = [
    { code: 'ACTFIT10', label: '10% off' },
    { code: 'FIT15', label: '15% off' },
    { code: 'MEMBER20', label: '20% off' },
  ];

  removeFromCart(id: number): void {
    this.mealService.removeFromCart(id);
  }

  updateQuantity(id: number, qty: number): void {
    this.mealService.updateQuantity(id, qty);
  }

  clearCart(): void {
    this.mealService.clearCart();
  }

  applyDiscount(): void {
    if (!this.discountCode) return;
    const success = this.mealService.applyDiscount(this.discountCode);
    this.discountSuccess.set(success);
    this.discountMessage.set(success ? `Code "${this.discountCode.toUpperCase()}" applied!` : 'Invalid discount code.');
  }

  copyCode(code: string): void {
    this.discountCode = code;
    navigator.clipboard?.writeText(code);
    this.discountMessage.set(`"${code}" copied! Click Apply to use it.`);
    this.discountSuccess.set(true);
  }

  checkout(): void {
    this.paymentService.setContext({
      type: 'order',
      itemName: `ActFit Meals (${this.cartCount()} items)`,
      price: this.total(),
      isMonthly: false,
      onSuccess: () => {
        this.mealService.checkout();
      }
    });
    this.router.navigate(['/checkout']);
  }
}

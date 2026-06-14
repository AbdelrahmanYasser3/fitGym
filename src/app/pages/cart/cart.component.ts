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
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div class="flex items-center gap-4">
          <a routerLink="/meals" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Continue Shopping</span>
          </a>
          <h1 class="text-3xl font-extrabold text-white tracking-tight">Shopping Cart</h1>
        </div>
        <span class="text-sm text-gray-400 font-medium bg-[#1c1d20] border border-gray-800 rounded-full px-4 py-1.5">{{ cartCount() }} items</span>
      </div>

      <p class="text-gray-400 mb-6">{{ cartCount() }} items in your cart</p>

      @if (cart().length === 0) {
        <!-- Empty Cart -->
        <div class="glass rounded-2xl p-12 text-center empty-cart border border-gray-800">
          <div class="w-24 h-24 rounded-2xl bg-[#1c1d20]/50 border border-gray-800 flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-basket-shopping text-4xl text-gray-500"></i>
          </div>
          <h3 class="text-xl font-semibold text-white mb-2">Your cart is empty</h3>
          <p class="text-sm text-gray-400 mb-6 max-w-sm mx-auto">Explore our delicious, macro-balanced meals and add your favorites to the cart.</p>
          <a routerLink="/meals"
            class="inline-flex items-center gap-2 px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            <i class="fa-solid fa-utensils"></i> Browse Meals
          </a>
        </div>
      } @else {
        <div class="grid lg:grid-cols-12 gap-8">
          <!-- Left: Cart Items (8 cols) -->
          <div class="lg:col-span-8 flex flex-col gap-4">
            @for (item of cart(); track item.meal.id) {
              <div class="glass rounded-2xl p-4 border border-gray-800/80 flex flex-col sm:flex-row items-center gap-4 hover:border-gray-700 transition-colors">
                <img [src]="item.meal.image" [alt]="item.meal.name" class="w-20 h-20 object-cover rounded-xl shrink-0" />

                <div class="flex-1 min-w-0 text-center sm:text-left">
                  <h3 class="font-bold text-white text-base truncate mb-1">{{ item.meal.name }}</h3>
                  <p class="text-xs text-gray-400">{{ item.meal.category }}</p>
                </div>

                <div class="flex items-center gap-3 bg-[#111214] border border-gray-800 px-3 py-1.5 rounded-xl">
                  <button (click)="updateQuantity(item.meal.id, item.quantity - 1)" class="w-8 h-8 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white flex items-center justify-center transition-colors">
                    <i class="fa fa-minus text-xs"></i>
                  </button>
                  <span class="text-sm font-semibold text-white min-w-6 text-center">{{ item.quantity }}</span>
                  <button (click)="updateQuantity(item.meal.id, item.quantity + 1)" class="w-8 h-8 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white flex items-center justify-center transition-colors">
                    <i class="fa fa-plus text-xs"></i>
                  </button>
                </div>

                <div class="text-right sm:min-w-24">
                  <span class="font-bold text-white text-base">\${{ (item.meal.price * item.quantity).toFixed(2) }}</span>
                </div>

                <button (click)="removeFromCart(item.meal.id)" class="text-gray-500 hover:text-danger p-2 transition-colors">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            }

            <button (click)="clearCart()" class="w-full sm:w-auto self-end px-6 py-3 rounded-xl border border-danger/30 text-danger hover:bg-danger/10 font-semibold text-sm transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-trash-can"></i> Clear Cart
            </button>
          </div>

          <!-- Right: Order Summary (4 cols) -->
          <div class="lg:col-span-4">
            <div class="glass rounded-2xl p-6 sm:p-8 border border-gray-800">
              <h3 class="text-xl font-bold text-white mb-6">Order Summary</h3>

              <!-- Discount -->
              <div class="mb-6">
                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Discount Code</label>
                <div class="flex gap-2">
                  <input type="text" [(ngModel)]="discountCode" placeholder="Enter code" class="flex-1 bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" />
                  <button (click)="applyDiscount()" class="px-5 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-semibold text-sm transition-colors">Apply</button>
                </div>
                @if (discountMessage()) {
                  <p class="mt-2 text-xs font-medium" [class]="discountSuccess() ? 'text-primary' : 'text-danger'">{{ discountMessage() }}</p>
                }
              </div>

              <!-- Available codes (keep) -->
              <div class="mb-6 p-4 rounded-xl bg-gray-900/50 border border-gray-800/80">
                <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Available codes:</p>
                <div class="space-y-2">
                  @for (code of availableCodes; track code.code) {
                    <div class="flex justify-between items-center">
                      <button (click)="copyCode(code.code)" class="text-xs font-semibold text-primary hover:underline bg-transparent border-0 p-0 cursor-pointer">{{ code.code }}</button>
                      <span class="text-xs text-gray-500">{{ code.label }}</span>
                    </div>
                  }
                </div>
              </div>

              <!-- Customer fields -->
              <div class="space-y-3 mb-6">
                <input class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Customer Name" />
                <input class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Street Address" />
                <input class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Contact Number" />
              </div>

              <div class="space-y-3 border-t border-gray-800 pt-6 mb-6">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">Subtotal</span>
                  <span class="text-white font-medium">\${{ subtotal().toFixed(2) }}</span>
                </div>
                @if (discountAmount() > 0) {
                  <div class="flex justify-between text-sm text-primary">
                    <span>Discount ({{ appliedDiscount() }}%)</span>
                    <span>-\${{ discountAmount().toFixed(2) }}</span>
                  </div>
                }
                <hr class="border-gray-800 my-2" />
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-white">Total</span>
                  <span class="text-xl font-bold text-primary">\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              <button (click)="checkout()" class="w-full py-4 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2">
                <i class="fa-solid fa-credit-card"></i> Proceed to Checkout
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

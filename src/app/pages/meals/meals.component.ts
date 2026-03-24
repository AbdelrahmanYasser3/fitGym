import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MealService } from '../../core/services/meal.service';
import { Meal } from '../../core/models/meal.model';

@Component({
  selector: 'app-meals',
  imports: [FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Meals & Nutrition</h1>
        <p class="text-muted">Order healthy, macro-balanced meals delivered to your gym</p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Meals Grid -->
        <div class="flex-1">
          <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            @for (meal of meals(); track meal.id) {
              <div class="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/5">
                <div class="relative h-44 overflow-hidden">
                  <img [src]="meal.image" [alt]="meal.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-xs font-medium text-primary">
                    {{ meal.category }}
                  </div>
                  <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-sm font-bold text-white">
                    \${{ meal.price.toFixed(2) }}
                  </div>
                </div>
                <div class="p-5">
                  <h3 class="text-base font-semibold text-white mb-1">{{ meal.name }}</h3>
                  <p class="text-xs text-muted mb-3 line-clamp-2">{{ meal.description }}</p>
                  <div class="grid grid-cols-4 gap-2 mb-4">
                    <div class="text-center p-2 rounded-lg bg-surface">
                      <p class="text-xs font-bold text-orange-400">{{ meal.calories }}</p>
                      <p class="text-[10px] text-muted">cal</p>
                    </div>
                    <div class="text-center p-2 rounded-lg bg-surface">
                      <p class="text-xs font-bold text-red-400">{{ meal.protein }}g</p>
                      <p class="text-[10px] text-muted">protein</p>
                    </div>
                    <div class="text-center p-2 rounded-lg bg-surface">
                      <p class="text-xs font-bold text-yellow-400">{{ meal.carbs }}g</p>
                      <p class="text-[10px] text-muted">carbs</p>
                    </div>
                    <div class="text-center p-2 rounded-lg bg-surface">
                      <p class="text-xs font-bold text-blue-400">{{ meal.fats }}g</p>
                      <p class="text-[10px] text-muted">fats</p>
                    </div>
                  </div>
                  <button (click)="addToCart(meal)"
                    class="w-full py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                  </button>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Cart Panel -->
        <div class="w-full lg:w-96 lg:flex-none">
          <div class="glass rounded-2xl p-6 lg:sticky lg:top-24">
            <h2 class="text-xl font-bold text-white mb-1 flex items-center gap-2">
              <i class="fa-solid fa-cart-shopping text-primary"></i> Your Cart
            </h2>
            <p class="text-xs text-muted mb-5">{{ cartCount() }} items</p>

            @if (cart().length === 0) {
              <div class="text-center py-10">
                <div class="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-4">
                  <i class="fa-solid fa-basket-shopping text-2xl text-muted"></i>
                </div>
                <p class="text-sm text-muted">Your cart is empty</p>
                <p class="text-xs text-muted mt-1">Add meals to get started</p>
              </div>
            } @else {
              <div class="space-y-3 mb-5 max-h-[40vh] overflow-y-auto pr-1">
                @for (item of cart(); track item.meal.id) {
                  <div class="flex items-center gap-3 p-3 rounded-xl bg-surface group">
                    <img [src]="item.meal.image" [alt]="item.meal.name" class="w-14 h-14 rounded-xl object-cover" />
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-white truncate">{{ item.meal.name }}</p>
                      <p class="text-xs text-primary font-semibold">\${{ item.meal.price.toFixed(2) }}</p>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button (click)="updateQuantity(item.meal.id, item.quantity - 1)"
                        class="w-7 h-7 rounded-lg bg-card border border-border flex items-center justify-center text-xs text-gray-400 hover:text-primary hover:border-primary/30 transition-colors">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                      </button>
                      <span class="text-sm font-medium text-white w-6 text-center">{{ item.quantity }}</span>
                      <button (click)="updateQuantity(item.meal.id, item.quantity + 1)"
                        class="w-7 h-7 rounded-lg bg-card border border-border flex items-center justify-center text-xs text-gray-400 hover:text-primary hover:border-primary/30 transition-colors">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                      </button>
                    </div>
                    <button (click)="removeFromCart(item.meal.id)"
                      class="p-1.5 text-gray-500 hover:text-danger transition-colors">
                      <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>
                  </div>
                }
              </div>

              <!-- Discount -->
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
              </div>

              <!-- Summary -->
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

              <button (click)="proceedToCheckout()"
                class="w-full py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                <i class="fa-solid fa-bag-shopping"></i> Proceed to Checkout
              </button>
            }
          </div>
        </div>
      </div>
    </div>

    <!-- Checkout success modal -->
    @if (showSuccess()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div class="glass rounded-2xl p-8 max-w-sm w-full text-center">
          <div class="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-check text-2xl text-black"></i>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Order Placed!</h3>
          <p class="text-sm text-muted mb-6">Your healthy meals are being prepared. You'll be notified when they're ready.</p>
          <button (click)="showSuccess.set(false)"
            class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
            Continue
          </button>
        </div>
      </div>
    }
  `
})
export class MealsComponent {
  private mealService = inject(MealService);
  private router = inject(Router);

  meals = this.mealService.allMeals;
  cart = this.mealService.cart;
  cartCount = this.mealService.cartCount;
  subtotal = this.mealService.subtotal;
  discountAmount = this.mealService.discount;
  total = this.mealService.total;
  appliedDiscount = this.mealService.appliedDiscount;

  discountCode = '';
  discountMessage = signal('');
  discountSuccess = signal(false);
  showSuccess = signal(false);

  addToCart(meal: Meal): void {
    this.mealService.addToCart(meal);
  }

  removeFromCart(id: number): void {
    this.mealService.removeFromCart(id);
  }

  updateQuantity(id: number, qty: number): void {
    this.mealService.updateQuantity(id, qty);
  }

  applyDiscount(): void {
    if (!this.discountCode) return;
    const success = this.mealService.applyDiscount(this.discountCode);
    this.discountSuccess.set(success);
    this.discountMessage.set(success ? `Code "${this.discountCode.toUpperCase()}" applied!` : 'Invalid discount code.');
  }

  proceedToCheckout(): void {
    if (this.cart().length === 0) return;
    this.router.navigate(['/checkout']);
  }
}

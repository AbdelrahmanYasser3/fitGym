import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MealService } from '../../core/services/meal.service';
import { Meal } from '../../core/models/meal.model';
import { ToastService } from '../../core/services/toast.service';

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
       
      </div>
    </div>
  `
})
export class MealsComponent {
  private mealService = inject(MealService);
  private router = inject(Router);
  private toast = inject(ToastService);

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

  addToCart(meal: Meal): void {
    this.mealService.addToCart(meal);
    this.toast.success(`${meal.name} added to cart`);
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

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}

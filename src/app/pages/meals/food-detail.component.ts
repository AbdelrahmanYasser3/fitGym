import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MealService } from '../../core/services/meal.service';
import { ToastService } from '../../core/services/toast.service';
import { Meal } from '../../core/models/meal.model';

@Component({
  selector: 'app-food-detail',
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Back -->
      <button (click)="goBack()" class="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6 group">
        <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Meals
      </button>

      @if (meal(); as m) {
        <div class="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <!-- LEFT: Image -->
          <div class="flex-1">
            <div class="rounded-2xl overflow-hidden relative group">
              <img [src]="m.image" [alt]="m.name"
                class="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700" />
              <div class="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-black/70 backdrop-blur-sm text-sm font-medium text-primary">
                {{ m.category }}
              </div>
            </div>
          </div>

          <!-- RIGHT: Content -->
          <div class="flex-1 lg:pt-4">
            <h1 class="text-3xl sm:text-4xl font-bold text-white mb-3">{{ m.name }}</h1>
            <p class="text-muted mb-6 leading-relaxed">{{ m.description }}</p>

            <!-- Nutrition Cards -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div class="glass rounded-xl p-4 text-center group hover:border-orange-400/30 transition-all">
                <div class="w-10 h-10 rounded-xl bg-orange-400/10 flex items-center justify-center mx-auto mb-2">
                  <i class="fa-solid fa-fire-flame-curved text-orange-400"></i>
                </div>
                <p class="text-xl font-bold text-orange-400">{{ m.calories }}</p>
                <p class="text-xs text-muted">Calories</p>
              </div>
              <div class="glass rounded-xl p-4 text-center group hover:border-red-400/30 transition-all">
                <div class="w-10 h-10 rounded-xl bg-red-400/10 flex items-center justify-center mx-auto mb-2">
                  <i class="fa-solid fa-drumstick-bite text-red-400"></i>
                </div>
                <p class="text-xl font-bold text-red-400">{{ m.protein }}g</p>
                <p class="text-xs text-muted">Protein</p>
              </div>
              <div class="glass rounded-xl p-4 text-center group hover:border-yellow-400/30 transition-all">
                <div class="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center mx-auto mb-2">
                  <i class="fa-solid fa-wheat-awn text-yellow-400"></i>
                </div>
                <p class="text-xl font-bold text-yellow-400">{{ m.carbs }}g</p>
                <p class="text-xs text-muted">Carbs</p>
              </div>
              <div class="glass rounded-xl p-4 text-center group hover:border-blue-400/30 transition-all">
                <div class="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center mx-auto mb-2">
                  <i class="fa-solid fa-droplet text-blue-400"></i>
                </div>
                <p class="text-xl font-bold text-blue-400">{{ m.fats }}g</p>
                <p class="text-xs text-muted">Fats</p>
              </div>
            </div>

            <!-- Quantity Selector -->
            <div class="flex items-center gap-6 mb-8">
              <span class="text-sm font-medium text-gray-400">Quantity</span>
              <div class="flex items-center gap-3">
                <button (click)="decreaseQty()"
                  class="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                  <i class="fa-solid fa-minus text-sm"></i>
                </button>
                <span class="text-xl font-bold text-white w-8 text-center">{{ quantity() }}</span>
                <button (click)="increaseQty()"
                  class="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                  <i class="fa-solid fa-plus text-sm"></i>
                </button>
              </div>
            </div>

            <!-- Add to Cart -->
            <button (click)="addToCart(m)"
              class="w-full sm:w-auto px-10 py-4 rounded-xl gradient-primary text-black font-semibold text-base hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg shadow-primary/20">
              <i class="fa-solid fa-cart-plus text-lg"></i>
              Add to Cart · \${{ (m.price * quantity()).toFixed(2) }}
            </button>
          </div>
        </div>
      }
    </div>
  `
})
export class FoodDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private mealService = inject(MealService);
  private toastService = inject(ToastService);

  meal = signal<Meal | null>(null);
  quantity = signal(1);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const allMeals = this.mealService.allMeals();
    const found = allMeals.find(m => m.id === id);
    if (found) {
      this.meal.set(found);
    } else {
      this.router.navigate(['/meals']);
    }
  }

  increaseQty(): void {
    this.quantity.set(this.quantity() + 1);
  }

  decreaseQty(): void {
    if (this.quantity() > 1) this.quantity.set(this.quantity() - 1);
  }

  addToCart(meal: Meal): void {
    for (let i = 0; i < this.quantity(); i++) {
      this.mealService.addToCart(meal);
    }
    this.toastService.success(`${meal.name} added to cart!`);
  }

  goBack(): void {
    this.router.navigate(['/meals']);
  }
}

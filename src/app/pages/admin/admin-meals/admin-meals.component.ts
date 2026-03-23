import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MealService } from '../../../core/services/meal.service';
import { Meal } from '../../../core/models/meal.model';

@Component({
  selector: 'app-admin-meals',
  imports: [FormsModule],
  template: `
    <div>
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-white mb-1">Meals Management</h1>
          <p class="text-muted text-sm">Add, edit, and manage gym meals</p>
        </div>
        <button (click)="openAddModal()"
          class="px-5 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all flex items-center gap-2">
          <i class="fa-solid fa-plus"></i> Add Meal
        </button>
      </div>

      <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        @for (meal of meals(); track meal.id) {
          <div class="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/20 transition-all">
            <div class="relative h-40 overflow-hidden">
              <img [src]="meal.image" [alt]="meal.name" class="w-full h-full object-cover" />
              <div class="absolute top-3 right-3 flex gap-2">
                <button (click)="openEditModal(meal)" class="w-8 h-8 rounded-lg bg-black/70 backdrop-blur-sm flex items-center justify-center text-white hover:text-primary transition-colors">
                  <i class="fa-solid fa-pen text-xs"></i>
                </button>
                <button (click)="deleteMeal(meal.id)" class="w-8 h-8 rounded-lg bg-black/70 backdrop-blur-sm flex items-center justify-center text-white hover:text-danger transition-colors">
                  <i class="fa-solid fa-trash text-xs"></i>
                </button>
              </div>
            </div>
            <div class="p-4">
              <h3 class="text-sm font-semibold text-white mb-1">{{ meal.name }}</h3>
              <p class="text-xs text-muted mb-2">{{ meal.category }}</p>
              <div class="flex items-center justify-between">
                <span class="text-sm font-bold text-primary">\${{ meal.price.toFixed(2) }}</span>
                <span class="text-xs text-muted">{{ meal.calories }} cal</span>
              </div>
            </div>
          </div>
        }
      </div>
    </div>

    <!-- Add/Edit Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div class="glass rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-white">{{ editingMeal() ? 'Edit Meal' : 'Add New Meal' }}</h2>
            <button (click)="showModal.set(false)" class="text-muted hover:text-white transition-colors">
              <i class="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Name</label>
              <input type="text" [(ngModel)]="modalForm.name" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Description</label>
              <textarea [(ngModel)]="modalForm.description" rows="2" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all resize-none"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
              <input type="text" [(ngModel)]="modalForm.image" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Price ($)</label>
                <input type="number" [(ngModel)]="modalForm.price" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <input type="text" [(ngModel)]="modalForm.category" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Calories</label>
                <input type="number" [(ngModel)]="modalForm.calories" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Protein</label>
                <input type="number" [(ngModel)]="modalForm.protein" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Carbs</label>
                <input type="number" [(ngModel)]="modalForm.carbs" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Fats</label>
                <input type="number" [(ngModel)]="modalForm.fats" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
          </div>

          <div class="flex gap-3 mt-6">
            <button (click)="showModal.set(false)" class="flex-1 py-2.5 rounded-xl bg-surface border border-border text-gray-400 text-sm font-medium hover:text-white transition-colors">Cancel</button>
            <button (click)="saveMeal()" class="flex-1 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all">
              {{ editingMeal() ? 'Save Changes' : 'Add Meal' }}
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminMealsComponent {
  private mealService = inject(MealService);
  meals = this.mealService.allMeals;
  showModal = signal(false);
  editingMeal = signal<Meal | null>(null);

  modalForm = { name: '', description: '', image: '', price: 0, category: '', calories: 0, protein: 0, carbs: 0, fats: 0 };

  openAddModal(): void {
    this.editingMeal.set(null);
    this.modalForm = { name: '', description: '', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', price: 0, category: '', calories: 0, protein: 0, carbs: 0, fats: 0 };
    this.showModal.set(true);
  }

  openEditModal(meal: Meal): void {
    this.editingMeal.set(meal);
    this.modalForm = { ...meal };
    this.showModal.set(true);
  }

  saveMeal(): void {
    const editing = this.editingMeal();
    if (editing) {
      this.mealService.updateMeal({ ...editing, ...this.modalForm });
    } else {
      this.mealService.addMeal(this.modalForm);
    }
    this.showModal.set(false);
  }

  deleteMeal(id: number): void {
    this.mealService.deleteMeal(id);
  }
}

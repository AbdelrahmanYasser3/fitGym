import { Injectable, signal, computed } from '@angular/core';
import { Meal, CartItem, Order } from '../models/meal.model';

@Injectable({ providedIn: 'root' })
export class MealService {
  private meals = signal<Meal[]>([
    {
      id: 1, name: 'Grilled Chicken Bowl', description: 'Tender grilled chicken breast with steamed rice, broccoli, and a light teriyaki glaze.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', calories: 480, protein: 42, carbs: 35, fats: 12, price: 12.99, category: 'High Protein'
    },
    {
      id: 2, name: 'Salmon & Avocado Plate', description: 'Fresh Atlantic salmon with avocado, quinoa, and mixed greens.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', calories: 520, protein: 38, carbs: 28, fats: 24, price: 15.99, category: 'Omega Rich'
    },
    {
      id: 3, name: 'Protein Smoothie Bowl', description: 'Blended açaí, banana, whey protein topped with granola and fresh berries.',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop', calories: 380, protein: 28, carbs: 48, fats: 8, price: 9.99, category: 'Breakfast'
    },
    {
      id: 4, name: 'Turkey & Veggie Wrap', description: 'Lean turkey, mixed peppers, spinach, and hummus in a whole wheat wrap.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop', calories: 420, protein: 32, carbs: 38, fats: 14, price: 10.99, category: 'Lean'
    },
    {
      id: 5, name: 'Steak & Sweet Potato', description: 'Grass-fed sirloin steak with roasted sweet potato and asparagus.',
      image: 'https://images.unsplash.com/photo-1432139509613-5c4255a1d1f6?w=400&h=300&fit=crop', calories: 580, protein: 45, carbs: 40, fats: 18, price: 18.99, category: 'High Protein'
    },
    {
      id: 6, name: 'Vegan Buddha Bowl', description: 'Roasted chickpeas, sweet potato, kale, tahini dressing, and brown rice.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', calories: 450, protein: 18, carbs: 62, fats: 14, price: 11.99, category: 'Vegan'
    },
    {
      id: 7, name: 'Egg White Omelette', description: 'Fluffy egg whites with spinach, mushrooms, tomatoes and feta cheese.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop', calories: 280, protein: 26, carbs: 8, fats: 10, price: 8.99, category: 'Breakfast'
    },
    {
      id: 8, name: 'Tuna Poke Bowl', description: 'Fresh ahi tuna, edamame, cucumber, avocado over sushi rice with soy glaze.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', calories: 460, protein: 36, carbs: 42, fats: 12, price: 14.99, category: 'Omega Rich'
    },
  ]);

  private cartItems = signal<CartItem[]>([]);
  private discountCode = signal<string>('');
  private discountPercent = signal<number>(0);

  allMeals = this.meals.asReadonly();
  cart = this.cartItems.asReadonly();

  cartCount = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));
  subtotal = computed(() => this.cartItems().reduce((sum, item) => sum + (item.meal.price * item.quantity), 0));
  discount = computed(() => this.subtotal() * (this.discountPercent() / 100));
  total = computed(() => this.subtotal() - this.discount());
  appliedDiscount = this.discountPercent.asReadonly();

  private orders = signal<Order[]>([
    { id: 1001, items: [], subtotal: 45.97, discount: 0, total: 45.97, status: 'delivered', date: '2026-03-20', customerName: 'Ahmed Hassan' },
    { id: 1002, items: [], subtotal: 29.98, discount: 3.00, total: 26.98, status: 'preparing', date: '2026-03-22', customerName: 'Sara Ali' },
    { id: 1003, items: [], subtotal: 18.99, discount: 0, total: 18.99, status: 'pending', date: '2026-03-23', customerName: 'Omar Khaled' },
  ]);

  allOrders = this.orders.asReadonly();

  addToCart(meal: Meal): void {
    const items = [...this.cartItems()];
    const existing = items.find(i => i.meal.id === meal.id);
    if (existing) {
      existing.quantity++;
    } else {
      items.push({ meal, quantity: 1 });
    }
    this.cartItems.set(items);
  }

  removeFromCart(mealId: number): void {
    this.cartItems.set(this.cartItems().filter(i => i.meal.id !== mealId));
  }

  updateQuantity(mealId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(mealId);
      return;
    }
    const items = this.cartItems().map(i =>
      i.meal.id === mealId ? { ...i, quantity } : i
    );
    this.cartItems.set(items);
  }

  applyDiscount(code: string): boolean {
    const validCodes: Record<string, number> = {
      'ACTFIT10': 10,
      'MEMBER20': 20,
      'FIT15': 15,
    };
    const percent = validCodes[code.toUpperCase()];
    if (percent) {
      this.discountCode.set(code.toUpperCase());
      this.discountPercent.set(percent);
      return true;
    }
    return false;
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.discountCode.set('');
    this.discountPercent.set(0);
  }

  checkout(): Order {
    const order: Order = {
      id: Math.floor(Math.random() * 9000) + 1000,
      items: [...this.cartItems()],
      subtotal: this.subtotal(),
      discount: this.discount(),
      total: this.total(),
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      customerName: 'Ahmed Hassan',
    };
    this.orders.set([order, ...this.orders()]);
    this.clearCart();
    return order;
  }

  addMeal(meal: Omit<Meal, 'id'>): void {
    const newMeal = { ...meal, id: Math.max(...this.meals().map(m => m.id)) + 1 };
    this.meals.set([...this.meals(), newMeal as Meal]);
  }

  updateMeal(updated: Meal): void {
    this.meals.set(this.meals().map(m => m.id === updated.id ? updated : m));
  }

  deleteMeal(id: number): void {
    this.meals.set(this.meals().filter(m => m.id !== id));
  }
}

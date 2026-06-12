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
    <div class="cart-page-container">
      <div class="top-section d-flex align-items-center mb-3">
        <a routerLink="/meals" class="continue-link d-flex align-items-center text-muted">
          <i class="fa fa-arrow-left me-2"></i>
          <span class="muted">Continue Shopping</span>
        </a>
        <h1 class="page-title ms-3">Shopping Cart</h1>
      </div>

      <p class="text-muted mb-4">{{ cartCount() }} items in your cart</p>

      @if (cart().length === 0) {
        <!-- Empty Cart - keep original bindings -->
        <div class="glass rounded-2xl p-12 text-center empty-cart">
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
        <div class="row gx-3">
          <!-- Left: Cart Items (8 cols) -->
          <div class="col-lg-8 mb-4">
            @for (item of cart(); track item.meal.id) {
              <div class="cart-card d-flex align-items-center p-3 mb-3">
                <img [src]="item.meal.image" [alt]="item.meal.name" class="product-img me-3" width="80" height="80" />

                <div class="product-meta flex-grow-1">
                  <h3 class="product-name mb-1">{{ item.meal.name }}</h3>
                  <p class="text-muted small mb-0">{{ item.meal.category }}</p>
                </div>

                <div class="qty-area d-flex align-items-center mx-auto">
                  <button (click)="updateQuantity(item.meal.id, item.quantity - 1)" class="btn qty-btn me-2">
                    <i class="fa fa-minus"></i>
                  </button>
                  <div class="qty-number">{{ item.quantity }}</div>
                  <button (click)="updateQuantity(item.meal.id, item.quantity + 1)" class="btn qty-btn ms-2">
                    <i class="fa fa-plus"></i>
                  </button>
                </div>

                <div class="price-area text-end me-3">
                  <div class="price">\${{ (item.meal.price * item.quantity).toFixed(2) }}</div>
                </div>

                <button (click)="removeFromCart(item.meal.id)" class="btn trash-btn ms-2 text-danger">
                  <i class="fa fa-trash"></i>
                </button>
              </div>
            }

            <button (click)="clearCart()" class="btn clear-cart-btn w-100 mt-2">
              <i class="fa fa-trash me-2"></i> Clear Cart
            </button>
          </div>

          <!-- Right: Order Summary (4 cols) -->
          <div class="col-lg-4">
            <div class="summary-card p-3">
              <h5 class="summary-title">Order Summary</h5>

              <!-- Discount -->
              <div class="mb-3">
                <label class="form-label small text-muted">Discount Code</label>
                <div class="d-flex">
                  <input type="text" [(ngModel)]="discountCode" placeholder="Enter code" class="form-control discount-input me-2" />
                  <button (click)="applyDiscount()" class="btn btn-sm apply-btn">Apply</button>
                </div>
                @if (discountMessage()) {
                  <p class="mt-2 small" [class]="discountSuccess() ? 'text-primary' : 'text-danger'">{{ discountMessage() }}</p>
                }
              </div>

              <!-- Available codes (keep) -->
              <div class="mb-3 p-2 rounded available-codes">
                <p class="small text-muted mb-2">Available codes:</p>
                <div class="codes-list">
                  @for (code of availableCodes; track code.code) {
                    <div class="d-flex justify-content-between align-items-center small mb-1">
                      <button (click)="copyCode(code.code)" class="code-btn text-primary">{{ code.code }}</button>
                      <span class="text-muted small">{{ code.label }}</span>
                    </div>
                  }
                </div>
              </div>

              <!-- Customer & Payment fields (keep existing bindings if any exist elsewhere) -->
              <form (ngSubmit)="checkout()" class="mb-3">
                <input class="form-control mb-2" placeholder="Customer Name" />
                <input class="form-control mb-2" placeholder="Street Address" />
                <input class="form-control mb-2" placeholder="Contact Number" />

                <div class="d-flex mb-2">
                  <input class="form-control me-2" placeholder="Expiry Date" />
                  <input class="form-control" placeholder="CVV" />
                </div>
              </form>

              <div class="summary-lines mb-3">
                <div class="d-flex justify-content-between small">
                  <span class="text-muted">Subtotal</span>
                  <span class="text-white">\${{ subtotal().toFixed(2) }}</span>
                </div>
                @if (discountAmount() > 0) {
                  <div class="d-flex justify-content-between small text-primary">
                    <span>Discount ({{ appliedDiscount() }}%)</span>
                    <span>-\${{ discountAmount().toFixed(2) }}</span>
                  </div>
                }
                <hr class="my-2" />
                <div class="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span class="text-primary">\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              <button (click)="checkout()" class="btn place-order-btn w-100">
                <i class="fa fa-shopping-cart me-2"></i> Place Order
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

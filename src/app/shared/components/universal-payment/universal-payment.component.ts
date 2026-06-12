import { Component, inject, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService, PaymentMethod } from '../../../core/services/payment.service';
import { MealService } from '../../../core/services/meal.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
    selector: 'app-universal-payment',
    imports: [CommonModule, ReactiveFormsModule, FormsModule],
    template: `
            <div class="cart-page-container">
                <div class="mb-4">
                    <h2 class="page-title">{{ getTitle() }}</h2>
                </div>

                <div class="row gx-3">
                    <!-- Left: Payment Form (8 cols) -->
                    <div class="col-lg-8 mb-4">
                        <div class="summary-card p-3">
                            <h5 class="summary-title mb-3">Payment Method</h5>

                            <div class="mb-3 method-list d-flex flex-wrap gap-2">
                                <button *ngFor="let m of availableMethods()" (click)="selectMethod(m.id)"
                                    [class.active]="selectedMethod() === m.id" class="btn method-btn">
                                    <i [class]="m.icon + ' me-2'"></i>{{ m.label }}
                                </button>
                            </div>

                            <form [formGroup]="cardForm" *ngIf="selectedMethod() === 'card'" (ngSubmit)="processPayment()">
                                <label class="small text-muted">Card Holder</label>
                                <input formControlName="name" class="form-control mb-2" placeholder="Full name" />

                                <label class="small text-muted">Card Number</label>
                                <input formControlName="cardNumber" class="form-control mb-2" placeholder="1234 5678 9012 3456" />

                                <div class="d-flex gap-2 mb-2">
                                    <div class="flex-fill">
                                        <label class="small text-muted">Expiry</label>
                                        <input formControlName="expiry" class="form-control" placeholder="MM/YY" />
                                    </div>
                                    <div style="width:120px;">
                                        <label class="small text-muted">CVV</label>
                                        <input formControlName="cvv" class="form-control" placeholder="CVV" />
                                    </div>
                                </div>

                                <div class="mb-3">
                                    <label class="small text-muted">Discount Code</label>
                                    <div class="d-flex">
                                        <input [(ngModel)]="discountInput" name="discountInput" class="form-control discount-input me-2" placeholder="Enter code" />
                                        <button type="button" (click)="applyDiscountCode()" class="btn apply-btn">Apply</button>
                                    </div>
                                </div>

                                <button type="submit" [disabled]="processing() || !isFormValid()" class="btn place-order-btn w-100">
                                    <i class="fa fa-shopping-cart me-2"></i>
                                    <span *ngIf="!processing()">Secure Pay</span>
                                    <span *ngIf="processing()">Processing...</span>
                                </button>
                            </form>

                            <form [formGroup]="walletForm" *ngIf="selectedMethod() === 'wallet'" (ngSubmit)="processPayment()">
                                <label class="small text-muted">Provider</label>
                                <select formControlName="provider" class="form-control mb-2">
                                    <option value="vodafone">Vodafone</option>
                                    <option value="orange">Orange</option>
                                </select>
                                <label class="small text-muted">Phone</label>
                                <input formControlName="phone" class="form-control mb-3" placeholder="07xxxxxxxx" />
                                <button type="button" (click)="processPayment()" class="btn place-order-btn w-100">Pay with Wallet</button>
                            </form>

                            <div *ngIf="selectedMethod() === 'paypal' || selectedMethod() === 'bank'" class="mt-3">
                                <p class="small text-muted">You will be redirected to the selected provider to complete payment.</p>
                                <button (click)="processPayment()" class="btn place-order-btn w-100">Proceed</button>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Order Summary (4 cols) -->
                    <div class="col-lg-4">
                        <div class="summary-card p-3">
                            <div class="d-flex align-items-center mb-3">
                                <div class="icon-circle me-3">
                                    <i [class]="getSummaryIcon()"></i>
                                </div>
                                <div>
                                    <div class="summary-title">Order Summary</div>
                                    <div class="text-muted small">{{ context()?.type | titlecase }}</div>
                                </div>
                            </div>

                            <div class="mb-3">
                                <div class="fw-semibold">{{ context()?.itemName }}</div>
                                <div class="text-muted small">{{ context()?.isMonthly ? 'Recurring / Monthly' : 'One-time' }}</div>
                            </div>

                            <div class="d-flex justify-content-between mb-2 text-muted small">
                                <span>Price</span>
                                <span>\${{ context()?.price | number:'1.2-2' }}</span>
                            </div>

                            <hr class="divider" />

                            <div class="d-flex justify-content-between fw-bold fs-5 mb-3">
                                <span>Total</span>
                                <span class="text-primary">\${{ context()?.price | number:'1.2-2' }}</span>
                            </div>

                            <button (click)="processPayment()" class="btn place-order-btn w-100">
                                <i class="fa fa-shopping-cart me-2"></i> Place Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `
})
export class UniversalPaymentComponent implements OnInit {
    paymentService = inject(PaymentService);
    mealService = inject(MealService);
    toast = inject(ToastService);
    fb = inject(FormBuilder);
    router = inject(Router);

    discountInput: string = '';
    validDiscounts = [
        { code: 'ACTFIT10', percent: 10 },
        { code: 'FIT15', percent: 15 },
        { code: 'MEMBER20', percent: 20 },
    ];

    context = this.paymentService.currentPaymentContext;
    selectedMethod = this.paymentService.selectedPaymentMethod;
    processing = signal(false);

    allMethods = [
        { id: 'card' as PaymentMethod, label: 'Card', icon: 'fa-regular fa-credit-card', types: ['plan', 'coach', 'order', 'event'] },
        { id: 'paypal' as PaymentMethod, label: 'PayPal', icon: 'fa-brands fa-paypal', types: ['plan', 'coach', 'order', 'event'] },
        { id: 'wallet' as PaymentMethod, label: 'Wallet', icon: 'fa-solid fa-mobile-screen', types: ['order', 'event'] },
        { id: 'bank' as PaymentMethod, label: 'Bank', icon: 'fa-solid fa-building-columns', types: ['order', 'event'] },
    ];

    cardForm = this.fb.group({
        name: ['', Validators.required],
        cardNumber: ['', [Validators.required, Validators.minLength(16)]],
        expiry: ['', Validators.required],
        cvv: ['', [Validators.required, Validators.minLength(3)]]
    });

    walletForm = this.fb.group({
        provider: ['vodafone', Validators.required],
        phone: ['', [Validators.required, Validators.minLength(11)]]
    });

    constructor() {
        effect(() => {
            // Auto-select first available method when context changes
            if (this.context() && !this.selectedMethod()) {
                const methods = this.availableMethods();
                if (methods.length > 0) {
                    this.selectMethod(methods[0].id);
                }
            }
        });
    }

    ngOnInit() {
        // If accessed directly without context, return to home
        if (!this.context()) {
            this.toast.error('No payment context found.');
            this.router.navigate(['/home']);
        }
    }

    getTitle(): string {
        const type = this.context()?.type;
        if (type === 'plan') return 'Subscribe to Plan';
        if (type === 'coach') return 'Subscribe to Coach';
        if (type === 'event') return 'Reserve Your Spot';
        return 'Complete Your Order';
    }

    getSummaryIcon(): string {
        const type = this.context()?.type;
        if (type === 'plan') return 'fa-solid fa-crown';
        if (type === 'coach') return 'fa-solid fa-dumbbell';
        if (type === 'event') return 'fa-solid fa-calendar-check';
        return 'fa-solid fa-bag-shopping';
    }

    availableMethods() {
        const type = this.context()?.type;
        if (!type) return [];
        // Smart behavior: only card & paypal for subscriptions (plans/coaches)
        // All methods for orders
        return this.allMethods.filter(m => m.types.includes(type));
    }

    selectMethod(method: PaymentMethod) {
        this.paymentService.setMethod(method);
        this.cardForm.reset();
        this.walletForm.reset();
    }

    isFormValid(): boolean {
        const method = this.selectedMethod();
        if (!method) return false;
        if (method === 'card') return this.cardForm.valid;
        if (method === 'wallet') return this.walletForm.valid;
        if (method === 'paypal' || method === 'bank') return true; // simplified validation for these types
        return false;
    }

    processPayment() {
        if (!this.isFormValid()) {
            if (this.selectedMethod() === 'card') this.cardForm.markAllAsTouched();
            if (this.selectedMethod() === 'wallet') this.walletForm.markAllAsTouched();
            return;
        }

        this.processing.set(true);

        // Simulate API call
        setTimeout(() => {
            this.processing.set(false);

            // Edge case: simulate random network fail roughly 1 in 10 times
            if (Math.random() < 0.1) {
                this.toast.error('Network error. Please try again.');
                return;
            }

            this.toast.success('Payment successfully processed!');
            this.paymentService.handleSuccess();
        }, 1500);
    }

    applyDiscountCode() {
        const code = this.discountInput.trim();
        if (!code) return;
        const ok = this.mealService.applyDiscount(code);
        if (ok) {
            this.toast.success('Discount applied');
        } else {
            this.toast.error('Invalid discount code');
        }
    }

    applyDiscountFromList(code: string) {
        this.discountInput = code;
        this.applyDiscountCode();
    }
}

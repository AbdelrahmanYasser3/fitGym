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
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div class="mb-8">
                <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{{ getTitle() }}</h2>
            </div>

            <div class="grid lg:grid-cols-12 gap-8">
                <!-- Left: Payment Form (8 cols) -->
                <div class="lg:col-span-8 flex flex-col gap-6">
                    <div class="glass rounded-2xl p-6 sm:p-8 border border-gray-800">
                        <h3 class="text-xl font-bold text-white mb-6">Payment Method</h3>

                        <!-- Method selection buttons -->
                        <div class="flex flex-wrap gap-3 mb-6">
                            <button *ngFor="let m of availableMethods()" (click)="selectMethod(m.id)"
                                [class]="selectedMethod() === m.id 
                                    ? 'flex items-center gap-2 px-5 py-3 rounded-xl border border-primary text-primary bg-primary/10 font-semibold text-sm transition-all' 
                                    : 'flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-800 text-gray-400 bg-transparent font-semibold text-sm hover:text-white hover:border-gray-600 transition-all'"
                            >
                                <i [class]="m.icon"></i>
                                {{ m.label }}
                            </button>
                        </div>

                        <!-- Card Form -->
                        <form [formGroup]="cardForm" *ngIf="selectedMethod() === 'card'" (ngSubmit)="processPayment()" class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Card Holder</label>
                                <input formControlName="name" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Full name" />
                            </div>

                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Card Number</label>
                                <input formControlName="cardNumber" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="1234 5678 9012 3456" />
                            </div>

                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Expiry Date</label>
                                    <input formControlName="expiry" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="MM/YY" />
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">CVV</label>
                                    <input formControlName="cvv" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="CVV" />
                                </div>
                            </div>

                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Discount Code</label>
                                <div class="flex gap-2">
                                    <input [(ngModel)]="discountInput" name="discountInput" class="flex-1 bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Enter code" />
                                    <button type="button" (click)="applyDiscountCode()" class="px-5 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-semibold text-sm transition-colors">Apply</button>
                                </div>
                            </div>

                            <button type="submit" [disabled]="processing() || !isFormValid()" class="w-full py-4 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                <i class="fa-solid fa-credit-card"></i>
                                @if (!processing()) {
                                    Secure Pay
                                } @else {
                                    Processing...
                                }
                            </button>
                        </form>

                        <!-- Wallet Form -->
                        <form [formGroup]="walletForm" *ngIf="selectedMethod() === 'wallet'" (ngSubmit)="processPayment()" class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Provider</label>
                                <select formControlName="provider" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors text-sm">
                                    <option value="vodafone">Vodafone Cash</option>
                                    <option value="orange">Orange Cash</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Phone Number</label>
                                <input formControlName="phone" class="w-full bg-[#1c1d20]/50 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="07xxxxxxxx" />
                            </div>
                            <button type="submit" [disabled]="processing() || walletForm.invalid" class="w-full py-4 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                <i class="fa-solid fa-mobile-screen"></i>
                                @if (!processing()) {
                                    Pay with Wallet
                                } @else {
                                    Processing...
                                }
                            </button>
                        </form>

                        <!-- PayPal / Bank details -->
                        <div *ngIf="selectedMethod() === 'paypal' || selectedMethod() === 'bank'" class="mt-4 text-center">
                            <p class="text-sm text-gray-400 mb-4">You will be redirected to the selected provider to complete payment.</p>
                            <button (click)="processPayment()" class="w-full py-4 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2">
                                <i class="fa-solid fa-external-link"></i> Proceed to Pay
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Right: Order Summary (4 cols) -->
                <div class="lg:col-span-4">
                    <div class="glass rounded-2xl p-6 sm:p-8 border border-gray-800">
                        <div class="flex items-center gap-4 mb-6">
                            <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                <i [class]="getSummaryIcon() + ' text-primary text-xl'"></i>
                            </div>
                            <div>
                                <h3 class="text-lg font-bold text-white leading-tight">Order Summary</h3>
                                <p class="text-xs text-gray-400 mt-0.5">{{ context()?.type | titlecase }}</p>
                            </div>
                        </div>

                        <div class="glass rounded-xl p-4 mb-6 border border-gray-800/50">
                            <h4 class="font-semibold text-white mb-1">{{ context()?.itemName }}</h4>
                            <p class="text-xs text-gray-400">{{ context()?.isMonthly ? 'Recurring / Monthly' : 'One-time' }}</p>
                        </div>

                        <div class="space-y-3 mb-6">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Price</span>
                                <span class="font-medium text-white">\${{ context()?.price | number:'1.2-2' }}</span>
                            </div>
                        </div>

                        <hr class="border-gray-800 mb-4" />

                        <div class="flex justify-between items-center">
                            <span class="font-semibold text-white">Total</span>
                            <span class="text-xl font-bold text-primary">\${{ context()?.price | number:'1.2-2' }}</span>
                        </div>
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

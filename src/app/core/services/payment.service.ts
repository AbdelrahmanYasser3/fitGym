import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export type PaymentItemType = 'plan' | 'coach' | 'order' | 'event';
export type PaymentMethod = 'card' | 'wallet' | 'paypal' | 'bank';

export interface PaymentContext {
  type: PaymentItemType;
  itemName: string;
  price: number;
  isMonthly: boolean;
  metadata?: any;
  onSuccess?: () => void;
  successRoute?: string;
  queryParams?: any;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  currentPaymentContext = signal<PaymentContext | null>(null);
  selectedPaymentMethod = signal<PaymentMethod | null>(null);

  constructor(private router: Router) {}

  setContext(context: PaymentContext): void {
    this.currentPaymentContext.set(context);
    this.selectedPaymentMethod.set(null);
  }

  setMethod(method: PaymentMethod): void {
    this.selectedPaymentMethod.set(method);
  }

  clearContext(): void {
    this.currentPaymentContext.set(null);
    this.selectedPaymentMethod.set(null);
  }

  handleSuccess(): void {
    const ctx = this.currentPaymentContext();
    if (ctx?.onSuccess) {
      ctx.onSuccess();
    }
    if (ctx?.successRoute) {
      this.router.navigate([ctx.successRoute], { queryParams: ctx.queryParams });
    } else {
      this.router.navigate(['/payment-success']);
    }
  }

  handleFailure(): void {
    this.router.navigate(['/payment-failed']);
  }
}

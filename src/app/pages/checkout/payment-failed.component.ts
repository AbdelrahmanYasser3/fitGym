import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-failed',
  imports: [RouterLink],
  template: `
    <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div class="glass rounded-2xl p-8">
        <div class="w-20 h-20 rounded-full bg-danger/15 flex items-center justify-center mx-auto mb-6">
          <i class="fa-solid fa-circle-xmark text-4xl text-danger"></i>
        </div>
        <h2 class="text-2xl font-bold text-white mb-2">Payment Failed</h2>
        <p class="text-muted mb-6">We couldn't process your payment. Please check your card details and try again.</p>

        <div class="glass rounded-xl p-4 mb-6 text-left">
          <h4 class="text-sm font-semibold text-white mb-3">Common reasons:</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-circle text-[4px] text-danger"></i>
              Insufficient funds
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-circle text-[4px] text-danger"></i>
              Incorrect card information
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-circle text-[4px] text-danger"></i>
              Card expired or blocked
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-circle text-[4px] text-danger"></i>
              Network connection issue
            </li>
          </ul>
        </div>

        <div class="flex gap-3 justify-center flex-wrap">
          <button (click)="retry()" class="px-6 py-2.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2">
            <i class="fa-solid fa-rotate-right"></i> Try Again
          </button>
          <a routerLink="/home" class="px-6 py-2.5 rounded-xl border border-border text-sm text-gray-300 hover:border-primary/30 hover:text-primary transition-all flex items-center gap-2">
            <i class="fa-solid fa-house"></i> Back to Home
          </a>
        </div>
      </div>
    </div>
  `
})
export class PaymentFailedComponent {
  private router = inject(Router);

  retry(): void {
    this.router.navigate(['/checkout']);
  }
}

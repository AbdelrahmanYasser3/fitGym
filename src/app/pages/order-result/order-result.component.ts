import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

type ResultType = 'success' | 'payment-failed' | 'invalid-address';

@Component({
  selector: 'app-order-result',
  template: `
    <div class="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div class="glass rounded-2xl p-8 sm:p-10 animate-fade-in relative overflow-hidden">

        @switch (resultType()) {
          @case ('success') {
            <!-- Glow -->
            <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-primary/10 rounded-full blur-3xl"></div>
            <div class="relative z-10">
              <div class="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-bounce-in">
                <i class="fa-solid fa-check text-3xl text-black"></i>
              </div>
              <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
              <p class="text-muted mb-8">Your order has been placed successfully. We'll notify you when it's ready.</p>
              <div class="flex flex-col sm:flex-row gap-3">
                <button (click)="navigate('/meals')"
                  class="flex-1 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-utensils"></i> Order More
                </button>
                <button (click)="navigate('/home')"
                  class="flex-1 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-house"></i> Back to Home
                </button>
              </div>
            </div>
          }

          @case ('payment-failed') {
            <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-danger/10 rounded-full blur-3xl"></div>
            <div class="relative z-10">
              <div class="w-20 h-20 rounded-full bg-danger/20 border-2 border-danger flex items-center justify-center mx-auto mb-6 animate-bounce-in">
                <i class="fa-solid fa-xmark text-3xl text-danger"></i>
              </div>
              <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Payment Failed</h1>
              <p class="text-muted mb-8">We couldn't process your payment. Please check your card details and try again.</p>
              <div class="flex flex-col sm:flex-row gap-3">
                <button (click)="navigate('/cart')"
                  class="flex-1 py-3 rounded-xl bg-danger text-white font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-cart-shopping"></i> Back to Cart
                </button>
                <button (click)="navigate('/home')"
                  class="flex-1 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-house"></i> Home
                </button>
              </div>
            </div>
          }

          @case ('invalid-address') {
            <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-warning/10 rounded-full blur-3xl"></div>
            <div class="relative z-10">
              <div class="w-20 h-20 rounded-full bg-warning/20 border-2 border-warning flex items-center justify-center mx-auto mb-6 animate-bounce-in">
                <i class="fa-solid fa-location-dot text-3xl text-warning"></i>
              </div>
              <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Invalid Address</h1>
              <p class="text-muted mb-8">We couldn't verify your delivery address. Please update your profile with a valid address and try again.</p>
              <div class="flex flex-col sm:flex-row gap-3">
                <button (click)="navigate('/profile')"
                  class="flex-1 py-3 rounded-xl bg-warning text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-user"></i> Go to Profile
                </button>
                <button (click)="navigate('/home')"
                  class="flex-1 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm">
                  <i class="fa-solid fa-house"></i> Back to Home
                </button>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes bounce-in {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.1); }
      70% { transform: scale(0.9); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-fade-in { animation: fade-in 0.4s ease-out; }
    .animate-bounce-in { animation: bounce-in 0.6s ease-out; }
  `]
})
export class OrderResultComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  resultType = signal<ResultType>('success');

  ngOnInit(): void {
    const type = this.route.snapshot.paramMap.get('type') as ResultType;
    if (['success', 'payment-failed', 'invalid-address'].includes(type)) {
      this.resultType.set(type);
    }
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }
}

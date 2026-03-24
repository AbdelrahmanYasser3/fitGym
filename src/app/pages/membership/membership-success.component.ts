import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MembershipService } from '../../core/services/membership.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-membership-success',
  template: `
    <div class="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div class="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden animate-fade-in">
        <!-- Glow -->
        <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-primary/10 rounded-full blur-3xl"></div>

        <div class="relative z-10">
          <!-- Success Icon -->
          <div class="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-bounce-in">
            <i class="fa-solid fa-check text-3xl text-black"></i>
          </div>

          <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Welcome to ActFit!</h1>
          <p class="text-muted mb-8">Your subscription is now active. Start your fitness journey today!</p>

          <!-- Reward Section -->
          <div class="bg-surface rounded-xl p-5 mb-8 border border-border">
            <div class="flex items-center justify-center gap-2 mb-3">
              <i class="fa-solid fa-gift text-primary"></i>
              <h3 class="text-sm font-semibold text-white">Your Reward</h3>
            </div>
            <p class="text-xs text-muted mb-3">Use this code on your next meal order</p>
            <div class="flex items-center justify-center gap-3 bg-card rounded-xl p-3 border border-border">
              <code class="text-lg font-bold text-primary tracking-widest">{{ rewardCode }}</code>
              <button (click)="copyCode()" class="p-2 rounded-lg hover:bg-primary/10 transition-colors group">
                <i class="text-sm transition-colors" [class]="copied() ? 'fa-solid fa-check text-primary' : 'fa-regular fa-copy text-muted group-hover:text-primary'"></i>
              </button>
            </div>
            <p class="text-xs text-muted mt-3">
              <i class="fa-regular fa-clock mr-1"></i>
              Expires in 30 days
            </p>
          </div>

          <!-- Buttons -->
          <div class="flex flex-col sm:flex-row gap-3">
            <button (click)="useDiscount()"
              class="flex-1 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
              <i class="fa-solid fa-utensils"></i>
              Use Discount
            </button>
            <button (click)="goHome()"
              class="flex-1 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm">
              <i class="fa-solid fa-house"></i>
              Back to Home
            </button>
          </div>
        </div>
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
export class MembershipSuccessComponent {
  private router = inject(Router);
  private toastService = inject(ToastService);

  rewardCode = 'NEWMEMBER15';
  copied = signal(false);

  copyCode(): void {
    navigator.clipboard.writeText(this.rewardCode).then(() => {
      this.copied.set(true);
      this.toastService.success('Discount code copied!');
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  useDiscount(): void {
    this.router.navigate(['/meals']);
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}

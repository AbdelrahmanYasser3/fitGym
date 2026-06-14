import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-black relative overflow-hidden px-4 py-8">
      <!-- Background -->
      <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
             alt="Gym background" class="w-full h-full object-cover opacity-15 blur-sm" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
      </div>

      <!-- Register Card -->
      <div class="relative z-10 w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-3 mb-4">
            <div class="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center font-bold text-black text-lg">AF</div>
          </div>
          <h1 class="text-3xl font-bold text-white">Create Account</h1>
          <p class="text-muted mt-2">Join ActFit and start your fitness journey</p>
        </div>

        <div class="glass rounded-2xl p-8">
          @if (error()) {
            <div class="mb-6 p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm flex items-center gap-2">
              <i class="fa-solid fa-circle-exclamation"></i>{{ error() }}
            </div>
          }

          <form (ngSubmit)="onRegister()">
            <!-- Full Name -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-user"></i></span>
                <input type="text" [(ngModel)]="fullName" name="fullName"
                  placeholder="John Doe"
                  class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
              </div>
            </div>

            <!-- Email -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-envelope"></i></span>
                <input type="email" [(ngModel)]="email" name="email"
                  placeholder="you&#64;example.com"
                  class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
              </div>
            </div>

            <!-- Phone -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-phone"></i></span>
                <input type="tel" [(ngModel)]="phone" name="phone"
                  placeholder="+20 123 456 7890"
                  class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
              </div>
            </div>

            <!-- Password -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-lock"></i></span>
                <input [type]="showPassword() ? 'text' : 'password'" [(ngModel)]="password" name="password"
                  placeholder="Create a strong password"
                  class="w-full pl-12 pr-12 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                <button type="button" (click)="showPassword.set(!showPassword())"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
                  <i [class]="showPassword() ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Confirm Password -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-lock"></i></span>
                <input [type]="showConfirmPassword() ? 'text' : 'password'" [(ngModel)]="confirmPassword" name="confirmPassword"
                  placeholder="Confirm your password"
                  class="w-full pl-12 pr-12 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                <button type="button" (click)="showConfirmPassword.set(!showConfirmPassword())"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
                  <i [class]="showConfirmPassword() ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Register button -->
            <button type="submit" [disabled]="loading()"
              class="w-full py-3 px-6 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              @if (loading()) {
                <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                Creating account...
              } @else {
                <i class="fa-solid fa-user-plus"></i>
                Create Account
              }
            </button>
          </form>

          <!-- Login link -->
          <p class="text-center text-sm text-gray-400 mt-6">
            Already have an account?
            <a routerLink="/login" class="text-primary hover:text-primary-light font-medium transition-colors"> Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  fullName = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  loading = signal(false);
  error = signal('');

  async onRegister(): Promise<void> {
    this.error.set('');

    if (!this.fullName || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      this.error.set('Please fill in all fields.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    if (this.password.length < 6) {
      this.error.set('Password must be at least 6 characters.');
      return;
    }

    this.loading.set(true);
    await new Promise(r => setTimeout(r, 1000));

    const success = this.auth.register({
      fullName: this.fullName,
      email: this.email,
      phone: this.phone,
      password: this.password,
    });

    this.loading.set(false);
    if (success) {
      this.router.navigate(['/home']);
    }
  }
}

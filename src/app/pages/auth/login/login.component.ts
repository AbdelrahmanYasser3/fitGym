import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-black relative overflow-hidden px-4">
      <!-- Background -->
      <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
             alt="Gym background" class="w-full h-full object-cover opacity-20 blur-sm" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
      </div>

      <!-- Login Card -->
      <div class="relative z-10 w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-3 mb-4">
            <div class="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center font-bold text-black text-lg">AF</div>
          </div>
          <h1 class="text-3xl font-bold text-white">Welcome back</h1>
          <p class="text-muted mt-2">Sign in to your ActFit account</p>
        </div>

        <div class="glass rounded-2xl p-8">
          @if (error()) {
            <div class="mb-6 p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm flex items-center gap-2">
              <i class="fa-solid fa-circle-exclamation"></i>{{ error() }}
            </div>
          }

          <form (ngSubmit)="onLogin()">
            <!-- Email -->
            <div class="mb-5">
              <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
                  <i class="fa-solid fa-envelope"></i>
                </span>
                <input type="email" [(ngModel)]="email" name="email"
                  placeholder="you&#64;example.com"
                  class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
              </div>
            </div>

            <!-- Password -->
            <div class="mb-5">
              <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
                  <i class="fa-solid fa-lock"></i>
                </span>
                <input [type]="showPassword() ? 'text' : 'password'" [(ngModel)]="password" name="password"
                  placeholder="Enter your password"
                  class="w-full pl-12 pr-12 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                <button type="button" (click)="showPassword.set(!showPassword())"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
                  <i [class]="showPassword() ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Remember me -->
            <div class="flex items-center justify-between mb-6">
              <label class="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe"
                  class="w-4 h-4 rounded border-border bg-surface text-primary focus:ring-primary/30 accent-primary" />
                <span class="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
              </label>
              <a href="#" class="text-sm text-primary hover:text-primary-light transition-colors">Forgot password?</a>
            </div>

            <!-- Login button -->
            <button type="submit" [disabled]="loading()"
              class="w-full py-3 px-6 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              @if (loading()) {
                <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                Signing in...
              } @else {
                <i class="fa-solid fa-right-to-bracket"></i>
                Sign In
              }
            </button>
          </form>

          <!-- Divider -->
          <div class="flex items-center gap-4 my-6">
            <div class="flex-1 h-px bg-border"></div>
            <span class="text-xs text-muted">OR</span>
            <div class="flex-1 h-px bg-border"></div>
          </div>

          <!-- Admin quick login -->
          <button (click)="loginAsAdmin()"
            class="w-full py-3 px-6 rounded-xl bg-surface border border-border text-gray-300 font-medium hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-2">
            <i class="fa-solid fa-shield-halved"></i>
            Login as Admin
          </button>

          <!-- Sign up link -->
          <p class="text-center text-sm text-gray-400 mt-6">
            Don't have an account?
            <a routerLink="/register" class="text-primary hover:text-primary-light font-medium transition-colors"> Sign up</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  rememberMe = false;
  showPassword = signal(false);
  loading = signal(false);
  error = signal('');

  async onLogin(): Promise<void> {
    this.error.set('');
    if (!this.email || !this.password) {
      this.error.set('Please fill in all fields.');
      return;
    }

    this.loading.set(true);
    await new Promise(r => setTimeout(r, 800));

    const success = this.auth.login({
      email: this.email,
      password: this.password,
      rememberMe: this.rememberMe,
    });

    this.loading.set(false);
    if (success) {
      this.router.navigate(['/home']);
    } else {
      this.error.set('Invalid email or password.');
    }
  }

  loginAsAdmin(): void {
    this.auth.loginAsAdmin();
    this.router.navigate(['/admin/dashboard']);
  }
}

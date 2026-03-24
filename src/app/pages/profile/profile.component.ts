import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { MembershipService } from '../../core/services/membership.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      @if (user(); as u) {
        <!-- User Card -->
        <div class="glass rounded-2xl p-6 sm:p-8 mb-8 relative overflow-hidden">
          <div class="absolute -top-20 -right-20 w-40 h-40 bg-primary/8 rounded-full blur-3xl"></div>
          <div class="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <!-- Avatar -->
            <div class="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl text-black font-bold flex-none">
              {{ u.fullName.charAt(0) }}
            </div>
            <div class="flex-1 min-w-0">
              <h1 class="text-2xl font-bold text-white mb-1">{{ u.fullName }}</h1>
              <p class="text-sm text-muted mb-2">{{ u.email }}</p>
              <!-- Plan Badge -->
              @if (subscription(); as sub) {
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary">
                  <i class="fa-solid fa-crown"></i>
                  {{ sub.planName }} Plan
                </span>
              } @else {
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface border border-border text-muted">
                  <i class="fa-regular fa-circle-xmark"></i>
                  No Active Plan
                </span>
              }
            </div>
            <button (click)="logout()"
              class="px-5 py-2.5 rounded-xl bg-danger/10 text-danger text-sm font-medium hover:bg-danger/20 transition-colors flex items-center gap-2 flex-none">
              <i class="fa-solid fa-right-from-bracket"></i>
              Logout
            </button>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-1 mb-6 p-1 bg-surface rounded-xl w-fit">
          <button (click)="activeTab.set('personal')"
            class="px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
            [class]="activeTab() === 'personal' ? 'gradient-primary text-black' : 'text-muted hover:text-white'">
            <i class="fa-solid fa-user mr-2"></i>Personal Info
          </button>
          <button (click)="activeTab.set('subscription')"
            class="px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
            [class]="activeTab() === 'subscription' ? 'gradient-primary text-black' : 'text-muted hover:text-white'">
            <i class="fa-solid fa-id-card mr-2"></i>Subscription
          </button>
        </div>

        <!-- Tab Content -->
        @switch (activeTab()) {
          @case ('personal') {
            <div class="glass rounded-2xl p-6 sm:p-8 animate-fade-in">
              <h2 class="text-lg font-bold text-white mb-6">Personal Information</h2>
              <form [formGroup]="profileForm" class="space-y-5">
                <div class="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Full Name</label>
                    <input formControlName="fullName" type="text"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                    @if (profileForm.get('fullName')?.touched && profileForm.get('fullName')?.invalid) {
                      <p class="text-xs text-danger mt-1">Name is required</p>
                    }
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Email</label>
                    <input formControlName="email" type="email"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                    @if (profileForm.get('email')?.touched && profileForm.get('email')?.invalid) {
                      <p class="text-xs text-danger mt-1">Valid email is required</p>
                    }
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Phone</label>
                    <input formControlName="phone" type="tel"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-400 mb-2">Location</label>
                    <input formControlName="location" type="text" placeholder="City, Country"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-medium text-gray-400 mb-2">National ID</label>
                    <input formControlName="nationalId" type="text" placeholder="Enter your ID"
                      class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  </div>
                </div>
                <div class="pt-2">
                  <button (click)="saveProfile()" [disabled]="saving()"
                    class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 text-sm disabled:opacity-50">
                    @if (saving()) {
                      <div class="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                      Saving...
                    } @else {
                      <i class="fa-solid fa-floppy-disk"></i>
                      Save Changes
                    }
                  </button>
                </div>
              </form>
            </div>
          }

          @case ('subscription') {
            <div class="glass rounded-2xl p-6 sm:p-8 animate-fade-in">
              @if (subscription(); as sub) {
                <!-- Active Subscription -->
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-lg font-bold text-white">Your Subscription</h2>
                  <span class="px-3 py-1 rounded-full text-xs font-semibold"
                    [class]="sub.status === 'active' ? 'bg-primary/15 text-primary' : 'bg-danger/15 text-danger'">
                    {{ sub.status === 'active' ? 'Active' : 'Expired' }}
                  </span>
                </div>

                <div class="bg-surface rounded-xl p-5 border border-border mb-6">
                  <div class="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p class="text-xs text-muted mb-1">Plan</p>
                      <p class="text-sm font-semibold text-white">{{ sub.planName }} Plan</p>
                    </div>
                    <div>
                      <p class="text-xs text-muted mb-1">Price</p>
                      <p class="text-sm font-semibold text-primary">\${{ sub.price }}/month</p>
                    </div>
                    <div>
                      <p class="text-xs text-muted mb-1">Start Date</p>
                      <p class="text-sm font-medium text-white">{{ sub.startDate }}</p>
                    </div>
                    <div>
                      <p class="text-xs text-muted mb-1">End Date</p>
                      <p class="text-sm font-medium text-white">{{ sub.endDate }}</p>
                    </div>
                  </div>
                </div>

                <h3 class="text-sm font-semibold text-white mb-3">Plan Features</h3>
                <ul class="space-y-2.5 mb-6">
                  @for (feature of sub.features; track feature) {
                    <li class="flex items-start gap-3 text-sm">
                      <i class="fa-solid fa-circle-check text-primary mt-0.5 text-xs"></i>
                      <span class="text-gray-300">{{ feature }}</span>
                    </li>
                  }
                </ul>

                <button (click)="upgradePlan()"
                  class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 text-sm">
                  <i class="fa-solid fa-arrow-up"></i>
                  Upgrade Plan
                </button>
              } @else {
                <!-- No Active Membership -->
                <div class="text-center py-10">
                  <div class="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-5">
                    <i class="fa-solid fa-id-card text-3xl text-muted"></i>
                  </div>
                  <h2 class="text-xl font-bold text-white mb-2">No Active Membership</h2>
                  <p class="text-muted mb-6 text-sm">Subscribe to a plan to unlock exclusive features</p>
                  <button (click)="browsePlans()"
                    class="px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] inline-flex items-center gap-2 text-sm">
                    <i class="fa-solid fa-crown"></i>
                    Browse Plans
                  </button>
                </div>
              }
            </div>
          }
        }
      }
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fade-in 0.3s ease-out; }
  `]
})
export class ProfileComponent {
  private authService = inject(AuthService);
  private membershipService = inject(MembershipService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  user = this.authService.user;
  subscription = this.membershipService.subscription;
  activeTab = signal<'personal' | 'subscription'>('personal');
  saving = signal(false);

  profileForm: FormGroup = this.fb.group({
    fullName: [this.user()?.fullName || '', Validators.required],
    email: [this.user()?.email || '', [Validators.required, Validators.email]],
    phone: [this.user()?.phone || ''],
    location: ['Cairo, Egypt'],
    nationalId: [''],
  });

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    setTimeout(() => {
      this.saving.set(false);
      this.toastService.success('Profile updated successfully!');
    }, 1200);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  upgradePlan(): void {
    this.router.navigate(['/membership']);
  }

  browsePlans(): void {
    this.router.navigate(['/membership']);
  }
}

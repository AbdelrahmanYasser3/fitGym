import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { SubscriptionService } from '../../core/services/subscription.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-white mb-1">My Profile</h1>
        <p class="text-muted">Manage your personal information and subscriptions</p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <!-- Personal Info -->
        <div class="glass p-6 rounded-2xl">
          <h3 class="text-lg font-semibold text-white mb-5 flex items-center gap-2">
            <i class="fa-solid fa-user text-primary"></i> Personal Info
          </h3>
          <form [formGroup]="profileForm" (ngSubmit)="save()">
            <div class="mb-4">
              <label class="block text-sm text-muted mb-2">Full Name</label>
              <input formControlName="fullName" placeholder="Your name" class="w-full input" />
              @if (profileForm.get('fullName')?.touched && profileForm.get('fullName')?.invalid) {
                <p class="text-xs text-danger mt-1">Name is required</p>
              }
            </div>

            <div class="mb-4">
              <label class="block text-sm text-muted mb-2">Email</label>
              <input formControlName="email" placeholder="you@example.com" class="w-full input" />
              @if (profileForm.get('email')?.touched && profileForm.get('email')?.invalid) {
                <p class="text-xs text-danger mt-1">Valid email is required</p>
              }
            </div>

            <div class="mb-4">
              <label class="block text-sm text-muted mb-2">Phone</label>
              <input formControlName="phone" placeholder="+20 123 456 7890" class="w-full input" />
            </div>

            <div class="mb-5">
              <label class="block text-sm text-muted mb-2">Location</label>
              <input formControlName="location" placeholder="City, Country" class="w-full input" />
            </div>

            <button type="submit" [disabled]="saving()"
              class="w-full py-2.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
              @if (saving()) {
                <div class="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                Saving...
              } @else {
                <i class="fa-solid fa-check"></i> Save Changes
              }
            </button>
          </form>
        </div>

        <!-- Subscription -->
        <div class="space-y-6">
          <div class="glass p-6 rounded-2xl">
            <h3 class="text-lg font-semibold text-white mb-5 flex items-center gap-2">
              <i class="fa-solid fa-crown text-primary"></i> Subscription
            </h3>

            @if (hasPlan()) {
              <div class="p-4 rounded-xl bg-surface mb-3">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs text-muted">Membership</p>
                  <span class="px-2.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">Active</span>
                </div>
                <h4 class="text-lg font-bold text-white">{{ subscription().selectedPlan?.name }}</h4>
                <p class="text-sm text-primary">\${{ subscription().selectedPlan?.price }} / month</p>
              </div>
            }

            @if (hasCoach()) {
              <div class="p-4 rounded-xl bg-surface mb-3">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs text-muted">Personal Coach</p>
                  <span class="px-2.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">Active</span>
                </div>
                <h4 class="text-lg font-bold text-white">{{ subscription().selectedCoach?.name }}</h4>
                <p class="text-sm text-primary">\${{ subscription().selectedCoach?.monthlyPrice }} / month</p>
              </div>
            }

            @if (!hasPlan() && !hasCoach()) {
              <div class="text-center py-8">
                <div class="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-4">
                  <i class="fa-solid fa-medal text-2xl text-muted"></i>
                </div>
                <p class="text-sm text-muted mb-1">No active subscription</p>
                <p class="text-xs text-muted">Subscribe to a membership plan or coach to get started</p>
                <a href="/membership-plans" class="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                  <i class="fa-solid fa-bolt"></i> View Plans
                </a>
              </div>
            }
          </div>

          <!-- Membership Status -->
          <div class="glass p-6 rounded-2xl">
            <h3 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-chart-line text-primary"></i> Membership Status
            </h3>
            <div class="flex items-center justify-between mb-3">
              <span class="text-sm text-gray-300">Status</span>
              <span class="px-3 py-1 rounded-full text-xs font-semibold"
                [class]="membershipStatus() === 'active' ? 'bg-primary/15 text-primary' : 'bg-danger/15 text-danger'">
                {{ membershipStatus() === 'active' ? 'Active' : membershipStatus() === 'expired' ? 'Expired' : 'None' }}
              </span>
            </div>
            @if (membershipStatus() === 'active') {
              <div class="w-full h-2.5 rounded-full bg-surface overflow-hidden mb-2">
                <div class="h-full rounded-full gradient-primary transition-all duration-1000"
                  [style.width.%]="membershipProgress()"></div>
              </div>
              <p class="text-xs text-muted">{{ membershipProgress() }}% of membership period used</p>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private subscriptionService = inject(SubscriptionService);
  private toast = inject(ToastService);

  saving = signal(false);

  profileForm = this.fb.group({
    fullName: [this.auth.user()?.fullName || '', Validators.required],
    email: [this.auth.user()?.email || '', [Validators.required, Validators.email]],
    phone: [this.auth.user()?.phone || ''],
    location: [this.auth.user()?.location || '']
  });

  subscription = () => this.subscriptionService.getSubscription();
  membershipStatus = () => this.auth.user()?.membershipStatus ?? 'none';
  membershipProgress = () => this.auth.user()?.membershipProgress ?? 0;

  hasPlan() { return !!this.subscription().selectedPlan; }
  hasCoach() { return !!this.subscription().selectedCoach; }

  save(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    setTimeout(() => {
      const values = this.profileForm.value;
      this.auth.updateUser({
        fullName: values.fullName ?? undefined,
        email: values.email ?? undefined,
        phone: values.phone ?? undefined,
        location: values.location ?? undefined,
      });
      this.saving.set(false);
      this.toast.success('Profile updated successfully!');
    }, 500);
  }
}

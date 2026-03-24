import { Injectable, signal, computed } from '@angular/core';
import { MembershipPlan, Subscription } from '../models/membership.model';

@Injectable({ providedIn: 'root' })
export class MembershipService {
  private plans = signal<MembershipPlan[]>([
    {
      id: 'basic',
      name: 'Basic',
      icon: 'fa-solid fa-dumbbell',
      price: 29,
      period: 'month',
      featured: false,
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Free Wi-Fi',
        '2 group classes/week',
        'Basic fitness assessment',
      ],
      ctaText: 'Get Started',
    },
    {
      id: 'gold',
      name: 'Gold',
      icon: 'fa-solid fa-crown',
      price: 59,
      period: 'month',
      featured: true,
      features: [
        'All Basic features',
        'Unlimited group classes',
        'Personal trainer (2x/month)',
        'Nutrition plan',
        'Sauna & steam room',
        'Guest pass (1/month)',
        'Priority booking',
      ],
      ctaText: 'Join Now',
    },
    {
      id: 'platinum',
      name: 'Platinum',
      icon: 'fa-solid fa-gem',
      price: 99,
      period: 'month',
      featured: false,
      features: [
        'All Gold features',
        'Unlimited personal training',
        'Custom meal plans',
        'Recovery zone access',
        'VIP lounge access',
        'Unlimited guest passes',
        'Priority event access',
        '24/7 gym access',
      ],
      ctaText: 'Go Premium',
    },
  ]);

  private activeSubscription = signal<Subscription | null>(null);

  allPlans = this.plans.asReadonly();
  subscription = this.activeSubscription.asReadonly();

  hasActiveSubscription = computed(() => {
    const sub = this.activeSubscription();
    return sub !== null && sub.status === 'active';
  });

  getPlanById(id: string): MembershipPlan | undefined {
    return this.plans().find(p => p.id === id);
  }

  subscribe(planId: string): Subscription {
    const plan = this.getPlanById(planId);
    if (!plan) throw new Error('Plan not found');

    const now = new Date();
    const end = new Date(now);
    end.setMonth(end.getMonth() + 1);

    const sub: Subscription = {
      planId: plan.id,
      planName: plan.name,
      startDate: now.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0],
      features: plan.features,
      price: plan.price,
      status: 'active',
    };

    this.activeSubscription.set(sub);
    return sub;
  }

  cancelSubscription(): void {
    const sub = this.activeSubscription();
    if (sub) {
      this.activeSubscription.set({ ...sub, status: 'cancelled' });
    }
  }
}

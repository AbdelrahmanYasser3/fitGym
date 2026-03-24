import { Injectable, signal } from '@angular/core';
import { MembershipPlan } from '../models/membership.model';
import { Coach } from '../models/coach.model';

export interface ActiveSubscription {
  type: 'membership' | 'coach';
  planName?: string;
  coachName?: string;
  startDate: string;
  endDate: string;
  features?: string[];
  price: number;
  status: 'active' | 'expired' | 'cancelled';
}

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService {
  selectedPlan = signal<MembershipPlan | null>(null);
  selectedCoach = signal<Coach | null>(null);
  activeSubscription = signal<ActiveSubscription | null>(null);

  setPlan(plan: MembershipPlan): void {
    this.selectedPlan.set(plan);
    this.selectedCoach.set(null); // Clear coach if selecting a plan
  }

  setCoach(coach: Coach): void {
    this.selectedCoach.set(coach);
    this.selectedPlan.set(null); // Clear plan if selecting a coach
  }

  clearSelection(): void {
    this.selectedPlan.set(null);
    this.selectedCoach.set(null);
  }

  processPayment(): boolean {
    const plan = this.selectedPlan();
    const coach = this.selectedCoach();

    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setMonth(today.getMonth() + 1);

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    if (plan) {
      this.activeSubscription.set({
        type: 'membership',
        planName: plan.name,
        startDate: formatDate(today),
        endDate: formatDate(nextMonth),
        features: plan.features,
        price: plan.price,
        status: 'active'
      });
      return true;
    } else if (coach) {
      this.activeSubscription.set({
        type: 'coach',
        coachName: coach.name,
        startDate: formatDate(today),
        endDate: formatDate(nextMonth),
        price: 150, // Default generic monthly price for coaches as per requirements "monthly plan"
        status: 'active'
      });
      return true;
    }

    return false;
  }
}

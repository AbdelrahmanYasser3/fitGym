import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Coach } from '../models/coach.model';

export interface Plan {
  id: string;
  name: string;
  price: number;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private selectedPlanSubject = new BehaviorSubject<Plan | null>(null);
  private selectedCoachSubject = new BehaviorSubject<Coach | null>(null);
  private userSubscriptionSubject = new BehaviorSubject<any | null>(null);

  selectedPlan$ = this.selectedPlanSubject.asObservable();
  selectedCoach$ = this.selectedCoachSubject.asObservable();
  userSubscription$ = this.userSubscriptionSubject.asObservable();

  setPlan(plan: Plan) {
    this.selectedPlanSubject.next(plan);
    this.selectedCoachSubject.next(null);
  }

  setCoach(coach: Coach) {
    this.selectedCoachSubject.next(coach);
    this.selectedPlanSubject.next(null);
  }

  getSubscription() {
    return {
      selectedPlan: this.selectedPlanSubject.getValue(),
      selectedCoach: this.selectedCoachSubject.getValue(),
      userSubscription: this.userSubscriptionSubject.getValue(),
    };
  }

  clearSubscription() {
    this.selectedPlanSubject.next(null);
    this.selectedCoachSubject.next(null);
    this.userSubscriptionSubject.next(null);
  }

  confirmSubscription(payload: any) {
    this.userSubscriptionSubject.next(payload);
  }
}

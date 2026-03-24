export interface MembershipPlan {
  id: string;
  name: string;
  icon: string;
  price: number;
  period: string;
  featured: boolean;
  features: string[];
  ctaText: string;
}

export interface Subscription {
  planId: string;
  planName: string;
  startDate: string;
  endDate: string;
  features: string[];
  price: number;
  status: 'active' | 'expired' | 'cancelled';
}

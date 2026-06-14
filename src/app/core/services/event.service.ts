import { Injectable, signal } from '@angular/core';
import { GymEvent } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private events = signal<GymEvent[]>([
    {
      id: 1, title: 'CrossFit Championship', description: 'Annual CrossFit competition open to all levels. Compete in timed workouts, strength challenges, and endurance events. Prizes for top 3 in each category.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
      date: '2026-04-15', time: '09:00 AM', location: 'Main Arena', capacity: 50, registered: 42, status: 'available', category: 'Competition', price: 25
    },
    {
      id: 2, title: 'Yoga & Meditation Retreat', description: 'A full-day wellness retreat featuring sunrise yoga, guided meditation, and mindfulness workshops. Perfect for all experience levels.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
      date: '2026-04-20', time: '06:00 AM', location: 'Wellness Center', capacity: 30, registered: 30, status: 'fully-booked', category: 'Wellness', price: 35
    },
    {
      id: 3, title: 'Marathon Training Camp', description: 'Prepare for the city marathon with expert coaches. Includes running technique, pacing, nutrition planning, and recovery strategies.',
      image: 'https://images.unsplash.com/photo-1461896836934-bd45ba8aab7e?w=600&h=400&fit=crop',
      date: '2026-05-01', time: '05:30 AM', location: 'Outdoor Track', capacity: 40, registered: 18, status: 'available', category: 'Running', price: 20
    },
    {
      id: 4, title: 'Nutrition Workshop', description: 'Learn meal prepping, macro counting, and sustainable eating habits from certified nutritionists.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
      date: '2026-05-10', time: '10:00 AM', location: 'Conference Room B', capacity: 25, registered: 12, status: 'available', category: 'Workshop', price: 15
    },
    {
      id: 5, title: 'Powerlifting Seminar', description: 'Master the big three lifts — squat, bench, deadlift — with national-level coaches. Includes form analysis and programming tips.',
      image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop',
      date: '2026-05-18', time: '02:00 PM', location: 'Strength Zone', capacity: 20, registered: 20, status: 'fully-booked', category: 'Strength', price: 30
    },
    {
      id: 6, title: 'Outdoor Hiking Trip', description: 'Full-day mountain hiking adventure with guided trails. Includes transport, lunch, and professional photography.',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop',
      date: '2026-06-01', time: '07:00 AM', location: 'Mountain Base Camp', capacity: 35, registered: 22, status: 'available', category: 'Trip', price: 45
    },
  ]);

  allEvents = this.events.asReadonly();

  getEventById(id: number): GymEvent | undefined {
    return this.events().find(e => e.id === id);
  }

  registerForEvent(eventId: number): boolean {
    const event = this.events().find(e => e.id === eventId);
    if (event && event.status === 'available' && event.registered < event.capacity) {
      this.events.set(this.events().map(e => {
        if (e.id === eventId) {
          const newRegistered = e.registered + 1;
          return {
            ...e,
            registered: newRegistered,
            status: newRegistered >= e.capacity ? 'fully-booked' as const : 'available' as const
          };
        }
        return e;
      }));
      return true;
    }
    return false;
  }

  addEvent(event: Omit<GymEvent, 'id'>): void {
    const newEvent = { ...event, id: Math.max(...this.events().map(e => e.id)) + 1 };
    this.events.set([...this.events(), newEvent as GymEvent]);
  }

  updateEvent(updated: GymEvent): void {
    this.events.set(this.events().map(e => e.id === updated.id ? updated : e));
  }

  deleteEvent(id: number): void {
    this.events.set(this.events().filter(e => e.id !== id));
  }
}

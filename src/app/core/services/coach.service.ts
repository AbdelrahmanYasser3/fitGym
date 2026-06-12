import { Injectable, signal } from '@angular/core';
import { Coach } from '../models/coach.model';

@Injectable({ providedIn: 'root' })
export class CoachService {
  private coaches = signal<Coach[]>([
    {
      id: 1, name: 'Marcus Johnson', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop',
      specialization: 'Strength & Conditioning', experience: 8, bio: 'NSCA certified strength coach with 8 years of experience training athletes from beginners to professionals. Specializes in powerlifting and Olympic lifting techniques.',
      rating: 4.9, clients: 120, certifications: ['NSCA-CSCS', 'USAW Level 2', 'CPR/AED'], availability: 'Mon-Fri, 6AM-2PM', monthlyPrice: 79
    },
    {
      id: 2, name: 'Sarah Williams', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
      specialization: 'Yoga & Flexibility', experience: 12, bio: 'Registered Yoga Teacher with over 12 years of practice. Combines traditional yoga with modern flexibility science for optimal mobility and wellness.',
      rating: 4.8, clients: 200, certifications: ['RYT-500', 'Yoga Alliance', 'Meditation Teacher'], availability: 'Mon-Sat, 7AM-12PM', monthlyPrice: 59
    },
    {
      id: 3, name: 'David Park', image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=400&h=400&fit=crop',
      specialization: 'CrossFit & HIIT', experience: 6, bio: '6x CrossFit Games regional qualifier and certified CF-L3 trainer. Known for creative and challenging WODs that push limits while maintaining safety.',
      rating: 4.7, clients: 85, certifications: ['CF-L3', 'First Aid', 'Sports Nutrition'], availability: 'Mon-Fri, 8AM-6PM', monthlyPrice: 69
    },
    {
      id: 4, name: 'Elena Rodriguez', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop',
      specialization: 'Nutrition & Weight Loss', experience: 10, bio: 'Certified nutritionist and weight management specialist. Has helped over 500 clients achieve sustainable body transformations through science-backed methods.',
      rating: 4.9, clients: 350, certifications: ['RDN', 'ISSN-SNS', 'ACE Health Coach'], availability: 'Tue-Sat, 9AM-5PM', monthlyPrice: 89
    },
    {
      id: 5, name: 'James Mitchell', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop',
      specialization: 'Boxing & MMA', experience: 15, bio: 'Former professional boxer with 15 years of martial arts experience. Trains fighters at all levels and offers boxing fitness classes.',
      rating: 4.8, clients: 95, certifications: ['USA Boxing Coach', 'MMA Conditioning', 'CPR/AED'], availability: 'Mon-Sat, 10AM-8PM', monthlyPrice: 99
    },
    {
      id: 6, name: 'Lisa Chen', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
      specialization: 'Pilates & Rehabilitation', experience: 9, bio: 'Certified Pilates instructor and rehabilitation specialist. Focuses on injury prevention, core stabilization, and post-surgery recovery programs.',
      rating: 4.7, clients: 160, certifications: ['PMA-CPT', 'ACSM-CEP', 'Physical Therapy Aide'], availability: 'Mon-Fri, 7AM-3PM', monthlyPrice: 65
    },
  ]);

  allCoaches = this.coaches.asReadonly();
// id =7  6 === id ? true : false
  getCoachById(id: number): Coach | undefined {
    return this.coaches().find(c => c.id === id);
  }

  addCoach(coach: Omit<Coach, 'id'>): void {
    const newCoach = { ...coach, id: Math.max(...this.coaches().map(c => c.id)) + 1 };
    this.coaches.set([...this.coaches(), newCoach as Coach]);
  }

  updateCoach(updated: Coach): void {
    this.coaches.set(this.coaches().map(c => c.id === updated.id ? updated : c));
  }

  deleteCoach(id: number): void {
    this.coaches.set(this.coaches().filter(c => c.id !== id));
  }
}

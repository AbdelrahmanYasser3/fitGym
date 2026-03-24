import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { MealService } from '../../core/services/meal.service';
import { EventService } from '../../core/services/event.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-cover bg-center bg-no-repeat" style="background-image: url('https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?cs=srgb&dl=pexels-willpicturethis-1954524.jpg&fm=jpg');">
      <div class="absolute inset-0 bg-black/80"></div>
      <div class="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
        <div class="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <i class="fa-solid fa-fire"></i> Welcome back
            </div>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Hello, <span class="text-primary">{{ userName() }}</span>
            </h1>
            <p class="text-lg text-gray-400 mb-8 max-w-md">Track your progress, book events, order healthy meals, and get AI-powered coaching — all in one place.</p>

            <!-- Membership card -->
            <div class="glass rounded-2xl p-6 max-w-md mb-6">
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm font-medium text-gray-300">Membership Status</span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold"
                  [class]="membershipStatus() === 'active' ? 'bg-primary/15 text-primary' : 'bg-danger/15 text-danger'">
                  {{ membershipStatus() === 'active' ? 'Active' : 'Expired' }}
                </span>
              </div>
              <div class="w-full h-3 rounded-full bg-surface overflow-hidden mb-2">
                <div class="h-full rounded-full gradient-primary transition-all duration-1000"
                  [style.width.%]="membershipProgress()"></div>
              </div>
              <p class="text-xs text-muted">{{ membershipProgress() }}% of membership period used</p>
            </div>

            <a routerLink="/meals"
              class="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]">
              <i class="fa-solid fa-bolt"></i>
              Subscribe to gym access
            </a>
          </div>

          <!-- Stats cards -->
          <div class="grid grid-cols-2 gap-4">
            @for (stat of stats; track stat.label) {
              <div class="glass rounded-2xl p-5 hover:border-primary/20 transition-all duration-300 group">
                <div class="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <i [class]="stat.icon + ' text-primary text-lg'"></i>
                </div>
                <p class="text-2xl font-bold text-white">{{ stat.value }}</p>
                <p class="text-sm text-muted">{{ stat.label }}</p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- Recommended Meals -->
    <section class="py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl sm:text-3xl font-bold text-white">Recommended Meals</h2>
            <p class="text-muted mt-1">Fuel your body with nutritious options</p>
          </div>
          <a routerLink="/meals" class="flex items-center gap-2 text-primary hover:text-primary-light text-sm font-medium transition-colors">
            View All <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div class="flex gap-5 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory">
          @for (meal of meals(); track meal.id) {
            <div class="flex-none w-72 sm:w-80 snap-start">
              <div class="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/5">
                <div class="relative h-48 overflow-hidden">
                  <img [src]="meal.image" [alt]="meal.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-xs font-medium text-primary">
                    {{ meal.category }}
                  </div>
                </div>
                <div class="p-5">
                  <h3 class="text-lg font-semibold text-white mb-3">{{ meal.name }}</h3>
                  <div class="flex items-center gap-4 mb-4">
                    <span class="text-xs text-muted"><i class="fa-solid fa-fire text-orange-400 mr-1"></i>{{ meal.calories }} cal</span>
                    <span class="text-xs text-muted"><i class="fa-solid fa-drumstick-bite text-red-400 mr-1"></i>{{ meal.protein }}g</span>
                    <span class="text-xs text-muted"><i class="fa-solid fa-wheat-awn text-yellow-400 mr-1"></i>{{ meal.carbs }}g</span>
                  </div>
                  <a routerLink="/meals"
                    class="w-full py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors flex items-center justify-center gap-2">
                    <i class="fa-solid fa-eye"></i> View Item
                  </a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Events Section -->
    <section class="py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl sm:text-3xl font-bold text-white">Upcoming Events</h2>
            <p class="text-muted mt-1">Join exciting fitness events and trips</p>
          </div>
          <a routerLink="/events" class="flex items-center gap-2 text-primary hover:text-primary-light text-sm font-medium transition-colors">
            View All <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          @for (event of events(); track event.id) {
            <div class="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/5">
              <div class="relative h-44 overflow-hidden">
                <img [src]="event.image" [alt]="event.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute top-3 right-3">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold"
                    [class]="event.status === 'available' ? 'bg-primary/90 text-black' : 'bg-danger/90 text-white'">
                    {{ event.status === 'available' ? 'Available' : 'Fully Booked' }}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <h3 class="text-lg font-semibold text-white mb-2">{{ event.title }}</h3>
                <div class="flex items-center gap-4 mb-4 text-sm text-muted">
                  <span><i class="fa-solid fa-calendar mr-1.5 text-primary"></i>{{ event.date }}</span>
                  <span><i class="fa-solid fa-clock mr-1.5 text-primary"></i>{{ event.time }}</span>
                </div>
                <a [routerLink]="['/events', event.id]"
                  class="w-full py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  [class]="event.status === 'available' ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'bg-gray-800 text-gray-500 cursor-not-allowed'">
                  <i class="fa-solid fa-ticket"></i>
                  {{ event.status === 'available' ? 'Reserve Spot' : 'Fully Booked' }}
                </a>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-border py-8 mt-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-sm text-muted">&copy; 2026 ActFit. All rights reserved.</p>
      </div>
    </footer>
  `
})
export class HomeComponent {
  private auth = inject(AuthService);
  private mealService = inject(MealService);
  private eventService = inject(EventService);

  userName = () => this.auth.user()?.fullName?.split(' ')[0] ?? 'User';
  membershipStatus = () => this.auth.user()?.membershipStatus ?? 'none';
  membershipProgress = () => this.auth.user()?.membershipProgress ?? 0;
  meals = () => this.mealService.allMeals().slice(0, 6);
  events = () => this.eventService.allEvents().slice(0, 3);

  stats = [
    { icon: 'fa-solid fa-fire-flame-curved', value: '1,240', label: 'Calories Burned' },
    { icon: 'fa-solid fa-dumbbell', value: '48', label: 'Workouts Done' },
    { icon: 'fa-solid fa-calendar-check', value: '12', label: 'Events Joined' },
    { icon: 'fa-solid fa-trophy', value: '5', label: 'Goals Reached' },
  ];
}

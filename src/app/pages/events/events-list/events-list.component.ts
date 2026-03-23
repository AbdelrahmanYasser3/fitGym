import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';

@Component({
  selector: 'app-events-list',
  imports: [RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="mb-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Events & Trips</h1>
        <p class="text-muted">Join exciting fitness events, challenges, and outdoor trips</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (event of events(); track event.id) {
          <div class="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/5">
            <div class="relative h-48 overflow-hidden">
              <img [src]="event.image" [alt]="event.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm"
                  [class]="event.status === 'available' ? 'bg-primary/90 text-black' : 'bg-danger/90 text-white'">
                  {{ event.status === 'available' ? 'Available' : 'Fully Booked' }}
                </span>
              </div>
              <div class="absolute bottom-3 left-3">
                <span class="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-xs font-medium text-white">
                  {{ event.category }}
                </span>
              </div>
            </div>
            <div class="p-5">
              <h3 class="text-lg font-bold text-white mb-3">{{ event.title }}</h3>
              <p class="text-sm text-muted mb-4 line-clamp-2">{{ event.description }}</p>

              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm text-gray-400">
                  <i class="fa-solid fa-calendar-days text-primary w-4 text-center"></i>
                  <span>{{ event.date }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-400">
                  <i class="fa-solid fa-clock text-primary w-4 text-center"></i>
                  <span>{{ event.time }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-400">
                  <i class="fa-solid fa-location-dot text-primary w-4 text-center"></i>
                  <span>{{ event.location }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-400">
                  <i class="fa-solid fa-users text-primary w-4 text-center"></i>
                  <span>{{ event.registered }}/{{ event.capacity }} spots filled</span>
                </div>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-lg font-bold text-primary">\${{ event.price }}</span>
                <a [routerLink]="['/events', event.id]"
                  class="px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
                  [class]="event.status === 'available' ? 'gradient-primary text-black hover:opacity-90 transform hover:scale-[1.02] active:scale-[0.98]' : 'bg-gray-800 text-gray-500 cursor-not-allowed'">
                  <i class="fa-solid fa-ticket"></i>
                  {{ event.status === 'available' ? 'Reserve Spot' : 'Sold Out' }}
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class EventsListComponent {
  private eventService = inject(EventService);
  events = this.eventService.allEvents;
}

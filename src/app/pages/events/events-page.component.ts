import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../core/services/event.service';
import { GymEvent } from '../../core/models/event.model';

@Component({
  selector: 'app-events-page',
  imports: [FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Upcoming Events</h1>
          <p class="text-muted">Discover fitness events, workshops, and competitions</p>
        </div>
        <!-- Search -->
        <div class="relative w-full sm:w-80">
          <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm"></i>
          <input type="text" [(ngModel)]="searchQuery" (ngModelChange)="filterEvents()"
            placeholder="Search events..."
            class="w-full pl-11 pr-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
        </div>
      </div>

      <!-- Events Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (event of filteredEvents(); track event.id) {
          <div class="glass rounded-2xl overflow-hidden group hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
            <!-- Image -->
            <div class="relative h-48 overflow-hidden">
              <img [src]="event.image" [alt]="event.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div class="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold"
                [class]="event.status === 'available'
                  ? 'bg-primary/20 text-primary backdrop-blur-sm'
                  : 'bg-danger/20 text-danger backdrop-blur-sm'">
                {{ event.status === 'available' ? 'Available' : 'Fully Booked' }}
              </div>
              <div class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs font-medium text-white">
                {{ event.category }}
              </div>
            </div>

            <!-- Content -->
            <div class="p-5">
              <h3 class="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">{{ event.title }}</h3>
              <div class="flex items-center gap-2 text-sm text-muted mb-1">
                <i class="fa-regular fa-calendar text-xs text-primary"></i>
                <span>{{ event.date }}</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-muted mb-1">
                <i class="fa-regular fa-clock text-xs text-primary"></i>
                <span>{{ event.time }}</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-muted mb-4">
                <i class="fa-solid fa-location-dot text-xs text-primary"></i>
                <span>{{ event.location }}</span>
              </div>

              <!-- Capacity bar -->
              <div class="mb-4">
                <div class="flex justify-between text-xs mb-1">
                  <span class="text-muted">{{ event.registered }}/{{ event.capacity }} spots</span>
                  <span class="text-primary font-medium">\${{ event.price }}</span>
                </div>
                <div class="w-full h-1.5 bg-surface rounded-full overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-500"
                    [class]="event.status === 'fully-booked' ? 'bg-danger' : 'gradient-primary'"
                    [style.width.%]="(event.registered / event.capacity) * 100"></div>
                </div>
              </div>

              <button (click)="reserveSpot(event)"
                [disabled]="event.status === 'fully-booked'"
                class="w-full py-2.5 rounded-xl font-semibold text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                [class]="event.status === 'available'
                  ? 'gradient-primary text-black hover:opacity-90'
                  : 'bg-surface text-muted border border-border cursor-not-allowed'">
                @if (event.status === 'available') {
                  <i class="fa-solid fa-ticket mr-2"></i>Reserve Spot
                } @else {
                  <i class="fa-solid fa-ban mr-2"></i>Fully Booked
                }
              </button>
            </div>
          </div>
        }
      </div>

      @if (filteredEvents().length === 0) {
        <div class="text-center py-16">
          <div class="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-calendar-xmark text-2xl text-muted"></i>
          </div>
          <p class="text-muted">No events found matching your search</p>
        </div>
      }
    </div>
  `
})
export class EventsPageComponent {
  private eventService = inject(EventService);
  private router = inject(Router);

  allEvents = this.eventService.allEvents;
  searchQuery = '';
  filteredEvents = signal<GymEvent[]>(this.eventService.allEvents());

  filterEvents(): void {
    const q = this.searchQuery.toLowerCase().trim();
    if (!q) {
      this.filteredEvents.set(this.allEvents());
    } else {
      this.filteredEvents.set(
        this.allEvents().filter(e =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
        )
      );
    }
  }

  reserveSpot(event: GymEvent): void {
    this.router.navigate(['/events', event.id, 'register']);
  }
}

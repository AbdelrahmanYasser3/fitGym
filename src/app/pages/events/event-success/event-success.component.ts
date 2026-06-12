import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { GymEvent } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-success',
  imports: [RouterLink],
  template: `
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div class="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-bounce">
        <div class="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-black text-3xl">
          <i class="fa-solid fa-check"></i>
        </div>
      </div>

      <h1 class="text-3xl sm:text-4xl font-bold text-white mb-4">Reservation Confirmed!</h1>
      <p class="text-lg text-gray-300 mb-8">You have successfully reserved your spot.</p>

      @if (event()) {
        <div class="glass rounded-2xl p-6 sm:p-8 text-left max-w-md mx-auto mb-10 border border-primary/20 shadow-lg shadow-primary/5">
          <div class="flex items-center gap-4 mb-6 pb-6 border-b border-border">
            <div class="w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <img [src]="event()!.image" [alt]="event()!.title" class="w-full h-full object-cover" />
            </div>
            <div>
              <p class="text-xs text-primary font-bold uppercase tracking-wider mb-1">E-Ticket</p>
              <h3 class="text-lg font-bold text-white leading-tight">{{ event()!.title }}</h3>
            </div>
          </div>

          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                <i class="fa-solid fa-calendar-days text-primary text-sm"></i>
              </div>
              <div>
                <p class="text-xs text-muted mb-0.5">Date & Time</p>
                <p class="text-sm font-semibold text-white">{{ event()!.date }} at {{ event()!.time }}</p>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                <i class="fa-solid fa-location-dot text-primary text-sm"></i>
              </div>
              <div>
                <p class="text-xs text-muted mb-0.5">Location</p>
                <p class="text-sm font-semibold text-white">{{ event()!.location }}</p>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                <i class="fa-solid fa-barcode text-primary text-sm"></i>
              </div>
              <div>
                <p class="text-xs text-muted mb-0.5">Booking ID</p>
                <p class="text-sm font-mono text-white">#EVT-{{ event()!.id }}-{{ generateRandomId() }}</p>
              </div>
            </div>
          </div>
        </div>
      }

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a routerLink="/events" class="w-full sm:w-auto px-8 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all">
          Browse More Events
        </a>
        <a routerLink="/home" class="w-full sm:w-auto px-8 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/50 transition-all">
          Back to Home
        </a>
      </div>
    </div>
  `
})
export class EventSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);

  event = signal<GymEvent | undefined>(undefined);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.queryParamMap.get('id'));
    if (id) {
      this.event.set(this.eventService.getEventById(id));
    }
  }

  generateRandomId(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}

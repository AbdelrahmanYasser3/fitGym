import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../core/services/event.service';
import { GymEvent } from '../../core/models/event.model';

@Component({
  selector: 'app-event-success',
  template: `
    <div class="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div class="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden animate-fade-in">
        <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-primary/10 rounded-full blur-3xl"></div>

        <div class="relative z-10">
          <!-- Success Icon -->
          <div class="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-bounce-in">
            <i class="fa-solid fa-check text-3xl text-black"></i>
          </div>

          <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Registration Successful!</h1>
          <p class="text-muted mb-6">You've been registered for the event</p>

          @if (event(); as ev) {
            <div class="bg-surface rounded-xl p-5 mb-8 border border-border text-left">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-none">
                  <i class="fa-solid fa-calendar-check text-black"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-white">{{ ev.title }}</h3>
                  <p class="text-xs text-muted">{{ ev.category }}</p>
                </div>
              </div>
              <div class="space-y-2">
                <div class="flex items-center gap-2 text-sm text-muted">
                  <i class="fa-regular fa-calendar text-primary text-xs"></i>
                  <span>{{ ev.date }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-muted">
                  <i class="fa-regular fa-clock text-primary text-xs"></i>
                  <span>{{ ev.time }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-muted">
                  <i class="fa-solid fa-location-dot text-primary text-xs"></i>
                  <span>{{ ev.location }}</span>
                </div>
              </div>
            </div>
          }

          <div class="flex flex-col sm:flex-row gap-3">
            <button (click)="goHome()"
              class="flex-1 py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
              <i class="fa-solid fa-house"></i> Back to Home
            </button>
            <button (click)="browseEvents()"
              class="flex-1 py-3 rounded-xl bg-surface border border-border text-white font-semibold hover:border-primary/30 transition-all flex items-center justify-center gap-2 text-sm">
              <i class="fa-solid fa-calendar"></i> Browse More Events
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes bounce-in {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.1); }
      70% { transform: scale(0.9); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-fade-in { animation: fade-in 0.4s ease-out; }
    .animate-bounce-in { animation: bounce-in 0.6s ease-out; }
  `]
})
export class EventSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private eventService = inject(EventService);

  event = signal<GymEvent | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const ev = this.eventService.getEventById(id);
    if (ev) {
      this.event.set(ev);
    }
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  browseEvents(): void {
    this.router.navigate(['/events']);
  }
}

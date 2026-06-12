import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { GymEvent } from '../../../core/models/event.model';
import { PaymentService } from '../../../core/services/payment.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-event-detail',
  imports: [RouterLink],
  template: `
    @if (event()) {
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <!-- Back -->
        <a routerLink="/events" class="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6">
          <i class="fa-solid fa-arrow-left"></i> Back to Events
        </a>

        <!-- Hero image -->
        <div class="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-8">
          <img [src]="event()!.image" [alt]="event()!.title" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <div class="flex items-center gap-3 mb-3">
              <span class="px-3 py-1.5 rounded-full text-xs font-semibold"
                [class]="event()!.status === 'available' ? 'bg-primary text-black' : 'bg-danger text-white'">
                {{ event()!.status === 'available' ? 'Spots Available' : 'Fully Booked' }}
              </span>
              <span class="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-white">
                {{ event()!.category }}
              </span>
            </div>
            <h1 class="text-3xl sm:text-4xl font-bold text-white">{{ event()!.title }}</h1>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Details -->
          <div class="md:col-span-2">
            <div class="glass rounded-2xl p-6 mb-6">
              <h2 class="text-xl font-bold text-white mb-4">About This Event</h2>
              <p class="text-gray-300 leading-relaxed">{{ event()!.description }}</p>
            </div>
          </div>

          <!-- Sidebar -->
          <div>
            <div class="glass rounded-2xl p-6 sticky top-24">
              <div class="space-y-4 mb-6">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <i class="fa-solid fa-calendar-days text-primary"></i>
                  </div>
                  <div>
                    <p class="text-xs text-muted">Date</p>
                    <p class="text-sm font-medium text-white">{{ event()!.date }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <i class="fa-solid fa-clock text-primary"></i>
                  </div>
                  <div>
                    <p class="text-xs text-muted">Time</p>
                    <p class="text-sm font-medium text-white">{{ event()!.time }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <i class="fa-solid fa-location-dot text-primary"></i>
                  </div>
                  <div>
                    <p class="text-xs text-muted">Location</p>
                    <p class="text-sm font-medium text-white">{{ event()!.location }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <i class="fa-solid fa-users text-primary"></i>
                  </div>
                  <div>
                    <p class="text-xs text-muted">Capacity</p>
                    <p class="text-sm font-medium text-white">{{ event()!.registered }}/{{ event()!.capacity }}</p>
                  </div>
                </div>
              </div>

              <div class="border-t border-border pt-4 mb-4">
                <div class="flex justify-between items-center">
                  <span class="text-sm text-muted">Price</span>
                  <span class="text-2xl font-bold text-primary">\${{ event()!.price }}</span>
                </div>
              </div>

              @if (registered()) {
                <div class="w-full py-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center gap-2">
                  <i class="fa-solid fa-circle-check"></i> Registered Successfully!
                </div>
              } @else {
                <button (click)="register()" [disabled]="event()!.status === 'fully-booked'"
                  class="w-full py-3 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  <i class="fa-solid fa-ticket"></i>
                  {{ event()!.status === 'available' ? 'Reserve Spot' : 'Fully Booked' }}
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="flex items-center justify-center min-h-[60vh]">
        <div class="text-center">
          <i class="fa-solid fa-calendar-xmark text-4xl text-muted mb-4"></i>
          <p class="text-lg text-white font-medium">Event not found</p>
          <a routerLink="/events" class="mt-4 inline-flex items-center gap-2 text-primary hover:text-primary-light text-sm">
            <i class="fa-solid fa-arrow-left"></i> Back to Events
          </a>
        </div>
      </div>
    }
  `
})
export class EventDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);
  private paymentService = inject(PaymentService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  event = signal<GymEvent | undefined>(undefined);
  registered = signal(false);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event.set(this.eventService.getEventById(id));
  }

  register(): void {
    const ev = this.event();
    if (ev) {
      if (!ev.price) {
        this.toastService.error('Event price missing');
        return;
      }
      this.paymentService.setContext({
        type: 'event',
        itemName: ev.title,
        price: ev.price,
        isMonthly: false,
        successRoute: '/event-success',
        queryParams: { id: ev.id },
        onSuccess: () => {
          this.eventService.registerForEvent(ev.id);
        }
      });
      this.router.navigate(['/checkout']);
    }
  }
}

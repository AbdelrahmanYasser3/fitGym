import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EventService } from '../../core/services/event.service';
import { ToastService } from '../../core/services/toast.service';
import { GymEvent } from '../../core/models/event.model';

@Component({
  selector: 'app-event-register',
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <!-- Back -->
      <button (click)="goBack()" class="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-6 group">
        <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Events
      </button>

      @if (event(); as ev) {
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- LEFT: Event Preview -->
          <div class="flex-1">
            <div class="glass rounded-2xl overflow-hidden">
              <div class="relative h-64 overflow-hidden">
                <img [src]="ev.image" [alt]="ev.title" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div class="absolute bottom-4 left-4">
                  <span class="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold backdrop-blur-sm">
                    {{ ev.category }}
                  </span>
                </div>
              </div>
              <div class="p-6">
                <h2 class="text-2xl font-bold text-white mb-3">{{ ev.title }}</h2>
                <p class="text-sm text-muted mb-4 leading-relaxed">{{ ev.description }}</p>
                <div class="grid grid-cols-2 gap-3">
                  <div class="flex items-center gap-2 text-sm text-muted">
                    <i class="fa-regular fa-calendar text-primary"></i>
                    <span>{{ ev.date }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-muted">
                    <i class="fa-regular fa-clock text-primary"></i>
                    <span>{{ ev.time }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-muted">
                    <i class="fa-solid fa-location-dot text-primary"></i>
                    <span>{{ ev.location }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-muted">
                    <i class="fa-solid fa-users text-primary"></i>
                    <span>{{ ev.registered }}/{{ ev.capacity }} spots</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: Registration Form -->
          <div class="w-full lg:w-[420px] lg:flex-none">
            <div class="glass rounded-2xl p-6 lg:sticky lg:top-24 space-y-6">
              <h3 class="text-lg font-bold text-white">Register for Event</h3>

              <form [formGroup]="registerForm" class="space-y-4">
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Full Name</label>
                  <input formControlName="fullName" type="text" placeholder="Enter your full name"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  @if (registerForm.get('fullName')?.touched && registerForm.get('fullName')?.invalid) {
                    <p class="text-xs text-danger mt-1">Full name is required</p>
                  }
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-2">Phone Number</label>
                  <input formControlName="phone" type="tel" placeholder="+20 xxx xxx xxxx"
                    class="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm placeholder-muted focus:outline-none focus:border-primary transition-all" />
                  @if (registerForm.get('phone')?.touched && registerForm.get('phone')?.invalid) {
                    <p class="text-xs text-danger mt-1">Phone number is required</p>
                  }
                </div>
              </form>

              <!-- What's Included -->
              <div>
                <h4 class="text-sm font-semibold text-white mb-3">What's Included</h4>
                <div class="space-y-2.5">
                  <div class="flex items-center gap-3 text-sm text-gray-300">
                    <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-none">
                      <i class="fa-solid fa-dumbbell text-primary text-xs"></i>
                    </div>
                    <span>Professional coaching</span>
                  </div>
                  <div class="flex items-center gap-3 text-sm text-gray-300">
                    <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-none">
                      <i class="fa-solid fa-bottle-water text-primary text-xs"></i>
                    </div>
                    <span>Water & refreshments</span>
                  </div>
                  <div class="flex items-center gap-3 text-sm text-gray-300">
                    <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-none">
                      <i class="fa-solid fa-certificate text-primary text-xs"></i>
                    </div>
                    <span>Certificate of participation</span>
                  </div>
                  <div class="flex items-center gap-3 text-sm text-gray-300">
                    <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-none">
                      <i class="fa-solid fa-camera text-primary text-xs"></i>
                    </div>
                    <span>Event photography</span>
                  </div>
                </div>
              </div>

              <!-- Price -->
              <div class="flex justify-between items-center border-t border-border pt-4">
                <span class="text-sm text-gray-400">Registration Fee</span>
                <span class="text-xl font-bold text-primary">\${{ ev.price }}</span>
              </div>

              <button (click)="register()" [disabled]="processing()"
                class="w-full py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm disabled:opacity-50">
                @if (processing()) {
                  <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Registering...
                } @else {
                  <i class="fa-solid fa-ticket"></i>
                  Register
                }
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class EventRegisterComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private toastService = inject(ToastService);

  event = signal<GymEvent | null>(null);
  processing = signal(false);

  registerForm: FormGroup = this.fb.group({
    fullName: ['', Validators.required],
    phone: ['', Validators.required],
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const ev = this.eventService.getEventById(id);
    if (ev) {
      this.event.set(ev);
    } else {
      this.router.navigate(['/events']);
    }
  }

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.toastService.error('Please fill in all fields');
      return;
    }

    this.processing.set(true);
    setTimeout(() => {
      const ev = this.event();
      if (ev) {
        const success = this.eventService.registerForEvent(ev.id);
        if (success) {
          this.router.navigate(['/events', ev.id, 'success']);
        } else {
          this.toastService.error('This event is fully booked');
        }
      }
      this.processing.set(false);
    }, 1500);
  }

  goBack(): void {
    this.router.navigate(['/events']);
  }
}

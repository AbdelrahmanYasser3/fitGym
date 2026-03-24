import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoachService } from '../../../core/services/coach.service';

@Component({
  selector: 'app-coaches-list',
  imports: [RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="mb-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">Our Coaches</h1>
        <p class="text-muted">World-class trainers to guide your fitness journey</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (coach of coaches(); track coach.id) {
          <div class="bg-card rounded-2xl overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/5">
            <div class="relative h-56 overflow-hidden">
              <img [src]="coach.image" [alt]="coach.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"></div>
            </div>
            <div class="p-5 -mt-8 relative">
              <div class="flex items-center gap-2 mb-3">
                <div class="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-xs font-medium text-primary">
                  <i class="fa-solid fa-star text-[10px]"></i> {{ coach.rating }}
                </div>
                <span class="text-xs text-muted">{{ coach.clients }}+ clients</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-1">{{ coach.name }}</h3>
              <p class="text-sm text-primary font-medium mb-3">{{ coach.specialization }}</p>
              <p class="text-sm text-muted mb-4 line-clamp-2">{{ coach.bio }}</p>

              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-500">
                  <i class="fa-solid fa-briefcase mr-1"></i> {{ coach.experience }}+ years exp.
                </span>
                <div class="flex gap-2">
                  <a [routerLink]="['/coaches', coach.id]"
                    class="px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors flex items-center gap-2">
                    <i class="fa-solid fa-user"></i> View Profile
                  </a>
                  <a [routerLink]="['/coach-details', coach.id]"
                    class="px-4 py-2 rounded-xl bg-primary text-black text-sm font-medium hover:opacity-95 transition-colors flex items-center gap-2">
                    <i class="fa-solid fa-credit-card"></i> Subscribe
                  </a>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class CoachesListComponent {
  private coachService = inject(CoachService);
  coaches = this.coachService.allCoaches;
}

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CoachService } from '../../../core/services/coach.service';
import { Coach } from '../../../core/models/coach.model';

@Component({
  selector: 'app-admin-coaches',
  imports: [FormsModule],
  template: `
    <div>
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-white mb-1">Coaches Management</h1>
          <p class="text-muted text-sm">Manage your coaching team</p>
        </div>
        <button (click)="openAddModal()"
          class="px-5 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all flex items-center gap-2">
          <i class="fa-solid fa-plus"></i> Add Coach
        </button>
      </div>

      <div class="glass rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Coach</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Specialization</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Experience</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Rating</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (coach of coaches(); track coach.id) {
                <tr class="border-b border-border/50 hover:bg-surface/50 transition-colors">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <img [src]="coach.image" [alt]="coach.name" class="w-10 h-10 rounded-full object-cover" />
                      <p class="text-sm font-medium text-white">{{ coach.name }}</p>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-400">{{ coach.specialization }}</td>
                  <td class="px-6 py-4 text-sm text-gray-400">{{ coach.experience }}+ years</td>
                  <td class="px-6 py-4">
                    <span class="flex items-center gap-1 text-sm text-primary font-medium">
                      <i class="fa-solid fa-star text-xs"></i>{{ coach.rating }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                      <button (click)="openEditModal(coach)" class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                        <i class="fa-solid fa-pen text-xs"></i>
                      </button>
                      <button (click)="deleteCoach(coach.id)" class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-gray-400 hover:text-danger transition-colors">
                        <i class="fa-solid fa-trash text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div class="glass rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-white">{{ editing() ? 'Edit Coach' : 'Add New Coach' }}</h2>
            <button (click)="showModal.set(false)" class="text-muted hover:text-white transition-colors"><i class="fa-solid fa-xmark text-lg"></i></button>
          </div>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Name</label>
              <input type="text" [(ngModel)]="form.name" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Specialization</label>
              <input type="text" [(ngModel)]="form.specialization" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Bio</label>
              <textarea [(ngModel)]="form.bio" rows="3" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all resize-none"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Experience (years)</label>
                <input type="number" [(ngModel)]="form.experience" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Rating</label>
                <input type="number" [(ngModel)]="form.rating" step="0.1" max="5" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Availability</label>
              <input type="text" [(ngModel)]="form.availability" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
          </div>
          <div class="flex gap-3 mt-6">
            <button (click)="showModal.set(false)" class="flex-1 py-2.5 rounded-xl bg-surface border border-border text-gray-400 text-sm font-medium hover:text-white transition-colors">Cancel</button>
            <button (click)="save()" class="flex-1 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all">{{ editing() ? 'Save' : 'Create' }}</button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminCoachesComponent {
  private coachService = inject(CoachService);
  coaches = this.coachService.allCoaches;
  showModal = signal(false);
  editing = signal<Coach | null>(null);
  form: any = {};

  openAddModal(): void {
    this.editing.set(null);
    this.form = { name: '', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop', specialization: '', experience: 0, bio: '', rating: 0, clients: 0, certifications: [], availability: '' };
    this.showModal.set(true);
  }

  openEditModal(coach: Coach): void {
    this.editing.set(coach);
    this.form = { ...coach };
    this.showModal.set(true);
  }

  save(): void {
    const ed = this.editing();
    if (ed) { this.coachService.updateCoach({ ...ed, ...this.form }); }
    else { this.coachService.addCoach(this.form); }
    this.showModal.set(false);
  }

  deleteCoach(id: number): void { this.coachService.deleteCoach(id); }
}
